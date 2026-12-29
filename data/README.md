# AI 工具 · 数据与文档智能

> BI 指标问答、自然语言查数、文档抽取与解析

**tools.specul.com/data/** · 独立信息项目（非厂商官方榜单）

把表格、数据库与文档变成可查、可解释、可交付的数据结论或结构化字段的产品：BI 指标问答、自然语言查数与分析工作台、文档抽取（OCR/IDP）、给 RAG 用的文档解析。办公套件里的表格 AI 仍归 office；通用聊天助手能查数也仍归 chat，档案只收以「分析/提取」为主轴的产品。

本站共 14 个大类（`coding` / `chat` / `image` / `video` / `audio` / `research` / `office` / `data` / `industry` / `automation` / `framework` / `mcp` / `runner` / `safety`），本 README 描述「数据与文档智能」这一个。

## 这个大类提供什么

- **19 个对象**，按固定 8 个维度记录
- 每个维度都能回溯到官方一手源，附来源类型与核验日期
- **不给总分排名**——缺少跨工具的统一实测，排名会误导
- **「未知」是合法答案**——查不到就写未知并说明原因，不用推测填充

## 收录对象

| 对象 | 形态 | 厂商 | 可信度 | 核验日 |
|---|---|---|---|---|
| [Amazon Textract](./amazon-textract.html) | 厂商云形态 | AWS | partial | 2026-12-19 |
| [Azure AI Document Intelligence](./azure-document-intelligence.html) | 厂商云形态 | Microsoft | partial | 2026-12-19 |
| [Databricks Assistant](./databricks-assistant.html) | 厂商云形态 | Databricks | partial | 2026-12-19 |
| [Docling](./docling.html) | CLI 形态 | IBM Research | partial | 2026-12-19 |
| [Google Document AI](./google-document-ai.html) | 厂商云形态 | Google Cloud | partial | 2026-12-19 |
| [Hex](./hex-magic.html) | 厂商云形态 | Hex | partial | 2026-12-19 |
| [LlamaParse](./llamaparse.html) | 厂商云形态 | LlamaIndex | partial | 2026-12-19 |
| [Looker (with Gemini)](./looker-gemini.html) | 厂商云形态 | Google Cloud | partial | 2026-12-19 |
| [Metabase](./metabase-ai.html) | 厂商云形态 | Metabase | partial | 2026-12-19 |
| [Mindee](./mindee.html) | 厂商云形态 | Mindee | partial | 2026-12-19 |
| [Nanonets](./nanonets.html) | 厂商云形态 | Nanonets | partial | 2026-12-19 |
| [Power BI Copilot](./power-bi-copilot.html) | 厂商云形态 | Microsoft | partial | 2026-12-19 |
| [Reducto](./reducto.html) | 厂商云形态 | Reducto | partial | 2026-12-19 |
| [Rossum](./rossum-ai.html) | 厂商云形态 | Rossum | partial | 2026-12-19 |
| [Sigma](./sigma-ai.html) | 厂商云形态 | Sigma Computing | partial | 2026-12-19 |
| [Snowflake Cortex](./snowflake-cortex.html) | 厂商云形态 | Snowflake | partial | 2026-12-19 |
| [Tableau Pulse](./tableau-pulse.html) | 厂商云形态 | Salesforce | partial | 2026-12-19 |
| [ThoughtSpot](./thoughtspot-ai.html) | 厂商云形态 | ThoughtSpot | partial | 2026-12-19 |
| [Unstructured](./unstructured-ai.html) | 厂商云形态 | Unstructured | partial | 2026-12-19 |

## 状态标记

| 标记 | 含义 |
|---|---|
| `verified` | 八维都有官方依据，且核验日在 90 天内（只讲证据，不讲产品是否活跃） |
| `partial` | 有维度没核清、官方文档打不开，或核验超过 90 天 |
| `stale` | 官方已发生重大变化，本站尚未复核 |

`lifecycle` 单独表示产品状态（`active` / `maintenance` / `archived` / `unknown`），不参与 `confidence` 封顶。一个已归档产品可以有完整的证据；一个每天发版的产品也可能因为官方不披露而只有 `partial`。

当前 19 个对象中，**0 个为 verified**。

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
