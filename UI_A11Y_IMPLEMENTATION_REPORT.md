# VenueSoundboard UI / Accessibility Implementation Report

## Changed files and theme decisions

### Theme / foundation
- `src/app/styles.css` — full Option B dark token system (`--color-*`), Source Sans 3 UI typography, shared buttons/fields/focus, page container, directory grid, stacked mobile hero, dark dialogs, reduced-motion rules.
- `src/app/layout.js` — `id="main-content"` for skip link.

### Logo font preservation
- Fredericka the Great remains self-hosted via `@font-face` and is applied **only** through `--font-logo` / `.logo span`.
- Global headings/body use Source Sans 3; no global rule applies Fredericka or Contrail One to UI chrome.

### New / updated components
- `src/components/RatingDisplay.jsx` — shared read-only ratings (aggregate + per-review), `Not yet rated`, visually hidden announcement, compact/large sizes.
- `src/components/RatingPicker.jsx` — accessible radio group (`fieldset`/`legend`), 44px targets, hover preview, live selection feedback.
- `src/components/Stars.jsx` — compatibility re-export of `RatingDisplay`.
- `src/components/Header.jsx` — solid dark header, skip link, accessible account menu (`aria-expanded`, Escape/outside close, focus return).
- `src/components/Filters.jsx` — Explore venues H1, Filters toggle with count, independent Sort, compact panel (no decorative field icons), Clear all / Apply filters, chips.
- `src/components/Tag.jsx` — chip remove named `Remove {value} filter`.
- `src/components/VenueListings.jsx` — dark cards, 4:3 images, metadata, empty state + clear filters.
- `src/components/VenueDetails.jsx` — back link, full-bleed hero + left wash, labeled Write a review / Edit venue, description, stacked mobile layout via CSS.
- `src/components/Venue.jsx` — passes venue name into review dialog.
- `src/components/ReviewDialog.jsx` / `EditVenueDialog.jsx` — shared dark dialog shell, close button, sentence-case actions, file upload affordances, no backdrop auto-dismiss of edits.
- `src/components/Reviews/*` — dark review cards, community heading with count, AI summary section styling/attribution.

## Screen improvements

| Screen | Desktop | Mobile |
| --- | --- | --- |
| Directory | Dark cards, toolbar (title / Filters / count / sort), compact filter panel | Single column ≤575px; stacked toolbar controls |
| Filters | 3-column grid, no large decorative icons | 1–2 columns; full-width actions |
| Venue detail | Aligned hero overlay, labeled CTAs, AI summary + reviews below | Stacked photo then content panel; full-width primary CTA |
| Add review | Compact dark dialog ~520px, textarea, rating group, optional photo | Near-full width; 44px controls |
| Edit venue | Wider dark dialog, 16:9 preview, 2-col fields | Single-column fields |

## Functionality preserved / left out

**Preserved:** Auth (Google), sample seed import, Firestore filters/sort, venue detail live snapshot, review create + optional photo, venue edit + photo replace, rating aggregates recompute, Gemini summary, closed venue status, permissions (UI gated; rules unchanged).

**Not added (scope):** Venue search box (no existing search service), review sort control (ordering remains most recent), mobile filter drawer, new backend/schema fields, second theme, hamburger nav.

**Small intentional UX changes:** Sort is independent of Clear all; filter Apply collapses panel and returns focus to Filters; dialog backdrop click no longer discards edits (Cancel/Close/Escape via native dialog still apply).

## Verification performed

| Check | Result |
| --- | --- |
| `npm run build` | Passed (Next.js 16.0.7). Pre-existing warnings: invalid `eslint` key in `next.config.js`; stale `baseline-browser-mapping` notice. |
| Lint (`npm run lint`) | Not re-run end-to-end in this pass (prettier/next lint scripts exist; not executed after final edits). |
| Automated axe / Lighthouse | Not run (no CI harness wired in this session). |
| Manual keyboard / screen reader | Not run on a physical device in this session. |
| Viewport / device matrix (320–1440, iOS Safari, Android Chrome) | Not interactively verified in browser automation this session; responsive CSS breakpoints implemented for 1023 / 767 / 575. |
| Software keyboard / actual touch | Untested on real devices. |

## Limitations / deviations / follow-up

1. **Filter live updates:** Selects still update URL/query state immediately (existing behavior). Apply primarily collapses the panel rather than introducing a separate draft state machine.
2. **Fractional stars:** Partial fills use SVG clip paths; very dense grids may still prefer integer floors visually while the numeric average remains authoritative.
3. **Dialog Escape:** Native `<dialog>` Escape closes without a custom unsaved-changes confirm.
4. **AI summary:** Still regenerates per request (existing architecture); failure shows a status line and does not block reviews.
5. **Nested `<main>`:** Home/venue pages still render a `<main>` inside the layout `<main>` (pre-existing pattern); not refactored to avoid unrelated route churn.
6. **Deploy:** This report covers local implementation/build verification only; production deploy was not part of the final verification step unless performed separately.

## Suggested follow-up

- Run Lighthouse + axe on directory, detail, both dialogs.
- Manual keyboard pass (Tab order, rating arrows, account menu, dialog focus restore).
- Real-device checks for iOS Safari zoom on inputs and keyboard occlusion in dialogs.
- Optional: draft/apply filter state if product owners want non-live filtering.
