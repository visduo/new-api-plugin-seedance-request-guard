---
changelogVersion: 1
plugin: "visduo_seedance-request-guard"
version: "1.1.0"
locale: "zh-CN"
---
# Changelog

## [1.1.0]

### Added

- 识别 `doubao-seedance-2-6-261215`（720p、1080p、4k）与 `doubao-seedance-2-6-flash-261215`（720p、1080p），最长 30 秒，30 图 / 10 视频 / 10 音频。
- `omni_reference_task_type` 除 `doubao-seedance-2-5-260628` 外，也允许两款 Seedance 2.6 模型。

### Changed

- 两款 Seedance 2.6 模型不支持 2.5 的样片工作流，拒绝 `draft` 和 `draft_task`。
