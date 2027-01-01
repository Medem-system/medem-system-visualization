# Verification record

## Inventory reconciled against the local sources

| Item | Check | Result |
|---|---|---|
| Component records | Count distinct keys in the dated atlas | 50 |
| Directional links | Count records and resolve each endpoint against the component index | 98, both endpoints present for each |
| Registered services | Count entries in the snapshot service register | 21 |
| Cast | Match primary groups and portrait files | 50 portraits, seven primary groups |
| Department projection | Collapse ordered endpoint groups to unique pairs | 28 occupied cells in a 7 × 7 matrix |
| Season and prologue | Match PDF pages, episode files and the separate factory movie | Eight illustrated episodes and one separate prologue |
| Compiled master | Inspect container and stream properties | 122.75 s, 1920 × 1080, 24 fps, stereo AAC |

The scope date belongs to the source atlas. The register describes recorded architecture and service registration. An endpoint check establishes referential consistency. It does not measure runtime availability.

## Baseline acceptance checks · 1 January 2027

Chrome 159.0.8154.113 ran the same walkthrough over an anonymous local static server at the planned project URL prefix (1280 and 390 CSS pixels), then directly from disk (390 pixels). The server supported byte ranges for video seeking. No backend was involved.

| Check | Observed outcome in each run |
|---|---|
| Component passports | All 50 opened. Each displayed its own role, input, work, result, type, primary activity and authority from the curated catalogue. Three were labelled external. All portraits decoded. |
| Keyboard | Enter opened each card, Escape returned focus to its button. The Shield Keeper walkthrough reached the matrix from the dialog using Tab and Enter. Space activated matrix controls. |
| Departments and directions | Seven team controls, 49 data cells, 28 selectable directions. Each activated cell reported its own sender and receiver in text. |
| Episode playback | All nine excerpts played with audio enabled. Speed selection was verified at 1×, 1.25× and 1.5×. |
| Full film | The relative film link opened a playable 122.75-second version. Playback continued after seeking into the final episode. |
| Network and layout | No MP4 request on initial load. No external resource requests, browser errors or page-wide horizontal overflow. The matrix scrolls within its own region. |

All ten soundtracks were compared with an independent encode of the new synthetic mix. The picture payload remained identical to the accepted portfolio release in all ten files. [Per-file timing, loudness and peaks](audio-validation.md).

## Full-episode release

The eight individual episodes preserve the full 16-second studio timeline at 1920 × 1080 and 24 fps. Each has 384 frames and a complete approved synthesized soundtrack. The scene selector opens on Night Shift and retains the factory as a separate 16-second widescreen prologue. [Per-file timing and levels](audio-validation.md) · [Picture review](media-review.md)

## Scope and release boundaries

The private source-to-alias join used the dated atlas number and primary cast department. All 50 source records had a role, component type, input and output. Public prose summarizes those responsibilities. Only group-level connectivity ships. The baseline inventory is retained from the accepted architectural review. Interface, media and archive checks apply to this release candidate.

The edition uses a fresh Git history. The delivery manifest outside the tree identifies its commit, tree, ZIP comment, bundle and checksums. Original studio files and the accepted review remain in private storage. The public-file audit covers text, links, media metadata and the accumulated picture review. [Picture review](media-review.md) · [Publication status](../MEDIA_RIGHTS.md).

Local Chrome checks include mobile-width views. Physical iPhone playback and independent usability testing remain outside the scope of these local results.

## Reproduce

Open the root HTML file or serve the project as described in the [Pages guide](../docs/pages.md). From a keyboard, inspect Shield Keeper, compare Dispatcher, select a matrix direction, then play an episode and the full film. Source validation is reproducible against the private owner-held inventory; the public tree intentionally contains only its safe projection.
