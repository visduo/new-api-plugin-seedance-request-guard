---
changelogVersion: 1
plugin: "visduo_seedance-request-guard"
version: "1.0.2"
locale: "zh-CN"
---
# Changelog

## [1.0.2]

### Changed

- 允许 Seedance 请求中重复使用相同的参考 URL，不再以 `seedance.reference.duplicate` 拒绝。

## [1.0.1]

### Fixed

- 所有 Seedance 任务都接受 `ratio` 和 `aspect_ratio` 为 `adaptive`，不再只限于 `edit` 和 `extend` 任务。

## [1.0.0]

### Added

- 在原生任务、OpenAI 视频和 OpenAI Responses 提交到达上游前校验 Seedance 视频参数。
- 校验模型分辨率、最大时长、宽高比以及参考图、参考视频和参考音频数量。
- 拒绝首尾帧与参考视频冲突、位置错误的草稿任务以及非法的编辑或续写任务。
- 拒绝内联 `data:` 图片和非 HTTP(S)、非 `asset://` 的参考地址。
- 通过可选的批量图片校验服务检查远程图片宽度、高度和宽高比。
- 返回带规则名和 JSON 路径的 HTTP 400，或在观察模式下只记录问题。
