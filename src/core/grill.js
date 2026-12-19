import { randomBytes } from 'node:crypto'
import { DIMENSIONS, QUESTIONS, questionsOf } from './questions.js'

const VAGUE_MARKERS = [
  'maybe', 'probably', 'somehow', 'more users', 'some users', 'a lot', 'lots of', 'soon', 'later', 'not sure', "don't know", 'no idea',
  '大概', '可能', '差不多', '以后', '回头', '不知道', '不确定', '很多', '一些', '再想', '看情况',
]

export const SCORE_PER_DIM = 100 / 8
export const MODES = ['quick', 'deep', 'code', 'business']

export function detect(plan, dimId) {
  const text = String(plan ?? '').toLowerCase()
  const dim = DIMENSIONS.find((d) => d.id === dimId)
  if (!dim) return 0
  return dim.keywords.reduce((n, kw) => (text.includes(kw.toLowerCase()) ? n + 1 : n), 0)
}

export function classifyAnswer(answer) {
  const text = String(answer ?? '').trim()
  if (!text) return 'missing'
  const lower = text.toLowerCase()
  if (text.length < 25) return 'vague'
  if (VAGUE_MARKERS.some((m) => lower.includes(m))) return 'vague'
  return 'covered'
}

export function readinessOf(dims) {
  const score = dims.reduce((sum, d) => sum + (d.state === 'covered' ? SCORE_PER_DIM : d.state === 'vague' ? SCORE_PER_DIM / 2 : 0), 0)
  const rounded = Math.round(score)
  const verdict = rounded >= 70 ? 'Ready' : rounded >= 40 ? 'Nearly' : 'Not ready'
  return { score: rounded, verdict }
}

export function pickQuestions(plan, mode = 'quick', limit = 7) {
  const dims = DIMENSIONS.map((d) => ({
    id: d.id,
    label: d.label,
    hits: detect(plan, d.id),
    state: detect(plan, d.id) > 0 ? 'vague' : 'missing',
    answer: '',
  }))
  const ranked = [...dims].sort((a, b) => a.hits - b.hits || DIMENSIONS.findIndex((d) => d.id === a.id) - DIMENSIONS.findIndex((d) => d.id === b.id))
  const chosen = ranked.slice(0, limit).map((d) => d.id)
  const questions = chosen.map((dimId, i) => {
    const bank = questionsOf(dimId)
    const item = bank[(mode === 'deep' ? 2 : mode === 'code' ? 1 : 0) % bank.length]
    return { n: i + 1, dim: dimId, text: item.text, why: item.why, answer: '' }
  })
  return { dims, questions }
}

export function grillPlan(plan, options = {}) {
  const text = String(plan ?? '').trim()
  if (!text) throw new Error('Paste your plan or idea after /grill. Example: /grill quick Build a tool that does X for Y.')
  const mode = MODES.includes(options.mode) ? options.mode : 'quick'
  const { dims, questions } = pickQuestions(text, mode)
  const title = text.split(/[.。\n]/)[0].slice(0, 60)
  const session = {
    id: randomBytes(4).toString('hex'),
    title,
    plan: text,
    mode,
    dims,
    questions,
    round: 1,
    followups: [],
    createdAt: new Date().toISOString(),
  }
  return { session, markdown: renderQuestions(session) }
}

export function renderQuestions(session) {
  const { score, verdict } = readinessOf(session.dims)
  const lines = []
  lines.push(`## Grill: 「${session.title}」`)
  lines.push(`Readiness ${score}/100 · ${verdict} · ${session.questions.length} questions · session ${session.id}`)
  for (const q of session.questions) lines.push(`${q.n}. (${q.dim}) ${q.text}\n   Why: ${q.why}`)
  lines.push('')
  lines.push(`Next: reply with numbered answers → call grill_answer with session_id "${session.id}".`)
  return lines.join('\n')
}

export function grillAnswer(session, answers) {
  if (!session) throw new Error('Unknown session_id. Start with grill_plan first.')
  const list = Array.isArray(answers)
    ? answers.map((a) => (typeof a === 'string' ? a : a?.a ?? a?.answer ?? ''))
    : String(answers ?? '').split(/\n+/).map((l) => l.replace(/^\s*\d+[.)、:：]?\s*/, '').trim()).filter(Boolean)

  const open = session.followups.length ? session.followups : session.questions
  const targets = open.filter((q) => !q.answer)
  list.forEach((answer, i) => {
    const q = targets[i]
    if (!q) return
    q.answer = String(answer ?? '').trim()
    const state = classifyAnswer(q.answer)
    const dim = session.dims.find((d) => d.id === q.dim)
    if (dim) {
      const order = { missing: 0, vague: 1, covered: 2 }
      if (order[state] > order[dim.state]) dim.state = state
      dim.answer = q.answer
    }
  })

  const { score, verdict } = readinessOf(session.dims)
  const dimById = (id) => session.dims.find((d) => d.id === id)
  const rows = targets
    .filter((q) => q.answer !== undefined)
    .map((q) => {
      const state = classifyAnswer(q.answer)
      return `- Q${q.n} (${q.dim}): ${state}`
    })

  session.followups = []
  if (session.round < 3) {
    const weak = session.questions.filter((q) => dimById(q.dim)?.state !== 'covered').slice(0, 2)
    const existing = new Set(session.questions.map((q) => q.text))
    for (const q of weak) {
      const bank = questionsOf(q.dim)
      const next = bank.find((item) => !existing.has(item.text))
      if (next) session.followups.push({ n: session.questions.length + session.followups.length + 1, dim: q.dim, text: next.text, why: next.why, answer: '' })
    }
    if (session.followups.length) session.round += 1
  }

  const lines = [`## Answers received — Readiness ${score}/100 · ${verdict}`, ...rows]
  if (session.followups.length) {
    lines.push('', 'Still weak — answer these follow-ups next:')
    for (const q of session.followups) lines.push(`${q.n}. (${q.dim}) ${q.text}\n   Why: ${q.why}`)
    lines.push(`Next: call grill_answer again with session_id "${session.id}".`)
  } else {
    lines.push('', `Next: call grill_finish with session_id "${session.id}" for the Plan Hardening Sheet.`)
  }
  return { markdown: lines.join('\n'), score, verdict }
}

export function grillFinish(session) {
  if (!session) throw new Error('Unknown session_id. Start with grill_plan first.')
  const { score, verdict } = readinessOf(session.dims)
  const dim = (id) => session.dims.find((d) => d.id === id)
  const missing = session.dims.filter((d) => d.state !== 'covered').map((d) => d.id)
  const owe = missing.slice(0, 3)
  const assumptions = []
  for (const q of session.questions) {
    if (q.answer) assumptions.push(`${q.dim}: ${q.answer.slice(0, 140)}`)
  }
  const lines = [
    '## Plan Hardening Sheet',
    `- Idea: ${session.title}`,
    `- Readiness: ${score}/100 · ${verdict}`,
    '- Core assumptions:',
    ...(assumptions.length ? assumptions.map((a) => `  - ${a}`) : ['  - (none answered yet)']),
    '- Unverified:',
    ...(missing.length ? missing.map((m) => `  - ${m} — ${dim(m).state}`) : ['  - none']),
    '- Kill Criteria (stop if any is true):',
    '  - No paying user or concrete commitment within 30 days',
    '  - Cost per month exceeds the number you can absorb',
    '  - The assumption you named as load-bearing is proven false',
    '- Acceptance: a measurable number in 30 days, checked without new tooling',
    '- Next Step: answer the open items, then build the smallest 2-day slice',
  ]
  if (owe.length) lines.push(`- Still owe ${owe.length} answers: ${owe.join(', ')}`)
  lines.push('')
  lines.push('If these questions saved you a bad build, a ⭐ on github.com/liuhange789/dsh-grill helps others find it.')
  return { markdown: lines.join('\n'), score, verdict }
}

export { DIMENSIONS, QUESTIONS }