import React, { useState } from 'react'
import { useDraggable } from '@dnd-kit/core'
import {
  Type, Mail, AlignLeft, ChevronDown, CheckSquare, CircleDot,
  Calendar, Hash, LayoutGrid, FileText, Code,
  ToggleLeft, User, Phone, MapPin, Link, Lock, Shield,
  Search, ChevronRight,
  EyeOff, Image, Clock, Send, Menu,
  Megaphone, ShieldCheck, HelpCircle, Timer, Box
} from 'lucide-react'
import FaIcon from './shell/FaIcon'
import { hasNestedColumns, useFormStore } from '../store/useFormStore'
import { toast } from '../store/useToastStore'
import { applyFilters, getFieldTypes, useRegistryVersion } from '../extensions/registry'

// the reference builder palette lists (index.jsx 952-1005): same order, names and Font Awesome icons (lucide fallback).
// WP keeps its own type id for Drop Down (select).
const LAYOUT_FIELDS = [
  { type: 'grid', label: 'Grid Section', fa: 'fa-th-large', icon: LayoutGrid },
  { type: 'static-content', label: 'Static Content', fa: 'fa-file-alt', icon: FileText },
]

const STANDARD_FIELDS = [
  { type: 'text', label: 'Single Line Text', fa: 'fa-font', icon: Type },
  { type: 'textarea', label: 'Paragraph Text', fa: 'fa-align-left', icon: AlignLeft },
  { type: 'select', label: 'Drop Down', fa: 'fa-caret-down', icon: ChevronDown },
  { type: 'number', label: 'Number', fa: 'fa-hashtag', icon: Hash },
  { type: 'checkbox', label: 'Checkboxes', fa: 'fa-check-square', icon: CheckSquare },
  { type: 'radio', label: 'Radio Buttons', fa: 'fa-dot-circle', icon: CircleDot },
  { type: 'switch', label: 'Switch', fa: 'fa-toggle-on', icon: ToggleLeft },
  { type: 'html', label: 'HTML', fa: 'fa-code', icon: Code },
  { type: 'section', label: 'Section', fa: 'fa-bars', icon: Menu },
  { type: 'consent', label: 'Terms & Consent', fa: 'fa-shield-alt', icon: ShieldCheck },
  { type: 'submit', label: 'Submit', fa: 'fa-paper-plane', icon: Send },
]

const ADVANCED_FIELDS = [
  { type: 'name', label: 'Name', fa: 'fa-user', icon: User },
  { type: 'date', label: 'Date', fa: 'fa-calendar-alt', icon: Calendar },
  { type: 'time', label: 'Time', fa: 'fa-clock', icon: Clock },
  { type: 'tel', label: 'Phone', fa: 'fa-phone', icon: Phone },
  { type: 'address', label: 'Address', fa: 'fa-map-marker-alt', icon: MapPin },
  { type: 'url', label: 'Website', fa: 'fa-link', icon: Link },
  { type: 'email', label: 'Email', fa: 'fa-envelope', icon: Mail },
  { type: 'password', label: 'Password', fa: 'fa-lock', icon: Lock },
  { type: 'hidden', label: 'Hidden', fa: 'fa-eye-slash', icon: EyeOff },
  { type: 'image', label: 'Image', fa: 'fa-image', icon: Image },
  { type: 'captcha', label: 'CAPTCHA', fa: 'fa-shield-alt', icon: Shield },
]

const UTILITY_FIELDS = [
  { type: 'promo-banner', label: 'Promo Banner', fa: 'fa-bullhorn', icon: Megaphone },
  { type: 'trust-badges', label: 'Trust Badges', fa: 'fa-shield-alt', icon: ShieldCheck },
  { type: 'faq-accordion', label: 'FAQ Accordion', fa: 'fa-question-circle', icon: HelpCircle },
  { type: 'countdown-banner', label: 'Countdown Banner', fa: 'fa-clock', icon: Timer },
]

const SECTIONS = [
  { id: 'layout', title: 'Layout Fields', items: LAYOUT_FIELDS },
  { id: 'standard', title: 'Standard Fields', items: STANDARD_FIELDS },
  { id: 'advanced', title: 'Advanced Fields', items: ADVANCED_FIELDS },
  { id: 'utilities', title: 'Conversion Utilities', items: UTILITY_FIELDS },
]

/**
 * Inserts the field types added with registerFieldType() into a section list: after the type named by `after`
 * (or at the end of the section).
 */
export function withRegisteredTypes(list, category, { afterKey = 'after' } = {}) {
  const out = [...list]
  getFieldTypes()
    .filter((def) => (def.category || 'advanced') === category && !def.hidden)
    .forEach((def) => {
      const item = { type: def.type, label: def.label || def.type, fa: def.fa, icon: def.icon || Box }
      const existing = out.findIndex((i) => i.type === def.type)
      if (existing >= 0) out.splice(existing, 1)
      const anchor = def[afterKey] !== undefined ? def[afterKey] : def.after
      const at = anchor === null ? 0 : out.findIndex((i) => i.type === anchor)
      if (anchor === null) out.unshift(item)
      else if (at >= 0) out.splice(at + 1, 0, item)
      else out.push(item)
    })
  return out
}

/** Every palette section with the registered field types, after the `palette.sections` filter. */
export function getPaletteSections(settings) {
  const sections = SECTIONS.map((sec) => ({ ...sec, items: withRegisteredTypes(sec.items, sec.id) }))
  return applyFilters('palette.sections', sections, { settings }) || sections
}

/** True when the form (including container columns) already has a submit field. */
const formHasSubmit = (list) =>
  (list || []).some((f) => f.type === 'submit' || (hasNestedColumns(f) && Object.values(f.columns).some((col) => formHasSubmit(col))))

function DraggablePaletteItem({ item }) {
  const [clicked, setClicked] = useState(false)
  const addField = useFormStore((state) => state.addField)

  const { attributes, listeners, setNodeRef, isDragging } = useDraggable({
    id: `palette-${item.type}`,
    data: {
      type: item.type,
      label: item.label,
      isPalette: true
    }
  })

  const handleItemClick = () => {
    // the reference builder 200ms click flash.
    setClicked(true)
    setTimeout(() => setClicked(false), 200)

    // One submit button per form (the reference builder rule).
    if (item.type === 'submit' && formHasSubmit(useFormStore.getState().fields)) {
      toast.warning('This form already has a Submit button. A form can only have one.')
      return
    }
    if (item.type === 'grid') {
      // Grid has columns initialized to col-0 and col-1 by default
      addField({
        type: item.type,
        name: item.label,
        columns: {
          'col-0': [],
          'col-1': []
        }
      })
    } else if (['checkbox', 'radio', 'select'].includes(item.type)) {
      addField({
        type: item.type,
        name: item.label,
        options: [
          { label: 'First Choice', value: 'first_choice' },
          { label: 'Second Choice', value: 'second_choice' },
          { label: 'Third Choice', value: 'third_choice' }
        ]
      })
    } else {
      addField({ type: item.type, name: item.label })
    }
  }

  return (
    <button
      ref={setNodeRef}
      {...listeners}
      {...attributes}
      type="button"
      onClick={handleItemClick}
      title={`Add ${item.label} (click or drag)`}
      data-palette-type={item.type}
      className={`relative flex flex-col w-full h-20 border rounded-lg items-center justify-center p-2 transition-all duration-150 ease-out select-none cursor-grab active:cursor-grabbing border-gray-300 bg-white shadow-sm hover:border-blue-400 hover:bg-blue-50/50 hover:shadow-md ${
        isDragging ? 'opacity-50 border-dashed border-gray-400' : clicked ? 'scale-[0.98] border-blue-500 bg-blue-50 ring-2 ring-blue-200' : ''
      }`}
    >
      <span className="mb-1 text-gray-700 flex-shrink-0 inline-flex items-center justify-center h-5"><FaIcon fa={item.fa} fallback={item.icon} size={16} /></span>
      <span className="text-center text-gray-700 text-xs font-medium leading-tight break-words w-full">{item.label}</span>
    </button>
  )
}

export default function FieldsPalette() {
  useRegistryVersion()
  const [searchQuery, setSearchQuery] = useState('')
  const [expanded, setExpanded] = useState({ layout: true, standard: true, advanced: true, utilities: true })
  const settings = useFormStore((state) => state.settings)

  const toggleSection = (sec) => {
    setExpanded((prev) => ({ ...prev, [sec]: prev[sec] === false }))
  }

  const renderSectionHeader = (title, count, isExpanded, onToggle) => (
    <button
      type="button"
      onClick={onToggle}
      aria-expanded={isExpanded}
      className="w-full flex items-center justify-between px-2 py-2 text-left text-gray-700 hover:text-gray-900 hover:bg-gray-100 transition-colors border-b border-gray-300"
    >
      <span className="text-sm font-medium">{title}</span>
      {isExpanded ? <ChevronDown className="w-4 h-4 text-gray-500 flex-shrink-0" aria-hidden="true" /> : <ChevronRight className="w-4 h-4 text-gray-500 flex-shrink-0" aria-hidden="true" />}
    </button>
  )

  // Extensions can narrow the list for the current form with the `palette.items` filter.
  const sections = getPaletteSections(settings).map((sec) => ({
    ...sec,
    items: (applyFilters('palette.items', sec.items, { settings, section: sec.id }) || sec.items)
      .filter((item) => item.label.toLowerCase().includes(searchQuery.toLowerCase())),
  }))
  const total = sections.reduce((n, sec) => n + sec.items.length, 0)

  return (
    <div className="flex flex-col h-full bg-white text-gray-900">
      {/* Search Bar */}
      <div className="px-4 pt-4 pb-2 flex-shrink-0">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" aria-hidden="true" />
          <input
            type="text"
            placeholder="Search fields..."
            aria-label="Search fields"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full h-[34px] pl-9 pr-3 text-sm border border-gray-200 rounded-lg bg-gray-50 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:bg-white transition-colors"
          />
        </div>
      </div>

      {/* Accordions */}
      <div className="flex-1 overflow-y-auto px-4 pb-4 pt-2 space-y-4">
        {total === 0 && (
          <p className="text-sm text-gray-500 text-center py-8" data-testid="palette-no-results">No fields match "{searchQuery}"</p>
        )}

        {sections.map((sec) => sec.items.length > 0 && (
          <div className="space-y-2" key={sec.id}>
            {renderSectionHeader(sec.title, sec.items.length, expanded[sec.id] !== false, () => toggleSection(sec.id))}
            {expanded[sec.id] !== false && (
              <div className="grid grid-cols-3 gap-x-2 gap-y-2 pt-2 pb-1 animate-fadeIn">
                {sec.items.map((item) => (
                  <DraggablePaletteItem key={item.type} item={item} />
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
