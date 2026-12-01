import { createContext, useContext } from 'react'

/**
 * Builder shell services for components rendered inside the builder screen (slots, registered field types, tabs):
 * form id/name, view and device mode, sidebar navigation, save, settings drawer, template actions. See App.jsx
 * (`builderApi`) for the full list.
 */
export const BuilderContext = createContext({})

export const useBuilder = () => useContext(BuilderContext)
