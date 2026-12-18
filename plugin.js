const MODEL_PROFILES = {
    "doubao-seedance-2-0-260128": { name: "doubao-seedance-2-0-260128", minDuration: 4, maxDuration: 15, images: 9, videos: 3, audios: 3 },
    "doubao-seedance-2-0-fast-260128": { name: "doubao-seedance-2-0-fast-260128", minDuration: 4, maxDuration: 15, images: 9, videos: 3, audios: 3 },
    "doubao-seedance-2-0-mini-260615": { name: "doubao-seedance-2-0-mini-260615", minDuration: 4, maxDuration: 15, images: 9, videos: 3, audios: 3 },
    "doubao-seedance-2-5-260628": { name: "doubao-seedance-2-5-260628", minDuration: 4, maxDuration: 30, images: 30, videos: 10, audios: 10, draftTask: true },
    "doubao-seedance-2-5-flash-261115": { name: "doubao-seedance-2-5-flash-261115", minDuration: 4, maxDuration: 30, images: 30, videos: 10, audios: 10 },
    "doubao-seedance-2-6-261215": { name: "doubao-seedance-2-6-261215", minDuration: 4, maxDuration: 30, images: 30, videos: 10, audios: 10 },
    "doubao-seedance-2-6-flash-261215": { name: "doubao-seedance-2-6-flash-261215", minDuration: 4, maxDuration: 30, images: 30, videos: 10, audios: 10 },
    "ais-seedance-video-test": { name: "ais-seedance-video-test", minDuration: 4, maxDuration: 30, images: 30, videos: 10, audios: 10 },
};
const RESOLUTIONS = ["480p", "720p", "1080p", "4k"];
const RATIOS = ["16:9", "9:16", "1:1", "21:9", "4:3", "3:4", "adaptive"];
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
    "doubao-seedance-2-6-261215": ["720p", "1080p", "4k"],
    "doubao-seedance-2-6-flash-261215": ["720p", "1080p"],
    "ais-seedance-video-test": ["480p", "720p", "1080p", "4k"],
};

export const meta = {
    apiVersion: 1,
    key: "visduo_seedance-request-guard",
    name: { en: "Seedance Request Guard", zh: "Seedance 请求校验" },
    description: {
        en: "Validates Seedance video parameters and remote reference images",
        zh: "校验 Seedance 视频参数与远程参考图",
    },
    version: "1.1.0",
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
                    en: "Check reference URLs, counts and frame rules; also calls the image verifier when configured",
                    zh: "校验参考素材地址、数量和首尾帧规则；配置图片服务时还会校验图片",
                },
                default: true,
            },
            applyGlobalLimits: {
                type: "boolean",
                title: { en: "Use global defaults", zh: "使用全局默认值" },
                description: {
                    en: "Apply the global values below to every model before any per-model row overrides them",
                    zh: "先对所有模型套用下面的全局值，再由单个模型行覆盖",
                },
                default: false,
            },
            globalResolutions: {
                type: "string",
                title: { en: "Global video resolutions", zh: "全局视频分辨率" },
                description: {
                    en: "Comma-separated, any of 480p, 720p, 1080p, 4k",
                    zh: "用逗号分隔，可选 480p、720p、1080p、4k",
                },
                maxLength: 128,
                default: "480p, 720p, 1080p, 4k",
                visibleWhen: { applyGlobalLimits: true },
            },
            globalMinDuration: {
                type: "integer",
                title: { en: "Global minimum video duration", zh: "全局视频最小时长" },
                description: { en: "Shortest generated video in seconds", zh: "生成视频的最短秒数" },
                unit: "second",
                minimum: 1,
                maximum: 3600,
                default: 4,
                visibleWhen: { applyGlobalLimits: true },
            },
            globalMaxDuration: {
                type: "integer",
                title: { en: "Global maximum video duration", zh: "全局视频最大时长" },
                description: { en: "Longest generated video in seconds", zh: "生成视频的最长秒数" },
                unit: "second",
                minimum: 1,
                maximum: 3600,
                default: 30,
                visibleWhen: { applyGlobalLimits: true },
            },
            globalMaxImages: {
                type: "integer",
                title: { en: "Global reference image limit", zh: "全局参考图数量上限" },
                description: {
                    en: "Whole number from 0 to 100; 0 means reference images are not accepted",
                    zh: "0 到 100 的整数；0 表示不支持参考图",
                },
                default: 30,
                visibleWhen: { applyGlobalLimits: true },
            },
            globalMaxVideos: {
                type: "integer",
                title: { en: "Global reference video limit", zh: "全局参考视频数量上限" },
                description: {
                    en: "Whole number from 0 to 100; 0 means reference videos are not accepted",
                    zh: "0 到 100 的整数；0 表示不支持参考视频",
                },
                default: 10,
                visibleWhen: { applyGlobalLimits: true },
            },
            globalMaxAudios: {
                type: "integer",
                title: { en: "Global reference audio limit", zh: "全局参考音频数量上限" },
                description: {
                    en: "Whole number from 0 to 100; 0 means reference audio is not accepted",
                    zh: "0 到 100 的整数；0 表示不支持参考音频",
                },
                default: 10,
                visibleWhen: { applyGlobalLimits: true },
            },
            modelLimits: {
                type: "array",
                title: { en: "Model limits", zh: "模型限制" },
                description: {
                    en: "Resolutions, duration range and reference counts per model. A model without a row uses the built-in defaults. A reference limit of 0 means that reference type is not accepted",
                    zh: "每个模型的分辨率、时长范围和参考素材数量；没有配置行的模型使用内置默认值。参考素材上限为 0 表示不支持该类型",
                },
                default: [],
                maxItems: 8,
                items: {
                    type: "object",
                    title: { en: "Model limit", zh: "模型限制" },
                    required: ["model", "minDuration", "maxDuration", "maxImages", "maxVideos", "maxAudios"],
                    properties: {
                        model: {
                            type: "string",
                            title: { en: "Model", zh: "模型" },
                            maxLength: 128,
                            description: {
                                en: "Exactly as listed in the guide",
                                zh: "名称与文档一致",
                            },
                        },
                        resolutions: {
                            type: "string",
                            title: { en: "Allowed video resolutions", zh: "允许的视频分辨率" },
                            description: {
                                en: "Comma-separated, any of 480p, 720p, 1080p, 4k. Example: 720p, 1080p",
                                zh: "用逗号分隔，可选 480p、720p、1080p、4k。例如：720p, 1080p",
                            },
                            maxLength: 128,
                            default: "480p, 720p, 1080p, 4k",
                        },
                        minDuration: {
                            type: "integer",
                            title: { en: "Minimum video duration", zh: "视频最小时长" },
                            description: { en: "Shortest generated video in seconds", zh: "生成视频的最短秒数" },
                            unit: "second",
                            minimum: 1,
                            maximum: 3600,
                        },
                        maxDuration: {
                            type: "integer",
                            title: { en: "Maximum video duration", zh: "视频最大时长" },
                            description: { en: "Longest generated video in seconds", zh: "生成视频的最长秒数" },
                            unit: "second",
                            minimum: 1,
                            maximum: 3600,
                        },
                        maxImages: {
                            type: "integer",
                            title: { en: "Reference image limit", zh: "参考图数量上限" },
                            description: {
                                en: "Whole number from 0 to 100; 0 means reference images are not accepted",
                                zh: "0 到 100 的整数；0 表示不支持参考图",
                            },
                        },
                        maxVideos: {
                            type: "integer",
                            title: { en: "Reference video limit", zh: "参考视频数量上限" },
                            description: {
                                en: "Whole number from 0 to 100; 0 means reference videos are not accepted",
                                zh: "0 到 100 的整数；0 表示不支持参考视频",
                            },
                        },
                        maxAudios: {
                            type: "integer",
                            title: { en: "Reference audio limit", zh: "参考音频数量上限" },
                            description: {
                                en: "Whole number from 0 to 100; 0 means reference audio is not accepted",
                                zh: "0 到 100 的整数；0 表示不支持参考音频",
                            },
                        },
                    },
                },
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
            name: { en: "Seedance 2.6 text to video", zh: "Seedance 2.6 文生视频" },
            format: "openai_responses",
            body: {
                model: "doubao-seedance-2-6-261215",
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

function positiveInt(value) {
    const number = Number(value);
    return Number.isInteger(number) && number >= 0 ? number : null;
}

function applyLimits(profile, source) {
    const merged = Object.assign({}, profile);
    const resolutions = enabledResolutions(source);
    if (resolutions.length) merged.resolutions = resolutions;
    const min = positiveInt(source.minDuration);
    if (min !== null) merged.minDuration = min;
    const duration = positiveInt(source.maxDuration);
    if (duration !== null) merged.maxDuration = duration;
    for (const field of ["maxImages", "maxVideos", "maxAudios"]) {
        const value = positiveInt(source[field]);
        if (value !== null) merged[field === "maxImages" ? "images" : field === "maxVideos" ? "videos" : "audios"] = value;
    }
    return merged;
}

function intersectResolutions(left, right) {
    if (!Array.isArray(left) || !left.length) return right.slice();
    if (!Array.isArray(right) || !right.length) return left.slice();
    return left.filter(function (value) {
        return right.includes(value);
    });
}

// Built-in capabilities, the global defaults and the per-model row are all
// constraints: a resolution is allowed only when every level allows it.
function profileOf(model, config) {
    if (!hasOwn(MODEL_PROFILES, model)) return null;
    let base = Object.assign({}, MODEL_PROFILES[model]);
    base.resolutions = DEFAULT_RESOLUTIONS[model].slice();
    if (config && config.applyGlobalLimits === true) {
        const global = applyLimits(base, {
            resolutions: config.globalResolutions,
            minDuration: config.globalMinDuration,
            maxDuration: config.globalMaxDuration,
            maxImages: config.globalMaxImages,
            maxVideos: config.globalMaxVideos,
            maxAudios: config.globalMaxAudios,
        });
        global.resolutions = intersectResolutions(base.resolutions, global.resolutions);
        base = global;
    }
    const rows = config && Array.isArray(config.modelLimits) ? config.modelLimits : [];
    for (const row of rows) {
        if (!isObject(row) || trimmed(row.model) !== model) continue;
        const merged = applyLimits(base, row);
        merged.resolutions = intersectResolutions(base.resolutions, merged.resolutions);
        if (!merged.resolutions.length) throw new Error("modelLimits: " + model + " has no resolution allowed by both the global and per-model settings");
        return merged;
    }
    return base;
}

function resolutionsOf(config, profile) {
    return Array.isArray(profile.resolutions) && profile.resolutions.length ? profile.resolutions : DEFAULT_RESOLUTIONS[profile.name];
}

function enabledResolutions(row) {
    const text = trimmed(row && row.resolutions).toLowerCase();
    if (!text) return [];
    const enabled = [];
    for (const value of text.split(",")) {
        const resolution = trimmed(value).toLowerCase();
        if (RESOLUTIONS.includes(resolution) && !enabled.includes(resolution)) enabled.push(resolution);
    }
    return enabled;
}

function durationInvalid(profile, duration) {
    return Number.isNaN(duration) || (duration !== -1 && (duration < profile.minDuration || duration > profile.maxDuration));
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
            return "duration must be -1 or an integer between " + detail.min + " and " + detail.max + ", got " + quoted(detail.actual);
        case "seedance.ratio.unsupported":
            return "ratio " + quoted(detail.actual) + " is not supported; allowed: " + RATIOS.join(", ");
        case "seedance.resolution.unsupported":
            return "resolution " + quoted(detail.actual) + " is not supported; allowed: " + (detail.allowed || []).join(", ");
        case "seedance.size.invalid":
            return "size " + quoted(detail.actual) + " is not a valid width x height value, for example 1280x720";
        case "seedance.reference.count":
            if (detail.max === 0) {
                if (detail.kind === "audio") return "reference audio is not supported; got " + detail.actual;
                return "reference " + detail.kind + " are not supported; got " + detail.actual;
            }
            return "too many reference " + detail.kind + ": " + detail.actual + ", maximum " + detail.max;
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
            if (detail.wrongModel) return "omni_reference_task_type is only supported by doubao-seedance-2-5-260628 and Seedance 2.6 models";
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
    const draftMode = body.draft === true || (isObject(body.metadata) && body.metadata.draft === true);
    if (draftMode && (model === "doubao-seedance-2-6-261215" || model === "doubao-seedance-2-6-flash-261215")) {
        findings.push(finding("seedance.draft_task.unsupported", "draft", { model: model }));
    }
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
            min: profile.minDuration,
            max: profile.maxDuration,
            nonInteger: Number.isNaN(duration),
        }));
    }

    const ratio = trimmed(body.ratio || body.aspect_ratio || normalized.metadata.ratio || normalized.metadata.aspect_ratio);
    const referenceTaskType = trimmed(body.omni_reference_task_type || normalized.metadata.omni_reference_task_type).toLowerCase();
    const adaptiveTask = referenceTaskType === "edit" || referenceTaskType === "extend";
    if (ratio && !RATIOS.includes(ratio)) findings.push(finding("seedance.ratio.unsupported", "ratio", { actual: ratio }));

    if (referenceTaskType) {
        if (!REFERENCE_TASK_TYPES.includes(referenceTaskType)) findings.push(finding("seedance.reference_task_type", "omni_reference_task_type", { actual: referenceTaskType }));
        else if (model !== "doubao-seedance-2-5-260628" && model !== "doubao-seedance-2-6-261215" && model !== "doubao-seedance-2-6-flash-261215") findings.push(finding("seedance.reference_task_type", "omni_reference_task_type", { wrongModel: true }));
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

    for (const entry of normalized.images.concat(normalized.videos, normalized.audios)) {
        if (!validMediaUrl(entry.url)) {
            findings.push(finding("seedance.media.url_invalid", entry.path, { inline: /^(?:data:|\[media:\d+\]$)/i.test(entry.url) }));
            continue;
        }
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
    const profile = profileOf(requestModel(ctx), config);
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

// The schema cannot express these cross-field rules, so refuse a bad save.
export function validateConfig(config) {
    const rows = config && Array.isArray(config.modelLimits) ? config.modelLimits : [];
    const seen = {};
    for (const row of rows) {
        const model = trimmed(row && row.model);
        if (!hasOwn(MODEL_PROFILES, model)) throw new Error("modelLimits: unknown Seedance model " + model);
        if (seen[model]) throw new Error("modelLimits: " + model + " is listed more than once");
        seen[model] = true;
        const text = trimmed(row && row.resolutions).toLowerCase();
        if (text) {
            for (const value of text.split(",")) {
                const resolution = trimmed(value).toLowerCase();
                if (!RESOLUTIONS.includes(resolution)) {
                    throw new Error("modelLimits: " + model + " has an unknown resolution " + resolution);
                }
            }
        }
        if (!enabledResolutions(row).length) throw new Error("modelLimits: " + model + " needs at least one resolution");
        if (Number(row.minDuration) > Number(row.maxDuration)) {
            throw new Error("modelLimits: " + model + " minimum duration must not exceed the maximum");
        }
        for (const field of ["maxImages", "maxVideos", "maxAudios"]) {
            const value = Number(row[field]);
            if (!Number.isInteger(value) || value < 0 || value > 100) {
                throw new Error("modelLimits: " + model + " " + field + " must be a whole number from 0 to 100");
            }
        }
    }
    if (config && config.applyGlobalLimits === true) {
        const text = trimmed(config.globalResolutions).toLowerCase();
        for (const value of text.split(",")) {
            const resolution = trimmed(value).toLowerCase();
            if (resolution && !RESOLUTIONS.includes(resolution)) {
                throw new Error("globalResolutions: unknown resolution " + resolution);
            }
        }
        if (!enabledResolutions({ resolutions: text }).length) throw new Error("globalResolutions needs at least one resolution");
        const globalResolutions = enabledResolutions({ resolutions: text });
        for (const model of Object.keys(MODEL_PROFILES)) {
            if (!intersectResolutions(DEFAULT_RESOLUTIONS[model], globalResolutions).length) {
                throw new Error("globalResolutions: no resolution is allowed for " + model);
            }
        }
        if (Number(config.globalMinDuration) > Number(config.globalMaxDuration)) {
            throw new Error("globalMinDuration must not exceed globalMaxDuration");
        }
        for (const field of ["globalMaxImages", "globalMaxVideos", "globalMaxAudios"]) {
            const value = Number(config[field]);
            if (!Number.isInteger(value) || value < 0 || value > 100) {
                throw new Error(field + " must be a whole number from 0 to 100");
            }
        }
    }
}
