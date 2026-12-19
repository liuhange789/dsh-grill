# 方案拷问官 — 写第一行代码前，先被追问 7 个尖锐问题

零配置 · 零密钥 · 只读，只问你的方案，不碰你的文件

- 2 分钟把 3 句话的点子变成带「核心假设 / 未验证项 / 止损线」的加固方案
- 80 题题库覆盖目标、证据、约束、风险、验收 8 个维度，不问空话
- 0–100 可开工度评分：什么时候该动手、什么时候该停，一目了然

DSH ≥ 0.2.0 · 任意模型 · 离线可用 · MIT

## 安装

```bash
dsh plugin --profile web add dsh-grill
```

然后输入：

```text
/grill quick 做一个给跨境卖家的 AI 选品工具
```

## 你会看到

```text
## Grill: 「做一个给跨境卖家的 AI 选品工具」
Readiness 100/100 · Ready · 7 questions · session 3fa9c1d2
1. (goal) Which single decision should change once this exists?
   Why: If no decision changes, nothing was needed.
...
```

回答后用 `grill_finish` 生成一页《Plan Hardening Sheet》：评分、结论（Not ready / Nearly / Ready）、核心假设、未验证项、Kill Criteria、验收标准与下一步。

## 工具与命令

| 工具 | 作用 |
| --- | --- |
| `grill_plan` | 挑出 8 个维度里最薄弱的 7 个逐一追问，创建会话 |
| `grill_answer` | 评估回答（已答 / 含糊 / 未答），更新评分，追问 1–2 题 |
| `grill_finish` | 输出 Plan Hardening Sheet |
| `/grill [quick\|deep\|code\|business] <方案>` | 命令行入口 |

## 说明

题库为离线确定性规则，零依赖、不联网，会话状态只在内存中。

---

如果这些问题帮你避开了一次糟糕的开发，欢迎在 [github.com/liuhange789/dsh-grill](https://github.com/liuhange789/dsh-grill) 点一个 ⭐。

[English](./README.md)