import { applyFilters } from '../extensions/registry'

/**
 * Template import gives every field a new id (`idMap`: old id → new id). Rules and other references that point at the old
 * ids must follow, or they silently never match. Pure: returns new field objects, the input is not changed.
 *
 * Remaps, in every field (container columns and subfields included):
 *  - logicConditions[].field (and .fieldId)
 *  - conditionalLogic.rules[].fieldId (and .field) — older nested shape
 *  - anything an extension remaps with the `template.remapReferences` filter: (field, idMap) → field
 * Ids missing from idMap are kept as they are.
 */
export function remapLogicReferences(fields, idMap) {
  if (!Array.isArray(fields) || !idMap || typeof idMap !== 'object') return fields
  const map = (id) => (id !== undefined && id !== null && Object.prototype.hasOwnProperty.call(idMap, id) ? idMap[id] : id)
  const remapRule = (rule) => {
    if (!rule || typeof rule !== 'object') return rule
    const next = { ...rule }
    if ('field' in next) next.field = map(next.field)
    if ('fieldId' in next) next.fieldId = map(next.fieldId)
    return next
  }

  const remapField = (field) => {
    if (!field || typeof field !== 'object') return field
    const f = { ...field }
    if (Array.isArray(f.logicConditions)) f.logicConditions = f.logicConditions.map(remapRule)
    if (f.conditionalLogic && typeof f.conditionalLogic === 'object' && Array.isArray(f.conditionalLogic.rules)) {
      f.conditionalLogic = { ...f.conditionalLogic, rules: f.conditionalLogic.rules.map(remapRule) }
    }
    const remapped = applyFilters('template.remapReferences', f, idMap)
    if (remapped && remapped !== f) Object.assign(f, remapped)
    // A `columns` array holds column definitions, not nested fields.
    if (f.columns && typeof f.columns === 'object' && !Array.isArray(f.columns)) {
      f.columns = Object.fromEntries(Object.entries(f.columns).map(([k, col]) => [k, Array.isArray(col) ? col.map(remapField) : col]))
    }
    if (Array.isArray(f.subfields)) f.subfields = f.subfields.map(remapField)
    return f
  }

  return fields.map(remapField)
}

export default remapLogicReferences
