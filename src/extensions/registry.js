/**
 * Builder extension registry.
 *
 * A small, feature-agnostic API that lets other plugins extend the builder at runtime (exposed as
 * `window.wpvfbBuilder`, see main.jsx):
 *
 *  - filters / actions  addFilter(hook, fn, priority) · applyFilters(hook, value, ...args)
 *                       addAction(hook, fn, priority) · doAction(hook, ...args)
 *  - slots              registerSlot(name, Component, { order, id }) rendered by <Slot name="…" {...props} />
 *  - field types        registerFieldType({ type, label, category, … })
 *  - templates          registerTemplates(templates, { categoryMap, categories, preferred })
 *
 * Everything is reactive: components that read the registry re-render when something is registered later.
 */
import React, { useSyncExternalStore } from 'react'

let version = 0
const listeners = new Set()
let seq = 0

const notify = () => {
  version += 1
  listeners.forEach((listener) => {
    try { listener() } catch (e) { /* a broken listener never blocks the others */ }
  })
}

/** Re-renders everything that reads the registry: call it when data read by your filters changed. */
export const refresh = () => notify()

export const subscribe = (listener) => {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

const getVersion = () => version

/** Re-renders the calling component whenever the registry changes; returns the registry version. */
export const useRegistryVersion = () => useSyncExternalStore(subscribe, getVersion, getVersion)

const sortByPriority = (a, b) => (a.priority - b.priority) || (a.seq - b.seq)

/* ── Filters & actions ─────────────────────────────────────────────────────────────────────────── */

const filters = new Map()
const actions = new Map()

const addHook = (map, hook, fn, priority = 10) => {
  if (typeof hook !== 'string' || typeof fn !== 'function') return () => {}
  const entry = { fn, priority: Number(priority) || 10, seq: seq++ }
  const list = [...(map.get(hook) || []), entry].sort(sortByPriority)
  map.set(hook, list)
  notify()
  return () => {
    map.set(hook, (map.get(hook) || []).filter((e) => e !== entry))
    notify()
  }
}

/** Registers `fn(value, ...args) => value` on `hook`. Lower priority runs first. Returns an unregister function. */
export const addFilter = (hook, fn, priority) => addHook(filters, hook, fn, priority)

/** Runs every filter of `hook` over `value`. A filter that throws is skipped. */
export function applyFilters(hook, value, ...args) {
  const list = filters.get(hook)
  if (!list || !list.length) return value
  let current = value
  for (const { fn } of list) {
    try {
      const next = fn(current, ...args)
      if (next !== undefined) current = next
    } catch (e) {
      console.error(`[wpvfb] filter "${hook}" failed:`, e)
    }
  }
  return current
}

export const hasFilter = (hook) => Boolean(filters.get(hook)?.length)

/** Registers `fn(...args)` on `hook`. Returns an unregister function. */
export const addAction = (hook, fn, priority) => addHook(actions, hook, fn, priority)

export function doAction(hook, ...args) {
  const list = actions.get(hook)
  if (!list) return
  for (const { fn } of list) {
    try { fn(...args) } catch (e) { console.error(`[wpvfb] action "${hook}" failed:`, e) }
  }
}

/* ── Slots ─────────────────────────────────────────────────────────────────────────────────────── */

const slots = new Map()

/**
 * Adds `Component` to the slot `name`. Fills render in `order` (then registration order); registering the same
 * `id` again replaces the previous fill. Returns an unregister function.
 */
export function registerSlot(name, Component, { order = 10, id } = {}) {
  if (typeof name !== 'string' || !Component) return () => {}
  const entry = { Component, priority: Number(order) || 10, seq: seq++, id: id || `fill-${seq}` }
  const list = (slots.get(name) || []).filter((e) => !(id && e.id === id))
  slots.set(name, [...list, entry].sort(sortByPriority))
  notify()
  return () => {
    slots.set(name, (slots.get(name) || []).filter((e) => e !== entry))
    notify()
  }
}

export const getSlotFills = (name) => slots.get(name) || []

/** True when something is registered for `name` (reactive). */
export function useHasSlot(name) {
  useRegistryVersion()
  return getSlotFills(name).length > 0
}

/** Renders every fill registered for `name`, passing the remaining props through. */
export function Slot({ name, ...props }) {
  useRegistryVersion()
  const fills = getSlotFills(name)
  if (!fills.length) return null
  return React.createElement(
    React.Fragment,
    null,
    fills.map(({ Component, id }) => React.createElement(Component, { key: id, ...props })),
  )
}

/* ── Field types ───────────────────────────────────────────────────────────────────────────────── */

const fieldTypes = new Map()

/**
 * Registers a field type. Recognised keys (all optional except `type`):
 *  - type, label, category ('layout' | 'standard' | 'advanced' | 'utilities'), after (palette position: the type it
 *    follows), fa (Font Awesome class), icon (React icon component), hidden (not offered in the palette)
 *  - columnAddable (default true: offered by a grid column "Add Field" menu), columnAfter
 *  - defaults: object or (field) => object merged into a new field
 *  - Canvas: component drawing the control on the canvas (receives { field, fp, gs, viewMode, disabled, … })
 *  - Settings: component rendered in the field settings panel (receives { field, onUpdate, allFields })
 *  - noLabel, noDescription, ownLabel (the Canvas draws its own label), showRequired, showPlaceholder, showIcon,
 *    hasDefault, typeLabel (name shown in the settings header), layerIcon ([fa, Icon])
 */
export function registerFieldType(def) {
  if (!def || typeof def.type !== 'string' || !def.type) return () => {}
  const entry = { category: 'advanced', ...def, seq: seq++ }
  fieldTypes.set(def.type, entry)
  notify()
  return () => {
    if (fieldTypes.get(def.type) === entry) fieldTypes.delete(def.type)
    notify()
  }
}

export const getFieldType = (type) => fieldTypes.get(type) || null
export const getFieldTypes = () => [...fieldTypes.values()].sort((a, b) => a.seq - b.seq)

export function useFieldTypes() {
  useRegistryVersion()
  return getFieldTypes()
}

/* ── Templates ─────────────────────────────────────────────────────────────────────────────────── */

const templateSets = []

/**
 * Adds templates to the gallery. `templates` is a map key → template config (the same shape as
 * constants/TemplateConfigurations.js). Options: `categoryMap` (key → category id), `categories` (extra category
 * definitions { id, name, icon, description }) and `preferred` (category id → keys shown first).
 */
export function registerTemplates(templates, { categoryMap = {}, categories = [], preferred = {} } = {}) {
  if (!templates || typeof templates !== 'object') return () => {}
  const entry = { templates, categoryMap, categories, preferred, seq: seq++ }
  templateSets.push(entry)
  notify()
  return () => {
    const i = templateSets.indexOf(entry)
    if (i >= 0) templateSets.splice(i, 1)
    notify()
  }
}

export const getTemplateSets = () => templateSets.slice()
