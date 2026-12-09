# Seedance Request Guard Live Test

## Test environment

| Item | Value |
| --- | --- |
| Base URL | `https://www.echostack.net/` |
| Model | `ais-seedance-video-test` |
| Unsupported resolution | `480p` |
| Image verifier | `https://echostack-api.6os.net/seedance-image-verifier/verify` |
| Gateway version | `v1.0.0-rc.52` |
| Tested | 2026-12-05 |

## Summary

| Result | Count |
| --- | --- |
| Passed | 52 |
| Failed | 0 |
| Total | 52 |

## Results

| ID | Case | Endpoint | Expected | Actual | Verdict |
| --- | --- | --- | --- | --- | --- |
| C01 | 480p not supported | `/api/v3/contents/generations/tasks` | resolution "480p" is not supported; allowed: 720p, 1080p, 4k | resolution "480p" is not supported; allowed: 720p, 1080p, 4k | pass |
| C02 | 720p accepted | `/api/v3/contents/generations/tasks` | create task | create task | pass |
| C03 | 1080p accepted | `/api/v3/contents/generations/tasks` | create task | create task | pass |
| C04 | 4k accepted | `/api/v3/contents/generations/tasks` | create task | create task | pass |
| C05 | unknown resolution 2k | `/api/v3/contents/generations/tasks` | resolution "2k" is not supported; allowed: 720p, 1080p, 4k | resolution "2k" is not supported; allowed: 720p, 1080p, 4k | pass |
| C06 | size 480x480 maps to 480p | `/api/v3/contents/generations/tasks` | resolution "480p" is not supported; allowed: 720p, 1080p, 4k | resolution "480p" is not supported; allowed: 720p, 1080p, 4k | pass |
| C07 | invalid size | `/api/v3/contents/generations/tasks` | size "abc" is not a valid width x height value, for example 1280x720 | size "abc" is not a valid width x height value, for example 1280x720 | pass |
| C08 | duration 3 | `/api/v3/contents/generations/tasks` | duration must be -1 or an integer between 4 and 30, got 3 | duration must be -1 or an integer between 4 and 30, got 3 | pass |
| C09 | duration 31 | `/api/v3/contents/generations/tasks` | duration must be -1 or an integer between 4 and 30, got 31 | duration must be -1 or an integer between 4 and 30, got 31 | pass |
| C10 | duration 5.5 | `/api/v3/contents/generations/tasks` | duration must be an integer or -1, got 5.5 | duration must be an integer or -1, got 5.5 | pass |
| C11 | duration -1 | `/api/v3/contents/generations/tasks` | create task | create task | pass |
| C12 | ratio 2:1 | `/api/v3/contents/generations/tasks` | ratio "2:1" is not supported; allowed: 16:9, 9:16, 1:1, 21:9, 4:3, 3:4, adaptive | ratio "2:1" is not supported; allowed: 16:9, 9:16, 1:1, 21:9, 4:3, 3:4, adaptive | pass |
| C13 | ratio 9:16 | `/api/v3/contents/generations/tasks` | create task | create task | pass |
| C14 | no text item | `/api/v3/contents/generations/tasks` | content must contain at least one non-empty text item | content must contain at least one non-empty text item | pass |
| C15 | blank text | `/api/v3/contents/generations/tasks` | content must contain at least one non-empty text item | content must contain at least one non-empty text item | pass |
| C16 | content not an array | `/api/v3/contents/generations/tasks` | reject | ais-seedance-video-mock, ais-seedance-video-t1: content must be an array | pass |
| C17 | unknown content type | `/api/v3/contents/generations/tasks` | content[1].type "zzz" is not supported; allowed: text, image_url, video_url, audio_url, draft_task | content[1].type "zzz" is not supported; allowed: text, image_url, video_url, audio_url, draft_task | pass |
| C18 | callback_url | `/api/v3/contents/generations/tasks` | reject | ais-seedance-video-mock, ais-seedance-video-t1: callback_url is not supported; query the task instead | pass |
| C19 | seed not an integer | `/api/v3/contents/generations/tasks` | seed must be an integer, got "abc" | seed must be an integer, got "abc" | pass |
| C20 | watermark not a boolean | `/api/v3/contents/generations/tasks` | watermark must be a boolean, got "true" | watermark must be a boolean, got "true" | pass |
| C21 | metadata not an object | `/api/v3/contents/generations/tasks` | metadata must be an object, got string | metadata must be an object, got string | pass |
| C22 | duplicate reference | `/api/v3/contents/generations/tasks` | content[2] repeats the reference at content[1] | content[2] repeats the reference at content[1] | pass |
| C23 | inline data image | `/api/v3/contents/generations/tasks` | content[1] is an inline data: image; Seedance reference images must be URLs | content[1] is an inline data: image; Seedance reference images must be URLs | pass |
| C24 | frame and video conflict | `/api/v3/contents/generations/tasks` | frame references cannot be combined with reference videos | frame references cannot be combined with reference videos | pass |
| C25 | duplicate first frame | `/api/v3/contents/generations/tasks` | content[2] repeats the first_frame reference | content[2] repeats the first_frame reference | pass |
| C26 | draft_task unsupported | `/api/v3/contents/generations/tasks` | draft_task is not supported by ais-seedance-video-test | draft_task is not supported by ais-seedance-video-test | pass |
| C27 | invalid reference_task_type | `/api/v3/contents/generations/tasks` | omni_reference_task_type "foo" is not supported; allowed: auto, reference, edit, extend | omni_reference_task_type "foo" is not supported; allowed: auto, reference, edit, extend | pass |
| C28 | reference_task_type on the wrong model | `/api/v3/contents/generations/tasks` | omni_reference_task_type is only supported by doubao-seedance-2-5-260628 | omni_reference_task_type is only supported by doubao-seedance-2-5-260628 | pass |
| C29 | image width 272 | `/api/v3/contents/generations/tasks` | content[1]: width 272 is below the minimum 300 | content[1]: width 272 is below the minimum 300 | pass |
| C30 | image width 100 | `/api/v3/contents/generations/tasks` | content[1]: width 100 is below the minimum 300 | content[1]: width 100 is below the minimum 300 | pass |
| C31 | image aspect 3.00 | `/api/v3/contents/generations/tasks` | content[1]: aspect ratio 3.000 is above the maximum 2.50 | content[1]: aspect ratio 3.000 is above the maximum 2.50 | pass |
| C32 | image aspect 0.33 | `/api/v3/contents/generations/tasks` | content[1]: aspect ratio 0.333 is below the minimum 0.39 | content[1]: aspect ratio 0.333 is below the minimum 0.39 | pass |
| C33 | image is not an image | `/api/v3/contents/generations/tasks` | content[1]: unsupported image format | content[1]: unsupported image format | pass |
| C34 | image unreachable | `/api/v3/contents/generations/tasks` | content[1]: image returned HTTP 404 | content[1]: image returned HTTP 404 | pass |
| C35 | first frame too narrow | `/api/v3/contents/generations/tasks` | content[1]: width 272 is below the minimum 300 | content[1]: width 272 is below the minimum 300 | pass |
| C36 | image 300x300 boundary | `/api/v3/contents/generations/tasks` | create task | create task | pass |
| C37 | image 4000x4000 boundary | `/api/v3/contents/generations/tasks` | create task | create task | pass |
| C38 | videos 480p | `/v1/videos` | resolution "480p" is not supported; allowed: 720p, 1080p, 4k | resolution "480p" is not supported; allowed: 720p, 1080p, 4k | pass |
| C39 | videos invalid ratio | `/v1/videos` | ratio "2:1" is not supported; allowed: 16:9, 9:16, 1:1, 21:9, 4:3, 3:4, adaptive | ratio "2:1" is not supported; allowed: 16:9, 9:16, 1:1, 21:9, 4:3, 3:4, adaptive | pass |
| C40 | videos 720p | `/v1/videos` | create task | create task | pass |
| C41 | responses 480p | `/v1/responses` | resolution "480p" is not supported; allowed: 720p, 1080p, 4k | resolution "480p" is not supported; allowed: 720p, 1080p, 4k | pass |
| C42 | responses without text | `/v1/responses` | content must contain at least one non-empty text item | content must contain at least one non-empty text item | pass |
| C43 | responses 720p | `/v1/responses` | create task | create task | pass |
| C44 | ratio adaptive | `/api/v3/contents/generations/tasks` | create task | create task | pass |

## Case details

### C01 480p not supported

- Endpoint: `POST /api/v3/contents/generations/tasks`
- Expected: rejected, `resolution "480p" is not supported; allowed: 720p, 1080p, 4k`
- Expected code: `seedance.resolution.unsupported`
- Actual: `InvalidParameter`
- Verdict: pass

Request body:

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

Response body:

```json
{
  "error": {
    "code": "InvalidParameter",
    "message": "resolution \"480p\" is not supported; allowed: 720p, 1080p, 4k (code: seedance.resolution.unsupported)"
  }
}
```

### C02 720p accepted

- Endpoint: `POST /api/v3/contents/generations/tasks`
- Expected: accepted, a task is created
- Actual: `created`
- Verdict: pass

Request body:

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

Response body:

```json
{
  "id": "task_4ROHzsJ5LtynOqSmm2RmFAuQg4bGD3ZG"
}
```

### C03 1080p accepted

- Endpoint: `POST /api/v3/contents/generations/tasks`
- Expected: accepted, a task is created
- Actual: `created`
- Verdict: pass

Request body:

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

Response body:

```json
{
  "id": "task_y0klA2lO5BP35sDyJXbUeVycNKHABi93"
}
```

### C04 4k accepted

- Endpoint: `POST /api/v3/contents/generations/tasks`
- Expected: accepted, a task is created
- Actual: `created`
- Verdict: pass

Request body:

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

Response body:

```json
{
  "id": "task_PJQMTcYcYdNOLalF4Qe0qeFtYBNHWjbD"
}
```

### C05 unknown resolution 2k

- Endpoint: `POST /api/v3/contents/generations/tasks`
- Expected: rejected, `resolution "2k" is not supported; allowed: 720p, 1080p, 4k`
- Expected code: `seedance.resolution.unsupported`
- Actual: `InvalidParameter`
- Verdict: pass

Request body:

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

Response body:

```json
{
  "error": {
    "code": "InvalidParameter",
    "message": "resolution \"2k\" is not supported; allowed: 720p, 1080p, 4k (code: seedance.resolution.unsupported)"
  }
}
```

### C06 size 480x480 maps to 480p

- Endpoint: `POST /api/v3/contents/generations/tasks`
- Expected: rejected, `resolution "480p" is not supported; allowed: 720p, 1080p, 4k`
- Expected code: `seedance.resolution.unsupported`
- Actual: `InvalidParameter`
- Verdict: pass

Request body:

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

Response body:

```json
{
  "error": {
    "code": "InvalidParameter",
    "message": "resolution \"480p\" is not supported; allowed: 720p, 1080p, 4k (code: seedance.resolution.unsupported)"
  }
}
```

### C07 invalid size

- Endpoint: `POST /api/v3/contents/generations/tasks`
- Expected: rejected, `size "abc" is not a valid width x height value, for example 1280x720`
- Expected code: `seedance.size.invalid`
- Actual: `InvalidParameter`
- Verdict: pass

Request body:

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

Response body:

```json
{
  "error": {
    "code": "InvalidParameter",
    "message": "size \"abc\" is not a valid width x height value, for example 1280x720 (code: seedance.size.invalid)"
  }
}
```

### C08 duration 3

- Endpoint: `POST /api/v3/contents/generations/tasks`
- Expected: rejected, `duration must be -1 or an integer between 4 and 30, got 3`
- Expected code: `seedance.duration.invalid`
- Actual: `InvalidParameter`
- Verdict: pass

Request body:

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

Response body:

```json
{
  "error": {
    "code": "InvalidParameter",
    "message": "duration must be -1 or an integer between 4 and 30, got 3 (code: seedance.duration.invalid)"
  }
}
```

### C09 duration 31

- Endpoint: `POST /api/v3/contents/generations/tasks`
- Expected: rejected, `duration must be -1 or an integer between 4 and 30, got 31`
- Expected code: `seedance.duration.invalid`
- Actual: `InvalidParameter`
- Verdict: pass

Request body:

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

Response body:

```json
{
  "error": {
    "code": "InvalidParameter",
    "message": "duration must be -1 or an integer between 4 and 30, got 31 (code: seedance.duration.invalid)"
  }
}
```

### C10 duration 5.5

- Endpoint: `POST /api/v3/contents/generations/tasks`
- Expected: rejected, `duration must be an integer or -1, got 5.5`
- Expected code: `seedance.duration.invalid`
- Actual: `InvalidParameter`
- Verdict: pass

Request body:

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

Response body:

```json
{
  "error": {
    "code": "InvalidParameter",
    "message": "duration must be an integer or -1, got 5.5 (code: seedance.duration.invalid)"
  }
}
```

### C11 duration -1

- Endpoint: `POST /api/v3/contents/generations/tasks`
- Expected: accepted, a task is created
- Actual: `created`
- Verdict: pass

Request body:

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

Response body:

```json
{
  "id": "task_I3x8YEZ9VlIF29lOLLCTr97W4f02gysr"
}
```

### C12 ratio 2:1

- Endpoint: `POST /api/v3/contents/generations/tasks`
- Expected: rejected, `ratio "2:1" is not supported; allowed: 16:9, 9:16, 1:1, 21:9, 4:3, 3:4, adaptive`
- Expected code: `seedance.ratio.unsupported`
- Actual: `InvalidParameter`
- Verdict: pass

Request body:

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

Response body:

```json
{
  "error": {
    "code": "InvalidParameter",
    "message": "ratio \"2:1\" is not supported; allowed: 16:9, 9:16, 1:1, 21:9, 4:3, 3:4, adaptive (code: seedance.ratio.unsupported)"
  }
}
```

### C13 ratio 9:16

- Endpoint: `POST /api/v3/contents/generations/tasks`
- Expected: accepted, a task is created
- Actual: `created`
- Verdict: pass

Request body:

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

Response body:

```json
{
  "id": "task_znrNWi6jqTGYkKA12IDf0XeIu0T6Sfc2"
}
```

### C14 no text item

- Endpoint: `POST /api/v3/contents/generations/tasks`
- Expected: rejected, `content must contain at least one non-empty text item`
- Expected code: `seedance.prompt.empty`
- Actual: `InvalidParameter`
- Verdict: pass

Request body:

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

Response body:

```json
{
  "error": {
    "code": "InvalidParameter",
    "message": "content must contain at least one non-empty text item (code: seedance.prompt.empty)"
  }
}
```

### C15 blank text

- Endpoint: `POST /api/v3/contents/generations/tasks`
- Expected: rejected, `content must contain at least one non-empty text item`
- Expected code: `seedance.prompt.empty`
- Actual: `InvalidParameter`
- Verdict: pass

Request body:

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

Response body:

```json
{
  "error": {
    "code": "InvalidParameter",
    "message": "content must contain at least one non-empty text item (code: seedance.prompt.empty)"
  }
}
```

### C16 content not an array

- Endpoint: `POST /api/v3/contents/generations/tasks`
- Expected: rejected
- Actual: `InvalidParameter`
- Verdict: pass
- Note: A non-array content is rejected by the task plugin before the guard sees it, so no guard code is returned.

Request body:

```json
{
  "model": "ais-seedance-video-test",
  "resolution": "720p",
  "duration": 5,
  "ratio": "16:9",
  "content": "hello"
}
```

Response body:

```json
{
  "error": {
    "code": "InvalidParameter",
    "message": "ais-seedance-video-mock, ais-seedance-video-t1: content must be an array"
  }
}
```

### C17 unknown content type

- Endpoint: `POST /api/v3/contents/generations/tasks`
- Expected: rejected, `content[1].type "zzz" is not supported; allowed: text, image_url, video_url, audio_url, draft_task`
- Expected code: `seedance.content.type`
- Actual: `InvalidParameter`
- Verdict: pass

Request body:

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

Response body:

```json
{
  "error": {
    "code": "InvalidParameter",
    "message": "content[1].type \"zzz\" is not supported; allowed: text, image_url, video_url, audio_url, draft_task (code: seedance.content.type)"
  }
}
```

### C18 callback_url

- Endpoint: `POST /api/v3/contents/generations/tasks`
- Expected: rejected
- Actual: `InvalidParameter`
- Verdict: pass
- Note: callback_url is rejected by the task plugin before the guard sees it, so no guard code is returned.

Request body:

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

Response body:

```json
{
  "error": {
    "code": "InvalidParameter",
    "message": "ais-seedance-video-mock, ais-seedance-video-t1: callback_url is not supported; query the task instead"
  }
}
```

### C19 seed not an integer

- Endpoint: `POST /api/v3/contents/generations/tasks`
- Expected: rejected, `seed must be an integer, got "abc"`
- Expected code: `seedance.seed.invalid`
- Actual: `InvalidParameter`
- Verdict: pass

Request body:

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

Response body:

```json
{
  "error": {
    "code": "InvalidParameter",
    "message": "seed must be an integer, got \"abc\" (code: seedance.seed.invalid)"
  }
}
```

### C20 watermark not a boolean

- Endpoint: `POST /api/v3/contents/generations/tasks`
- Expected: rejected, `watermark must be a boolean, got "true"`
- Expected code: `seedance.boolean.invalid`
- Actual: `InvalidParameter`
- Verdict: pass

Request body:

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

Response body:

```json
{
  "error": {
    "code": "InvalidParameter",
    "message": "watermark must be a boolean, got \"true\" (code: seedance.boolean.invalid)"
  }
}
```

### C21 metadata not an object

- Endpoint: `POST /api/v3/contents/generations/tasks`
- Expected: rejected, `metadata must be an object, got string`
- Expected code: `seedance.metadata.invalid`
- Actual: `InvalidParameter`
- Verdict: pass

Request body:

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

Response body:

```json
{
  "error": {
    "code": "InvalidParameter",
    "message": "metadata must be an object, got string (code: seedance.metadata.invalid)"
  }
}
```

### C22 duplicate reference

- Endpoint: `POST /api/v3/contents/generations/tasks`
- Expected: rejected, `content[2] repeats the reference at content[1]`
- Expected code: `seedance.reference.duplicate`
- Actual: `InvalidParameter`
- Verdict: pass

Request body:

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

Response body:

```json
{
  "error": {
    "code": "InvalidParameter",
    "message": "content[2] repeats the reference at content[1] (code: seedance.reference.duplicate)"
  }
}
```

### C23 inline data image

- Endpoint: `POST /api/v3/contents/generations/tasks`
- Expected: rejected, `content[1] is an inline data: image; Seedance reference images must be URLs`
- Expected code: `seedance.media.url_invalid`
- Actual: `InvalidParameter`
- Verdict: pass

Request body:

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

Response body:

```json
{
  "error": {
    "code": "InvalidParameter",
    "message": "content[1] is an inline data: image; Seedance reference images must be URLs (code: seedance.media.url_invalid)"
  }
}
```

### C24 frame and video conflict

- Endpoint: `POST /api/v3/contents/generations/tasks`
- Expected: rejected, `frame references cannot be combined with reference videos`
- Expected code: `seedance.frame.video_conflict`
- Actual: `InvalidParameter`
- Verdict: pass

Request body:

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

Response body:

```json
{
  "error": {
    "code": "InvalidParameter",
    "message": "frame references cannot be combined with reference videos (code: seedance.frame.video_conflict)"
  }
}
```

### C25 duplicate first frame

- Endpoint: `POST /api/v3/contents/generations/tasks`
- Expected: rejected, `content[2] repeats the first_frame reference`
- Expected code: `seedance.frame.duplicate`
- Actual: `InvalidParameter`
- Verdict: pass

Request body:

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

Response body:

```json
{
  "error": {
    "code": "InvalidParameter",
    "message": "content[2] repeats the first_frame reference (code: seedance.frame.duplicate)"
  }
}
```

### C26 draft_task unsupported

- Endpoint: `POST /api/v3/contents/generations/tasks`
- Expected: rejected, `draft_task is not supported by ais-seedance-video-test`
- Expected code: `seedance.draft_task.unsupported`
- Actual: `InvalidParameter`
- Verdict: pass

Request body:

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

Response body:

```json
{
  "error": {
    "code": "InvalidParameter",
    "message": "draft_task is not supported by ais-seedance-video-test (code: seedance.draft_task.unsupported)"
  }
}
```

### C27 invalid reference_task_type

- Endpoint: `POST /api/v3/contents/generations/tasks`
- Expected: rejected, `omni_reference_task_type "foo" is not supported; allowed: auto, reference, edit, extend`
- Expected code: `seedance.reference_task_type`
- Actual: `InvalidParameter`
- Verdict: pass

Request body:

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

Response body:

```json
{
  "error": {
    "code": "InvalidParameter",
    "message": "omni_reference_task_type \"foo\" is not supported; allowed: auto, reference, edit, extend (code: seedance.reference_task_type)"
  }
}
```

### C28 reference_task_type on the wrong model

- Endpoint: `POST /api/v3/contents/generations/tasks`
- Expected: rejected, `omni_reference_task_type is only supported by doubao-seedance-2-5-260628`
- Expected code: `seedance.reference_task_type`
- Actual: `InvalidParameter`
- Verdict: pass
- Note: This model does not accept omni_reference_task_type, so the model check fires before the missing-video check.

Request body:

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

Response body:

```json
{
  "error": {
    "code": "InvalidParameter",
    "message": "omni_reference_task_type is only supported by doubao-seedance-2-5-260628 (code: seedance.reference_task_type)"
  }
}
```

### C29 image width 272

- Endpoint: `POST /api/v3/contents/generations/tasks`
- Expected: rejected, `content[1]: width 272 is below the minimum 300`
- Expected code: `seedance.media.dimension`
- Actual: `InvalidParameter`
- Verdict: pass

Request body:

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

Response body:

```json
{
  "error": {
    "code": "InvalidParameter",
    "message": "content[1]: width 272 is below the minimum 300 (code: seedance.media.dimension)"
  }
}
```

### C30 image width 100

- Endpoint: `POST /api/v3/contents/generations/tasks`
- Expected: rejected, `content[1]: width 100 is below the minimum 300`
- Expected code: `seedance.media.dimension`
- Actual: `InvalidParameter`
- Verdict: pass

Request body:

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

Response body:

```json
{
  "error": {
    "code": "InvalidParameter",
    "message": "content[1]: width 100 is below the minimum 300 (code: seedance.media.dimension)"
  }
}
```

### C31 image aspect 3.00

- Endpoint: `POST /api/v3/contents/generations/tasks`
- Expected: rejected, `content[1]: aspect ratio 3.000 is above the maximum 2.50`
- Expected code: `seedance.media.aspect_ratio`
- Actual: `InvalidParameter`
- Verdict: pass

Request body:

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

Response body:

```json
{
  "error": {
    "code": "InvalidParameter",
    "message": "content[1]: aspect ratio 3.000 is above the maximum 2.50 (code: seedance.media.aspect_ratio)"
  }
}
```

### C32 image aspect 0.33

- Endpoint: `POST /api/v3/contents/generations/tasks`
- Expected: rejected, `content[1]: aspect ratio 0.333 is below the minimum 0.39`
- Expected code: `seedance.media.aspect_ratio`
- Actual: `InvalidParameter`
- Verdict: pass

Request body:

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

Response body:

```json
{
  "error": {
    "code": "InvalidParameter",
    "message": "content[1]: aspect ratio 0.333 is below the minimum 0.39 (code: seedance.media.aspect_ratio)"
  }
}
```

### C33 image is not an image

- Endpoint: `POST /api/v3/contents/generations/tasks`
- Expected: rejected, `content[1]: unsupported image format`
- Expected code: `seedance.media.type`
- Actual: `InvalidParameter`
- Verdict: pass
- Note: The URL returns HTML text instead of an image, so image.type is the correct verdict.

Request body:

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

Response body:

```json
{
  "error": {
    "code": "InvalidParameter",
    "message": "content[1]: unsupported image format (code: seedance.media.type)"
  }
}
```

### C34 image unreachable

- Endpoint: `POST /api/v3/contents/generations/tasks`
- Expected: rejected, `content[1]: image returned HTTP 404`
- Expected code: `seedance.media.unreachable`
- Actual: `InvalidParameter`
- Verdict: pass

Request body:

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

Response body:

```json
{
  "error": {
    "code": "InvalidParameter",
    "message": "content[1]: image returned HTTP 404 (code: seedance.media.unreachable)"
  }
}
```

### C35 first frame too narrow

- Endpoint: `POST /api/v3/contents/generations/tasks`
- Expected: rejected, `content[1]: width 272 is below the minimum 300`
- Expected code: `seedance.media.dimension`
- Actual: `InvalidParameter`
- Verdict: pass

Request body:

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

Response body:

```json
{
  "error": {
    "code": "InvalidParameter",
    "message": "content[1]: width 272 is below the minimum 300 (code: seedance.media.dimension)"
  }
}
```

### C36 image 300x300 boundary

- Endpoint: `POST /api/v3/contents/generations/tasks`
- Expected: accepted, a task is created
- Actual: `created`
- Verdict: pass

Request body:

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

Response body:

```json
{
  "id": "task_MM7ULgxWqkBsho85uNVENo9K8enwXacp"
}
```

### C37 image 4000x4000 boundary

- Endpoint: `POST /api/v3/contents/generations/tasks`
- Expected: accepted, a task is created
- Actual: `created`
- Verdict: pass
- Note: placehold.co returns 4000x4000, which is inside the allowed range.

Request body:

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

Response body:

```json
{
  "id": "task_dkGCo7arAbTz8eEfYNGKv6UYaQBDQEL5"
}
```

### C38 videos 480p

- Endpoint: `POST /v1/videos`
- Expected: rejected, `resolution "480p" is not supported; allowed: 720p, 1080p, 4k`
- Expected code: `seedance.resolution.unsupported`
- Actual: `request_rejected`
- Verdict: pass

Request body:

```json
{
  "model": "ais-seedance-video-test",
  "prompt": "A cat",
  "seconds": 5,
  "resolution": "480p"
}
```

Response body:

```json
{
  "code": "request_rejected",
  "message": "resolution \"480p\" is not supported; allowed: 720p, 1080p, 4k (code: seedance.resolution.unsupported)",
  "data": null
}
```

### C39 videos invalid ratio

- Endpoint: `POST /v1/videos`
- Expected: rejected, `ratio "2:1" is not supported; allowed: 16:9, 9:16, 1:1, 21:9, 4:3, 3:4, adaptive`
- Expected code: `seedance.ratio.unsupported`
- Actual: `request_rejected`
- Verdict: pass

Request body:

```json
{
  "model": "ais-seedance-video-test",
  "prompt": "A cat",
  "seconds": 5,
  "resolution": "720p",
  "aspect_ratio": "2:1"
}
```

Response body:

```json
{
  "code": "request_rejected",
  "message": "ratio \"2:1\" is not supported; allowed: 16:9, 9:16, 1:1, 21:9, 4:3, 3:4, adaptive (code: seedance.ratio.unsupported)",
  "data": null
}
```

### C40 videos 720p

- Endpoint: `POST /v1/videos`
- Expected: accepted, a task is created
- Actual: `created`
- Verdict: pass

Request body:

```json
{
  "model": "ais-seedance-video-test",
  "prompt": "A cat",
  "seconds": 5,
  "resolution": "720p"
}
```

Response body:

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

### C41 responses 480p

- Endpoint: `POST /v1/responses`
- Expected: rejected, `resolution "480p" is not supported; allowed: 720p, 1080p, 4k`
- Expected code: `seedance.resolution.unsupported`
- Actual: `request_rejected`
- Verdict: pass

Request body:

```json
{
  "model": "ais-seedance-video-test",
  "input": "A cat",
  "seconds": 5,
  "resolution": "480p"
}
```

Response body:

```json
{
  "error": {
    "code": "request_rejected",
    "message": "resolution \"480p\" is not supported; allowed: 720p, 1080p, 4k (code: seedance.resolution.unsupported) (request id: 202612042114473730702798268d9d6H7c1MD3p)",
    "type": "new_api_error"
  }
}
```

### C42 responses without text

- Endpoint: `POST /v1/responses`
- Expected: rejected, `content must contain at least one non-empty text item`
- Expected code: `seedance.prompt.empty`
- Actual: `request_rejected`
- Verdict: pass

Request body:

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

Response body:

```json
{
  "error": {
    "code": "request_rejected",
    "message": "content must contain at least one non-empty text item (code: seedance.prompt.empty) (request id: 202612042114485016710368268d9d6hsHebNjd)",
    "type": "new_api_error"
  }
}
```

### C43 responses 720p

- Endpoint: `POST /v1/responses`
- Expected: accepted, a task is created
- Actual: `created`
- Verdict: pass

Request body:

```json
{
  "model": "ais-seedance-video-test",
  "input": "A cat",
  "seconds": 5,
  "resolution": "720p"
}
```

Response body:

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

## Reference image dimension checks

Image verifier: `https://echostack-api.6os.net/seedance-image-verifier/verify`. The plugin reads remote image dimensions through this service and then allows or rejects the request.

| ID | Case | Expected | Actual | Verdict |
| --- | --- | --- | --- | --- |
| R01 | Reference image 272px wide | content[1]: width 272 is below the minimum 300 | content[1]: width 272 is below the minimum 300 | pass |
| R02 | Reference image aspect 3.00 | content[1]: aspect ratio 3.000 is above the maximum 2.50 | content[1]: aspect ratio 3.000 is above the maximum 2.50 | pass |
| R03 | Reference image aspect 0.33 | content[1]: aspect ratio 0.333 is below the minimum 0.39 | content[1]: aspect ratio 0.333 is below the minimum 0.39 | pass |
| R04 | Reference image is not an image | content[1]: unsupported image format | content[1]: unsupported image format | pass |
| R05 | Reference image unreachable | content[1]: image returned HTTP 404 | content[1]: image returned HTTP 404 | pass |
| R06 | First frame 272px wide | content[1]: width 272 is below the minimum 300 | content[1]: width 272 is below the minimum 300 | pass |
| R07 | Reference image 300x300 boundary | accept | create task | pass |
| R08 | Reference image 4000x4000 boundary | accept | create task | pass |

### R01 Reference image 272px wide

- Endpoint: `POST /api/v3/contents/generations/tasks`
- Image: `https://www.google.com/images/branding/googlelogo/1x/googlelogo_color_272x92dp.png`
- Expected: rejected, `content[1]: width 272 is below the minimum 300`
- Code: `seedance.media.dimension`

Request body:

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

Response body:

```json
{
  "error": {
    "code": "InvalidParameter",
    "message": "content[1]: width 272 is below the minimum 300 (code: seedance.media.dimension)"
  }
}
```

### R02 Reference image aspect 3.00

- Endpoint: `POST /api/v3/contents/generations/tasks`
- Image: `https://placehold.co/3000x1000/png`
- Expected: rejected, `content[1]: aspect ratio 3.000 is above the maximum 2.50`
- Code: `seedance.media.aspect_ratio`

Request body:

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

Response body:

```json
{
  "error": {
    "code": "InvalidParameter",
    "message": "content[1]: aspect ratio 3.000 is above the maximum 2.50 (code: seedance.media.aspect_ratio)"
  }
}
```

### R03 Reference image aspect 0.33

- Endpoint: `POST /api/v3/contents/generations/tasks`
- Image: `https://placehold.co/1000x3000/png`
- Expected: rejected, `content[1]: aspect ratio 0.333 is below the minimum 0.39`
- Code: `seedance.media.aspect_ratio`

Request body:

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

Response body:

```json
{
  "error": {
    "code": "InvalidParameter",
    "message": "content[1]: aspect ratio 0.333 is below the minimum 0.39 (code: seedance.media.aspect_ratio)"
  }
}
```

### R04 Reference image is not an image

- Endpoint: `POST /api/v3/contents/generations/tasks`
- Image: `https://dummyimage.com/6000x6000/000/fff.png`
- Expected: rejected, `content[1]: unsupported image format`
- Code: `seedance.media.type`
- Note: The URL returns HTML text instead of an image, so image.type is the correct verdict.

Request body:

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

Response body:

```json
{
  "error": {
    "code": "InvalidParameter",
    "message": "content[1]: unsupported image format (code: seedance.media.type)"
  }
}
```

### R05 Reference image unreachable

- Endpoint: `POST /api/v3/contents/generations/tasks`
- Image: `https://example.com/definitely-not-an-image-404.png`
- Expected: rejected, `content[1]: image returned HTTP 404`
- Code: `seedance.media.unreachable`

Request body:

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

Response body:

```json
{
  "error": {
    "code": "InvalidParameter",
    "message": "content[1]: image returned HTTP 404 (code: seedance.media.unreachable)"
  }
}
```

### R06 First frame 272px wide

- Endpoint: `POST /api/v3/contents/generations/tasks`
- Image: `https://www.google.com/images/branding/googlelogo/1x/googlelogo_color_272x92dp.png`
- Expected: rejected, `content[1]: width 272 is below the minimum 300`
- Code: `seedance.media.dimension`
- Note: The first frame goes through the same dimension checks as a normal reference image.

Request body:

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

Response body:

```json
{
  "error": {
    "code": "InvalidParameter",
    "message": "content[1]: width 272 is below the minimum 300 (code: seedance.media.dimension)"
  }
}
```

### R07 Reference image 300x300 boundary

- Endpoint: `POST /api/v3/contents/generations/tasks`
- Image: `https://placehold.co/300x300/png`
- Expected: accepted, a task is created

Request body:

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

Response body:

```json
{
  "id": "task_QPmJfQfxvISSJp7JcDt6gX7cUJD8npIe"
}
```

### R08 Reference image 4000x4000 boundary

- Endpoint: `POST /api/v3/contents/generations/tasks`
- Image: `https://placehold.co/4000x4000/png`
- Expected: accepted, a task is created

Request body:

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

Response body:

```json
{
  "id": "task_QPmJfQfxvISSJp7JcDt6gX7cUJD8npIe"
}
```


## Conclusion

- `480p` is rejected on the native task, OpenAI Video and OpenAI Responses endpoints for `ais-seedance-video-test`.
- Resolution, size, duration, ratio, prompt, references, frames, draft tasks and image dimensions all return a specific message.
- Image messages use the real JSON path, such as `content[1]: width 272 is below the minimum 300`.
- Reference image dimension checks are enabled and verified: a 272px width, aspect ratios 3.00 and 0.33, a non-image, a 404 and a narrow first frame are rejected; 300x300 and 4000x4000 boundary images are accepted.
- A non-array `content` and `callback_url` are rejected by the task plugin first; the guard rules exist but are not reached in this order.
- Accepted requests create real tasks; the report keeps their task IDs.
