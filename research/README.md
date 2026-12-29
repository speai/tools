# AI 工具 · AI 搜索与研究

> AI 搜索、学术检索与研究工作台

**tools.specul.com/research/** · 独立信息项目（非厂商官方榜单）

联网搜索问答、学术检索、AI 笔记/研究工作台——「帮你找答案、读文献、整理笔记」的产品。各家「深度研究」模式不单独立档（对象归 chat 档案的 capabilities 维）；纯检索 API 基础设施归 nav。

本站共 14 个大类（`coding` / `chat` / `image` / `video` / `audio` / `research` / `office` / `data` / `industry` / `automation` / `framework` / `mcp` / `runner` / `safety`），本 README 描述「AI 搜索与研究」这一个。

## 这个大类提供什么

- **17 个对象**，按固定 8 个维度记录
- 每个维度都能回溯到官方一手源，附来源类型与核验日期
- **不给总分排名**——缺少跨工具的统一实测，排名会误导
- **「未知」是合法答案**——查不到就写未知并说明原因，不用推测填充

## 收录对象

| 对象 | 形态 | 厂商 | 可信度 | 核验日 |
|---|---|---|---|---|
| [Andi Search](./andi.html) | 网页服务 | Andi | verified | 2026-11-21 |
| [Connected Papers](./connected-papers.html) | 网页服务 | Connected Papers | partial | 2026-12-19 |
| [Consensus](./consensus.html) | 网页服务 | Consensus | verified | 2026-11-21 |
| [Devv](./devv.html) | 网页服务 | Devv AI | verified | 2026-10-22 |
| [Elicit](./elicit.html) | 网页服务 | Elicit | verified | 2026-10-22 |
| [FutureHouse](./futurehouse.html) | 网页服务 | FutureHouse | partial | 2026-12-19 |
| [Genspark](./genspark.html) | 网页服务 | Genspark | verified | 2026-11-21 |
| [Kagi](./kagi.html) | 网页服务 | Kagi | verified | 2026-11-21 |
| [秘塔 AI 搜索](./metaso.html) | 网页服务 | 秘塔科技（上海秘塔网络科技） | verified | 2026-10-22 |
| [NotebookLM](./notebooklm.html) | 网页服务 | Google | verified | 2026-11-04 |
| [Perplexity](./perplexity.html) | 网页服务 | Perplexity AI | verified | 2026-10-22 |
| [ResearchRabbit](./research-rabbit.html) | 网页服务 | ResearchRabbit | partial | 2026-12-19 |
| [SciSpace](./scispace.html) | 网页服务 | SciSpace | partial | 2026-12-19 |
| [Semantic Scholar](./semantic-scholar.html) | 网页服务 | Allen Institute for AI | partial | 2026-12-19 |
| [天工 AI 搜索](./tiangong.html) | 网页服务 | 昆仑万维 | verified | 2026-10-22 |
| [Undermind](./undermind.html) | 网页服务 | Undermind | partial | 2026-12-19 |
| [You.com](./you-com.html) | 网页服务 | You.com | verified | 2026-11-21 |

## 状态标记

| 标记 | 含义 |
|---|---|
| `verified` | 八维都有官方依据，且核验日在 90 天内（只讲证据，不讲产品是否活跃） |
| `partial` | 有维度没核清、官方文档打不开，或核验超过 90 天 |
| `stale` | 官方已发生重大变化，本站尚未复核 |

`lifecycle` 单独表示产品状态（`active` / `maintenance` / `archived` / `unknown`），不参与 `confidence` 封顶。一个已归档产品可以有完整的证据；一个每天发版的产品也可能因为官方不披露而只有 `partial`。

当前 17 个对象中，**11 个为 verified**。

## 数据来源

全部数据来自 **[speculcom/ai-handbook](https://github.com/speculcom/ai-handbook)**（CC BY 4.0），
由 `tools/sites/build.mjs` 从该仓库的 Markdown + frontmatter 构建，本仓库只存产物。

发现错误或有新证据，欢迎去数据仓库提 Issue 或 PR。

## 站内大类

| 大类 | 主题 | 对象数 |
|---|---|---|
| [AI 编程](/coding/) | 装在编辑器、终端，或厂商云里 | 42 |
| [AI 对话助手](/chat/) | 通用对话产品，含国产 | 23 |
| [AI 图像创作](/image/) | 文生图与图像工作台 | 15 |
| [AI 视频创作](/video/) | 文生视频与数字人 | 14 |
| [AI 音频与语音](/audio/) | 音乐生成、语音合成与转写 | 19 |
| [AI 搜索与研究](/research/) | AI 搜索、学术检索与研究工作台 | 17 |
| [办公与写作](/office/) | 文档、表格、演示、会议、翻译与邮件 | 20 |
| [数据与文档智能](/data/) | BI 指标问答、自然语言查数、文档抽取与解析 | 19 |
| [行业 AI 工作流](/industry/) | 客服、销售 / CRM、营销与 ERP 里自带的 AI 助手 | 20 |
| [AI 自动化与工作流](/automation/) | 可视化搭 AI 工作流与 agent | 24 |
| [框架与运行时](/framework/) | 运行时、编排框架、SDK、机器人软件栈 | 44 |
| [MCP 工具](/mcp/) | 缺什么，装什么 —— 给 agent 装的 MCP 工具 | 33 |
| [本地模型运行器](/runner/) | 在自己机器上跑开源模型 | 21 |
| [AI 安全与评测](/safety/) | 拦得住、测得出、追得回 | 26 |

---

© 2026 Specul · 投机 · 推演
