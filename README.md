---
translations:
  zh-CN: README.zh-CN.md
---
# Seedance Request Guard

Validates Seedance video generation parameters before they reach the upstream. It catches wrong types, unsupported resolutions, bad durations, invalid aspect ratios, reference conflicts and unreachable or undersized reference images, and answers HTTP 400 with a message that names the offending field.

Without this plugin, these problems reach the vendor and come back as `InternalServiceError` or `InvalidParameter`, often after the task has already reserved quota.

## Channel setup

- Install this plugin under **Request plugins**.
- Create one instance, keep it enabled, and bind it globally or to the groups that serve Seedance models.
- Leave **Models** empty. The plugin handles the eight models listed below and ignores every other model.

The plugin needs no channel, API key or upstream address. It does not change model prices or billing.

## Models

| Model | Default resolutions | Default maximum duration | Default references |
| --- | --- | --- | --- |
| `doubao-seedance-2-0-260128` | 480p, 720p, 1080p, 4k | 15 s | 9 images, 3 videos, 3 audio |
| `doubao-seedance-2-0-fast-260128` | 480p, 720p | 15 s | 9 images, 3 videos, 3 audio |
| `doubao-seedance-2-0-mini-260615` | 480p, 720p | 15 s | 9 images, 3 videos, 3 audio |
| `doubao-seedance-2-5-260628` | 480p, 720p, 1080p, 4k | 30 s | 30 images, 10 videos, 10 audio |
| `doubao-seedance-2-5-flash-261115` | 480p, 720p | 30 s | 30 images, 10 videos, 10 audio |
| `doubao-seedance-2-6-261215` | 720p, 1080p, 4k | 30 s | 30 images, 10 videos, 10 audio |
| `doubao-seedance-2-6-flash-261215` | 720p, 1080p | 30 s | 30 images, 10 videos, 10 audio |
| `ais-seedance-video-test` | 480p, 720p, 1080p, 4k | 30 s | 30 images, 10 videos, 10 audio |

A model outside this table passes through unchanged. The resolution list, duration range and reference limits are all overridable in **Model limits**.

The table above lists the built-in defaults. Resolutions are constraints: the effective list is the intersection of the built-in capability, the global resolutions and the per-model row. A level cannot widen what the model itself supports.

- Turn on **Use global defaults** to apply the global minimum and maximum video duration and global reference limits to every model first. The global resolutions only narrow the model capability; they never widen it.
- A **Model limits** row overrides only the fields it sets; the rest keep the global value or the built-in default, and it cannot widen the built-in capability.
- Saving never fails because of an empty resolution intersection. When the global resolutions and the per-model row leave a model with no allowed resolution, requests for that model are rejected at runtime.
- A reference limit of `0` means that reference type is not accepted.

## Checks

Three checks can be switched independently. All are on by default.

| Setting | Covers |
| --- | --- |
| **Parameter check** | Body structure, prompt, duration, aspect ratio and edit rules |
| **Resolution check** | The requested resolution against the model's own list |
| **Reference check** | Reference URLs, counts, frame rules, draft tasks and the image verifier |

Turning **Reference check** off also skips the image verifier. Turning **Resolution check** off leaves duration and ratio checks under **Parameter check**.

## Endpoints

The plugin runs on task submissions. It recognises the native task body and the OpenAI-compatible video and Responses bodies.

| Request shape | Fields read |
| --- | --- |
| Native task | `content`, `resolution`, `duration`, `ratio`, `metadata` |
| OpenAI video | `prompt`, `image`, `images`, `input_reference`, `seconds`, `size`, `resolution`, `metadata` |
| OpenAI Responses | `input`, `images`, `metadata`, `resolution`, `seconds` |

## What is checked

### Request structure

- The body must be a JSON object.
- `content` must be an array when present, and every item must be an object with a known type.
- At least one `text` content item must carry a non-empty `text`, even when reference images or videos are present.
- `metadata` must be an object.
- `callback_url` is rejected.
- `seed` must be an integer.
- `generate_audio`, `watermark` and `return_last_frame` must be booleans.
- The prompt may be limited with **Maximum prompt characters**.

### Model capabilities

- `resolution` must be in the model's configured list.
- `size` in `width x height` form is mapped to a resolution and checked against the same list.
- `duration` and `seconds` must be `-1` or an integer from 4 to the model maximum.
- `ratio` and `aspect_ratio` must be one of `16:9`, `9:16`, `1:1`, `21:9`, `4:3`, `3:4` or `adaptive`.
- Reference image, video and audio counts must stay within the model limits.

### Reference combinations

- `first_frame` and `last_frame` must be image items, and each may appear once.
- Frame references cannot be combined with reference videos.
- A request with frame references may carry at most two images in total.
- `draft_task` is accepted only by `doubao-seedance-2-5-260628`, and its `id` must be a non-empty string.
- `draft` mode is not supported by the Seedance 2.6 models.
- `omni_reference_task_type` accepts `auto`, `reference`, `edit` and `extend`, and only on `doubao-seedance-2-5-260628` and the Seedance 2.6 models.
- `edit` and `extend` require a reference video, `duration` `-1` and `ratio` `adaptive`.

### Reference media

- A reference must be an `http` or `https` URL or an `asset://` reference.
- Inline `data:` images are rejected, because Seedance video references are URLs.

### Remote image dimensions

When **Image verifier URL** is set, the plugin sends every remote image URL to that service in one batch and trusts its verdict.

The verifier must accept `POST` with a JSON body of `{"urls": [...]}` and answer `{"results": [...]}`. The response item carries `i`, `ok`, and on success `width`, `height` and `ratio`; on failure it carries `code` and `message`. The plugin's own verifier service uses this contract.

Width, height, aspect-ratio and byte limits belong to the verifier service, so they are configured once there and not duplicated in the plugin. The bundled service defaults to 300 to 6000 pixels per side, an aspect ratio from 0.40 to 2.50 and 30 MiB.

Leave **Image verifier URL** empty to skip dimension checks. The plugin then validates the URL form and the reference count only.

## Configuration

| Field | Default | Description |
| --- | --- | --- |
| `enforcement` | `reject` | `reject` answers HTTP 400; `observe` records findings and lets the request continue |
| `parameterCheck` | `true` | Structure, prompt, duration, ratio and edit rules |
| `resolutionCheck` | `true` | Per-model resolution list |
| `referenceCheck` | `true` | Reference URLs, counts, frames, draft tasks and the image verifier |
| `applyGlobalLimits` | `false` | Apply the global values to every model |
| `globalResolutions` | 480p, 720p, 1080p, 4k | Global allowed video resolutions |
| `globalMinDuration` | `4` | Global minimum video duration |
| `globalMaxDuration` | `30` | Global maximum video duration |
| `globalMaxImages` | `30` | Global reference image limit |
| `globalMaxVideos` | `10` | Global reference video limit |
| `globalMaxAudios` | `10` | Global reference audio limit |
| `modelLimits` | empty | Per-model resolutions, duration range and reference limits |
| `imageVerifierUrl` | empty | The verifier `/verify` endpoint |
| `imageVerifierKey` | empty | Sent as `X-Verify-Key` |
| `verifierFailClosed` | `true` | Reject when the verifier is unreachable or answers invalid JSON |
| `maxPromptChars` | `0` | Prompt limit, 0 disables it |

The verifier URL host must be reachable by the plugin. The gateway allows hosts named in the instance's URL fields and in the plugin's `allowedHosts`.

## Errors

The gateway answers HTTP 400 with error code `request_rejected` and the plugin's message. Each finding names a rule and the JSON path it applies to, and the message states the actual value and the allowed values:

    duration must be -1 or an integer between 4 and 30, got 31
    resolution "2k" is not supported; allowed: 480p, 720p, 1080p, 4k
    ratio "2:1" is not supported; allowed: 16:9, 9:16, 1:1, 21:9, 4:3, 3:4, adaptive

Reference image messages come from the verifier and keep its measured value, such as `images[0]: width 272 is below the minimum 300`.

| Rule | Meaning |
| --- | --- |
| `seedance.content.invalid` | The body or `content` has the wrong shape |
| `seedance.content.type` | A content item has an unknown type |
| `seedance.prompt.empty` | No content item carries a non-empty text |
| `seedance.prompt.too_long` | The prompt exceeds the configured limit |
| `seedance.metadata.invalid` | `metadata` is not an object |
| `seedance.callback.unsupported` | `callback_url` is set |
| `seedance.seed.invalid` | `seed` is not an integer |
| `seedance.boolean.invalid` | A boolean field has another type |
| `seedance.resolution.unsupported` | The model does not support the resolution, or no resolution is allowed for it |
| `seedance.size.invalid` | `size` is not a usable `width x height` value |
| `seedance.duration.invalid` | The duration is not `-1` or an integer in range |
| `seedance.ratio.unsupported` | The aspect ratio is not allowed |
| `seedance.reference.count` | Too many reference images, videos or audio files |
| `seedance.media.url_invalid` | A reference is not an HTTP(S) or `asset://` URL |
| `seedance.frame.duplicate` | A frame role appears twice |
| `seedance.frame.video_conflict` | Frame references and reference videos are mixed |
| `seedance.frame.image_conflict` | Too many images next to frame references |
| `seedance.draft_task.unsupported` | The model does not accept `draft_task` |
| `seedance.draft_task.invalid` | The draft task id is missing |
| `seedance.reference_task_type` | The task type is unknown or used on the wrong model |
| `seedance.edit.video_required` | An edit or extend task has no reference video |
| `seedance.edit.invalid` | An edit or extend task has the wrong duration or ratio |
| `seedance.media.dimension` | The image width or height is outside the limits |
| `seedance.media.aspect_ratio` | The image aspect ratio is outside the limits |
| `seedance.media.too_large` | The image is larger than the verifier limit |
| `seedance.media.type` | The image format is unsupported |
| `seedance.media.unreachable` | The image cannot be downloaded |
| `seedance.media.timeout` | The image download timed out |
| `seedance.media.invalid` | The verifier rejected the image for another reason |
| `seedance.verify.unavailable` | The verifier could not be reached |
| `seedance.verify.invalid` | The verifier answered an unexpected shape |
| `seedance.verify.too_many` | More than 30 remote images in one request |

## Example

    curl https://gateway.example.com/api/v3/contents/generations/tasks \
      -H "Authorization: Bearer sk-..." \
      -H "Content-Type: application/json" \
      -d '{
        "model": "doubao-seedance-2-5-260628",
        "resolution": "1080p",
        "duration": 5,
        "ratio": "16:9",
        "content": [{"type": "text", "text": "A cat on a windowsill at sunrise"}]
      }'

## Limits

- Only Seedance video submissions are checked. Other models and endpoints pass through unchanged.
- Inline `data:` images are rejected because Seedance video references must be URLs.
- Remote image dimensions are checked only when a verifier is configured, and the thresholds live in that verifier.
- At most 30 remote images are verified per request, because the gateway allows four fetches per hook and the plugin sends them as one batch.
- The plugin does not judge whether an image is sensitive. That decision needs a moderation service.
- A prompt over the configured limit is rejected; the plugin never truncates it.
