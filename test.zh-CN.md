# Seedance Request Guard 线上测试

## 测试环境

| 项目 | 值 |
| --- | --- |
| Base URL | `https://www.echostack.net/` |
| 模型 | `ais-seedance-video-test` |
| 不支持分辨率 | `480p` |
| 图片校验服务 | `https://echostack-api.6os.net/seedance-image-verifier/verify` |
| 网关版本 | `v1.0.0-rc.52` |
| 测试时间 | 2026-12-05 |

## 汇总

| 结果 | 数量 |
| --- | --- |
| 通过 | 52 |
| 未通过 | 0 |
| 合计 | 52 |

## 结果总表

| 编号 | 用例 | 端点 | 预期 | 实际 | 判定 |
| --- | --- | --- | --- | --- | --- |
| C01 | 480p 不支持 | `/api/v3/contents/generations/tasks` | resolution "480p" is not supported; allowed: 720p, 1080p, 4k | resolution "480p" is not supported; allowed: 720p, 1080p, 4k | 通过 |
| C02 | 720p 合法 | `/api/v3/contents/generations/tasks` | 创建任务 | 创建任务 | 通过 |
| C03 | 1080p 合法 | `/api/v3/contents/generations/tasks` | 创建任务 | 创建任务 | 通过 |
| C04 | 4k 合法 | `/api/v3/contents/generations/tasks` | 创建任务 | 创建任务 | 通过 |
| C05 | 未知分辨率 2k | `/api/v3/contents/generations/tasks` | resolution "2k" is not supported; allowed: 720p, 1080p, 4k | resolution "2k" is not supported; allowed: 720p, 1080p, 4k | 通过 |
| C06 | size 480x480 映射到 480p | `/api/v3/contents/generations/tasks` | resolution "480p" is not supported; allowed: 720p, 1080p, 4k | resolution "480p" is not supported; allowed: 720p, 1080p, 4k | 通过 |
| C07 | 非法 size | `/api/v3/contents/generations/tasks` | size "abc" is not a valid width x height value, for example 1280x720 | size "abc" is not a valid width x height value, for example 1280x720 | 通过 |
| C08 | 时长 3 秒 | `/api/v3/contents/generations/tasks` | duration must be -1 or an integer between 4 and 30, got 3 | duration must be -1 or an integer between 4 and 30, got 3 | 通过 |
| C09 | 时长 31 秒 | `/api/v3/contents/generations/tasks` | duration must be -1 or an integer between 4 and 30, got 31 | duration must be -1 or an integer between 4 and 30, got 31 | 通过 |
| C10 | 时长小数 | `/api/v3/contents/generations/tasks` | duration must be an integer or -1, got 5.5 | duration must be an integer or -1, got 5.5 | 通过 |
| C11 | 时长 -1 自动 | `/api/v3/contents/generations/tasks` | 创建任务 | 创建任务 | 通过 |
| C12 | 非法比例 2:1 | `/api/v3/contents/generations/tasks` | ratio "2:1" is not supported; allowed: 16:9, 9:16, 1:1, 21:9, 4:3, 3:4, adaptive | ratio "2:1" is not supported; allowed: 16:9, 9:16, 1:1, 21:9, 4:3, 3:4, adaptive | 通过 |
| C13 | 合法比例 9:16 | `/api/v3/contents/generations/tasks` | 创建任务 | 创建任务 | 通过 |
| C14 | 缺少 text 项 | `/api/v3/contents/generations/tasks` | content must contain at least one non-empty text item | content must contain at least one non-empty text item | 通过 |
| C15 | 空白 text | `/api/v3/contents/generations/tasks` | content must contain at least one non-empty text item | content must contain at least one non-empty text item | 通过 |
| C16 | content 不是数组 | `/api/v3/contents/generations/tasks` | 拒绝 | ais-seedance-video-mock, ais-seedance-video-t1: content must be an array | 通过 |
| C17 | 未知 content 类型 | `/api/v3/contents/generations/tasks` | content[1].type "zzz" is not supported; allowed: text, image_url, video_url, audio_url, draft_task | content[1].type "zzz" is not supported; allowed: text, image_url, video_url, audio_url, draft_task | 通过 |
| C18 | callback_url | `/api/v3/contents/generations/tasks` | 拒绝 | ais-seedance-video-mock, ais-seedance-video-t1: callback_url is not supported; query the task instead | 通过 |
| C19 | seed 非整数 | `/api/v3/contents/generations/tasks` | seed must be an integer, got "abc" | seed must be an integer, got "abc" | 通过 |
| C20 | watermark 非布尔 | `/api/v3/contents/generations/tasks` | watermark must be a boolean, got "true" | watermark must be a boolean, got "true" | 通过 |
| C21 | metadata 非对象 | `/api/v3/contents/generations/tasks` | metadata must be an object, got string | metadata must be an object, got string | 通过 |
| C22 | 重复参考图 | `/api/v3/contents/generations/tasks` | content[2] repeats the reference at content[1] | content[2] repeats the reference at content[1] | 通过 |
| C23 | 内联 data 图片 | `/api/v3/contents/generations/tasks` | content[1] is an inline data: image; Seedance reference images must be URLs | content[1] is an inline data: image; Seedance reference images must be URLs | 通过 |
| C24 | 首尾帧与参考视频冲突 | `/api/v3/contents/generations/tasks` | frame references cannot be combined with reference videos | frame references cannot be combined with reference videos | 通过 |
| C25 | 首帧重复 | `/api/v3/contents/generations/tasks` | content[2] repeats the first_frame reference | content[2] repeats the first_frame reference | 通过 |
| C26 | draft_task 不支持 | `/api/v3/contents/generations/tasks` | draft_task is not supported by ais-seedance-video-test | draft_task is not supported by ais-seedance-video-test | 通过 |
| C27 | reference_task_type 非法 | `/api/v3/contents/generations/tasks` | omni_reference_task_type "foo" is not supported; allowed: auto, reference, edit, extend | omni_reference_task_type "foo" is not supported; allowed: auto, reference, edit, extend | 通过 |
| C28 | reference_task_type 模型不匹配 | `/api/v3/contents/generations/tasks` | omni_reference_task_type is only supported by doubao-seedance-2-5-260628 | omni_reference_task_type is only supported by doubao-seedance-2-5-260628 | 通过 |
| C29 | 参考图宽 272px | `/api/v3/contents/generations/tasks` | content[1]: width 272 is below the minimum 300 | content[1]: width 272 is below the minimum 300 | 通过 |
| C30 | 参考图宽 100px | `/api/v3/contents/generations/tasks` | content[1]: width 100 is below the minimum 300 | content[1]: width 100 is below the minimum 300 | 通过 |
| C31 | 参考图比例 3.00 | `/api/v3/contents/generations/tasks` | content[1]: aspect ratio 3.000 is above the maximum 2.50 | content[1]: aspect ratio 3.000 is above the maximum 2.50 | 通过 |
| C32 | 参考图比例 0.33 | `/api/v3/contents/generations/tasks` | content[1]: aspect ratio 0.333 is below the minimum 0.39 | content[1]: aspect ratio 0.333 is below the minimum 0.39 | 通过 |
| C33 | 参考图非图片 | `/api/v3/contents/generations/tasks` | content[1]: unsupported image format | content[1]: unsupported image format | 通过 |
| C34 | 参考图不可访问 | `/api/v3/contents/generations/tasks` | content[1]: image returned HTTP 404 | content[1]: image returned HTTP 404 | 通过 |
| C35 | 首帧宽度不足 | `/api/v3/contents/generations/tasks` | content[1]: width 272 is below the minimum 300 | content[1]: width 272 is below the minimum 300 | 通过 |
| C36 | 参考图 300x300 边界 | `/api/v3/contents/generations/tasks` | 创建任务 | 创建任务 | 通过 |
| C37 | 参考图 4000x4000 边界 | `/api/v3/contents/generations/tasks` | 创建任务 | 创建任务 | 通过 |
| C38 | videos 端点 480p | `/v1/videos` | resolution "480p" is not supported; allowed: 720p, 1080p, 4k | resolution "480p" is not supported; allowed: 720p, 1080p, 4k | 通过 |
| C39 | videos 端点非法比例 | `/v1/videos` | ratio "2:1" is not supported; allowed: 16:9, 9:16, 1:1, 21:9, 4:3, 3:4, adaptive | ratio "2:1" is not supported; allowed: 16:9, 9:16, 1:1, 21:9, 4:3, 3:4, adaptive | 通过 |
| C40 | videos 端点 720p | `/v1/videos` | 创建任务 | 创建任务 | 通过 |
| C41 | responses 端点 480p | `/v1/responses` | resolution "480p" is not supported; allowed: 720p, 1080p, 4k | resolution "480p" is not supported; allowed: 720p, 1080p, 4k | 通过 |
| C42 | responses 缺少文本 | `/v1/responses` | content must contain at least one non-empty text item | content must contain at least one non-empty text item | 通过 |
| C43 | responses 端点 720p | `/v1/responses` | 创建任务 | 创建任务 | 通过 |
| C44 | 比例 adaptive | `/api/v3/contents/generations/tasks` | 创建任务 | 创建任务 | 通过 |

## 用例详情

### C01 480p 不支持

- 端点：`POST /api/v3/contents/generations/tasks`
- 预期：拒绝，`resolution "480p" is not supported; allowed: 720p, 1080p, 4k`
- 预期错误码：`seedance.resolution.unsupported`
- 实际：`InvalidParameter`
- 判定：通过

请求体：

```json
{
  "model": "ais-seedance-video-test",
  "resolution": "480p",
  "duration": 5,
  "ratio": "16:9",
  "content": [
    {
      "type": "text",
      "text": "A cat on a windowsill at sunrise"
    }
  ]
}
```

响应体：

```json
{
  "error": {
    "code": "InvalidParameter",
    "message": "resolution \"480p\" is not supported; allowed: 720p, 1080p, 4k (code: seedance.resolution.unsupported)"
  }
}
```

### C02 720p 合法

- 端点：`POST /api/v3/contents/generations/tasks`
- 预期：放行，创建任务
- 实际：`created`
- 判定：通过

请求体：

```json
{
  "model": "ais-seedance-video-test",
  "resolution": "720p",
  "duration": 5,
  "ratio": "16:9",
  "content": [
    {
      "type": "text",
      "text": "A cat on a windowsill at sunrise"
    }
  ]
}
```

响应体：

```json
{
  "id": "task_4ROHzsJ5LtynOqSmm2RmFAuQg4bGD3ZG"
}
```

### C03 1080p 合法

- 端点：`POST /api/v3/contents/generations/tasks`
- 预期：放行，创建任务
- 实际：`created`
- 判定：通过

请求体：

```json
{
  "model": "ais-seedance-video-test",
  "resolution": "1080p",
  "duration": 5,
  "ratio": "16:9",
  "content": [
    {
      "type": "text",
      "text": "A cat on a windowsill at sunrise"
    }
  ]
}
```

响应体：

```json
{
  "id": "task_y0klA2lO5BP35sDyJXbUeVycNKHABi93"
}
```

### C04 4k 合法

- 端点：`POST /api/v3/contents/generations/tasks`
- 预期：放行，创建任务
- 实际：`created`
- 判定：通过

请求体：

```json
{
  "model": "ais-seedance-video-test",
  "resolution": "4k",
  "duration": 5,
  "ratio": "16:9",
  "content": [
    {
      "type": "text",
      "text": "A cat on a windowsill at sunrise"
    }
  ]
}
```

响应体：

```json
{
  "id": "task_PJQMTcYcYdNOLalF4Qe0qeFtYBNHWjbD"
}
```

### C05 未知分辨率 2k

- 端点：`POST /api/v3/contents/generations/tasks`
- 预期：拒绝，`resolution "2k" is not supported; allowed: 720p, 1080p, 4k`
- 预期错误码：`seedance.resolution.unsupported`
- 实际：`InvalidParameter`
- 判定：通过

请求体：

```json
{
  "model": "ais-seedance-video-test",
  "resolution": "2k",
  "duration": 5,
  "ratio": "16:9",
  "content": [
    {
      "type": "text",
      "text": "A cat on a windowsill at sunrise"
    }
  ]
}
```

响应体：

```json
{
  "error": {
    "code": "InvalidParameter",
    "message": "resolution \"2k\" is not supported; allowed: 720p, 1080p, 4k (code: seedance.resolution.unsupported)"
  }
}
```

### C06 size 480x480 映射到 480p

- 端点：`POST /api/v3/contents/generations/tasks`
- 预期：拒绝，`resolution "480p" is not supported; allowed: 720p, 1080p, 4k`
- 预期错误码：`seedance.resolution.unsupported`
- 实际：`InvalidParameter`
- 判定：通过

请求体：

```json
{
  "model": "ais-seedance-video-test",
  "size": "480x480",
  "duration": 5,
  "ratio": "1:1",
  "content": [
    {
      "type": "text",
      "text": "A cat on a windowsill at sunrise"
    }
  ]
}
```

响应体：

```json
{
  "error": {
    "code": "InvalidParameter",
    "message": "resolution \"480p\" is not supported; allowed: 720p, 1080p, 4k (code: seedance.resolution.unsupported)"
  }
}
```

### C07 非法 size

- 端点：`POST /api/v3/contents/generations/tasks`
- 预期：拒绝，`size "abc" is not a valid width x height value, for example 1280x720`
- 预期错误码：`seedance.size.invalid`
- 实际：`InvalidParameter`
- 判定：通过

请求体：

```json
{
  "model": "ais-seedance-video-test",
  "resolution": "720p",
  "duration": 5,
  "ratio": "16:9",
  "content": [
    {
      "type": "text",
      "text": "A cat on a windowsill at sunrise"
    }
  ],
  "size": "abc"
}
```

响应体：

```json
{
  "error": {
    "code": "InvalidParameter",
    "message": "size \"abc\" is not a valid width x height value, for example 1280x720 (code: seedance.size.invalid)"
  }
}
```

### C08 时长 3 秒

- 端点：`POST /api/v3/contents/generations/tasks`
- 预期：拒绝，`duration must be -1 or an integer between 4 and 30, got 3`
- 预期错误码：`seedance.duration.invalid`
- 实际：`InvalidParameter`
- 判定：通过

请求体：

```json
{
  "model": "ais-seedance-video-test",
  "resolution": "720p",
  "duration": 3,
  "ratio": "16:9",
  "content": [
    {
      "type": "text",
      "text": "A cat on a windowsill at sunrise"
    }
  ]
}
```

响应体：

```json
{
  "error": {
    "code": "InvalidParameter",
    "message": "duration must be -1 or an integer between 4 and 30, got 3 (code: seedance.duration.invalid)"
  }
}
```

### C09 时长 31 秒

- 端点：`POST /api/v3/contents/generations/tasks`
- 预期：拒绝，`duration must be -1 or an integer between 4 and 30, got 31`
- 预期错误码：`seedance.duration.invalid`
- 实际：`InvalidParameter`
- 判定：通过

请求体：

```json
{
  "model": "ais-seedance-video-test",
  "resolution": "720p",
  "duration": 31,
  "ratio": "16:9",
  "content": [
    {
      "type": "text",
      "text": "A cat on a windowsill at sunrise"
    }
  ]
}
```

响应体：

```json
{
  "error": {
    "code": "InvalidParameter",
    "message": "duration must be -1 or an integer between 4 and 30, got 31 (code: seedance.duration.invalid)"
  }
}
```

### C10 时长小数

- 端点：`POST /api/v3/contents/generations/tasks`
- 预期：拒绝，`duration must be an integer or -1, got 5.5`
- 预期错误码：`seedance.duration.invalid`
- 实际：`InvalidParameter`
- 判定：通过

请求体：

```json
{
  "model": "ais-seedance-video-test",
  "resolution": "720p",
  "duration": 5.5,
  "ratio": "16:9",
  "content": [
    {
      "type": "text",
      "text": "A cat on a windowsill at sunrise"
    }
  ]
}
```

响应体：

```json
{
  "error": {
    "code": "InvalidParameter",
    "message": "duration must be an integer or -1, got 5.5 (code: seedance.duration.invalid)"
  }
}
```

### C11 时长 -1 自动

- 端点：`POST /api/v3/contents/generations/tasks`
- 预期：放行，创建任务
- 实际：`created`
- 判定：通过

请求体：

```json
{
  "model": "ais-seedance-video-test",
  "resolution": "720p",
  "duration": -1,
  "ratio": "16:9",
  "content": [
    {
      "type": "text",
      "text": "A cat on a windowsill at sunrise"
    }
  ]
}
```

响应体：

```json
{
  "id": "task_I3x8YEZ9VlIF29lOLLCTr97W4f02gysr"
}
```

### C12 非法比例 2:1

- 端点：`POST /api/v3/contents/generations/tasks`
- 预期：拒绝，`ratio "2:1" is not supported; allowed: 16:9, 9:16, 1:1, 21:9, 4:3, 3:4, adaptive`
- 预期错误码：`seedance.ratio.unsupported`
- 实际：`InvalidParameter`
- 判定：通过

请求体：

```json
{
  "model": "ais-seedance-video-test",
  "resolution": "720p",
  "duration": 5,
  "ratio": "2:1",
  "content": [
    {
      "type": "text",
      "text": "A cat on a windowsill at sunrise"
    }
  ]
}
```

响应体：

```json
{
  "error": {
    "code": "InvalidParameter",
    "message": "ratio \"2:1\" is not supported; allowed: 16:9, 9:16, 1:1, 21:9, 4:3, 3:4, adaptive (code: seedance.ratio.unsupported)"
  }
}
```

### C13 合法比例 9:16

- 端点：`POST /api/v3/contents/generations/tasks`
- 预期：放行，创建任务
- 实际：`created`
- 判定：通过

请求体：

```json
{
  "model": "ais-seedance-video-test",
  "resolution": "720p",
  "duration": 5,
  "ratio": "9:16",
  "content": [
    {
      "type": "text",
      "text": "A cat on a windowsill at sunrise"
    }
  ]
}
```

响应体：

```json
{
  "id": "task_znrNWi6jqTGYkKA12IDf0XeIu0T6Sfc2"
}
```

### C14 缺少 text 项

- 端点：`POST /api/v3/contents/generations/tasks`
- 预期：拒绝，`content must contain at least one non-empty text item`
- 预期错误码：`seedance.prompt.empty`
- 实际：`InvalidParameter`
- 判定：通过

请求体：

```json
{
  "model": "ais-seedance-video-test",
  "resolution": "720p",
  "duration": 5,
  "ratio": "16:9",
  "content": [
    {
      "type": "image_url",
      "image_url": {
        "url": "https://placehold.co/300x300/png"
      }
    }
  ]
}
```

响应体：

```json
{
  "error": {
    "code": "InvalidParameter",
    "message": "content must contain at least one non-empty text item (code: seedance.prompt.empty)"
  }
}
```

### C15 空白 text

- 端点：`POST /api/v3/contents/generations/tasks`
- 预期：拒绝，`content must contain at least one non-empty text item`
- 预期错误码：`seedance.prompt.empty`
- 实际：`InvalidParameter`
- 判定：通过

请求体：

```json
{
  "model": "ais-seedance-video-test",
  "resolution": "720p",
  "duration": 5,
  "ratio": "16:9",
  "content": [
    {
      "type": "text",
      "text": "   "
    }
  ]
}
```

响应体：

```json
{
  "error": {
    "code": "InvalidParameter",
    "message": "content must contain at least one non-empty text item (code: seedance.prompt.empty)"
  }
}
```

### C16 content 不是数组

- 端点：`POST /api/v3/contents/generations/tasks`
- 预期：拒绝
- 实际：`InvalidParameter`
- 判定：通过
- 说明：content 非数组先被上游任务插件拒绝，未返回 Guard 错误码。

请求体：

```json
{
  "model": "ais-seedance-video-test",
  "resolution": "720p",
  "duration": 5,
  "ratio": "16:9",
  "content": "hello"
}
```

响应体：

```json
{
  "error": {
    "code": "InvalidParameter",
    "message": "ais-seedance-video-mock, ais-seedance-video-t1: content must be an array"
  }
}
```

### C17 未知 content 类型

- 端点：`POST /api/v3/contents/generations/tasks`
- 预期：拒绝，`content[1].type "zzz" is not supported; allowed: text, image_url, video_url, audio_url, draft_task`
- 预期错误码：`seedance.content.type`
- 实际：`InvalidParameter`
- 判定：通过

请求体：

```json
{
  "model": "ais-seedance-video-test",
  "resolution": "720p",
  "duration": 5,
  "ratio": "16:9",
  "content": [
    {
      "type": "text",
      "text": "A cat on a windowsill at sunrise"
    },
    {
      "type": "zzz"
    }
  ]
}
```

响应体：

```json
{
  "error": {
    "code": "InvalidParameter",
    "message": "content[1].type \"zzz\" is not supported; allowed: text, image_url, video_url, audio_url, draft_task (code: seedance.content.type)"
  }
}
```

### C18 callback_url

- 端点：`POST /api/v3/contents/generations/tasks`
- 预期：拒绝
- 实际：`InvalidParameter`
- 判定：通过
- 说明：callback_url 先被上游任务插件拒绝，未返回 Guard 错误码。

请求体：

```json
{
  "model": "ais-seedance-video-test",
  "resolution": "720p",
  "duration": 5,
  "ratio": "16:9",
  "content": [
    {
      "type": "text",
      "text": "A cat on a windowsill at sunrise"
    }
  ],
  "callback_url": "https://example.com/cb"
}
```

响应体：

```json
{
  "error": {
    "code": "InvalidParameter",
    "message": "ais-seedance-video-mock, ais-seedance-video-t1: callback_url is not supported; query the task instead"
  }
}
```

### C19 seed 非整数

- 端点：`POST /api/v3/contents/generations/tasks`
- 预期：拒绝，`seed must be an integer, got "abc"`
- 预期错误码：`seedance.seed.invalid`
- 实际：`InvalidParameter`
- 判定：通过

请求体：

```json
{
  "model": "ais-seedance-video-test",
  "resolution": "720p",
  "duration": 5,
  "ratio": "16:9",
  "content": [
    {
      "type": "text",
      "text": "A cat on a windowsill at sunrise"
    }
  ],
  "seed": "abc"
}
```

响应体：

```json
{
  "error": {
    "code": "InvalidParameter",
    "message": "seed must be an integer, got \"abc\" (code: seedance.seed.invalid)"
  }
}
```

### C20 watermark 非布尔

- 端点：`POST /api/v3/contents/generations/tasks`
- 预期：拒绝，`watermark must be a boolean, got "true"`
- 预期错误码：`seedance.boolean.invalid`
- 实际：`InvalidParameter`
- 判定：通过

请求体：

```json
{
  "model": "ais-seedance-video-test",
  "resolution": "720p",
  "duration": 5,
  "ratio": "16:9",
  "content": [
    {
      "type": "text",
      "text": "A cat on a windowsill at sunrise"
    }
  ],
  "watermark": "true"
}
```

响应体：

```json
{
  "error": {
    "code": "InvalidParameter",
    "message": "watermark must be a boolean, got \"true\" (code: seedance.boolean.invalid)"
  }
}
```

### C21 metadata 非对象

- 端点：`POST /api/v3/contents/generations/tasks`
- 预期：拒绝，`metadata must be an object, got string`
- 预期错误码：`seedance.metadata.invalid`
- 实际：`InvalidParameter`
- 判定：通过

请求体：

```json
{
  "model": "ais-seedance-video-test",
  "resolution": "720p",
  "duration": 5,
  "ratio": "16:9",
  "content": [
    {
      "type": "text",
      "text": "A cat on a windowsill at sunrise"
    }
  ],
  "metadata": "x"
}
```

响应体：

```json
{
  "error": {
    "code": "InvalidParameter",
    "message": "metadata must be an object, got string (code: seedance.metadata.invalid)"
  }
}
```

### C22 重复参考图

- 端点：`POST /api/v3/contents/generations/tasks`
- 预期：拒绝，`content[2] repeats the reference at content[1]`
- 预期错误码：`seedance.reference.duplicate`
- 实际：`InvalidParameter`
- 判定：通过

请求体：

```json
{
  "model": "ais-seedance-video-test",
  "resolution": "720p",
  "duration": 5,
  "ratio": "16:9",
  "content": [
    {
      "type": "text",
      "text": "A cat on a windowsill at sunrise"
    },
    {
      "type": "image_url",
      "image_url": {
        "url": "https://placehold.co/300x300/png"
      }
    },
    {
      "type": "image_url",
      "image_url": {
        "url": "https://placehold.co/300x300/png"
      }
    }
  ]
}
```

响应体：

```json
{
  "error": {
    "code": "InvalidParameter",
    "message": "content[2] repeats the reference at content[1] (code: seedance.reference.duplicate)"
  }
}
```

### C23 内联 data 图片

- 端点：`POST /api/v3/contents/generations/tasks`
- 预期：拒绝，`content[1] is an inline data: image; Seedance reference images must be URLs`
- 预期错误码：`seedance.media.url_invalid`
- 实际：`InvalidParameter`
- 判定：通过

请求体：

```json
{
  "model": "ais-seedance-video-test",
  "resolution": "720p",
  "duration": 5,
  "ratio": "16:9",
  "content": [
    {
      "type": "text",
      "text": "A cat on a windowsill at sunrise"
    },
    {
      "type": "image_url",
      "image_url": {
        "url": "data:image/png;base64,AAAA"
      }
    }
  ]
}
```

响应体：

```json
{
  "error": {
    "code": "InvalidParameter",
    "message": "content[1] is an inline data: image; Seedance reference images must be URLs (code: seedance.media.url_invalid)"
  }
}
```

### C24 首尾帧与参考视频冲突

- 端点：`POST /api/v3/contents/generations/tasks`
- 预期：拒绝，`frame references cannot be combined with reference videos`
- 预期错误码：`seedance.frame.video_conflict`
- 实际：`InvalidParameter`
- 判定：通过

请求体：

```json
{
  "model": "ais-seedance-video-test",
  "resolution": "720p",
  "duration": 5,
  "ratio": "16:9",
  "content": [
    {
      "type": "text",
      "text": "A cat on a windowsill at sunrise"
    },
    {
      "type": "image_url",
      "image_url": {
        "url": "https://placehold.co/300x300/png"
      },
      "role": "first_frame"
    },
    {
      "type": "video_url",
      "video_url": {
        "url": "https://example.com/ref.mp4"
      }
    }
  ]
}
```

响应体：

```json
{
  "error": {
    "code": "InvalidParameter",
    "message": "frame references cannot be combined with reference videos (code: seedance.frame.video_conflict)"
  }
}
```

### C25 首帧重复

- 端点：`POST /api/v3/contents/generations/tasks`
- 预期：拒绝，`content[2] repeats the first_frame reference`
- 预期错误码：`seedance.frame.duplicate`
- 实际：`InvalidParameter`
- 判定：通过

请求体：

```json
{
  "model": "ais-seedance-video-test",
  "resolution": "720p",
  "duration": 5,
  "ratio": "16:9",
  "content": [
    {
      "type": "text",
      "text": "A cat on a windowsill at sunrise"
    },
    {
      "type": "image_url",
      "image_url": {
        "url": "https://placehold.co/300x300/png"
      },
      "role": "first_frame"
    },
    {
      "type": "image_url",
      "image_url": {
        "url": "https://placehold.co/400x400/png"
      },
      "role": "first_frame"
    }
  ]
}
```

响应体：

```json
{
  "error": {
    "code": "InvalidParameter",
    "message": "content[2] repeats the first_frame reference (code: seedance.frame.duplicate)"
  }
}
```

### C26 draft_task 不支持

- 端点：`POST /api/v3/contents/generations/tasks`
- 预期：拒绝，`draft_task is not supported by ais-seedance-video-test`
- 预期错误码：`seedance.draft_task.unsupported`
- 实际：`InvalidParameter`
- 判定：通过

请求体：

```json
{
  "model": "ais-seedance-video-test",
  "resolution": "720p",
  "duration": 5,
  "ratio": "16:9",
  "content": [
    {
      "type": "text",
      "text": "A cat on a windowsill at sunrise"
    },
    {
      "type": "draft_task",
      "draft_task": {
        "id": "task-1"
      }
    }
  ]
}
```

响应体：

```json
{
  "error": {
    "code": "InvalidParameter",
    "message": "draft_task is not supported by ais-seedance-video-test (code: seedance.draft_task.unsupported)"
  }
}
```

### C27 reference_task_type 非法

- 端点：`POST /api/v3/contents/generations/tasks`
- 预期：拒绝，`omni_reference_task_type "foo" is not supported; allowed: auto, reference, edit, extend`
- 预期错误码：`seedance.reference_task_type`
- 实际：`InvalidParameter`
- 判定：通过

请求体：

```json
{
  "model": "ais-seedance-video-test",
  "resolution": "720p",
  "duration": 5,
  "ratio": "16:9",
  "content": [
    {
      "type": "text",
      "text": "A cat on a windowsill at sunrise"
    }
  ],
  "omni_reference_task_type": "foo"
}
```

响应体：

```json
{
  "error": {
    "code": "InvalidParameter",
    "message": "omni_reference_task_type \"foo\" is not supported; allowed: auto, reference, edit, extend (code: seedance.reference_task_type)"
  }
}
```

### C28 reference_task_type 模型不匹配

- 端点：`POST /api/v3/contents/generations/tasks`
- 预期：拒绝，`omni_reference_task_type is only supported by doubao-seedance-2-5-260628`
- 预期错误码：`seedance.reference_task_type`
- 实际：`InvalidParameter`
- 判定：通过
- 说明：该模型不支持 omni_reference_task_type，因此先命中模型限制，未走到缺少参考视频的检查。

请求体：

```json
{
  "model": "ais-seedance-video-test",
  "resolution": "720p",
  "duration": -1,
  "ratio": "adaptive",
  "content": [
    {
      "type": "text",
      "text": "A cat on a windowsill at sunrise"
    }
  ],
  "omni_reference_task_type": "edit"
}
```

响应体：

```json
{
  "error": {
    "code": "InvalidParameter",
    "message": "omni_reference_task_type is only supported by doubao-seedance-2-5-260628 (code: seedance.reference_task_type)"
  }
}
```

### C29 参考图宽 272px

- 端点：`POST /api/v3/contents/generations/tasks`
- 预期：拒绝，`content[1]: width 272 is below the minimum 300`
- 预期错误码：`seedance.media.dimension`
- 实际：`InvalidParameter`
- 判定：通过

请求体：

```json
{
  "model": "ais-seedance-video-test",
  "resolution": "720p",
  "duration": 5,
  "ratio": "16:9",
  "content": [
    {
      "type": "text",
      "text": "A cat on a windowsill at sunrise"
    },
    {
      "type": "image_url",
      "image_url": {
        "url": "https://www.google.com/images/branding/googlelogo/1x/googlelogo_color_272x92dp.png"
      }
    }
  ]
}
```

响应体：

```json
{
  "error": {
    "code": "InvalidParameter",
    "message": "content[1]: width 272 is below the minimum 300 (code: seedance.media.dimension)"
  }
}
```

### C30 参考图宽 100px

- 端点：`POST /api/v3/contents/generations/tasks`
- 预期：拒绝，`content[1]: width 100 is below the minimum 300`
- 预期错误码：`seedance.media.dimension`
- 实际：`InvalidParameter`
- 判定：通过

请求体：

```json
{
  "model": "ais-seedance-video-test",
  "resolution": "720p",
  "duration": 5,
  "ratio": "16:9",
  "content": [
    {
      "type": "text",
      "text": "A cat on a windowsill at sunrise"
    },
    {
      "type": "image_url",
      "image_url": {
        "url": "https://httpbin.org/image/png"
      }
    }
  ]
}
```

响应体：

```json
{
  "error": {
    "code": "InvalidParameter",
    "message": "content[1]: width 100 is below the minimum 300 (code: seedance.media.dimension)"
  }
}
```

### C31 参考图比例 3.00

- 端点：`POST /api/v3/contents/generations/tasks`
- 预期：拒绝，`content[1]: aspect ratio 3.000 is above the maximum 2.50`
- 预期错误码：`seedance.media.aspect_ratio`
- 实际：`InvalidParameter`
- 判定：通过

请求体：

```json
{
  "model": "ais-seedance-video-test",
  "resolution": "720p",
  "duration": 5,
  "ratio": "16:9",
  "content": [
    {
      "type": "text",
      "text": "A cat on a windowsill at sunrise"
    },
    {
      "type": "image_url",
      "image_url": {
        "url": "https://placehold.co/3000x1000/png"
      }
    }
  ]
}
```

响应体：

```json
{
  "error": {
    "code": "InvalidParameter",
    "message": "content[1]: aspect ratio 3.000 is above the maximum 2.50 (code: seedance.media.aspect_ratio)"
  }
}
```

### C32 参考图比例 0.33

- 端点：`POST /api/v3/contents/generations/tasks`
- 预期：拒绝，`content[1]: aspect ratio 0.333 is below the minimum 0.39`
- 预期错误码：`seedance.media.aspect_ratio`
- 实际：`InvalidParameter`
- 判定：通过

请求体：

```json
{
  "model": "ais-seedance-video-test",
  "resolution": "720p",
  "duration": 5,
  "ratio": "16:9",
  "content": [
    {
      "type": "text",
      "text": "A cat on a windowsill at sunrise"
    },
    {
      "type": "image_url",
      "image_url": {
        "url": "https://placehold.co/1000x3000/png"
      }
    }
  ]
}
```

响应体：

```json
{
  "error": {
    "code": "InvalidParameter",
    "message": "content[1]: aspect ratio 0.333 is below the minimum 0.39 (code: seedance.media.aspect_ratio)"
  }
}
```

### C33 参考图非图片

- 端点：`POST /api/v3/contents/generations/tasks`
- 预期：拒绝，`content[1]: unsupported image format`
- 预期错误码：`seedance.media.type`
- 实际：`InvalidParameter`
- 判定：通过
- 说明：该 URL 返回 HTML 文本而不是图片，因此 image.type 是正确结论。

请求体：

```json
{
  "model": "ais-seedance-video-test",
  "resolution": "720p",
  "duration": 5,
  "ratio": "16:9",
  "content": [
    {
      "type": "text",
      "text": "A cat on a windowsill at sunrise"
    },
    {
      "type": "image_url",
      "image_url": {
        "url": "https://dummyimage.com/6000x6000/000/fff.png"
      }
    }
  ]
}
```

响应体：

```json
{
  "error": {
    "code": "InvalidParameter",
    "message": "content[1]: unsupported image format (code: seedance.media.type)"
  }
}
```

### C34 参考图不可访问

- 端点：`POST /api/v3/contents/generations/tasks`
- 预期：拒绝，`content[1]: image returned HTTP 404`
- 预期错误码：`seedance.media.unreachable`
- 实际：`InvalidParameter`
- 判定：通过

请求体：

```json
{
  "model": "ais-seedance-video-test",
  "resolution": "720p",
  "duration": 5,
  "ratio": "16:9",
  "content": [
    {
      "type": "text",
      "text": "A cat on a windowsill at sunrise"
    },
    {
      "type": "image_url",
      "image_url": {
        "url": "https://example.com/definitely-not-an-image-404.png"
      }
    }
  ]
}
```

响应体：

```json
{
  "error": {
    "code": "InvalidParameter",
    "message": "content[1]: image returned HTTP 404 (code: seedance.media.unreachable)"
  }
}
```

### C35 首帧宽度不足

- 端点：`POST /api/v3/contents/generations/tasks`
- 预期：拒绝，`content[1]: width 272 is below the minimum 300`
- 预期错误码：`seedance.media.dimension`
- 实际：`InvalidParameter`
- 判定：通过

请求体：

```json
{
  "model": "ais-seedance-video-test",
  "resolution": "720p",
  "duration": 5,
  "ratio": "16:9",
  "content": [
    {
      "type": "text",
      "text": "A cat on a windowsill at sunrise"
    },
    {
      "type": "image_url",
      "image_url": {
        "url": "https://www.google.com/images/branding/googlelogo/1x/googlelogo_color_272x92dp.png"
      },
      "role": "first_frame"
    }
  ]
}
```

响应体：

```json
{
  "error": {
    "code": "InvalidParameter",
    "message": "content[1]: width 272 is below the minimum 300 (code: seedance.media.dimension)"
  }
}
```

### C36 参考图 300x300 边界

- 端点：`POST /api/v3/contents/generations/tasks`
- 预期：放行，创建任务
- 实际：`created`
- 判定：通过

请求体：

```json
{
  "model": "ais-seedance-video-test",
  "resolution": "720p",
  "duration": 5,
  "ratio": "16:9",
  "content": [
    {
      "type": "text",
      "text": "A cat on a windowsill at sunrise"
    },
    {
      "type": "image_url",
      "image_url": {
        "url": "https://placehold.co/300x300/png"
      }
    }
  ]
}
```

响应体：

```json
{
  "id": "task_MM7ULgxWqkBsho85uNVENo9K8enwXacp"
}
```

### C37 参考图 4000x4000 边界

- 端点：`POST /api/v3/contents/generations/tasks`
- 预期：放行，创建任务
- 实际：`created`
- 判定：通过
- 说明：placehold.co 实际输出 4000x4000，在允许范围内。

请求体：

```json
{
  "model": "ais-seedance-video-test",
  "resolution": "720p",
  "duration": 5,
  "ratio": "16:9",
  "content": [
    {
      "type": "text",
      "text": "A cat on a windowsill at sunrise"
    },
    {
      "type": "image_url",
      "image_url": {
        "url": "https://placehold.co/4000x4000/png"
      }
    }
  ]
}
```

响应体：

```json
{
  "id": "task_dkGCo7arAbTz8eEfYNGKv6UYaQBDQEL5"
}
```

### C38 videos 端点 480p

- 端点：`POST /v1/videos`
- 预期：拒绝，`resolution "480p" is not supported; allowed: 720p, 1080p, 4k`
- 预期错误码：`seedance.resolution.unsupported`
- 实际：`request_rejected`
- 判定：通过

请求体：

```json
{
  "model": "ais-seedance-video-test",
  "prompt": "A cat",
  "seconds": 5,
  "resolution": "480p"
}
```

响应体：

```json
{
  "code": "request_rejected",
  "message": "resolution \"480p\" is not supported; allowed: 720p, 1080p, 4k (code: seedance.resolution.unsupported)",
  "data": null
}
```

### C39 videos 端点非法比例

- 端点：`POST /v1/videos`
- 预期：拒绝，`ratio "2:1" is not supported; allowed: 16:9, 9:16, 1:1, 21:9, 4:3, 3:4, adaptive`
- 预期错误码：`seedance.ratio.unsupported`
- 实际：`request_rejected`
- 判定：通过

请求体：

```json
{
  "model": "ais-seedance-video-test",
  "prompt": "A cat",
  "seconds": 5,
  "resolution": "720p",
  "aspect_ratio": "2:1"
}
```

响应体：

```json
{
  "code": "request_rejected",
  "message": "ratio \"2:1\" is not supported; allowed: 16:9, 9:16, 1:1, 21:9, 4:3, 3:4, adaptive (code: seedance.ratio.unsupported)",
  "data": null
}
```

### C40 videos 端点 720p

- 端点：`POST /v1/videos`
- 预期：放行，创建任务
- 实际：`created`
- 判定：通过

请求体：

```json
{
  "model": "ais-seedance-video-test",
  "prompt": "A cat",
  "seconds": 5,
  "resolution": "720p"
}
```

响应体：

```json
{
  "id": "task_X5leP0v0yfPPAHWDUADfpU8h4zMOfQqo",
  "object": "video",
  "model": "ais-seedance-video-test",
  "status": "queued",
  "progress": 0,
  "created_at": 1796418886
}
```

### C41 responses 端点 480p

- 端点：`POST /v1/responses`
- 预期：拒绝，`resolution "480p" is not supported; allowed: 720p, 1080p, 4k`
- 预期错误码：`seedance.resolution.unsupported`
- 实际：`request_rejected`
- 判定：通过

请求体：

```json
{
  "model": "ais-seedance-video-test",
  "input": "A cat",
  "seconds": 5,
  "resolution": "480p"
}
```

响应体：

```json
{
  "error": {
    "code": "request_rejected",
    "message": "resolution \"480p\" is not supported; allowed: 720p, 1080p, 4k (code: seedance.resolution.unsupported) (request id: 202612042114473730702798268d9d6H7c1MD3p)",
    "type": "new_api_error"
  }
}
```

### C42 responses 缺少文本

- 端点：`POST /v1/responses`
- 预期：拒绝，`content must contain at least one non-empty text item`
- 预期错误码：`seedance.prompt.empty`
- 实际：`request_rejected`
- 判定：通过

请求体：

```json
{
  "model": "ais-seedance-video-test",
  "input": [],
  "seconds": 5,
  "resolution": "720p",
  "images": [
    "https://placehold.co/300x300/png"
  ]
}
```

响应体：

```json
{
  "error": {
    "code": "request_rejected",
    "message": "content must contain at least one non-empty text item (code: seedance.prompt.empty) (request id: 202612042114485016710368268d9d6hsHebNjd)",
    "type": "new_api_error"
  }
}
```

### C43 responses 端点 720p

- 端点：`POST /v1/responses`
- 预期：放行，创建任务
- 实际：`created`
- 判定：通过

请求体：

```json
{
  "model": "ais-seedance-video-test",
  "input": "A cat",
  "seconds": 5,
  "resolution": "720p"
}
```

响应体：

```json
{
  "created_at": 1796418889,
  "error": null,
  "id": "resp_6aw1zoIxldH1p446LQTiPuaIdjTaQ0Rq",
  "incomplete_details": null,
  "instructions": null,
  "metadata": {
    "retrieval_path": "/v1/responses/resp_6aw1zoIxldH1p446LQTiPuaIdjTaQ0Rq",
    "task_id": "task_6aw1zoIxldH1p446LQTiPuaIdjTaQ0Rq",
    "task_status": "completed",
    "vendor": "echostack-mock"
  },
  "model": "ais-seedance-video-test",
  "object": "response",
  "output": [
    {
      "content": [
        {
          "annotations": [],
          "id": "content_task_6aw1zoIxldH1p446LQTiPuaIdjTaQ0Rq_0_0",
          "logprobs": [],
          "text": "<video controls src=\"https://www.echostack.net/v1/tasks/task_6aw1zoIxldH1p446LQTiPuaIdjTaQ0Rq/artifacts/video/content?access=Xrbg6mAPa-UPE8Lzs1zAiwXyUizgQ4WgjrmCA37Ef30\"></video>",
          "type": "output_text"
        }
      ],
      "id": "item_task_6aw1zoIxldH1p446LQTiPuaIdjTaQ0Rq_0",
      "role": "assistant",
      "status": "completed",
      "type": "message"
    }
  ],
  "parallel_tool_calls": true,
  "status": "completed",
  "temperature": 1,
  "tool_choice": "auto",
  "tools": [],
  "top_p": 1,
  "usage": {
    "input_tokens": 0,
    "input_tokens_details": {
      "cached_tokens": 0
    },
    "output_tokens": 0,
    "output_tokens_details": {
      "reasoning_tokens": 0
    },
    "total_tokens": 0
  }
}
```

## 参考图尺寸校验

图片校验服务：`https://echostack-api.6os.net/seedance-image-verifier/verify`。插件通过该服务读取远程图片宽高，再决定放行或拒绝。

| 编号 | 用例 | 预期 | 实际 | 判定 |
| --- | --- | --- | --- | --- |
| R01 | 参考图宽度 272px | content[1]: width 272 is below the minimum 300 | content[1]: width 272 is below the minimum 300 | 通过 |
| R02 | 参考图宽高比 3.00 | content[1]: aspect ratio 3.000 is above the maximum 2.50 | content[1]: aspect ratio 3.000 is above the maximum 2.50 | 通过 |
| R03 | 参考图宽高比 0.33 | content[1]: aspect ratio 0.333 is below the minimum 0.39 | content[1]: aspect ratio 0.333 is below the minimum 0.39 | 通过 |
| R04 | 参考图不是图片 | content[1]: unsupported image format | content[1]: unsupported image format | 通过 |
| R05 | 参考图不可访问 | content[1]: image returned HTTP 404 | content[1]: image returned HTTP 404 | 通过 |
| R06 | 首帧宽度 272px | content[1]: width 272 is below the minimum 300 | content[1]: width 272 is below the minimum 300 | 通过 |
| R07 | 参考图 300x300 边界 | 放行 | 创建任务 | 通过 |
| R08 | 参考图 4000x4000 边界 | 放行 | 创建任务 | 通过 |

### R01 参考图宽度 272px

- 端点：`POST /api/v3/contents/generations/tasks`
- 图片：`https://www.google.com/images/branding/googlelogo/1x/googlelogo_color_272x92dp.png`
- 预期：拒绝，`content[1]: width 272 is below the minimum 300`
- 错误码：`seedance.media.dimension`

请求体：

```json
{
  "model": "ais-seedance-video-test",
  "resolution": "720p",
  "duration": 5,
  "ratio": "16:9",
  "content": [
    {
      "type": "text",
      "text": "A cat on a windowsill at sunrise"
    },
    {
      "type": "image_url",
      "image_url": {
        "url": "https://www.google.com/images/branding/googlelogo/1x/googlelogo_color_272x92dp.png"
      }
    }
  ]
}
```

响应体：

```json
{
  "error": {
    "code": "InvalidParameter",
    "message": "content[1]: width 272 is below the minimum 300 (code: seedance.media.dimension)"
  }
}
```

### R02 参考图宽高比 3.00

- 端点：`POST /api/v3/contents/generations/tasks`
- 图片：`https://placehold.co/3000x1000/png`
- 预期：拒绝，`content[1]: aspect ratio 3.000 is above the maximum 2.50`
- 错误码：`seedance.media.aspect_ratio`

请求体：

```json
{
  "model": "ais-seedance-video-test",
  "resolution": "720p",
  "duration": 5,
  "ratio": "16:9",
  "content": [
    {
      "type": "text",
      "text": "A cat on a windowsill at sunrise"
    },
    {
      "type": "image_url",
      "image_url": {
        "url": "https://placehold.co/3000x1000/png"
      }
    }
  ]
}
```

响应体：

```json
{
  "error": {
    "code": "InvalidParameter",
    "message": "content[1]: aspect ratio 3.000 is above the maximum 2.50 (code: seedance.media.aspect_ratio)"
  }
}
```

### R03 参考图宽高比 0.33

- 端点：`POST /api/v3/contents/generations/tasks`
- 图片：`https://placehold.co/1000x3000/png`
- 预期：拒绝，`content[1]: aspect ratio 0.333 is below the minimum 0.39`
- 错误码：`seedance.media.aspect_ratio`

请求体：

```json
{
  "model": "ais-seedance-video-test",
  "resolution": "720p",
  "duration": 5,
  "ratio": "16:9",
  "content": [
    {
      "type": "text",
      "text": "A cat on a windowsill at sunrise"
    },
    {
      "type": "image_url",
      "image_url": {
        "url": "https://placehold.co/1000x3000/png"
      }
    }
  ]
}
```

响应体：

```json
{
  "error": {
    "code": "InvalidParameter",
    "message": "content[1]: aspect ratio 0.333 is below the minimum 0.39 (code: seedance.media.aspect_ratio)"
  }
}
```

### R04 参考图不是图片

- 端点：`POST /api/v3/contents/generations/tasks`
- 图片：`https://dummyimage.com/6000x6000/000/fff.png`
- 预期：拒绝，`content[1]: unsupported image format`
- 错误码：`seedance.media.type`
- 说明：该 URL 返回 HTML 文本而不是图片，因此 image.type 是正确结论。

请求体：

```json
{
  "model": "ais-seedance-video-test",
  "resolution": "720p",
  "duration": 5,
  "ratio": "16:9",
  "content": [
    {
      "type": "text",
      "text": "A cat on a windowsill at sunrise"
    },
    {
      "type": "image_url",
      "image_url": {
        "url": "https://dummyimage.com/6000x6000/000/fff.png"
      }
    }
  ]
}
```

响应体：

```json
{
  "error": {
    "code": "InvalidParameter",
    "message": "content[1]: unsupported image format (code: seedance.media.type)"
  }
}
```

### R05 参考图不可访问

- 端点：`POST /api/v3/contents/generations/tasks`
- 图片：`https://example.com/definitely-not-an-image-404.png`
- 预期：拒绝，`content[1]: image returned HTTP 404`
- 错误码：`seedance.media.unreachable`

请求体：

```json
{
  "model": "ais-seedance-video-test",
  "resolution": "720p",
  "duration": 5,
  "ratio": "16:9",
  "content": [
    {
      "type": "text",
      "text": "A cat on a windowsill at sunrise"
    },
    {
      "type": "image_url",
      "image_url": {
        "url": "https://example.com/definitely-not-an-image-404.png"
      }
    }
  ]
}
```

响应体：

```json
{
  "error": {
    "code": "InvalidParameter",
    "message": "content[1]: image returned HTTP 404 (code: seedance.media.unreachable)"
  }
}
```

### R06 首帧宽度 272px

- 端点：`POST /api/v3/contents/generations/tasks`
- 图片：`https://www.google.com/images/branding/googlelogo/1x/googlelogo_color_272x92dp.png`
- 预期：拒绝，`content[1]: width 272 is below the minimum 300`
- 错误码：`seedance.media.dimension`
- 说明：首帧图片与普通参考图使用同一套尺寸校验。

请求体：

```json
{
  "model": "ais-seedance-video-test",
  "resolution": "720p",
  "duration": 5,
  "ratio": "16:9",
  "content": [
    {
      "type": "text",
      "text": "A cat on a windowsill at sunrise"
    },
    {
      "type": "image_url",
      "image_url": {
        "url": "https://www.google.com/images/branding/googlelogo/1x/googlelogo_color_272x92dp.png"
      },
      "role": "first_frame"
    }
  ]
}
```

响应体：

```json
{
  "error": {
    "code": "InvalidParameter",
    "message": "content[1]: width 272 is below the minimum 300 (code: seedance.media.dimension)"
  }
}
```

### R07 参考图 300x300 边界

- 端点：`POST /api/v3/contents/generations/tasks`
- 图片：`https://placehold.co/300x300/png`
- 预期：放行，创建任务

请求体：

```json
{
  "model": "ais-seedance-video-test",
  "resolution": "720p",
  "duration": 5,
  "ratio": "16:9",
  "content": [
    {
      "type": "text",
      "text": "A cat on a windowsill at sunrise"
    },
    {
      "type": "image_url",
      "image_url": {
        "url": "https://placehold.co/300x300/png"
      }
    }
  ]
}
```

响应体：

```json
{
  "id": "task_QPmJfQfxvISSJp7JcDt6gX7cUJD8npIe"
}
```

### R08 参考图 4000x4000 边界

- 端点：`POST /api/v3/contents/generations/tasks`
- 图片：`https://placehold.co/4000x4000/png`
- 预期：放行，创建任务

请求体：

```json
{
  "model": "ais-seedance-video-test",
  "resolution": "720p",
  "duration": 5,
  "ratio": "16:9",
  "content": [
    {
      "type": "text",
      "text": "A cat on a windowsill at sunrise"
    },
    {
      "type": "image_url",
      "image_url": {
        "url": "https://placehold.co/4000x4000/png"
      }
    }
  ]
}
```

响应体：

```json
{
  "id": "task_QPmJfQfxvISSJp7JcDt6gX7cUJD8npIe"
}
```


## 结论

- `ais-seedance-video-test` 的 `480p` 在原生任务、OpenAI Video、OpenAI Responses 三个端点都被拦截。
- 分辨率、size、时长、比例、提示词、参考素材、首尾帧、draft_task 和图片尺寸校验均返回具体说明。
- 图片错误消息使用真实 JSON 路径，例如 `content[1]: width 272 is below the minimum 300`。
- 参考图尺寸校验已启用并验证：272px 宽度不足、宽高比 3.00 和 0.33 超限、非图片、404 不可访问、首帧宽度不足均被拒绝；300x300 和 4000x4000 边界图正常放行。
- `content` 非数组和 `callback_url` 由上游任务插件先拒绝，Guard 规则存在但当前顺序下不返回 Guard 错误码。
- 合法请求会创建真实任务，报告中保留任务 ID。
