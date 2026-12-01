import React from 'react'
import { Plus, Trash2 } from 'lucide-react'
import { Switch, fieldInputCls, fieldLabelCls } from './SettingsUI'
import { TagTextInput } from './MergeTagPicker'
import { newQuizRule } from './confirmations'

const smallInput = 'w-full px-2.5 py-1.5 bg-white border border-gray-200 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent'

/**
 * Quiz outcome (the reference builder `quiz_recommendation`): the score is the sum of the `points` of the options the visitor
 * picked (computed on the server); the first rule whose min–max range holds the score is shown.
 */
export default function QuizOutcomeEditor({ confirmation, setConfirmation, fields, errors = {} }) {
  const c = confirmation || {}
  const rules = Array.isArray(c.quizOutcomeRules) ? c.quizOutcomeRules : []
  const set = (patch) => setConfirmation((prev) => ({ ...prev, ...patch }))
  const setRule = (i, patch) => setConfirmation((prev) => {
    const list = [...(prev.quizOutcomeRules || [])]
    list[i] = { ...list[i], ...patch }
    return { ...prev, quizOutcomeRules: list }
  })

  return (
    <div className="space-y-5" data-quiz-editor>
      <p className="text-xs text-gray-500 bg-violet-50/60 border border-violet-100 rounded-lg px-3 py-2">
        The score adds up the points of the options the visitor selects (set points on Checkbox, Radio, Dropdown and Image Choice options). The first rule whose score range matches is shown.
      </p>
      <div>
        <label className={fieldLabelCls} htmlFor="wpvfb-quiz-heading">Result Heading</label>
        <TagTextInput id="wpvfb-quiz-heading" value={c.quizHeading || ''} onChange={(v) => set({ quizHeading: v })} fields={fields} className={fieldInputCls} placeholder="Your result" />
      </div>
      <div className="flex flex-wrap gap-6">
        <div className="flex items-center gap-2">
          <Switch size="sm" label="Show score" checked={c.quizShowScore !== false} onChange={(v) => set({ quizShowScore: v })} />
          <span className="text-sm text-gray-700">Show score</span>
        </div>
        <div className="flex items-center gap-2">
          <Switch size="sm" label="Allow retake" checked={c.quizAllowRetake !== false} onChange={(v) => set({ quizAllowRetake: v })} />
          <span className="text-sm text-gray-700">Allow retake</span>
        </div>
        {c.quizAllowRetake !== false && (
          <input
            type="text"
            aria-label="Retake button text"
            value={c.quizRetakeText || ''}
            onChange={(e) => set({ quizRetakeText: e.target.value })}
            placeholder="Retake quiz"
            className={`${smallInput} max-w-[180px]`}
          />
        )}
      </div>

      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium text-gray-800">Outcome Rules ({rules.length})</span>
          <button
            type="button"
            onClick={() => set({ quizOutcomeRules: [...rules, newQuizRule(rules.length + 1)] })}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-gray-900 bg-gray-100 hover:bg-gray-200 border border-gray-200 rounded-lg cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" aria-hidden="true" /> Add Rule
          </button>
        </div>
        {rules.map((r, i) => (
          <div key={r.id || i} className="border border-gray-200 rounded-xl p-4 space-y-3 bg-gray-50/40" data-quiz-rule={i}>
            <div className="grid grid-cols-[1fr_96px_96px_auto] gap-2 items-end">
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">Result Title</label>
                <input type="text" aria-label={`Rule ${i + 1} title`} value={r.title || ''} onChange={(e) => setRule(i, { title: e.target.value })} className={smallInput} />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">Min Score</label>
                <input type="number" aria-label={`Rule ${i + 1} minimum score`} value={r.minScore ?? 0} onChange={(e) => setRule(i, { minScore: e.target.value === '' ? '' : Number(e.target.value) })} className={smallInput} />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">Max Score</label>
                <input type="number" aria-label={`Rule ${i + 1} maximum score`} value={r.maxScore ?? 0} onChange={(e) => setRule(i, { maxScore: e.target.value === '' ? '' : Number(e.target.value) })} className={smallInput} />
              </div>
              <button
                type="button"
                aria-label={`Remove rule ${i + 1}`}
                title="Remove rule"
                onClick={() => set({ quizOutcomeRules: rules.filter((_, j) => j !== i) })}
                className="w-8 h-8 mb-0.5 rounded-lg flex items-center justify-center text-gray-400 hover:text-red-600 hover:bg-red-50 cursor-pointer"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">Message</label>
              <TagTextInput multiline value={r.description || ''} onChange={(v) => setRule(i, { description: v })} fields={fields} allFields aria-label={`Rule ${i + 1} message`} rows={3} className={`${smallInput} h-20`} />
            </div>
            <details className="text-xs text-gray-600">
              <summary className="cursor-pointer select-none font-medium text-gray-700">Recommended product (optional)</summary>
              <div className="grid grid-cols-2 gap-2 mt-2">
                <input type="text" aria-label={`Rule ${i + 1} product name`} placeholder="Product name" value={r.productTitle || ''} onChange={(e) => setRule(i, { productTitle: e.target.value })} className={smallInput} />
                <input type="text" aria-label={`Rule ${i + 1} product price`} placeholder="Price, e.g. $36.00" value={r.productPrice || ''} onChange={(e) => setRule(i, { productPrice: e.target.value })} className={smallInput} />
                <input type="url" aria-label={`Rule ${i + 1} product image`} placeholder="Image URL" value={r.productImage || ''} onChange={(e) => setRule(i, { productImage: e.target.value })} className={smallInput} />
                <input type="url" aria-label={`Rule ${i + 1} product link`} placeholder="Product page URL" value={r.productUrl || ''} onChange={(e) => setRule(i, { productUrl: e.target.value })} className={smallInput} />
                <input type="text" aria-label={`Rule ${i + 1} button text`} placeholder="Button text" value={r.buttonText || ''} onChange={(e) => setRule(i, { buttonText: e.target.value })} className={`${smallInput} col-span-2`} />
              </div>
            </details>
          </div>
        ))}
        {errors.rules && <p className="text-xs text-red-600 mt-1" data-validation-error="rules">{errors.rules}</p>}
      </div>

      <div>
        <label className={fieldLabelCls}>Message when no rule matches</label>
        <TagTextInput multiline value={c.message || ''} onChange={(v) => set({ message: v })} fields={fields} allFields aria-label="Message when no rule matches" rows={2} className={`${fieldInputCls} h-20`} placeholder="Thanks for taking the quiz!" />
      </div>
    </div>
  )
}
