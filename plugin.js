const MODEL_PROFILES = {
    "doubao-seedance-2-0-260128": { name: "doubao-seedance-2-0-260128", maxDuration: 15, images: 9, videos: 3, audios: 3 },
    "doubao-seedance-2-0-fast-260128": { name: "doubao-seedance-2-0-fast-260128", maxDuration: 15, images: 9, videos: 3, audios: 3 },
    "doubao-seedance-2-0-mini-260615": { name: "doubao-seedance-2-0-mini-260615", maxDuration: 15, images: 9, videos: 3, audios: 3 },
    "doubao-seedance-2-5-260628": { name: "doubao-seedance-2-5-260628", maxDuration: 30, images: 30, videos: 10, audios: 10, draftTask: true },
    "doubao-seedance-2-5-flash-261115": { name: "doubao-seedance-2-5-flash-261115", maxDuration: 30, images: 30, videos: 10, audios: 10 },
    "ais-seedance-video-test": { name: "ais-seedance-video-test", maxDuration: 30, images: 30, videos: 10, audios: 10 },
};
const RESOLUTIONS = ["480p", "720p", "1080p", "4k"];
const RATIOS = ["16:9", "9:16", "1:1", "21:9", "4:3", "3:4"];
const REFERENCE_TASK_TYPES = ["auto", "reference", "edit", "extend"];
const CONTENT_TYPES = ["text", "image_url", "video_url", "audio_url", "draft_task"];
const MEDIA_TYPES = ["image_url", "video_url", "audio_url"];
const MAX_FINDINGS = 64;
const MAX_FETCH_URLS = 30;
const DEFAULT_RESOLUTIONS = {
    "doubao-seedance-2-0-260128": ["480p", "720p", "1080p", "4k"],
    "doubao-seedance-2-0-fast-260128": ["480p", "720p"],
    "doubao-seedance-2-0-mini-260615": ["480p", "720p"],
    "doubao-seedance-2-5-260628": ["480p", "720p", "1080p", "4k"],
    "doubao-seedance-2-5-flash-261115": ["480p", "720p"],
    "ais-seedance-video-test": ["480p", "720p", "1080p", "4k"],
};
const MODEL_RESOLUTION_FIELDS = {
    "doubao-seedance-2-0-260128": "seedance2Resolutions",
    "doubao-seedance-2-0-fast-260128": "seedance2FastResolutions",
    "doubao-seedance-2-0-mini-260615": "seedance2MiniResolutions",
    "doubao-seedance-2-5-260628": "seedance25Resolutions",
    "doubao-seedance-2-5-flash-261115": "seedance25FlashResolutions",
    "ais-seedance-video-test": "seedanceTestResolutions",
};

export const meta = {
    apiVersion: 1,
    key: "visduo_seedance-request-guard",
    name: { en: "Seedance Request Guard", zh: "Seedance 请求校验" },
    description: {
        en: "Validates Seedance video parameters and remote reference images",
        zh: "校验 Seedance 视频参数与远程参考图",
    },
    version: "1.0.0",
    author: { name: "多栈科技" },
    website: "https://www.echostack.net/",
    configSchema: {
        type: "object",
        properties: {
            enforcement: {
                type: "string",
                title: { en: "Enforcement", zh: "执行方式" },
                description: {
                    en: "Reject stops the request with HTTP 400; observe records the findings and lets it continue",
                    zh: "reject 返回 HTTP 400 阻止请求；observe 只记录问题并放行",
                },
                enum: ["reject", "observe"],
                enumTitles: [
                    { en: "Reject", zh: "拒绝" },
                    { en: "Observe only", zh: "仅观察" },
                ],
                default: "reject",
            },
            parameterCheck: {
                type: "boolean",
                title: { en: "Parameter check", zh: "参数校验" },
                description: {
                    en: "Check request structure, duration, aspect ratio and reference combinations",
                    zh: "校验请求结构、时长、宽高比和参考素材组合",
                },
                default: true,
            },
            resolutionCheck: {
                type: "boolean",
                title: { en: "Resolution check", zh: "分辨率校验" },
                description: {
                    en: "Check the requested resolution against the list of the matched model",
                    zh: "按对应模型的分辨率列表校验请求",
                },
                default: true,
            },
            referenceCheck: {
                type: "boolean",
                title: { en: "Reference check", zh: "参考图校验" },
                description: {
                    en: "Check reference URLs, duplicates, counts and frame rules; also calls the image verifier when configured",
                    zh: "校验参考素材地址、重复、数量和首尾帧规则；配置图片服务时还会校验图片",
                },
                default: true,
            },
            seedance2Resolutions: {
                type: "array",
                title: { en: "Seedance 2.0 resolutions", zh: "Seedance 2.0 分辨率" },
                description: {
                    en: "Resolutions allowed for doubao-seedance-2-0-260128",
                    zh: "doubao-seedance-2-0-260128 允许的分辨率",
                },
                items: { type: "string", title: { en: "Resolution", zh: "分辨率" }, enum: RESOLUTIONS },
                default: ["480p", "720p", "1080p", "4k"],
                uniqueItems: true,
            },
            seedance2FastResolutions: {
                type: "array",
                title: { en: "Seedance 2.0 fast resolutions", zh: "Seedance 2.0 fast 分辨率" },
                description: {
                    en: "Resolutions allowed for doubao-seedance-2-0-fast-260128",
                    zh: "doubao-seedance-2-0-fast-260128 允许的分辨率",
                },
                items: { type: "string", title: { en: "Resolution", zh: "分辨率" }, enum: RESOLUTIONS },
                default: ["480p", "720p"],
                uniqueItems: true,
            },
            seedance2MiniResolutions: {
                type: "array",
                title: { en: "Seedance 2.0 mini resolutions", zh: "Seedance 2.0 mini 分辨率" },
                description: {
                    en: "Resolutions allowed for doubao-seedance-2-0-mini-260615",
                    zh: "doubao-seedance-2-0-mini-260615 允许的分辨率",
                },
                items: { type: "string", title: { en: "Resolution", zh: "分辨率" }, enum: RESOLUTIONS },
                default: ["480p", "720p"],
                uniqueItems: true,
            },
            seedance25Resolutions: {
                type: "array",
                title: { en: "Seedance 2.5 resolutions", zh: "Seedance 2.5 分辨率" },
                description: {
                    en: "Resolutions allowed for doubao-seedance-2-5-260628",
                    zh: "doubao-seedance-2-5-260628 允许的分辨率",
                },
                items: { type: "string", title: { en: "Resolution", zh: "分辨率" }, enum: RESOLUTIONS },
                default: ["480p", "720p", "1080p", "4k"],
                uniqueItems: true,
            },
            seedance25FlashResolutions: {
                type: "array",
                title: { en: "Seedance 2.5 flash resolutions", zh: "Seedance 2.5 flash 分辨率" },
                description: {
                    en: "Resolutions allowed for doubao-seedance-2-5-flash-261115",
                    zh: "doubao-seedance-2-5-flash-261115 允许的分辨率",
                },
                items: { type: "string", title: { en: "Resolution", zh: "分辨率" }, enum: RESOLUTIONS },
                default: ["480p", "720p"],
                uniqueItems: true,
            },
            seedanceTestResolutions: {
                type: "array",
                title: { en: "Seedance test resolutions", zh: "Seedance test 分辨率" },
                description: {
                    en: "Resolutions allowed for ais-seedance-video-test",
                    zh: "ais-seedance-video-test 允许的分辨率",
                },
                items: { type: "string", title: { en: "Resolution", zh: "分辨率" }, enum: RESOLUTIONS },
                default: ["480p", "720p", "1080p", "4k"],
                uniqueItems: true,
            },
            imageVerifierUrl: {
                type: "string",
                title: { en: "Image verifier URL", zh: "图片校验服务地址" },
                description: {
                    en: "Optional /verify endpoint. When empty, remote image dimensions are not checked",
                    zh: "可选的 /verify 接口。留空时不校验远程图片宽高",
                },
                format: "url",
                default: "",
            },
            imageVerifierKey: {
                type: "string",
                title: { en: "Image verifier key", zh: "图片校验服务密钥" },
                description: { en: "Sent as X-Verify-Key", zh: "作为 X-Verify-Key 发送" },
                format: "password",
                default: "",
            },
            verifierFailClosed: {
                type: "boolean",
                title: { en: "Reject when the verifier fails", zh: "校验服务失败时拒绝" },
                description: {
                    en: "Reject the request when the image verifier is unreachable or returns an invalid reply",
                    zh: "图片校验服务不可用或返回无效内容时拒绝请求",
                },
                default: true,
            },
            maxPromptChars: {
                type: "integer",
                title: { en: "Maximum prompt characters", zh: "提示词最大字符数" },
                unit: "character",
                minimum: 0,
                maximum: 1000000,
                default: 0,
            },
        },
    },
    samples: [
        {
            name: { en: "Seedance 2.5 text to video", zh: "Seedance 2.5 文生视频" },
            format: "openai_responses",
            body: {
                model: "doubao-seedance-2-5-260628",
                input: "A cat on a windowsill at sunrise",
                resolution: "1080p",
                seconds: 5,
            },
        },
    ],
};

function trimmed(value) {
    return String(value || "").trim();
}

function isObject(value) {
    return value !== null && typeof value === "object" && !Array.isArray(value);
}

function hasOwn(object, key) {
    return Object.prototype.hasOwnProperty.call(object, key);
}

function present(value) {
    return value !== undefined && value !== null;
}

function configOf(ctx) {
    return (ctx && ctx.config) || {};
}

function requestModel(ctx) {
    return trimmed((ctx && (ctx.upstreamModel || ctx.model)) || "");
}

function profileOf(model) {
    return hasOwn(MODEL_PROFILES, model) ? MODEL_PROFILES[model] : null;
}

function resolutionsOf(config, profile) {
    const list = config[MODEL_RESOLUTION_FIELDS[profile.name]];
    return Array.isArray(list) && list.length ? list : DEFAULT_RESOLUTIONS[profile.name];
}

function durationInvalid(profile, duration) {
    return Number.isNaN(duration) || (duration !== -1 && (duration < 4 || duration > profile.maxDuration));
}

function reject(code, message, findings, notice) {
    const result = { action: "reject", code: code };
    result.message = clampMessage(message || code);
    if (findings && findings.length) result.findings = publicFindings(findings);
    if (notice) result.notice = notice;
    return result;
}

function observe(findings) {
    const result = { action: "continue" };
    if (findings.length) result.findings = publicFindings(findings);
    return result;
}

function finding(rule, path, detail) {
    const value = { rule: rule, category: rule, count: 1 };
    if (path) value.path = path;
    if (detail) value.detail = detail;
    return value;
}

// detail is only used to build the message; the host rejects unknown members.
function publicFindings(findings) {
    return findings.slice(0, MAX_FINDINGS).map(function (entry) {
        const value = { rule: entry.rule, category: entry.category, count: entry.count };
        if (entry.path) value.path = entry.path;
        return value;
    });
}

function clampMessage(message) {
    const text = String(message || "");
    return text.length > 240 ? text.slice(0, 237) + "..." : text;
}

function quoted(value) {
    return typeof value === "string" ? JSON.stringify(value) : String(value);
}

function typeName(value) {
    if (Array.isArray(value)) return "array";
    if (value === null) return "null";
    return typeof value;
}

function messageFor(entry, ctx) {
    const detail = entry.detail || {};
    const path = entry.path || "";
    switch (entry.rule) {
        case "seedance.content.invalid":
            if (path === "body") return "request body must be a JSON object";
            return "content must be an array of objects, got " + typeName(detail.actual);
        case "seedance.content.type":
            return path + ".type " + quoted(detail.actual) + " is not supported; allowed: " + CONTENT_TYPES.join(", ");
        case "seedance.metadata.invalid":
            return "metadata must be an object, got " + typeName(detail.actual);
        case "seedance.callback.unsupported":
            return "callback_url is not supported; poll the task instead";
        case "seedance.seed.invalid":
            return "seed must be an integer, got " + quoted(detail.actual);
        case "seedance.boolean.invalid":
            return path + " must be a boolean, got " + quoted(detail.actual);
        case "seedance.prompt.empty":
            return "content must contain at least one non-empty text item";
        case "seedance.prompt.too_long":
            return "prompt is " + detail.actual + " characters, above the maximum " + detail.max;
        case "seedance.duration.invalid":
            if (detail.nonInteger) return "duration must be an integer or -1, got " + quoted(detail.actual);
            return "duration must be -1 or an integer between 4 and " + detail.max + ", got " + quoted(detail.actual);
        case "seedance.ratio.unsupported":
            return "ratio " + quoted(detail.actual) + " is not supported; allowed: " + RATIOS.join(", ");
        case "seedance.resolution.unsupported":
            return "resolution " + quoted(detail.actual) + " is not supported; allowed: " + (detail.allowed || []).join(", ");
        case "seedance.size.invalid":
            return "size " + quoted(detail.actual) + " is not a valid width x height value, for example 1280x720";
        case "seedance.reference.count":
            return "too many reference " + detail.kind + ": " + detail.actual + ", maximum " + detail.max;
        case "seedance.reference.duplicate":
            return path + " repeats the reference at " + detail.first;
        case "seedance.media.url_invalid":
            if (detail.inline) return path + " is an inline data: image; Seedance reference images must be URLs";
            return path + " must be an http(s) or asset:// URL";
        case "seedance.frame.duplicate":
            return path + " repeats the " + detail.role + " reference";
        case "seedance.frame.video_conflict":
            return "frame references cannot be combined with reference videos";
        case "seedance.frame.image_conflict":
            return "a request with frame references allows at most 2 images, got " + detail.actual;
        case "seedance.draft_task.unsupported":
            return "draft_task is not supported by " + detail.model;
        case "seedance.draft_task.invalid":
            return path + ".draft_task.id must be a non-empty string";
        case "seedance.reference_task_type":
            if (detail.wrongModel) return "omni_reference_task_type is only supported by doubao-seedance-2-5-260628";
            return "omni_reference_task_type " + quoted(detail.actual) + " is not supported; allowed: " + REFERENCE_TASK_TYPES.join(", ");
        case "seedance.edit.video_required":
            return "omni_reference_task_type " + detail.taskType + " requires a reference video";
        case "seedance.edit.invalid":
            if (detail.field === "duration") return detail.taskType + " requires duration -1, got " + quoted(detail.actual);
            return detail.taskType + " requires ratio adaptive, got " + quoted(detail.actual);
        case "seedance.verify.too_many":
            return "at most " + detail.max + " remote images can be verified, got " + detail.actual;
        case "seedance.verify.unavailable":
            return "image verifier is unreachable";
        case "seedance.verify.invalid":
            return "image verifier returned an invalid reply";
        default:
            return entry.rule;
    }
}

function rejectOrObserve(ctx, findings, code, message) {
    const config = configOf(ctx);
    if (config.enforcement === "observe") return observe(findings);
    return reject(code, message || messageFor(findings[0], ctx), findings);
}

function parseSize(value) {
    const parts = trimmed(value).toLowerCase().replace("*", "x").split("x");
    if (parts.length !== 2) return null;
    const width = Number(parts[0]);
    const height = Number(parts[1]);
    if (!Number.isInteger(width) || !Number.isInteger(height) || width <= 0 || height <= 0) return null;
    return { width: width, height: height };
}

function resolutionOf(value) {
    const raw = trimmed(value).toLowerCase();
    if (["480p", "720p", "1080p", "4k"].includes(raw)) return raw;
    const size = parseSize(raw);
    if (!size) return "";
    const longest = Math.max(size.width, size.height);
    if (longest >= 3840) return "4k";
    if (longest >= 1920) return "1080p";
    if (longest >= 1280) return "720p";
    return "480p";
}

function durationOf(value) {
    const text = trimmed(value);
    if (text === "") return null;
    const number = Number(text);
    if (!Number.isInteger(number)) return NaN;
    return number;
}

function mediaUrl(item) {
    const value = item && item[item.type];
    if (typeof value === "string") return trimmed(value);
    if (isObject(value) && typeof value.url === "string") return trimmed(value.url);
    return "";
}

function validMediaUrl(url) {
    if (!url) return false;
    if (/^https?:\/\/\S+$/i.test(url)) return true;
    if (/^asset:\/\/\S+$/i.test(url)) return true;
    return false;
}

function responsesText(input) {
    const texts = [];
    if (typeof input === "string") {
        texts.push(input);
        return texts;
    }
    if (!Array.isArray(input)) return texts;
    for (const item of input) {
        if (typeof item === "string") {
            texts.push(item);
            continue;
        }
        if (!isObject(item)) continue;
        const parts = item.content === undefined ? [item] : Array.isArray(item.content) ? item.content : [item.content];
        for (const part of parts) {
            if (typeof part === "string") texts.push(part);
            else if (isObject(part) && ["input_text", "text"].includes(part.type) && typeof part.text === "string") texts.push(part.text);
        }
    }
    return texts;
}

function responsesImages(input) {
    const images = [];
    if (!Array.isArray(input)) return images;
    for (const item of input) {
        if (!isObject(item)) continue;
        const parts = item.content === undefined ? [item] : Array.isArray(item.content) ? item.content : [item.content];
        for (const part of parts) {
            if (!isObject(part) || !["input_image", "image_url"].includes(part.type)) continue;
            let image = part.image_url;
            if (isObject(image)) image = image.url;
            if (trimmed(image)) images.push(trimmed(image));
        }
    }
    return images;
}

function canonicalBody(body) {
    if (!isObject(body)) return body;
    if (Array.isArray(body.content)) return body;

    const content = [];
    const texts = [];
    if (typeof body.prompt === "string") texts.push(body.prompt);
    for (const text of responsesText(body.input)) texts.push(text);
    const prompt = texts.filter(function (text) { return trimmed(text); }).join("\n");
    if (prompt) content.push({ type: "text", text: prompt });

    const images = [];
    const listed = Array.isArray(body.images) ? body.images : body.images === undefined ? [] : [body.images];
    for (const image of [body.image, body.input_reference].concat(listed, responsesImages(body.input))) {
        const value = trimmed(image);
        if (value && !images.includes(value)) images.push(value);
    }
    for (const image of images) content.push({ type: "image_url", image_url: { url: image } });

    const metadata = isObject(body.metadata) ? body.metadata : {};
    for (const field of ["resolution", "duration", "ratio", "aspect_ratio"]) {
        if (body[field] === undefined && metadata[field] !== undefined) body[field] = metadata[field];
    }
    if (Array.isArray(metadata.content)) {
        for (const item of metadata.content) {
            if (isObject(item) && item.type !== "text") content.push(item);
        }
    }
    const canonical = { content: content };
    for (const key of Object.keys(body)) {
        if (key !== "content" && key !== "metadata") canonical[key] = body[key];
    }
    canonical.metadata = metadata;
    for (const field of ["resolution", "duration", "ratio", "aspect_ratio"]) {
        if (canonical[field] === undefined && metadata[field] !== undefined) canonical[field] = metadata[field];
    }
    if (canonical.prompt === undefined && prompt) canonical.prompt = prompt;
    return canonical;
}

function normalizeBody(body) {
    const content = Array.isArray(body.content) ? body.content : [];
    const images = [];
    const videos = [];
    const audios = [];
    const drafts = [];
    const frames = [];
    let hasText = false;

    for (let index = 0; index < content.length; index += 1) {
        const item = content[index];
        if (!isObject(item)) continue;
        if (item.type === "text") {
            if (typeof item.text === "string" && trimmed(item.text)) hasText = true;
            continue;
        }
        if (item.type === "draft_task") {
            drafts.push({ item: item, path: "content[" + index + "]" });
            continue;
        }
        if (MEDIA_TYPES.includes(item.type)) {
            const entry = { item: item, path: "content[" + index + "]", url: mediaUrl(item), role: trimmed(item.role) };
            if (item.type === "image_url") {
                if (entry.role === "first_frame" || entry.role === "last_frame") frames.push(entry);
                else images.push(entry);
            } else if (item.type === "video_url") videos.push(entry);
            else audios.push(entry);
        }
    }

    const metadata = isObject(body.metadata) ? body.metadata : {};
    const extraImages = Array.isArray(metadata.extra_images) ? metadata.extra_images : Array.isArray(body.extra_images) ? body.extra_images : [];
    const extraVideos = Array.isArray(metadata.extra_videos) ? metadata.extra_videos : Array.isArray(body.extra_videos) ? body.extra_videos : [];
    const extraAudios = Array.isArray(metadata.extra_audios) ? metadata.extra_audios : Array.isArray(body.extra_audios) ? body.extra_audios : [];
    for (const url of extraImages) images.push({ item: null, path: "extra_images", url: trimmed(url), role: "" });
    for (const url of extraVideos) videos.push({ item: null, path: "extra_videos", url: trimmed(url), role: "" });
    for (const url of extraAudios) audios.push({ item: null, path: "extra_audios", url: trimmed(url), role: "" });

    return {
        content: content,
        hasText: hasText,
        prompt: textOfPrompt(body),
        images: images,
        videos: videos,
        audios: audios,
        drafts: drafts,
        frames: frames,
        metadata: metadata,
    };
}

function textOfPrompt(body) {
    const texts = [];
    if (typeof body.prompt === "string") texts.push(body.prompt);
    for (const text of responsesText(body.input)) texts.push(text);
    if (Array.isArray(body.content)) {
        for (const item of body.content) {
            if (isObject(item) && item.type === "text" && typeof item.text === "string") texts.push(item.text);
        }
    }
    return texts.join("\n");
}

function validateStructure(ctx, body) {
    const findings = [];
    if (!isObject(body)) {
        findings.push(finding("seedance.content.invalid", "body"));
        return { findings: findings, code: "seedance.content.invalid" };
    }
    if (body.content !== undefined && !Array.isArray(body.content)) {
        findings.push(finding("seedance.content.invalid", "content", { actual: body.content }));
    } else if (Array.isArray(body.content)) {
        for (let index = 0; index < body.content.length; index += 1) {
            const item = body.content[index];
            if (!isObject(item) || !CONTENT_TYPES.includes(item.type)) {
                findings.push(finding("seedance.content.type", "content[" + index + "]", { actual: isObject(item) ? item.type : typeName(item) }));
            }
        }
    }
    if (body.metadata !== undefined && !isObject(body.metadata)) {
        findings.push(finding("seedance.metadata.invalid", "metadata", { actual: body.metadata }));
    }
    if (present(body.callback_url)) findings.push(finding("seedance.callback.unsupported", "callback_url"));
    if (present(body.seed) && !Number.isInteger(body.seed)) findings.push(finding("seedance.seed.invalid", "seed", { actual: body.seed }));
    for (const field of ["generate_audio", "watermark", "return_last_frame"]) {
        if (present(body[field]) && typeof body[field] !== "boolean") findings.push(finding("seedance.boolean.invalid", field, { actual: body[field] }));
    }
    if (findings.length) {
        return { findings: findings, code: findings[0].rule };
    }
    return null;
}

function validateParameters(ctx, body, profile) {
    const findings = [];
    const config = configOf(ctx);
    const model = requestModel(ctx);
    const normalized = normalizeBody(body);
    if (config.maxPromptChars > 0 && normalized.prompt.length > config.maxPromptChars) {
        findings.push(finding("seedance.prompt.too_long", "content", { actual: normalized.prompt.length, max: config.maxPromptChars }));
    }
    if (!normalized.hasText) {
        findings.push(finding("seedance.prompt.empty", "content"));
    }

    const duration = durationOf(present(body.duration) ? body.duration : present(body.seconds) ? body.seconds : normalized.metadata.duration);
    if (duration !== null && durationInvalid(profile, duration)) {
        findings.push(finding("seedance.duration.invalid", present(body.duration) ? "duration" : "seconds", {
            actual: present(body.duration) ? body.duration : body.seconds !== undefined ? body.seconds : normalized.metadata.duration,
            max: profile.maxDuration,
            nonInteger: Number.isNaN(duration),
        }));
    }

    const ratio = trimmed(body.ratio || body.aspect_ratio || normalized.metadata.ratio || normalized.metadata.aspect_ratio);
    const referenceTaskType = trimmed(body.omni_reference_task_type || normalized.metadata.omni_reference_task_type).toLowerCase();
    const adaptiveTask = referenceTaskType === "edit" || referenceTaskType === "extend";
    if (ratio && !adaptiveTask && !RATIOS.includes(ratio)) findings.push(finding("seedance.ratio.unsupported", "ratio", { actual: ratio }));
    if (adaptiveTask && ratio && ratio !== "adaptive") findings.push(finding("seedance.ratio.unsupported", "ratio", { actual: ratio }));

    if (referenceTaskType) {
        if (!REFERENCE_TASK_TYPES.includes(referenceTaskType)) findings.push(finding("seedance.reference_task_type", "omni_reference_task_type", { actual: referenceTaskType }));
        else if (model !== "doubao-seedance-2-5-260628") findings.push(finding("seedance.reference_task_type", "omni_reference_task_type", { wrongModel: true }));
    }
    if (adaptiveTask) {
        if (duration !== -1) findings.push(finding("seedance.edit.invalid", "duration", { field: "duration", taskType: referenceTaskType, actual: duration }));
        if (ratio !== "adaptive") findings.push(finding("seedance.edit.invalid", "ratio", { field: "ratio", taskType: referenceTaskType, actual: ratio }));
    }
    if (!findings.length) return null;
    return { findings: findings, code: findings[0].rule };
}

function validateResolution(ctx, body, profile) {
    const findings = [];
    const config = configOf(ctx);
    const normalized = normalizeBody(body);
    const requested = body.resolution !== undefined ? body.resolution : normalized.metadata.resolution;
    const size = body.size !== undefined ? body.size : normalized.metadata.size;
    const resolution = resolutionOf(requested || size);
    const allowed = resolutionsOf(config, profile);
    if (present(requested) && !resolution) {
        findings.push(finding("seedance.resolution.unsupported", "resolution", { actual: requested, allowed: allowed }));
    } else if (resolution && !allowed.includes(resolution)) {
        findings.push(finding("seedance.resolution.unsupported", "resolution", { actual: resolution, allowed: allowed }));
    }
    if (size !== undefined && !parseSize(size)) findings.push(finding("seedance.size.invalid", "size", { actual: size }));
    if (!findings.length) return null;
    return { findings: findings, code: findings[0].rule };
}

function validateReferences(ctx, body, profile) {
    const findings = [];
    const normalized = normalizeBody(body);
    const referenceTaskType = trimmed(body.omni_reference_task_type || normalized.metadata.omni_reference_task_type).toLowerCase();
    const adaptiveTask = referenceTaskType === "edit" || referenceTaskType === "extend";
    if (adaptiveTask && !normalized.videos.length) findings.push(finding("seedance.edit.video_required", "content", { taskType: referenceTaskType }));
    if (profile && profile.images !== undefined && normalized.images.length + normalized.frames.length > profile.images) {
        findings.push(finding("seedance.reference.count", "image_url", { kind: "images", actual: normalized.images.length + normalized.frames.length, max: profile.images }));
    }
    if (profile && profile.videos !== undefined && normalized.videos.length > profile.videos) {
        findings.push(finding("seedance.reference.count", "video_url", { kind: "videos", actual: normalized.videos.length, max: profile.videos }));
    }
    if (profile && profile.audios !== undefined && normalized.audios.length > profile.audios) {
        findings.push(finding("seedance.reference.count", "audio_url", { kind: "audio", actual: normalized.audios.length, max: profile.audios }));
    }

    const roles = {};
    for (const entry of normalized.frames) {
        if (roles[entry.role]) findings.push(finding("seedance.frame.duplicate", entry.path, { role: entry.role }));
        roles[entry.role] = true;
    }
    if (normalized.frames.length && normalized.videos.length) findings.push(finding("seedance.frame.video_conflict", "content"));
    if (normalized.frames.length && normalized.images.length + normalized.frames.length > 2) {
        findings.push(finding("seedance.frame.image_conflict", "content", { actual: normalized.images.length + normalized.frames.length }));
    }

    const seen = {};
    for (const entry of normalized.images.concat(normalized.videos, normalized.audios)) {
        if (!validMediaUrl(entry.url)) {
            findings.push(finding("seedance.media.url_invalid", entry.path, { inline: /^(?:data:|\[media:\d+\]$)/i.test(entry.url) }));
            continue;
        }
        if (seen[entry.url]) findings.push(finding("seedance.reference.duplicate", entry.path, { first: seen[entry.url] }));
        else seen[entry.url] = entry.path;
    }

    for (const draft of normalized.drafts) {
        const id = draft.item && draft.item.draft_task && draft.item.draft_task.id;
        if (!profile || !profile.draftTask) findings.push(finding("seedance.draft_task.unsupported", draft.path, { model: profile ? profile.name : requestModel(ctx) }));
        if (typeof id !== "string" || !trimmed(id)) findings.push(finding("seedance.draft_task.invalid", draft.path));
    }

    if (!findings.length) return null;
    return { findings: findings, code: findings[0].rule };
}

function imageVerifierConfig(ctx) {
    const config = configOf(ctx);
    const url = trimmed(config.imageVerifierUrl);
    if (!url) return null;
    return { url: url, key: trimmed(config.imageVerifierKey), failClosed: config.verifierFailClosed !== false };
}

// Returns {urls, paths}: urls in verifier order, paths the JSON path of each.
function remoteImages(body) {
    const urls = [];
    const paths = [];
    if (!isObject(body)) return { urls: urls, paths: paths };
    const normalized = normalizeBody(body);
    for (const entry of normalized.images.concat(normalized.frames)) {
        if (/^https?:\/\//i.test(entry.url) && !urls.includes(entry.url)) {
            urls.push(entry.url);
            paths.push(entry.path);
        }
    }
    for (let index = 0; index < (Array.isArray(body.images) ? body.images.length : 0); index += 1) {
        const value = trimmed(body.images[index]);
        if (/^https?:\/\//i.test(value) && !urls.includes(value)) {
            urls.push(value);
            paths.push("images[" + index + "]");
        }
    }
    return { urls: urls, paths: paths };
}

// A definitive verdict from the verifier: the image is known to be bad.
// It is rejected even when the verifier is configured as fail-open.
function verifierVerdict(ctx, code, message, findings) {
    const config = configOf(ctx);
    if (config.enforcement === "observe") return observe(findings);
    return reject(code, message || code, findings);
}

// The verifier itself failed: network error, non-200, invalid JSON.
// Only this case follows verifierFailClosed.
function verifierUnavailable(ctx, code, message, findings) {
    const verifier = imageVerifierConfig(ctx);
    const config = configOf(ctx);
    if (config.enforcement === "observe") return observe(findings);
    if (verifier && verifier.failClosed === false) return observe(findings);
    return reject(code, message || code, findings);
}

function verifyRemoteImages(ctx, body) {
    const verifier = imageVerifierConfig(ctx);
    if (!verifier) return null;
    const remote = remoteImages(body);
    const urls = remote.urls;
    if (!urls.length) return null;
    if (urls.length > MAX_FETCH_URLS) {
        const entry = finding("seedance.verify.too_many", "content", { actual: urls.length, max: MAX_FETCH_URLS });
        return verifierVerdict(ctx, entry.rule, messageFor(entry, ctx), [entry]);
    }
    let response;
    try {
        response = utils.fetch({
            url: verifier.url,
            method: "POST",
            headers: { "Content-Type": "application/json", "X-Verify-Key": verifier.key },
            body: JSON.stringify({ urls: urls }),
        });
    } catch (error) {
        const entry = finding("seedance.verify.unavailable", "content");
        return verifierUnavailable(ctx, entry.rule, messageFor(entry, ctx), [entry]);
    }
    if (!response || response.status !== 200 || !isObject(response.body) || !Array.isArray(response.body.results)) {
        const entry = finding("seedance.verify.invalid", "content");
        return verifierUnavailable(ctx, entry.rule, messageFor(entry, ctx), [entry]);
    }
    const findings = [];
    let message = "";
    for (const result of response.body.results) {
        if (!isObject(result)) continue;
        if (result.ok === true) continue;
        const code = result.code === "image.unreachable" ? "seedance.media.unreachable" :
            result.code === "image.type" ? "seedance.media.type" :
            result.code === "image.too_large" ? "seedance.media.too_large" :
            result.code === "image.width" || result.code === "image.height" ? "seedance.media.dimension" :
            result.code === "image.aspect_ratio" ? "seedance.media.aspect_ratio" :
            result.code === "image.timeout" ? "seedance.media.timeout" : "seedance.media.invalid";
        const path = remote.paths[result.i] || "images[" + result.i + "]";
        findings.push(finding(code, path, { message: result.message }));
        if (!message && typeof result.message === "string") message = path + ": " + result.message;
    }
    if (!findings.length) return null;
    return verifierVerdict(ctx, findings[0].rule, message || "remote image validation failed", findings);
}

function checkBody(ctx, body, verifyImages) {
    const canonical = canonicalBody(body);
    const config = configOf(ctx);
    const profile = profileOf(requestModel(ctx));
    if (!profile) return null;

    let problem = validateStructure(ctx, canonical);
    if (problem) return rejectOrObserve(ctx, problem.findings, problem.code, problem.message);

    if (config.parameterCheck !== false) {
        problem = validateParameters(ctx, canonical, profile);
        if (problem) return rejectOrObserve(ctx, problem.findings, problem.code, problem.message);
    }
    if (config.resolutionCheck !== false) {
        problem = validateResolution(ctx, canonical, profile);
        if (problem) return rejectOrObserve(ctx, problem.findings, problem.code, problem.message);
    }
    if (config.referenceCheck !== false) {
        problem = validateReferences(ctx, canonical, profile);
        if (problem) return rejectOrObserve(ctx, problem.findings, problem.code, problem.message);
        if (verifyImages) return verifyRemoteImages(ctx, canonical);
    }
    return null;
}

export function ingress(ctx, req) {
    return checkBody(ctx, req.body, false) || { action: "continue" };
}

export function egress(ctx, req) {
    return checkBody(ctx, req.body, true) || { action: "continue" };
}
