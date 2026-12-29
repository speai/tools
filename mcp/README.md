# AI 工具 · MCP 工具

> 缺什么，装什么 —— 给 agent 装的 MCP 工具

**tools.specul.com/mcp/** · 独立信息项目（非厂商官方榜单）

MCP server 的权限范围、传输方式与输出可用性。收录标准：已发布为可安装的 MCP server、有官方仓库或文档可回溯、近 30 天有实质更新。这里是能力缺口查表，不是选型对比。

本站共 14 个大类（`coding` / `chat` / `image` / `video` / `audio` / `research` / `office` / `data` / `industry` / `automation` / `framework` / `mcp` / `runner` / `safety`），本 README 描述「MCP 工具」这一个。

## 这个大类提供什么

- **33 个对象**，按固定 11 个维度记录（8 个通用维度 + 3 个 MCP 特有维度）
- 每个维度都能回溯到官方一手源，附来源类型与核验日期
- **不给总分排名**——缺少跨工具的统一实测，排名会误导
- **「未知」是合法答案**——查不到就写未知并说明原因，不用推测填充

## 收录对象

| 对象 | 形态 | 厂商 | 可信度 | 核验日 |
|---|---|---|---|---|
| [1Password Environments MCP Server](./1password-mcp.html) | MCP | 1Password | verified | 2026-10-31 |
| [Atlassian Remote MCP Server（Jira/Confluence）](./atlassian-mcp.html) | MCP | Atlassian | verified | 2026-11-21 |
| [Brave Search MCP Server](./brave-search-mcp.html) | MCP | Brave | verified | 2026-10-30 |
| [Browserbase MCP Server](./browserbase-mcp.html) | MCP | Browserbase | verified | 2026-10-31 |
| [Chrome DevTools MCP](./chrome-devtools-mcp.html) | MCP | Google（Chrome DevTools 团队） | verified | 2026-10-30 |
| [Cloudflare MCP Server](./cloudflare-mcp.html) | MCP | Cloudflare | verified | 2026-10-30 |
| [Context7](./context7.html) | MCP | Upstash | verified | 2026-10-23 |
| [Datadog MCP Server](./datadog-mcp.html) | MCP | Datadog | verified | 2026-10-23 |
| [Everything MCP Server](./everything.html) | MCP | Model Context Protocol | verified | 2026-10-23 |
| [Exa MCP Server](./exa-mcp.html) | MCP | Exa | verified | 2026-10-23 |
| [Fetch MCP Server](./fetch.html) | MCP | Model Context Protocol | verified | 2026-10-23 |
| [Figma MCP Server](./figma-mcp.html) | MCP | Figma | verified | 2026-10-30 |
| [Filesystem MCP Server](./filesystem.html) | MCP | Model Context Protocol | verified | 2026-10-23 |
| [Firecrawl MCP Server](./firecrawl-mcp.html) | MCP | Firecrawl | verified | 2026-10-23 |
| [Git MCP Server](./git.html) | MCP | Model Context Protocol | verified | 2026-10-23 |
| [GitHub MCP Server](./github-mcp.html) | MCP | GitHub | verified | 2026-10-23 |
| [Grafana MCP Server](./grafana-mcp.html) | MCP | Grafana Labs | verified | 2026-10-23 |
| [Intercom MCP Server](./intercom-mcp.html) | MCP | Intercom | verified | 2026-10-31 |
| [Linear MCP](./linear-mcp.html) | MCP | Linear | verified | 2026-10-30 |
| [Knowledge Graph Memory Server](./memory.html) | MCP | Model Context Protocol | verified | 2026-10-23 |
| [MongoDB MCP Server](./mongodb-mcp.html) | MCP | MongoDB | verified | 2026-10-30 |
| [Neon MCP Server](./neon-mcp.html) | MCP | Neon | verified | 2026-10-30 |
| [Notion MCP](./notion-mcp.html) | MCP | Notion | verified | 2026-10-30 |
| [Playwright MCP Server](./playwright.html) | MCP | Microsoft | verified | 2026-10-23 |
| [Sentry MCP / Toolkit](./sentry-mcp.html) | MCP | Sentry | verified | 2026-10-30 |
| [Sequential Thinking MCP Server](./sequential-thinking.html) | MCP | Model Context Protocol | verified | 2026-10-23 |
| [Serena](./serena.html) | MCP | oraios | verified | 2026-12-06 |
| [Shopify Dev MCP Server](./shopify-mcp.html) | MCP | Shopify | verified | 2026-10-31 |
| [Slack MCP Server](./slack-mcp.html) | MCP | Slack（Salesforce） | verified | 2026-10-30 |
| [Stripe Agent Toolkit / MCP](./stripe-mcp.html) | MCP | Stripe | verified | 2026-10-30 |
| [Supabase MCP](./supabase-mcp.html) | MCP | Supabase | verified | 2026-10-30 |
| [Time MCP Server](./time.html) | MCP | Model Context Protocol | verified | 2026-10-23 |
| [Zapier MCP](./zapier-mcp.html) | MCP | Zapier | verified | 2026-10-30 |

## 状态标记

| 标记 | 含义 |
|---|---|
| `verified` | 八维都有官方依据，且核验日在 90 天内（只讲证据，不讲产品是否活跃） |
| `partial` | 有维度没核清、官方文档打不开，或核验超过 90 天 |
| `stale` | 官方已发生重大变化，本站尚未复核 |

`lifecycle` 单独表示产品状态（`active` / `maintenance` / `archived` / `unknown`），不参与 `confidence` 封顶。一个已归档产品可以有完整的证据；一个每天发版的产品也可能因为官方不披露而只有 `partial`。

当前 33 个对象中，**33 个为 verified**。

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
