# Changelog for version 1.0

## 1.2.3

- Tweaked some styles.

## 1.2.2

- Fixed an errored key in i18n.
- Improved some copywriting.

## 1.2.1

- Include the generated types for i18n to the repository to fix the pipeline.

Oops... I guess it's better for me to run the check on the dev branch before publishing.

## 1.2.0

- Added i18n support.
- Supported English and Simplified Chinese.

## 1.1.5

- Added tooltips to most of the buttons.

## 1.1.4

- The fix in 1.1.3 does not really work. Now the issue of label filtering not working should be fixed.

## 1.1.3

- Fixed the regression of label filtering not working.

## 1.1.2

- Added the option not to copy title line of a Flake. [#6](https://github.com/idlist/flakepiles/issues/6)

## 1.1.1

- Fixed the issue about height constraints not working when creating a new Flake. [#7](https://github.com/idlist/flakepiles/issues/7)
- Added height options on mobile.

## 1.1.0

- Supported `<!-- nocopy --><!-- /nocopy -->` marker for surrounding texts that are expected to be displayed but are not expected to be copied via the "copy" button.
- When sorting Flakes, titles are now detected by ignoring possible blank characters and HTML comments before them.
- Search query now goes through a proper parser, and has a somewhat complete syntax.
  - Supports `""` for exact substring match. This does not consider word boundaries.
  - `\\` becomes `\`, `\"` becomes `"` inside `""`.
  - (Breaking) Use `label:keyword` to search for labels.
  - Supports `label:a`, `label:"a"` (exact match), `label:(a b)` (grouping) and `label:("a" b)` (mixing things together).
  - Literal `()` inside `()` needs to be quoted.
  - (Breaking) As grouping that targets a single label is supported, multiple `label:keyword` now may search across different labels.

No breaking change on the persistence layer, so I'm bumping only the minor version.

## 1.0.3

- Fixed the issue where the "disable filtering" button under label panel is not working.

## 1.0.2

- Better "No Flakes" hint.
- Changed the sorting grabber icon in label menu.

## 1.0.1

- Added a custom icon.
- Had a clearer license disclaimer in the bundled file.

## 1.0.0

- Try to fix the issue of the height cache desyncing when changing `.flake` file.

Things seems to be kind of stable. I'm pushing it to 1.0.0 to mark the temporary completion of the plugin.
