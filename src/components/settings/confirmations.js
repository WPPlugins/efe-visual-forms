import { plainText } from './mergeTags'

/** message | redirect | quiz_recommendation (the reference builder "text" and "quiz" are accepted). */
export function confirmationKind(c) {
  const t = c && c.type
  if (t === 'redirect') return 'redirect'
  if (t === 'quiz_recommendation' || t === 'quiz') return 'quiz_recommendation'
  return 'message'
}

export const KIND_BADGE = {
  message: { label: 'Message', cls: 'bg-amber-50 text-amber-600 border border-amber-200/40' },
  redirect: { label: 'Redirect', cls: 'bg-emerald-50 text-emerald-600 border border-emerald-200/40' },
  quiz_recommendation: { label: 'Quiz', cls: 'bg-violet-50 text-violet-600 border border-violet-200/40' },
}

export function confirmationSummary(c) {
  const kind = confirmationKind(c)
  if (kind === 'redirect') return `Redirects to: ${c.redirectUrl || c.redirectURL || 'URL not set'}`
  if (kind === 'quiz_recommendation') {
    const n = (c.quizOutcomeRules || []).length
    return `Shows a result by score (${n} outcome ${n === 1 ? 'rule' : 'rules'})`
  }
  return plainText(c.message)
}

export const newQuizRule = (n = 1) => ({ id: `rule_${Date.now().toString(36)}_${n}`, title: `Result ${n}`, minScore: 0, maxScore: 10, description: '' })

/** Quiz defaults (the reference builder quiz_recommendation keys) when switching an action to Quiz Outcome. */
export function withQuizDefaults(c) {
  if (confirmationKind(c) !== 'quiz_recommendation') return c
  return {
    quizHeading: 'Your result',
    quizShowScore: true,
    quizAllowRetake: true,
    ...c,
    quizOutcomeRules: Array.isArray(c.quizOutcomeRules) && c.quizOutcomeRules.length ? c.quizOutcomeRules : [newQuizRule(1)],
  }
}

const URL_RE = /^(https?:\/\/\S+|\/\S*|\{[^{}]+\}\S*)$/i

/** { field: message } for the action being edited; empty when it can be saved. */
export function validateConfirmation(c) {
  const e = {}
  if (!plainText(c && c.name)) e.name = 'Enter a name for this action.'
  const kind = confirmationKind(c)
  if (kind === 'message' && !plainText(c.message)) e.message = 'Enter the message to show after the form is submitted.'
  if (kind === 'redirect') {
    const url = String(c.redirectUrl || '').trim()
    if (!url || url === 'https://' || url === 'http://') e.redirectUrl = 'Enter the URL to redirect to.'
    else if (!URL_RE.test(url)) e.redirectUrl = 'Enter a full URL (https://…), a path on this site (/thank-you/) or a tag.'
  }
  if (kind === 'quiz_recommendation') {
    const rules = Array.isArray(c.quizOutcomeRules) ? c.quizOutcomeRules : []
    if (!rules.length) e.rules = 'Add at least one outcome rule.'
    rules.some((r, i) => {
      const min = Number(r.minScore ?? 0)
      const max = Number(r.maxScore ?? 0)
      if (isNaN(min) || isNaN(max)) e.rules = `Rule ${i + 1}: enter numbers for the score range.`
      else if (min > max) e.rules = `Rule ${i + 1}: the minimum score is higher than the maximum.`
      else if (!plainText(r.title) && !plainText(r.description)) e.rules = `Rule ${i + 1}: enter a title or a message.`
      return Boolean(e.rules)
    })
  }
  return e
}
