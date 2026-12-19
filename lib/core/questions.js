/**
 * Offline question bank for dsh-grill.
 * 8 dimensions x 10 questions = 80. Each entry: [question, why it is asked].
 * The plugin never calls a model: it selects from this bank deterministically.
 */

export const DIMENSIONS = [
  { id: 'goal', label: 'Goal', keywords: ['goal', 'target', 'aim', 'build', 'make', 'tool', 'app', 'saas', 'platform', '工具', '做', '目标', '产品', '平台', '系统'] },
  { id: 'user', label: 'User', keywords: ['user', 'customer', 'buyer', 'seller', 'client', 'audience', '用户', '客户', '卖家', '买家', '人群', '商家'] },
  { id: 'constraints', label: 'Constraints', keywords: ['constraint', 'budget', 'deadline', 'limit', 'must', 'only', '约束', '预算', '期限', '限制', '只能', '必须'] },
  { id: 'evidence', label: 'Evidence', keywords: ['evidence', 'data', 'proof', 'validated', 'interview', 'survey', 'pilot', '证据', '数据', '验证', '调研', '访谈', '试点'] },
  { id: 'alternatives', label: 'Alternatives', keywords: ['alternative', 'instead', 'competitor', 'replace', 'manual', 'excel', '替代', '竞品', '对手', '现在', '手动', '表格'] },
  { id: 'risk', label: 'Risk', keywords: ['risk', 'failure', 'fail', 'downside', 'kill', '风险', '失败', '止损', '最坏', '坑'] },
  { id: 'cost', label: 'Cost', keywords: ['cost', 'price', 'pricing', 'time', 'effort', 'pay', '成本', '价格', '收费', '付费', '工时', '多少钱'] },
  { id: 'acceptance', label: 'Acceptance', keywords: ['accept', 'success', 'metric', 'kpi', 'measure', 'done', '验收', '指标', '成功标准', '衡量', '上线', '转化'] },
]

export const QUESTIONS = {
  goal: [
    ['Which single decision should change once this exists?', 'If no decision changes, nothing was needed.'],
    ['What happens today without it, and how painful is that?', 'Pain defines urgency; urgency defines demand.'],
    ['Can you state the outcome in one sentence with a number in it?', 'A number makes the goal testable.'],
    ['Is this a must-have for one group or a nice-to-have for many?', 'Nice-to-have for many dies; must-have for one sells.'],
    ['What are you explicitly NOT building in v1?', 'Scope you do not cut will cut the deadline.'],
    ['How will you know in 30 days whether this worked?', 'Short feedback loops beat long roadmaps.'],
    ['What is the one thing this product must do better than anything else?', 'Focus is the only moat a small team has.'],
    ['If you had to ship in 2 days, what would you keep?', 'The answer is your real v1.'],
    ['Whose problem is this — yours or someone who will pay?', 'Founder pain is not market pain.'],
    ['What would make you say "we built the wrong thing"?', 'Name the failure before it happens.'],
  ],
  user: [
    ['Name one specific person who has this problem today.', 'A named user beats a persona chart.'],
    ['Where do these users already spend time or money on this?', 'Existing spend proves willingness to pay.'],
    ['What do they use instead right now, and what does it cost them?', 'The real competitor is usually a spreadsheet or nothing.'],
    ['How will the first 20 users find you?', 'If you cannot answer this, distribution is the risk.'],
    ['What do they type into a search box when they have this problem?', 'Search language is the cheapest demand signal.'],
    ['Are they the buyer, the user, or both?', 'Users and buyers have different pain.'],
    ['What would make them switch from their current habit?', 'Habit is the strongest competitor.'],
    ['Which user segment is easiest to reach in the next 7 days?', 'Start where you already have access.'],
    ['What do they complain about in reviews, forums or group chats?', 'Complaints are free requirements.'],
    ['Who would tell you "I would not use this"? And why?', 'The objection is the roadmap.'],
  ],
  constraints: [
    ['What is the hard deadline, and what happens if you miss it?', 'Deadlines without consequences slip.'],
    ['What is the budget in money and hours for the next 2 weeks?', 'Unbounded plans never finish.'],
    ['What can you NOT do — legal, technical or contractual limits?', 'Hidden constraints surface late and expensively.'],
    ['Which existing systems must this work with?', 'Integration limits shape architecture.'],
    ['What skills does the team lack today?', 'Skill gaps become hidden costs.'],
    ['What data do you have access to, and what do you not?', 'Data availability decides feasibility.'],
    ['Which constraint would you relax first if forced?', 'Knowing the trade-off order prevents paralysis.'],
    ['What must be true before you can start building?', 'Preconditions are often the real blocker.'],
    ['What is fixed by your own past decisions?', 'Sunk constraints rarely get revisited.'],
    ['What will you refuse to do even if asked?', 'Boundaries keep scope honest.'],
  ],
  evidence: [
    ['What is the strongest evidence someone wants this?', 'Opinions are not evidence.'],
    ['Have you seen anyone pay for this — directly or indirectly?', 'Payment is the strongest signal.'],
    ['How many people have you talked to, and what exactly did they say?', 'Count and quote.'],
    ['Which assumption, if false, kills the whole plan?', 'Find the load-bearing assumption.'],
    ['What would a skeptic say is wrong with your evidence?', 'Steelman the objection first.'],
    ['Is your evidence from this audience or from people like you?', 'Founder bias is the most common trap.'],
    ['What number would change your mind?', 'Decide the falsifier now.'],
    ['Is the evidence about the problem or about the solution?', 'People agree on problems, not solutions.'],
    ['How fresh is your evidence?', 'A 2-year-old survey is history, not data.'],
    ['What is the cheapest test that could prove this in a week?', 'Tests beat debates.'],
  ],
  alternatives: [
    ['What will people do if you never ship this?', 'The do-nothing alternative sets your bar.'],
    ['Which existing tools or competitors cover part of this?', 'You must beat something.'],
    ['Why are you the right person to build it?', 'Advantage explains why you win.'],
    ['Could a spreadsheet or manual process solve 80% of it?', 'If yes, you need the remaining 20% to be special.'],
    ['What can you reuse instead of building from scratch?', 'Reuse buys speed.'],
    ['Is there a simpler reverse direction to test first?', 'Invert the idea before committing.'],
    ['If a competitor copied you tomorrow, what would stop them?', 'Speed, data, community or nothing.'],
    ['What would you do with the same time and money instead?', 'Opportunity cost is the real price.'],
    ['Is this a feature of something bigger rather than a product?', 'Many ideas are features.'],
    ['Could you ship a 10x smaller version that is still useful?', 'Smallest useful slice wins.'],
  ],
  risk: [
    ['What is the single most likely way this fails?', 'Name the top risk.'],
    ['What is the worst realistic downside, and can you absorb it?', 'Know the floor before you jump.'],
    ['What are your kill criteria — what signal means stop?', 'Write the stop rule before you start.'],
    ['Which dependency is outside your control?', 'External dependencies are failure points.'],
    ['What breaks if a key person is unavailable for 2 weeks?', 'Bus factor is a risk.'],
    ['What will you do if users sign up but never come back?', 'Retention is where most products die.'],
    ['Where could cost grow faster than revenue?', 'Unit economics kill quietly.'],
    ['What regulatory or legal issue could block launch?', 'Compliance delays are common and costly.'],
    ['What is the most embarrassing thing that could leak publicly?', 'Reputation risk deserves a plan.'],
    ['What is the smallest rollback if things go wrong?', 'Design for reversibility.'],
  ],
  cost: [
    ['What will it cost to build v1 in hours and money?', 'A cost estimate is a decision input.'],
    ['What does it cost to run every month after launch?', 'Ongoing cost is usually forgotten.'],
    ['Who pays you, how much, and how often?', 'Even free tools need a model.'],
    ['What is the cost of one new customer or user?', 'CAC decides whether growth is affordable.'],
    ['How many hours per week can you personally invest?', 'Time is the most constrained budget.'],
    ['What is the cost of waiting 3 months?', 'Delay has a price too.'],
    ['What will you stop doing to free up time for this?', 'Adding without subtracting fails.'],
    ['What is the cost of the worst-case failure?', 'Bound your downside.'],
    ['Which costs are fixed and which scale with usage?', 'Fixed costs feel safe until they are not.'],
    ['What is the break-even number?', 'Know the target before you start.'],
  ],
  acceptance: [
    ['What number proves this worked in the first 30 days?', 'Pick one metric.'],
    ['How will you measure it without extra tooling?', 'If it cannot be measured cheaply, it will not be.'],
    ['What is the smallest deliverable you can show someone?', 'Demos drive feedback.'],
    ['Who will sign off that it is done?', 'Acceptance needs an owner.'],
    ['What is the definition of done for v1?', 'Done must be checkable.'],
    ['What will you do on day 1 after launch?', 'Launch without a next step stalls.'],
    ['How many users is enough to call it validated?', 'Set a threshold.'],
    ['What will you do if you hit the target? What if you miss?', 'Decide both branches in advance.'],
    ['What is the one screenshot that proves it works?', 'If you cannot picture it, it is not defined.'],
    ['What happens to this work if you abandon it next month?', 'Know the exit.'],
  ],
}

export function questionCount() {
  return DIMENSIONS.reduce((sum, dim) => sum + (QUESTIONS[dim.id]?.length ?? 0), 0)
}

export function questionsOf(dimId) {
  return (QUESTIONS[dimId] ?? []).map(([text, why], index) => ({
    id: `${dimId}-${index + 1}`,
    dim: dimId,
    text,
    why,
    followup: `Give me a concrete detail for: ${text.charAt(0).toLowerCase()}${text.slice(1)}`,
    kills: `If you cannot answer this, stop and fix it before building.`,
  }))
}