// Conditional logic of confirmations / notifications. Reads the flat the reference builder keys first and the older nested
// `conditionalLogic` object as a fallback (same order as WPVFB_Logic::normalize); writes the flat keys only.

export function logicValue(item, key) {
  const legacy = (item && item.conditionalLogic && typeof item.conditionalLogic === 'object') ? item.conditionalLogic : {}
  switch (key) {
    case 'enabled':
      return Boolean(item?.enableConditionalLogic ?? legacy.enabled ?? false)
    case 'rules':
      if (Array.isArray(item?.logicConditions) && item.logicConditions.length) return item.logicConditions
      return Array.isArray(legacy.rules) && legacy.rules.length ? legacy.rules : (Array.isArray(item?.logicConditions) ? item.logicConditions : [])
    case 'match':
      return item?.logicMatch || legacy.match || 'all'
    default:
      return item?.logicAction || legacy.action || 'show'
  }
}

/** New item with one logic key changed; all four flat keys are written and the nested copy is dropped. */
export function logicPatch(prev, key, value) {
  const next = {
    ...prev,
    enableConditionalLogic: logicValue(prev, 'enabled'),
    logicConditions: logicValue(prev, 'rules'),
    logicMatch: logicValue(prev, 'match'),
    logicAction: logicValue(prev, 'action'),
    [key]: value,
  }
  delete next.conditionalLogic
  return next
}
