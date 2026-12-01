/**
 * Storefront-parity Conditional Logic Evaluation Engine
 * Evaluates visibility for fields, execution for confirmations, and dispatch for notifications.
 */

/**
 * Evaluates conditional logic for a field
 * @param {Object} field - The field object (supports both the reference builder schema and legacy schema)
 * @param {Object} previewData - Current form values (map of fieldId -> value)
 * @param {Array} allFields - All fields in the form (to resolve options and types)
 * @returns {boolean} - true if field should be visible, false if hidden
 */
export function shouldFieldBeVisible(field, previewData = {}, allFields = []) {
  if (!field) return true

  // Support both the reference builder enableConditionalLogic and legacy conditionalLogic.enabled
  const isEnabled = Boolean(
    field.enableConditionalLogic ?? field.conditionalLogic?.enabled
  )
  if (!isEnabled) return true

  // Extract rules from the reference builder logicConditions or legacy conditionalLogic.rules
  const rawRules =
    (Array.isArray(field.logicConditions) && field.logicConditions.length ? field.logicConditions : field.conditionalLogic?.rules) || []
  if (!rawRules || rawRules.length === 0) return true

  const action = field.logicAction || field.conditionalLogic?.action || 'show'
  const match = field.logicMatch || field.conditionalLogic?.match || 'all'

  return evaluateConditionsList(rawRules, action, match, previewData, allFields)
}

/**
 * Evaluates conditional logic for a submission confirmation
 * @param {Object} confirmation
 * @param {Object} submissionData
 * @param {Array} allFields
 * @returns {boolean}
 */
export function shouldExecuteConfirmation(confirmation, submissionData = {}, allFields = []) {
  if (!confirmation) return true

  const isEnabled = Boolean(
    confirmation.enableConditionalLogic ?? confirmation.conditionalLogic?.enabled
  )
  if (!isEnabled) return true

  const rawRules =
    (Array.isArray(confirmation.logicConditions) && confirmation.logicConditions.length ? confirmation.logicConditions : confirmation.conditionalLogic?.rules) || []
  if (!rawRules || rawRules.length === 0) return true

  const action = confirmation.logicAction || confirmation.conditionalLogic?.action || 'show'
  const match = confirmation.logicMatch || confirmation.conditionalLogic?.match || 'all'

  return evaluateConditionsList(rawRules, action, match, submissionData, allFields)
}

/**
 * Evaluates conditional logic for an email notification
 * @param {Object} notification
 * @param {Object} submissionData
 * @param {Array} allFields
 * @returns {boolean}
 */
export function shouldSendNotification(notification, submissionData = {}, allFields = []) {
  if (!notification) return true

  const isEnabled = Boolean(
    notification.enableConditionalLogic ?? notification.conditionalLogic?.enabled
  )
  if (!isEnabled) return true

  const rawRules =
    (Array.isArray(notification.logicConditions) && notification.logicConditions.length ? notification.logicConditions : notification.conditionalLogic?.rules) || []
  if (!rawRules || rawRules.length === 0) return true

  const action = notification.logicAction || notification.conditionalLogic?.action || 'show'
  const match = notification.logicMatch || notification.conditionalLogic?.match || 'all'

  return evaluateConditionsList(rawRules, action, match, submissionData, allFields)
}

/**
 * Core evaluation loop matching the reference builder index.jsx:3540-3602
 */
function evaluateConditionsList(rawRules, action, match, dataMap = {}, allFields = []) {
  const evaluateRuleItem = (rule) => {
    const targetFieldId = rule.field || rule.fieldId
    if (!targetFieldId) return false

    const targetValue = switchAwareValue(findField(allFields, targetFieldId), dataMap[targetFieldId])
    const expectedValue = rule.value

    return evaluateRule(rule.operator || 'is', targetValue, expectedValue)
  }

  // Same as WPVFB_Logic: only "any" / "hide" are special; anything else means all / show.
  const conditionsMet =
    match === 'any'
      ? rawRules.some(evaluateRuleItem)
      : rawRules.every(evaluateRuleItem)

  return action === 'hide' ? !conditionsMet : conditionsMet
}

/** Finds a field by id, including fields inside container columns and subfield lists. */
function findField(list, id) {
  if (!Array.isArray(list)) return null
  for (const f of list) {
    if (!f || typeof f !== 'object') continue
    if (f.id === id) return f
    if (f.columns && typeof f.columns === 'object' && !Array.isArray(f.columns)) {
      for (const col of Object.values(f.columns)) {
        const hit = findField(col, id)
        if (hit) return hit
      }
    }
    const sub = findField(f.subfields, id)
    if (sub) return sub
  }
  return null
}

const nonBlank = (...values) => values.find((v) => v !== undefined && v !== null && v !== '')

/**
 * The storefront submits a switch's on/off value (an unchecked switch sends its off value); the builder preview
 * keeps a boolean. Rules compare against the on/off value, so map the preview state the same way.
 */
function switchAwareValue(field, value) {
  if (!field || field.type !== 'switch' || (typeof value !== 'boolean' && value !== undefined && value !== null && value !== '')) return value
  const on = String(nonBlank(field.switchOnValue, field.onValue) ?? 'on')
  const off = String(nonBlank(field.switchOffValue, field.offValue) ?? 'off')
  let checked = value === true
  if (value === undefined || value === null || value === '') {
    const dv = nonBlank(field.defaultValue, field.defaultState === true ? true : undefined)
    checked = dv === true || dv === 'true' || dv === 'on' || (dv !== undefined && String(dv) === on)
  }
  return checked ? on : off
}

/** PHP is_numeric(): optional surrounding whitespace, sign, decimals, exponent. Lists and booleans are not numeric. */
function isNumeric(v) {
  if (typeof v === 'number') return isFinite(v)
  if (typeof v !== 'string') return false
  return /^\s*[+-]?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?\s*$/.test(v)
}

const lower = (v) => String(v ?? '').trim().toLowerCase()

/**
 * Evaluates one rule. Same semantics as evaluateRule in assets/js/wpvfb-fp-runtime.js / wpvfb-frontend.js and
 * WPVFB_Logic::evaluate_rule (includes/class-logic.php): case-insensitive, trimmed; lists match when any item
 * matches; "is empty" ignores blank list items; greater/less than need two numeric (is_numeric) values.
 */
export function evaluateRule(operator, actual, expected) {
  const isList = Array.isArray(actual)
  if (operator === 'is_empty') {
    if (actual === undefined || actual === null) return true
    if (isList) return actual.filter((v) => String(v) !== '').length === 0
    return String(actual).trim() === ''
  }
  if (operator === 'is_not_empty') return !evaluateRule('is_empty', actual, expected)

  const exp = lower(expected)
  const items = isList ? actual : [actual]
  switch (operator) {
    case 'is_not':
      return !items.some((v) => lower(v) === exp)
    case 'contains':
      return items.some((v) => lower(v).includes(exp))
    case 'starts_with':
      return items.some((v) => lower(v).startsWith(exp))
    case 'ends_with':
      return items.some((v) => lower(v).endsWith(exp))
    case 'greater_than':
    case 'less_than': {
      if (isList || !isNumeric(actual) || !isNumeric(expected)) return false
      const a = parseFloat(actual)
      const e = parseFloat(expected)
      return operator === 'greater_than' ? a > e : a < e
    }
    case 'is':
      return items.some((v) => lower(v) === exp)
    default:
      return true
  }
}
