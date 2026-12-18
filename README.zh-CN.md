---
locale: zh-CN
---
# Seedance 请求校验

在 Seedance 视频生成请求发往上游前校验参数，提前拦截类型错误、不支持的分辨率、非法时长、非法宽高比、参考素材冲突以及不可访问或尺寸不合规的参考图，并返回 HTTP 400 和具体字段位置。

没有这个插件时，这些问题会到达上游，再以 `InternalServiceError` 或 `InvalidParameter` 返回，往往此时任务已经预扣了额度。

## 渠道设置

- 在**请求插件**中安装本插件。
- 新建一个实例并保持启用，绑定为全局或绑定到提供 Seedance 模型的分组。
- **模型**列表留空。插件只处理下面 8 个模型，其他模型直接放行。

插件不需要渠道、密钥或上游地址，也不会修改模型价格或计费。

## 模型

| 模型 | 默认分辨率 | 默认最大时长 | 默认参考素材 |
| --- | --- | --- | --- |
| `doubao-seedance-2-0-260128` | 480p、720p、1080p、4k | 15 秒 | 9 图、3 视频、3 音频 |
| `doubao-seedance-2-0-fast-260128` | 480p、720p | 15 秒 | 9 图、3 视频、3 音频 |
| `doubao-seedance-2-0-mini-260615` | 480p、720p | 15 秒 | 9 图、3 视频、3 音频 |
| `doubao-seedance-2-5-260628` | 480p、720p、1080p、4k | 30 秒 | 30 图、10 视频、10 音频 |
| `doubao-seedance-2-5-flash-261115` | 480p、720p | 30 秒 | 30 图、10 视频、10 音频 |
| `doubao-seedance-2-6-261215` | 720p、1080p、4k | 30 秒 | 30 图、10 视频、10 音频 |
| `doubao-seedance-2-6-flash-261215` | 720p、1080p | 30 秒 | 30 图、10 视频、10 音频 |
| `ais-seedance-video-test` | 480p、720p、1080p、4k | 30 秒 | 30 图、10 视频、10 音频 |

不在表中的模型原样放行。分辨率列表、时长范围和参考素材数量都可以在**模型限制**中覆盖。

表中的时长和参考素材数量是内置默认值。分辨率是约束条件，最终允许的分辨率是“内置能力 ∩ 全局分辨率 ∩ 单个模型分辨率”的交集，任何一层不允许的分辨率都不会生效。

- 打开**使用全局默认值**后，先对所有模型套用全局视频最小时长、全局视频最大时长和全局参考素材数量上限；全局分辨率只收窄，不会放宽模型本身支持的分辨率。
- **模型限制**里的单个模型行只覆盖它自己配置的字段，其余字段继续使用全局值或内置默认值；模型行也不能放宽内置能力。
- 保存不会因分辨率交集为空而失败。如果全局分辨率与模型行共同导致某个模型没有任何允许的分辨率，该模型的请求会在运行时被拒绝。
- 参考素材数量上限为 `0` 表示不支持该类型。

## 校验开关

三个开关互相独立，默认全部开启。

| 配置 | 负责内容 |
| --- | --- |
| **参数校验** | 请求结构、提示词、时长、宽高比和编辑规则 |
| **分辨率校验** | 按对应模型的分辨率列表校验请求 |
| **参考图校验** | 参考地址、数量、首尾帧、草稿任务和图片校验服务 |

关闭**参考图校验**会同时跳过图片校验服务。关闭**分辨率校验**后，时长和宽高比仍由**参数校验**负责。

## 接口

插件处理任务提交，能识别原生任务请求体以及 OpenAI 兼容的视频和 Responses 请求体。

| 请求形态 | 读取字段 |
| --- | --- |
| 原生任务 | `content`、`resolution`、`duration`、`ratio`、`metadata` |
| OpenAI 视频 | `prompt`、`image`、`images`、`input_reference`、`seconds`、`size`、`resolution`、`metadata` |
| OpenAI Responses | `input`、`images`、`metadata`、`resolution`、`seconds` |

## 校验内容

### 请求结构

- 请求体必须是 JSON 对象。
- `content` 存在时必须是数组，且每项都是带已知类型的对象。
- 至少有一个 `text` 内容项，且 `text` 非空；即使携带参考图或参考视频也一样。
- `metadata` 必须是对象。
- 拒绝 `callback_url`。
- `seed` 必须是整数。
- `generate_audio`、`watermark`、`return_last_frame` 必须是布尔值。
- 可用**提示词最大字符数**限制提示词长度。

### 模型能力

- `resolution` 必须在对应模型配置的分辨率列表中。
- `宽 x 高` 形式的 `size` 会映射到分辨率，再按同一列表校验。
- `duration` 和 `seconds` 必须是 `-1`，或 4 到模型上限之间的整数。
- `ratio` 和 `aspect_ratio` 只允许 `16:9`、`9:16`、`1:1`、`21:9`、`4:3`、`3:4`、`adaptive`。
- 参考图、参考视频、参考音频数量不能超过模型上限。

### 参考素材组合

- `first_frame` 和 `last_frame` 只能出现在图片项，且各只能出现一次。
- 首尾帧不能与参考视频混用。
- 带首尾帧时，图片总数最多两张。
- `draft_task` 只允许 `doubao-seedance-2-5-260628`，且 `id` 必须是非空字符串。
- Seedance 2.6 系列不支持 `draft` 样片模式。
- `omni_reference_task_type` 只允许 `auto`、`reference`、`edit`、`extend`，且只允许 2.5 与 2.6 系列模型。
- `edit` 和 `extend` 必须有参考视频，时长必须是 `-1`，比例必须是 `adaptive`。

### 参考素材地址

- 参考素材必须是 `http`、`https` 或 `asset://` 地址。
- 拒绝内联 `data:` 图片，因为 Seedance 视频参考素材只接受 URL。

### 远程图片尺寸

设置**图片校验服务地址**后，插件会把所有远程图片 URL 合并成一次请求发给校验服务，并以它的结论为准。

校验服务必须接受 `POST`，请求体为 `{"urls": [...]}`，返回 `{"results": [...]}`。结果项包含 `i`、`ok`，成功时包含 `width`、`height`、`ratio`，失败时包含 `code` 和 `message`。配套的图片校验服务使用同一契约。

宽度、高度、宽高比和字节上限由校验服务统一维护，只在服务端配置一次，插件不再重复配置。配套服务默认每边 300 到 6000 像素、宽高比 0.40 到 2.50、最大 30 MiB。

**图片校验服务地址**留空时不校验尺寸，只校验 URL 格式和素材数量。

## 配置

| 字段 | 默认值 | 说明 |
| --- | --- | --- |
| `enforcement` | `reject` | `reject` 返回 HTTP 400；`observe` 只记录问题并放行 |
| `parameterCheck` | `true` | 结构、提示词、时长、宽高比和编辑规则 |
| `resolutionCheck` | `true` | 按模型校验分辨率列表 |
| `referenceCheck` | `true` | 参考地址、数量、首尾帧、草稿任务和图片校验服务 |
| `applyGlobalLimits` | `false` | 对所有模型套用全局默认值 |
| `globalResolutions` | 480p、720p、1080p、4k | 全局允许的视频分辨率 |
| `globalMinDuration` | `4` | 全局视频最小时长 |
| `globalMaxDuration` | `30` | 全局视频最大时长 |
| `globalMaxImages` | `30` | 全局参考图数量上限 |
| `globalMaxVideos` | `10` | 全局参考视频数量上限 |
| `globalMaxAudios` | `10` | 全局参考音频数量上限 |
| `modelLimits` | 空 | 按模型配置分辨率、时长范围和参考素材数量 |
| `imageVerifierUrl` | 空 | 图片校验服务的 `/verify` 接口 |
| `imageVerifierKey` | 空 | 作为 `X-Verify-Key` 发送 |
| `verifierFailClosed` | `true` | 校验服务不可用或返回无效 JSON 时拒绝 |
| `maxPromptChars` | `0` | 提示词上限，0 表示不限制 |

校验服务地址的主机必须能被插件访问。网关会放行实例 URL 字段中的主机以及插件 `allowedHosts` 中的主机。

## 错误

网关返回 HTTP 400，错误码为 `request_rejected`，消息来自插件。每条问题都带规则名和对应的 JSON 路径，消息会写明实际值和允许值：

    duration must be -1 or an integer between 4 and 30, got 31
    resolution "2k" is not supported; allowed: 480p, 720p, 1080p, 4k
    ratio "2:1" is not supported; allowed: 16:9, 9:16, 1:1, 21:9, 4:3, 3:4, adaptive

参考图消息直接来自校验服务，保留实测值，例如 `images[0]: width 272 is below the minimum 300`。

| 规则 | 含义 |
| --- | --- |
| `seedance.content.invalid` | 请求体或 `content` 结构错误 |
| `seedance.content.type` | 内容项类型未知 |
| `seedance.prompt.empty` | 没有任何内容项携带非空文本 |
| `seedance.prompt.too_long` | 提示词超过配置上限 |
| `seedance.metadata.invalid` | `metadata` 不是对象 |
| `seedance.callback.unsupported` | 传入了 `callback_url` |
| `seedance.seed.invalid` | `seed` 不是整数 |
| `seedance.boolean.invalid` | 布尔字段类型错误 |
| `seedance.resolution.unsupported` | 模型不支持该分辨率，或该模型没有允许的分辨率 |
| `seedance.size.invalid` | `size` 不是可用的 `宽 x 高` |
| `seedance.duration.invalid` | 时长不是 `-1` 或范围内的整数 |
| `seedance.ratio.unsupported` | 宽高比不允许 |
| `seedance.reference.count` | 参考图、视频或音频数量超限 |
| `seedance.media.url_invalid` | 参考素材不是 HTTP(S) 或 `asset://` 地址 |
| `seedance.frame.duplicate` | 首帧或尾帧重复 |
| `seedance.frame.video_conflict` | 首尾帧与参考视频混用 |
| `seedance.frame.image_conflict` | 首尾帧旁边图片过多 |
| `seedance.draft_task.unsupported` | 模型不支持 `draft_task` |
| `seedance.draft_task.invalid` | 草稿任务 ID 缺失 |
| `seedance.reference_task_type` | 任务类型未知或模型不支持 |
| `seedance.edit.video_required` | 编辑或续写任务缺少参考视频 |
| `seedance.edit.invalid` | 编辑或续写任务的时长或比例错误 |
| `seedance.media.dimension` | 图片宽或高超出范围 |
| `seedance.media.aspect_ratio` | 图片宽高比超出范围 |
| `seedance.media.too_large` | 图片超过校验服务的大小上限 |
| `seedance.media.type` | 图片格式不支持 |
| `seedance.media.unreachable` | 图片无法下载 |
| `seedance.media.timeout` | 图片下载超时 |
| `seedance.media.invalid` | 校验服务因其他原因拒绝图片 |
| `seedance.verify.unavailable` | 无法连接校验服务 |
| `seedance.verify.invalid` | 校验服务返回结构不符合预期 |
| `seedance.verify.too_many` | 单次请求远程图片超过 30 张 |

## 示例

    curl https://gateway.example.com/api/v3/contents/generations/tasks \
      -H "Authorization: Bearer sk-..." \
      -H "Content-Type: application/json" \
      -d '{
        "model": "doubao-seedance-2-5-260628",
        "resolution": "1080p",
        "duration": 5,
        "ratio": "16:9",
        "content": [{"type": "text", "text": "清晨窗台上的一只猫"}]
      }'

## 限制

- 只校验 Seedance 视频提交，其他模型和端点原样放行。
- 拒绝内联 `data:` 图片，因为 Seedance 视频参考素材必须是 URL。
- 只有配置了校验服务才检查远程图片尺寸，阈值由校验服务维护。
- 单次最多校验 30 张远程图片，因为网关每个钩子最多允许 4 次请求，插件会把它们合并成一次批量请求。
- 插件不判断图片是否敏感，这需要内容审核服务。
- 超过提示词上限时直接拒绝，不会截断。
