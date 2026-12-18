---
changelogVersion: 1
plugin: "visduo_seedance-request-guard"
version: "1.1.1"
locale: "en"
translations:
  zh-CN: CHANGELOG.zh-CN.md
---
# Changelog

## [1.1.1]

### Fixed

- Allow saving a configuration whose global resolutions leave a model with no allowed resolution, and reject that model's requests at runtime instead of refusing the save.
