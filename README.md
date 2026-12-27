<p align="center">
  <img src="https://raw.githubusercontent.com/Adkid-Zephyr/Liltloom/main/assets/brand/liltloom-mark.svg" width="72" alt="Liltloom Logo">
</p>

<h1 align="center">Liltloom / 语织</h1>

<p align="center"><strong>让 AI 慢慢学会你的表达，需要时再织进回答。</strong></p>
<p align="center">中文优先 · 用户拥有 · 静默学习 · 显式取用 · 可检查、可编辑、可迁移</p>
<p align="center"><em>A Chinese-first, user-owned writing-style memory layer for AI.</em></p>

<p align="center">
  <a href="https://github.com/Adkid-Zephyr/Liltloom/actions/workflows/ci.yml"><img src="https://github.com/Adkid-Zephyr/Liltloom/actions/workflows/ci.yml/badge.svg" alt="CI"></a>
  <a href="./LICENSE"><img src="https://img.shields.io/badge/License-MIT-blue.svg" alt="MIT License"></a>
  <a href="https://github.com/deepseek-ai/deepseek-harness"><img src="https://img.shields.io/badge/%E9%A6%96%E4%B8%AA%E9%80%82%E9%85%8D-DeepSeek%20Harness-5B6DF6" alt="DeepSeek Harness adapter"></a>
</p>

<p align="center"><a href="#中文说明">中文说明</a> · <a href="#english">English</a> · <a href="#五分钟开始使用">安装</a> · <a href="#界面预览">界面预览</a> · <a href="./spec/manual-testing.md">人工测试</a></p>

**[下载离线版](https://github.com/Adkid-Zephyr/Liltloom/releases/download/v0.3.0/liltloom.html)** · **[安装 DSH 插件](#五分钟开始使用)** · [查看 v0.3.0 更新](https://github.com/Adkid-Zephyr/Liltloom/releases/tag/v0.3.0)

## 中文说明

> 你不应该每换一个模型、一个工具或一个新对话，就重新复制一遍“请模仿我的风格”。

Liltloom（语织）是一个**中文优先、由用户拥有的个人写作风格记忆层**。它从合格的用户原生表达中提炼语言偏好，保存为结构化、可审阅的规则；当你确实需要 AI 模仿自己时，再把与当前任务有关的内容编译成一份短小、有界的 **Style Context Packet**。

它不是另一段越来越长的万能 Prompt，也不会默认把所有聊天原文塞进数据库。你能看到它学到了什么，随时修改、锁定、忽略、删除，也可以导出为可读 JSON 带走。

名字里的 **lilt** 是语调与节奏，**loom** 是织机：平时安静收集表达中的细线，需要时再把它们织进回答。

### 一眼看懂

| 能力 | Liltloom 的做法 |
|---|---|
| 自动学习 | 只观察通过资格检查的用户本人表达，过滤工具结果、助手内容、日志、代码、大片引用、疑似粘贴与秘密 |
| 静默保存 | 基础模式只累计统计特征和结构化规则；普通对话不额外调用模型，也不改变 system prompt |
| 显式取用 | 默认只有用户主动激活，或受控接口获得授权时，风格信息才进入写作任务 |
| 人工控制 | 规则可查看、新增、编辑、锁定、忽略和删除；使用前可以预览完整上下文 |
| 数据迁移 | 提供带版本的可读 JSON 导出；同一份数据协议可供不同 Agent / Harness adapter 复用 |
| 精度升级 | 原文片段与小模型分析是两个独立的高阶开关，开启前明确提示存储、调用和成本影响 |

### 为什么是“中文优先”

中文写作的风格不只是一组形容词。标点是全角还是半角、单句多长、自然段如何推进、什么时候列点、标题密度，以及“直接”与“生硬”之间的距离，都会影响最终读感。

当前 MVP 已经把这些细节做进产品，而不只是翻译 README：

- 确定性提取中文句末标点、全角标点占比、句长、段落、列表和标题倾向；
- 自动生成可执行的中文风格规则，例如短句负担、自然分段和中文标点偏好；
- 设置界面、授权说明、风险提示和数据控制以中文为主，减少术语堆砌；
- 区分默认、技术、专业、社交和长文等文体，避免把一套语气强行用在所有场景；
- 中文文本可以直接学习和使用，不要求先翻译成英文，也不要求用户自己编写风格 Prompt。

**中文优先不等于只支持中文。** Core 接受 Unicode 文本，Style Context 协议也不绑定语言；只是当前产品文案、默认规则和主要验收样本优先服务中文用户。英文与其他宿主可用，但成熟度暂时不与中文 + DeepSeek Harness 组合等同。

## 界面预览

以下为旧版功能示意。0.3 的入口移到「设置 → 语织 · Liltloom」，新增「旧文提取」。Liltloom core 和数据格式不依赖 DSH，其他宿主可以使用不同的原生界面。

| 静默学习与取用设置 | 可检查、编辑和锁定的表达规则 |
|---|---|
| ![Liltloom 学习概览](https://raw.githubusercontent.com/Adkid-Zephyr/Liltloom/main/assets/media/ui-overview.png) | ![Liltloom 规则管理](https://raw.githubusercontent.com/Adkid-Zephyr/Liltloom/main/assets/media/ui-rules.png) |

| 使用前预览 Style Context Packet | 用户主动维护的个人上下文 |
|---|---|
| ![Liltloom 风格取用预览](https://raw.githubusercontent.com/Adkid-Zephyr/Liltloom/main/assets/media/ui-style-preview.png) | ![Liltloom 个人上下文](https://raw.githubusercontent.com/Adkid-Zephyr/Liltloom/main/assets/media/ui-personal-context.png) |

| 可读 JSON 导出、导入与永久删除 |
|---|
| ![Liltloom 数据控制](https://raw.githubusercontent.com/Adkid-Zephyr/Liltloom/main/assets/media/ui-data-control.png) |

## 五分钟开始使用

### 只想先试试，下载一个文件

**[下载语织离线版 liltloom.html](https://github.com/Adkid-Zephyr/Liltloom/releases/download/v0.3.0/liltloom.html)**。保存到电脑，用浏览器打开，点「试试示例」。也可以粘贴自己的旧文，点「提取风格」，删改后复制到常用 AI 的写作任务里。无需 DSH、Node、账号或 API Key。

离线版按标点和换行估算句长，以空行分段。它只描述这次输入，无法推断你的全部风格，也不会持续学习。原文只在当前页面处理，不上传、不自动保存。复制到其他应用前请检查文字。

### 已装 DeepSeek Harness，接入持续学习

适用于**本机 DSH Web**。先在终端检查三个版本号。Windows 用 PowerShell，macOS 或 Linux 用终端。

```sh
node -v
pnpm -v
dsh --version
```

| 项目 | 语织 0.3.0 的要求 |
|---|---|
| DSH Web | 实测 `0.2.2-rc.5`、`0.3.0-rc.5`、`0.4.0-rc.1`。其他版本暂不声明兼容 |
| Node | `^24.22.3 \|\| >=26.13.1`，推荐 24.x 最新补丁版 |
| pnpm | 实测 11.25.0 |
| 入口 | DSH 的本机 Web 配置。桌面端、TUI 和第三方远程部署未验收 |

还没有环境？先装 [Node 24 LTS](https://nodejs.org/)，再按 [DSH 官方指引](https://github.com/deepseek-ai/deepseek-harness/tree/dsh-v0.3.0-rc.5) 准备 CLI。全新环境可运行 `npm install -g pnpm@11 @deepseek-ai/dsh@0.3.0-rc.5`。已有 DSH 请先看下方的升级说明。

**安装插件**。先退出当前 Web 进程，下载 [liltloom-0.3.0.tgz](https://github.com/Adkid-Zephyr/Liltloom/releases/download/v0.3.0/liltloom-0.3.0.tgz)。无需解压或克隆仓库。进入这个文件所在的文件夹，打开终端运行下面两行。安装时 pnpm 需要访问 npm 注册表。

```sh
dsh plugin --profile web add ./liltloom-0.3.0.tgz
dsh --profile web
```

**验收**。打开启动终端给出的完整本机链接，左下角账号菜单 → 设置 → **语织 · Liltloom**。看到「语织已连接」后，点「从旧文开始 → 填入示例 → 提取风格」。选一条「去编辑 → 添加手动规则」，在「取用预览」点「生成预览」。看到刚才那条规则就已接通，全程不用调用模型。示例会保存你亲自添加的规则，可以在「规则」中删除。

**开始使用**。在对话中输入 `/liltloom`，可选择下一次回复或整个会话。正常的模型对话沿用你的 DSH 模型设置，可能产生服务商费用。语织默认只做本地统计，小模型精炼和原文样本存储均关闭。

### 从旧版升级

1. 如旧版还能打开，在「数据 → 导出 JSON」保存副本。另行备份 DSH Home，JSON 只含可迁移数据。不要公开备份。
2. 核对 DSH 版本和 Web 配置，按上方安装命令更新同名包后重启。使用旧源码路径时，先检查当前指向。若 DSH 明确提示同名冲突，可先用 `dsh plugin --profile web remove liltloom` 移除旧包，再安装新包。不要删除数据目录。
3. 语织保留 `style_memory@1` 和 v1 导出格式。先检查规则，再按需合并导入。首次接入或清空后不会主动扫描没有学习记录的旧会话。DSH 0.1 的旧环境可继续使用 [语织 0.2.0](https://github.com/Adkid-Zephyr/Liltloom/releases/tag/v0.2.0)。

### 没看到语织，先查这里

可下载 [liltloom-check.mjs](https://github.com/Adkid-Zephyr/Liltloom/releases/download/v0.3.0/liltloom-check.mjs)，在文件所在目录运行 `node liltloom-check.mjs`，检查工具版本与 Web 配置中是否包含插件和存储服务。它不安装软件，不输出配置正文。最后仍要在设置中确认连接。

| 现象 | 处理 |
|---|---|
| 找不到 node、pnpm 或 dsh | 先安装缺失的工具，再重新打开终端。Windows 遇到脚本策略报错可用 `pnpm.cmd` 和 `dsh.cmd` |
| 找不到 .tgz | 检查文件是否被解压或改名。可用带引号的完整路径替换 `./liltloom-0.3.0.tgz`。GitHub 的 Source code ZIP 是源码 |
| incompatible 或安装被拒绝 | 对照版本表，检查是否还在安装语织 0.2.0。请保留 DSH 的兼容性检查 |
| 安装成功但看不到设置 | 安装与启动都要用 `--profile web`，重启后刷新页面，去账号菜单的设置找语织。可运行 `dsh plugin --profile web peers check` |
| 403、405 或无法读取 | 用终端新打印的完整链接在本机打开。确认是新版包，退出旧进程并刷新页面。语织管理仅支持本机监听、未启用额外远程域名的所有者会话 |
| 一开始没有规则 | 静默学习要同一文体至少 3 条合格表达，达到阈值才会生成对应规则。也可用「旧文提取」直接挑一条，保存后检查预览 |

仍有问题？提交 [Issue](https://github.com/Adkid-Zephyr/Liltloom/issues/new/choose)，附系统、三个版本号、卡住的步骤和脱敏后的错误。不要贴启动链接、令牌、完整配置或聊天内容。

### 从源码开发

```sh
git clone https://github.com/Adkid-Zephyr/Liltloom.git
cd Liltloom
pnpm install --frozen-lockfile
pnpm run check
pnpm pack
dsh plugin --profile web add ./liltloom-0.3.0.tgz
```

构建产物包括 `lib/liltloom.html`。完整验收见[人工测试](./spec/manual-testing.md)。

## 日常使用

### 原生设置界面

打开 **设置 → 语织 · Liltloom**，可以管理：

- **概览**：学习状态、取用模式、Agent 接口和高阶功能授权；
- **旧文提取** 可在本页预览建议，确认后只保存选定的规则；
- **规则**：搜索、新增、内联编辑、锁定、忽略和二次确认删除；
- **预览**：真正激活前检查完整、有界的 Style Context Packet；
- **高阶**：维护自我描述与保留策略；原文样本只在主动读取时加载；
- **数据**：导出/导入可读 JSON，或输入 `DELETE` 永久清空个人数据。

未激活时，Liltloom 不在对话输入区常驻，也不轮询；激活后才显示一个可随时关闭的小型状态条。

### 命令

所有 `/liltloom` 命令由 Harness 直接执行，不开启模型轮次；命令参数也不会复制进 session log。

```text
/liltloom status
/liltloom list [default|technical|professional|social|longform]
/liltloom add [technical] 偏好先给结论，再给最少必要解释。
/liltloom edit <preference-id> <new text>
/liltloom lock|unlock|suppress|restore|delete <preference-id>

/liltloom preview [register] [deep] [self]
/liltloom use [register] [session] [self]
/liltloom off
/liltloom mode explicit|auto|disabled

/liltloom pause
/liltloom resume
/liltloom export
/liltloom import <export-json>
/liltloom import-replace <export-json>
/liltloom clear confirm
```

`preview` 显示将要使用的完整上下文；`use` 默认只影响下一次响应，加 `session` 后持续到 `/liltloom off`。`mode auto` 只允许当前 session 的 workspace 自动应用；当前消息里的“不要使用我的风格”仍有最高优先级。

## 数据存在形式

| 形态 | 用途 | 是否长期保存 |
|---|---|---|
| DSH `storage-domain` 记录 | 规则、统计聚合、设置、激活状态、watermark 和资源账本 | 是；Web 默认位于 `$DSH_HOME/storages/style_memory.json` |
| Versioned JSON export | 人工编辑、备份与迁移 | 由用户决定；格式见 [`liltloom-export.schema.json`](./spec/schemas/liltloom-export.schema.json) |
| Style Context Packet | 模仿写作时交给 Agent 的结构化规则与渲染文本 | canonical profile 不保存 prompt；激活后按宿主机制进入 runtime context |

基础模式默认**不保存完整对话原文**。不要把底层 `style_memory.json` 当作长期迁移格式；它包含运行时状态，未来后端也可能换成 SQLite。导出 JSON 才是稳定、可读、可编辑的迁移边界。

卸载插件不会自动删除个人数据。需要彻底清除时，先运行 `/liltloom clear confirm`，再执行：

```sh
dsh plugin --profile web remove liltloom
```

## 可选的高阶能力

### Deep Style：保留少量原文片段

Deep Style 默认关闭。开启后，只从通过基础资格检查且不少于 100 字的用户原生文本中保留稀疏片段；疑似 secret 的内容直接拒绝。

```text
/liltloom deep on
/liltloom exemplars [register]
/liltloom exemplar-lock|exemplar-unlock|exemplar-delete <excerpt-id>
/liltloom deep off keep
/liltloom deep off delete
```

MVP 每段最多 1,200 字、默认保留 90 天、最多 200 条、总计最多 240,000 字。配额达到后按锁定状态、质量和时间淘汰低价值的未锁定记录；锁定记录不会自动过期。关闭时必须明确选择保留或删除已有片段。

### 小模型分析

小模型只补充确定性统计不擅长的语义风格规则。插件不捆绑模型，也不把“免费模型”假设为无限资源：必须显式配置独立 provider/model 路线，再由用户运行 `/liltloom analysis on` 首次授权。

分析最多一个并发调用；失败尝试也计入每日调用和输入额度；输出经过严格 schema 校验后才会合并。路由失败只暂停分析，不影响聊天和本地规则学习，也不会回退到其他模型。完整配置项见 [`cordis.patch.yml`](./cordis.patch.yml) 与 [资源和保留规范](./spec/04-privacy-cost-retention.md)。

### 最小个人上下文

MVP 只保存用户亲自填写的一段自我描述，不从普通对话推断人格：

```text
/liltloom self 我重视直接、诚实和清晰的沟通。
/liltloom self-use on
/liltloom preview default self
/liltloom use default self
/liltloom self-clear
```

原文始终是权威来源；`self-use` 是独立授权，未开启时调用方会得到 `SELF_CONTEXT_NOT_AUTHORIZED`。

## Core、适配器与 Agent 接口

Liltloom 是风格记忆层，不是只为某一个 Harness 写的插件：

| 层 | 责任 | 宿主依赖 |
|---|---|---|
| `liltloom/core` | 数据模型、原生文本资格检查、特征提取、确定性规则、Style Context 编译、可移植 JSON schema | 无 DSH 运行时依赖 |
| `liltloom/adapters/dsh` | DSH 会话事件、`storage-domain`、动态上下文、命令、tool、RPC 与原生设置界面 | DeepSeek Harness |

“可移植”描述的是协议和核心边界，不是假装所有宿主都已经完成。`0.3.0` 只有 DSH adapter 达到可安装、可测试状态；后续 adapter 应复用同一份 portable export 和 Style Context Packet。

目前提供四层调用方式：

1. `liltloom/core`：供其他宿主 adapter 复用的 TypeScript 核心；
2. `ctx.styleMemory`：供受信任 DSH 插件调用，提供 query、compile、activate、CRUD 和 export/import；
3. `style_context` model tool：默认不注册，用户执行 `/liltloom tool on` 后才出现；
4. `/api/liltloom/*` 仅供 DSH 认证的本机 Web 所有者管理语织。

这些接口最终使用同一套编译器、授权规则和 token 上限。在 `explicit` 模式下，model tool 只有在当前用户消息明确要求“按我的风格写”时才会成功。

## SDD 与验收

这个 MVP 按 Specification-Driven Development 推进，Vision、行为、数据、接口、隐私和验收之间有可追踪关系：

- [MVP Goal](./spec/goal.md) · [Vision](./spec/00-vision.md) · [Product behavior](./spec/01-product-behavior.md)
- [Domain model](./spec/02-domain-model.md) · [Style Context API](./spec/03-style-context-api.md)
- [Privacy, resources, and retention](./spec/04-privacy-cost-retention.md) · [Storage and migration](./spec/05-storage-migration.md)
- [Acceptance specification](./spec/06-acceptance.md) · [Traceability matrix](./spec/07-traceability.md)
- [DSH integration](./spec/08-dsh-integration.md) · [Portable core and adapters](./spec/09-portable-core-and-adapters.md)
- [Executable schemas](./spec/schemas/README.md) · [Decision records](./spec/decisions) · [Gate status](./spec/status.md)
- [Verification record](./spec/verification.md) · [Manual testing guide](./spec/manual-testing.md)

运行全部无需密钥的验收：

```sh
pnpm run check
pnpm run pack:check
```

## MVP 已知边界

- 首版只有 DSH adapter 达到正式支持状态，并要求带持久存储的 DSH Web profile；
- 原生界面目前中文优先，尚无独立 dashboard、移动端或跨设备同步；
- 没有 embeddings、向量库、微调、事实记忆或自动人格推断；
- token 数是保守估算，不是特定 provider tokenizer 的精确计数；
- 小模型批次只保存在机会性短期队列中，不会为了重试持久化原始分析样本；
- DSH 仍处于 release-candidate 快速变化阶段，升级时需要重新执行 lifecycle 验收。

## English

**Liltloom is a Chinese-first, user-owned writing-style memory layer for AI writing tools.** It learns structured and reviewable preferences from eligible user-authored text, then compiles a bounded Style Context Packet only when the user explicitly wants an AI to write in their style.

The base mode stores aggregate features and rules rather than full conversation transcripts. Every learned rule can be inspected, edited, locked, suppressed, deleted, and exported as versioned JSON. Raw exemplars and small-model analysis are separate opt-in features with clear storage and resource implications.

Chinese is the product’s primary language today: the deterministic extractor covers CJK punctuation, sentence rhythm, paragraphing, lists, and headings; the native settings UI and default generated rules are Chinese-first. The core protocol remains Unicode- and host-agnostic, so Chinese-first does not mean Chinese-only.

Download the standalone HTML from the release for local, one-off analysis. For ongoing learning, install the prebuilt tarball in a supported local DeepSeek Harness Web profile. See [Five-minute setup](#五分钟开始使用), [data formats](#数据存在形式), [screenshots](#界面预览), and the [manual test guide](./spec/manual-testing.md).

## 社区 / Community

欢迎中文问题、功能建议、宿主适配器和 Pull Request。新 adapter 需要保留显式授权、可移植导出、有界上下文和诚实的隐私语义。

Issues and pull requests are welcome. New host adapters should preserve explicit authorization, portable exports, bounded context, and honest privacy semantics.

[提交 Issue](https://github.com/Adkid-Zephyr/Liltloom/issues) · [查看 Releases](https://github.com/Adkid-Zephyr/Liltloom/releases) · [产品界面截图](./assets/media/README.md)

MIT License
