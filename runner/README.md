# AI 工具 · 本地模型运行器

> 在自己机器上跑开源模型

**tools.specul.com/runner/** · 独立信息项目（非厂商官方榜单）

本地模型运行器：把开源权重模型跑在自己的机器上——Ollama / LM Studio / llama.cpp / vLLM 这类。档案的「模型接入」「运行位置」两项写清「格式 × 量化档」，具体量化数据在 models 站，两边互链不重复。

本站共 14 个大类（`coding` / `chat` / `image` / `video` / `audio` / `research` / `office` / `data` / `industry` / `automation` / `framework` / `mcp` / `runner` / `safety`），本 README 描述「本地模型运行器」这一个。

## 这个大类提供什么

- **21 个对象**，按固定 8 个维度记录
- 每个维度都能回溯到官方一手源，附来源类型与核验日期
- **不给总分排名**——缺少跨工具的统一实测，排名会误导
- **「未知」是合法答案**——查不到就写未知并说明原因，不用推测填充

## 收录对象

| 对象 | 形态 | 厂商 | 可信度 | 核验日 |
|---|---|---|---|---|
| [Docker Model Runner](./docker-model-runner.html) | 本机应用 | Docker | verified | 2026-11-03 |
| [ExLlamaV3](./exllamav3.html) | CLI 形态 | turboderp-org | verified | 2026-11-04 |
| [GPT4All](./gpt4all.html) | 本机应用 | Nomic AI | partial | 2026-10-30 |
| [Jan](./jan.html) | 本机应用 | Menlo Research | verified | 2026-10-30 |
| [KoboldCpp](./koboldcpp.html) | 本机应用 | LostRuins（KoboldAI 社区） | verified | 2026-10-30 |
| [Lemonade](./lemonade.html) | 本机应用 | AMD / Lemonade 社区 | verified | 2026-11-03 |
| [llama.cpp](./llama-cpp.html) | CLI 形态 | ggml-org | verified | 2026-11-21 |
| [LlamaEdge](./llamaedge.html) | CLI 形态 | LlamaEdge 社区（WasmEdge / Second State 生态） | partial | 2026-10-31 |
| [LM Studio](./lm-studio.html) | 本机应用 | Element Labs | verified | 2026-10-30 |
| [LocalAI](./localai.html) | CLI 形态 | Mudler T.（mudler） | verified | 2026-10-30 |
| [MLC LLM](./mlc-llm.html) | CLI 形态 | MLCEngine（CMU 系，mlc-ai） | verified | 2026-11-21 |
| [MLX（mlx-lm）](./mlx.html) | CLI 形态 | Apple | verified | 2026-10-30 |
| [Msty](./msty.html) | 本机应用 | Msty（CloudStack, LLC） | verified | 2026-10-31 |
| [Ollama](./ollama.html) | CLI 形态 | Ollama Inc. | verified | 2026-11-21 |
| [OpenVINO](./openvino.html) | CLI 形态 | Intel | verified | 2026-11-03 |
| [SGLang](./sglang.html) | CLI 形态 | LMSYS / sgl-project | verified | 2026-10-30 |
| [TabbyAPI](./tabbyapi.html) | CLI 形态 | Royal Lab（theroyallab） | verified | 2026-10-31 |
| [NVIDIA TensorRT-LLM](./tensorrt-llm.html) | CLI 形态 | NVIDIA | verified | 2026-11-03 |
| [text-generation-webui / textgen](./text-generation-webui.html) | 本机应用 | oobabooga | partial | 2026-10-30 |
| [Text Generation Inference（TGI）](./tgi.html) | CLI 形态 | Hugging Face | partial | 2026-10-30 |
| [vLLM](./vllm.html) | CLI 形态 | vLLM 项目（PyTorch 基金会） | verified | 2026-10-30 |

## 状态标记

| 标记 | 含义 |
|---|---|
| `verified` | 八维都有官方依据，且核验日在 90 天内（只讲证据，不讲产品是否活跃） |
| `partial` | 有维度没核清、官方文档打不开，或核验超过 90 天 |
| `stale` | 官方已发生重大变化，本站尚未复核 |

`lifecycle` 单独表示产品状态（`active` / `maintenance` / `archived` / `unknown`），不参与 `confidence` 封顶。一个已归档产品可以有完整的证据；一个每天发版的产品也可能因为官方不披露而只有 `partial`。

当前 21 个对象中，**17 个为 verified**。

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
