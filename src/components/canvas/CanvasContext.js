import { createContext, useContext } from 'react'

// Canvas-wide render context: the device preview ('desktop' | 'tablet' | 'mobile') chosen in the builder header.
// FormField/Canvas read it to render the form like the storefront does at that width (stacked columns on mobile).
export const CanvasContext = createContext({ previewMode: 'desktop' })
export const useCanvasContext = () => useContext(CanvasContext)
