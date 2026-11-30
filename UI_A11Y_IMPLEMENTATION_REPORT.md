# VenueSoundboard UI / Accessibility Implementation Report

**Status:** Option B dark UI/accessibility pass is implemented on `main` (commit `96f2300` and follow-up gap fixes). Architecture, Firebase data model, auth, permissions, and Fredericka logo font are preserved.

## 1. Changed files and major decisions

### Theme / foundation
- `src/app/styles.css` — Option B tokens (`#202A33` canvas, `#192229` header/inputs, `#27333D` surfaces, `#1765A5` primary, `#E8B44E` rating/focus, etc.), Source Sans 3 UI type, shared `.btn` / `.field` / `:focus-visible`, page container, responsive directory + stacked mobile hero, dark dialogs, `prefers-reduced-motion`.
- `src/app/layout.js` — `id="main-content"` for skip link; single layout `<main>`.

### Logo font preservation
- Fredericka the Great remains self-hosted (`/fonts/FrederickatheGreat-Regular.ttf`) via `@font-face`.
- Applied **only** via `--font-logo` → `.logo span`. Global UI uses Source Sans 3; Fredericka is not applied to headings or body.

### Components
| File | Role |
| --- | --- |
| `RatingDisplay.jsx` | Shared read-only ratings; `Not yet rated`; SR-friendly text |
| `RatingPicker.jsx` | Accessible radio group, 44px targets, selection feedback |
| `Stars.jsx` | Re-export of `RatingDisplay` |
| `Header.jsx` | Solid dark header, skip link, accessible account menu |
| `Filters.jsx` / `Tag.jsx` | Explore venues H1, Filters + count, independent sort, compact panel, chips |
| `VenueListings.jsx` | Dark cards, 4:3 photos, empty state, image `onError` fallback |
| `VenueDetails.jsx` | Hero + labeled CTAs; stacked mobile via CSS |
| `BackToExplore.jsx` | History back to preserve filter/sort query when possible |
| `ReviewDialog.jsx` / `EditVenueDialog.jsx` | Shared dark dialogs, close control, upload UX |
| `Reviews/*` | Community heading + count; AI summary section |
| `app/page.js`, `app/venue/[id]/page.jsx` | Removed nested `<main>` (layout owns the landmark) |

## 2. Five screens + mobile

| Screen | Desktop | Mobile |
| --- | --- | --- |
| Directory | Dark cards, toolbar (title / Filters / count / sort) | 1 col ≤575px; stacked controls |
| Filters | 3-col grid, no decorative field icons | 1–2 cols; full-width actions |
| Detail | Left wash hero, Write a review / Edit venue, AI + reviews | Stacked photo → content; full-width primary |
| Add review | ~520px dark dialog, textarea, rating group | Near-full width; 44px controls |
| Edit venue | ~720px, 16:9 preview, 2-col fields | Single-column fields |

## 3. Functionality preserved / left out

**Preserved:** Google auth, sample seed, filters/sort URL state, live venue snapshot, review create + photo, venue edit + photo, rating aggregates, Gemini summary, closed status, Firestore/storage rules unchanged.

**Not added (scope):** Search box, review sort UI, filter drawer, new schema/API, second theme, hamburger nav, unsaved-changes confirm on Escape.

**Small UX deltas:** Clear all keeps sort; Apply collapses panel + focus Filters; backdrop click does not discard dialog edits; Explore back prefers `history.back()`.

## 4. Verification actually performed

| Check | Outcome |
| --- | --- |
| `npm run build` | **Pass** (Next.js 16.0.7). Pre-existing warnings: `eslint` key in `next.config.js`; stale `baseline-browser-mapping`. |
| `npm run lint:next` | **Pre-existing failure:** Next 16 CLI treats script as invalid project dir (`.../Week09/lint`). Not introduced by this UI work. |
| Prettier lint | Not run in this pass. |
| Lighthouse / axe | **Not run** (no automated a11y CI in repo). |
| Manual keyboard / SR | **Not run** on a real device in this session. |
| Viewport matrix 320–1440 + devices | CSS breakpoints at 1023 / 767 / 575 implemented; **not** interactively swept in browser automation this session. |
| Software keyboard | **Untested** on real iOS/Android. |
| Production | Prior deploy of Option B (`96f2300`) completed; gap fixes in this follow-up may need a separate push/deploy if not yet shipped. |

## 5. Limitations, deviations, follow-up

1. Filter selects still apply live to URL state (assignment behavior); Apply mainly collapses the panel.
2. Native `<dialog>` Escape closes without custom unsaved-changes prompt.
3. AI summary still regenerates per request; errors do not block reviews.
4. Fractional star fills are approximate; numeric average remains authoritative.
5. Full WCAG 2.2 AA is a target, not a certified claim—manual/automated a11y still needed.

**Suggested follow-up:** Lighthouse + axe on directory/detail/dialogs; keyboard pass; real-device Safari/Chrome; optional draft/apply filter state; fix `next lint` script for Next 16.
