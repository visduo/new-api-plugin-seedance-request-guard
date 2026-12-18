---
changelogVersion: 1
plugin: "visduo_seedance-request-guard"
version: "1.1.0"
locale: "en"
translations:
  zh-CN: CHANGELOG.zh-CN.md
---
# Changelog

## [1.1.0]

### Added

- Recognize `doubao-seedance-2-6-261215` (720p / 1080p / 4k) and `doubao-seedance-2-6-flash-261215` (720p / 1080p), both with 30-second maximum duration and 30 images / 10 videos / 10 audios.
- Allow `omni_reference_task_type` on both Seedance 2.6 models as well as `doubao-seedance-2-5-260628`.

### Changed

- Reject `draft` and `draft_task` on both Seedance 2.6 models, which do not support the 2.5 draft workflow.
