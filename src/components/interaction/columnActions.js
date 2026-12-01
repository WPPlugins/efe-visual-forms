import { createFieldWithDefaults, hasNestedColumns, useFormStore } from '../../store/useFormStore'
import { toast } from '../../store/useToastStore'
import { getFieldType } from '../../extensions/registry'
import { newFieldSpec } from './fieldTypes'

/** True when the form (including container columns at any depth) already has a submit field. */
export const formHasSubmit = (list) =>
  (list || []).some((f) => f.type === 'submit' || (hasNestedColumns(f) && Object.values(f.columns).some((col) => formHasSubmit(col))))

/**
 * Container column "Add Field": a new field with the palette defaults (createFieldWithDefaults) appended to the
 * column, then selected. `layoutColumns` is what the canvas draws (a container may have no `columns` yet).
 * Returns the new field, or null when it was refused.
 */
export function addFieldToColumn(container, layoutColumns, colKey, type, label) {
  const store = useFormStore.getState()
  const def = getFieldType(type)
  if (def && def.allowInColumns === false) {
    toast.warning(def.columnBlockedMessage || `${def.label || type} cannot be added inside a Grid column.`)
    return null
  }
  if (type === 'submit' && formHasSubmit(store.fields)) {
    toast.warning('This form already has a Submit button. A form can only have one.')
    return null
  }
  if (hasNestedColumns(container) && Object.prototype.hasOwnProperty.call(container.columns, colKey)) {
    store.addField(newFieldSpec(type, label), container.id, null, colKey)
    return useFormStore.getState().activeFieldId
  }
  // No real columns yet (empty container): write the drawn columns with the new field.
  const newField = createFieldWithDefaults(newFieldSpec(type, label))
  const columns = { ...(layoutColumns || {}) }
  columns[colKey] = [...(columns[colKey] || []), newField]
  store.updateField(container.id, { columns })
  store.setActiveFieldId(newField.id)
  return newField.id
}
