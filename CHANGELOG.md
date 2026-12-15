---
changelogVersion: 1
plugin: "visduo_seedance-request-guard"
version: "1.0.2"
locale: "en"
translations:
  zh-CN: CHANGELOG.zh-CN.md
---
# Changelog

## [1.0.2]

### Changed

- Allow duplicate reference URLs in Seedance requests instead of rejecting them with `seedance.reference.duplicate`.

## [1.0.1]

### Fixed

- Accept `ratio` and `aspect_ratio` `adaptive` on every Seedance task, not only on `edit` and `extend` tasks.

## [1.0.0]

### Added

- Validate Seedance video parameters on native task, OpenAI video and OpenAI Responses submissions before they reach the upstream.
- Check model resolutions, maximum durations, aspect ratios and reference image, video and audio counts.
- Reject frame and reference-video conflicts, misplaced draft tasks and invalid edit or extend tasks.
- Reject inline `data:` images and reference URLs that are not HTTP(S) or `asset://`.
- Verify remote image width, height and aspect ratio through an optional batch image verifier.
- Answer HTTP 400 with the offending rule and JSON path, or record findings only in observe mode.
