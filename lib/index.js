import { createLogger, registerCommand, registerTool } from './kit/host.js'
import { MODES, grillAnswer, grillFinish, grillPlan } from './core/grill.js'

export const name = 'dsh-grill'
export const inject = ['tools', 'commands']

export function apply(ctx) {
  const log = createLogger(ctx, name)
  const sessions = new Map()
  const disposers = []

  disposers.push(
    registerTool(ctx, {
      name: 'grill_plan',
      description:
        'Interrogate a plan or idea with 7 sharp questions before any code is written. Read-only: picks the weakest 7 of 8 dimensions (goal, user, constraints, evidence, alternatives, risk, cost, acceptance), returns a readiness score and opens a session for grill_answer / grill_finish.',
      parameters: {
        type: 'object',
        additionalProperties: false,
        properties: {
          plan: { type: 'string', description: 'The plan, idea or design text to interrogate' },
          mode: { type: 'string', enum: MODES, description: 'Question style: quick (default), deep, code or business' },
        },
        required: ['plan'],
      },
      async execute(args) {
        const { session, markdown } = grillPlan(args.plan, { mode: args.mode })
        sessions.set(session.id, session)
        log.info(`grill_plan session ${session.id} (${session.questions.length} questions)`)
        return markdown
      },
    }),
  )

  disposers.push(
    registerTool(ctx, {
      name: 'grill_answer',
      description:
        'Submit answers to an open grill session. Grades each answer as covered, vague or missing, updates the 0-100 readiness score and returns up to 2 follow-up questions for the weakest points.',
      parameters: {
        type: 'object',
        additionalProperties: false,
        properties: {
          session_id: { type: 'string', description: 'Session id printed by grill_plan' },
          answers: { type: 'string', description: 'Numbered answers separated by new lines (1. ... 2. ...)' },
        },
        required: ['session_id', 'answers'],
      },
      async execute(args) {
        const session = sessions.get(String(args.session_id ?? ''))
        const result = grillAnswer(session, args.answers)
        if (session) sessions.set(session.id, session)
        return result.markdown
      },
    }),
  )

  disposers.push(
    registerTool(ctx, {
      name: 'grill_finish',
      description:
        'Close a grill session and return the one-page Plan Hardening Sheet: readiness score, verdict, core assumptions, unverified items, kill criteria, acceptance and next step.',
      parameters: {
        type: 'object',
        additionalProperties: false,
        properties: {
          session_id: { type: 'string', description: 'Session id printed by grill_plan' },
        },
        required: ['session_id'],
      },
      async execute(args) {
        const session = sessions.get(String(args.session_id ?? ''))
        return grillFinish(session).markdown
      },
    }),
  )

  disposers.push(
    registerCommand(ctx, {
      name: 'grill',
      description: 'Question a plan before building: /grill [quick|deep|code|business] <your plan or idea>',
      input: '[quick|deep|code|business] <plan or idea>',
      handler: async (raw) => {
        const text = String(raw ?? '').trim()
        if (!text) return 'Paste your plan or idea after /grill. Example: /grill quick Build a tool that helps X do Y.'
        const [first, ...rest] = text.split(/\s+/)
        const mode = MODES.includes(first) ? first : 'quick'
        const plan = MODES.includes(first) ? rest.join(' ') : text
        const { session, markdown } = grillPlan(plan, { mode })
        sessions.set(session.id, session)
        return markdown
      },
    }),
  )

  return () => {
    for (const dispose of disposers) {
      try {
        dispose?.()
      } catch {
        // best effort
      }
    }
    sessions.clear()
  }
}