import { useMemo } from 'react'
import {
  TEMPLATE_CONFIGURATIONS,
  TEMPLATE_CATEGORIES,
  TEMPLATE_CATEGORY_MAP,
  PREFERRED_BY_CATEGORY,
} from '../constants/TemplateConfigurations'
import { getTemplateSets, useRegistryVersion } from './registry'

/**
 * The template catalog: the bundled templates plus every set added with registerTemplates().
 * Returns { templates, categories, categoryMap, preferred }.
 */
export function getTemplateCatalog() {
  const templates = { ...TEMPLATE_CONFIGURATIONS }
  const categoryMap = { ...TEMPLATE_CATEGORY_MAP }
  const categories = [...TEMPLATE_CATEGORIES]
  const preferred = {}
  Object.entries(PREFERRED_BY_CATEGORY).forEach(([cat, keys]) => { preferred[cat] = [...keys] })

  getTemplateSets().forEach((set) => {
    Object.assign(templates, set.templates)
    Object.assign(categoryMap, set.categoryMap)
    ;(set.categories || []).forEach((cat) => {
      if (cat && cat.id && !categories.some((c) => c.id === cat.id)) categories.push(cat)
    })
    Object.entries(set.preferred || {}).forEach(([cat, keys]) => {
      preferred[cat] = [...(keys || []), ...(preferred[cat] || []).filter((k) => !(keys || []).includes(k))]
    })
  })

  return { templates, categories, categoryMap, preferred }
}

export function useTemplateCatalog() {
  const version = useRegistryVersion()
  // eslint-disable-next-line react-hooks/exhaustive-deps
  return useMemo(() => getTemplateCatalog(), [version])
}
