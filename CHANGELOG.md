
# Changelog


## [4.4.5] - 2026-12-18

### Changed

- Docs: prefer bdcli quickstart and on-site `/docs/...` links


## [4.4.4] - 2026-12-09

### Fixed

- Vendor CMS: `buildNavData()` uses `VendorSectionsTree` (data-item views no longer show all vendor roots)
- Vendor CMS: assert data-item access against the owning section before rendering or deleting


## [4.4.3] - 2026-11-30

### Fixed

- Quickstart `env/services.j2`: resolve Memcached via `CACHE_HOST` (or compose hostname `app` / `app-{stack}`) instead of rewriting `DB_SERVER`


## [4.4.2] - 2026-11-29

### Fixed

- Data item label validation allows filename-derived labels (`.` `_` `-`), e.g. `veil2026.jpg`

### Changed

- Require `mikejw/elib-base` `^4.2.13` (slugified upload basenames)


## [4.4.1] - 2026-11-24

### Changed

- Republish release for Packagist (v4.4.0 tag was moved; consumers should use 4.4.1)


## [4.4.0] - 2026-11-24

### Added

- Soft multi-vendor CMS scoping when `VendorContext` is available (elib-store): bootstrap vendor root, assert section access, block rename/delete of vendor CMS roots
- `VendorSectionsTree` — admin tree limited to the current vendor root and descendants

### Changed

- Require `mikejw/elib-base` `^4.2.9` (vendor operators need CurrentUser multi-vendor admin hooks)
- `buildNav` uses `VendorSectionsTree` for vendor operators; otherwise unchanged `SectionsTree`


## [4.3.0] - 2026-05-05

### Changed

- Add local base-docker quickstart template files including default
  React frontend


## [4.2.1] - 2026-04-10

### Fixed

- Type fix


## [4.2.0] - 2026-03-31

### Changed

- Migrate to Pest


## [4.1.2] - 2026-03-22

### Fixed

- Add id int types
- Add module gen types


## [4.1.1] - 2026-03-11

### Fixed

- Allow the return of populated data item data property with `getDataValue()`
- Data item `findContainers()` can optionally not run recursively


## [4.1.0] - 2025-11-29

### Changed

- Upgrade to Bootstrap 5


## [4.0.3] - 2025-06-08

### Fixed

- Use correct models for data item/section sort


## [4.0.2] - 2025-06-05

### Fixed

- Load section fix


## [4.0.1] - 2025-06-01

### Fixed

- Convert markdown successfully when not using find label


## [4.0.0] - 2025-05-28

### Changed

- Bump ELib Base version

### Fixed

- Misc fixes


## [3.0.0] - 2025-05-23

### Changed

- Bump ELib Base version


## [2.0.3] - 2025-05-23

### Fixed

- Add missing square brackets


## [2.0.2] - 2025-05-19

### Fixed

- Improve ORM code


## [2.0.1] - 2025-05-18

### Fixed

- Enable import data item container into section
- Display default derived image in admin when container has derived image data


## [2.0.0] - 2025-05-17

### Changed

- Bump `elib-base` version
