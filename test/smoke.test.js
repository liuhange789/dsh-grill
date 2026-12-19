import test from 'node:test'
import assert from 'node:assert/strict'
import { apply, name, inject } from '../src/index.js'
import { DIMENSIONS, QUESTIONS, detect, grillAnswer, grillFinish, grillPlan, readinessOf } from '../src/core/grill.js'
import { questionCount } from '../src/core/questions.js'

function mockCtx() {
  const commands = new Map()
  const tools = new Map()
  return {
    commands,
    tools,
    log() {},
    commandsApi: { register(d) { commands.set(d.name, d); return () => commands.delete(d.name) } },
    toolsApi: { register(d) { tools.set(d.name, d); return () => tools.delete(d.name) } },
  }
}

test('plugin contract: 3 tools + 1 command, 80-question bank', async () => {
  assert.equal(name, 'dsh-grill')
  assert.deepEqual([...inject], ['tools', 'commands'])
  assert.equal(questionCount(), 80)
  assert.equal(DIMENSIONS.length, 8)
  assert.equal(Object.values(QUESTIONS).flat().length, 80)

  const state = mockCtx()
  const dispose = apply({ ...state, commands: state.commandsApi, tools: state.toolsApi })
  assert.deepEqual([...state.tools.keys()].sort(), ['grill_answer', 'grill_finish', 'grill_plan'])
  assert.ok(state.commands.has('grill'))
  dispose()
  assert.equal(state.tools.size, 0)
  assert.equal(state.commands.size, 0)
})

test('grill_plan returns 7 questions, each with a Why, first screen <= 30 lines', () => {
  const { session, markdown } = grillPlan('做一个给跨境卖家的 AI 选品工具，帮我写个方案')
  assert.equal(session.questions.length, 7)
  assert.equal(new Set(session.questions.map((q) => q.dim)).size, 7)
  assert.equal((markdown.match(/Why:/g) ?? []).length, 7)
  assert.ok(markdown.split('\n').length <= 30)
  assert.ok(detect('做一个给跨境卖家的 AI 选品工具', 'user') > 0)
})

test('empty plan is rejected with a friendly message', () => {
  assert.throws(() => grillPlan('   '), /Paste your plan or idea after \/grill/)
})

test('7 serious answers reach Readiness >= 70 and Ready, sheet has Kill Criteria and Next Step', () => {
  const answers = {
    goal: 'Decide whether to cut inventory by 30 percent for the cross-border seller segment this quarter.',
    user: 'Mia Zhang, a Guangzhou seller doing 200 orders per month on Ozon, already pays 300 yuan a month for a data tool.',
    constraints: 'Two weeks deadline, budget 3000 yuan, no warehouse access, only public listing data is allowed.',
    evidence: 'Interviewed 12 sellers last week; 4 already paid for a similar subscription and showed me their invoices.',
    alternatives: 'Today they use a spreadsheet and manual browsing; competitor A covers price tracking but not selection advice.',
    risk: 'Most likely failure is sellers try once and never return; kill criteria is fewer than 10 returning users in 30 days.',
    cost: 'Build cost is about 40 hours and 0 yuan; monthly server cost is under 100 yuan, price is 39 yuan a month per seller.',
    acceptance: 'Success metric is 20 paying sellers and 40 percent week-two retention measured by the built-in dashboard within 30 days.',
  }
  let state = grillPlan('Build an AI selection tool for cross-border sellers')
  let round = 0
  while (state.session.followups.length || round === 0) {
    const targets = state.session.followups.length ? state.session.followups : state.session.questions
    const text = targets.map((q) => answers[q.dim]).join('\n')
    state = { ...state, ...grillAnswer(state.session, text) }
    round += 1
    if (round > 5) break
  }
  const sheet = grillFinish(state.session)
  assert.ok(sheet.score >= 70, `score was ${sheet.score}`)
  assert.equal(sheet.verdict, 'Ready')
  assert.match(sheet.markdown, /Kill Criteria/)
  assert.match(sheet.markdown, /Next Step/)
  assert.match(sheet.markdown, /github\.com\/liuhange789\/dsh-grill/)
})

test('vague answers stay vague and do not reach Ready', () => {
  const { session, markdown } = grillPlan('Build a tool')
  assert.ok(session.dims.every((d) => d.state !== 'covered'))
  const r = grillAnswer(session, 'maybe later\nnot sure\n不知道')
  assert.match(r.markdown, /vague/)
  assert.ok(r.score < 70)
  assert.equal(readinessOf(session.dims).verdict, 'Not ready')
})

test('tools work through the host adapter', async () => {
  const state = mockCtx()
  const dispose = apply({ ...state, commands: state.commandsApi, tools: state.toolsApi })
  const plan = await state.tools.get('grill_plan').execute({ plan: '做一个给跨境卖家的 AI 选品工具，帮我写个方案' }, {})
  const id = /session ([0-9a-f]+)/.exec(plan)[1]
  const ans = await state.tools.get('grill_answer').execute({ session_id: id, answers: '1. concrete answer with enough words to count as covered\n2. another concrete answer that is long enough' }, {})
  assert.match(ans, /Readiness/)
  const sheet = await state.tools.get('grill_finish').execute({ session_id: id }, {})
  assert.match(sheet, /Plan Hardening Sheet/)
  const viaCmd = await state.commands.get('grill').handler({ rawInput: 'quick Build a small tool for designers' })
  assert.equal(viaCmd.kind, 'success')
  assert.match(viaCmd.text, /Readiness/)
  dispose()
})