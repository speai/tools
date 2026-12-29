# AI 工具 · AI 对话助手

> 通用对话产品，含国产

**tools.specul.com/chat/** · 独立信息项目（非厂商官方榜单）

通用 AI 对话助手——网页入口的多模型对话产品，国产与国际阵营都收。按普通用户该问的几件事读：背后模型是否披露、能不能选档、历史与记忆怎么处理、账户数据是否用于训练、产物能不能商用。

本站共 14 个大类（`coding` / `chat` / `image` / `video` / `audio` / `research` / `office` / `data` / `industry` / `automation` / `framework` / `mcp` / `runner` / `safety`），本 README 描述「AI 对话助手」这一个。

## 这个大类提供什么

- **23 个对象**，按固定 8 个维度记录
- 每个维度都能回溯到官方一手源，附来源类型与核验日期
- **不给总分排名**——缺少跨工具的统一实测，排名会误导
- **「未知」是合法答案**——查不到就写未知并说明原因，不用推测填充

## 收录对象

| 对象 | 形态 | 厂商 | 可信度 | 核验日 |
|---|---|---|---|---|
| [智谱清言](./chatglm-chat.html) | 网页服务 | 智谱 AI | verified | 2026-11-21 |
| [ChatGPT](./chatgpt.html) | 网页服务 | OpenAI | verified | 2026-12-25 |
| [Claude（对话应用）](./claude-chat.html) | 网页服务 | Anthropic | verified | 2026-10-30 |
| [DeepSeek](./deepseek-chat.html) | 网页服务 | 深度求索 | verified | 2026-11-21 |
| [豆包](./doubao-chat.html) | 网页服务 | 字节跳动 | verified | 2026-11-21 |
| [Gemini（对话应用）](./gemini-chat.html) | 网页服务 | Google | verified | 2026-11-19 |
| [Grok](./grok-chat.html) | 网页服务 | xAI | verified | 2026-11-21 |
| [海螺AI](./hailuo-chat.html) | 网页服务 | MiniMax（稀宇科技） | verified | 2026-11-21 |
| [HuggingChat](./huggingchat.html) | 网页服务 | Hugging Face | verified | 2026-10-30 |
| [Kimi](./kimi-chat.html) | 网页服务 | 月之暗面 Moonshot AI | verified | 2026-11-19 |
| [Le Chat](./le-chat.html) | 网页服务 | Mistral AI | verified | 2026-10-30 |
| [LibreChat](./librechat.html) | 网页服务 | LibreChat AI | verified | 2026-11-17 |
| [Manus](./manus.html) | 网页服务 | Manus AI（Monica 团队） | verified | 2026-10-22 |
| [Meta AI](./meta-ai.html) | 网页服务 | Meta | verified | 2026-10-30 |
| [Microsoft Copilot](./microsoft-copilot.html) | 网页服务 | 微软 | verified | 2026-11-21 |
| [Open WebUI](./open-webui.html) | 网页服务 | Open WebUI 社区 | verified | 2026-11-17 |
| [Poe](./poe.html) | 网页服务 | Quora | verified | 2026-10-30 |
| [Reka Chat（Reka Playground / Edge Chat）](./reka-chat.html) | 网页服务 | Reka AI, Inc. | verified | 2026-10-31 |
| [阶跃AI](./stepfun.html) | 网页服务 | 阶跃星辰 | verified | 2026-11-21 |
| [通义千问](./tongyi-qianwen.html) | 网页服务 | 阿里巴巴 | verified | 2026-11-21 |
| [文心](./wenxin.html) | 网页服务 | 百度 | verified | 2026-10-22 |
| [讯飞星火](./xinghuo-spark.html) | 网页服务 | 科大讯飞 | verified | 2026-11-21 |
| [腾讯元宝](./yuanbao-chat.html) | 网页服务 | 腾讯 | verified | 2026-10-22 |

## 状态标记

| 标记 | 含义 |
|---|---|
| `verified` | 八维都有官方依据，且核验日在 90 天内（只讲证据，不讲产品是否活跃） |
| `partial` | 有维度没核清、官方文档打不开，或核验超过 90 天 |
| `stale` | 官方已发生重大变化，本站尚未复核 |

`lifecycle` 单独表示产品状态（`active` / `maintenance` / `archived` / `unknown`），不参与 `confidence` 封顶。一个已归档产品可以有完整的证据；一个每天发版的产品也可能因为官方不披露而只有 `partial`。

当前 23 个对象中，**23 个为 verified**。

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
