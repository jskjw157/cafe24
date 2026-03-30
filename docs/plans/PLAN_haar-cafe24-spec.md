# Implementation Plan: haar-cafe24-spec

Status: IN_PROGRESS
Started: 2025-01-04
Last Updated: 2025-01-04
Estimated Completion: 2025-01-06

---

CRITICAL INSTRUCTIONS: After completing each phase:
1. Check off completed task checkboxes
2. Run all quality gate validation commands
3. Verify all quality gate items pass
4. Update "Last Updated" date above
5. Document learnings in Notes section
6. Only then proceed to next phase

DO NOT skip quality gates or proceed with failing checks

---

## Overview

### Feature Description
Convert `haar/` (React + Tailwind + Framer Motion) into a separate Cafe24-ready HTML/CSS/Vanilla JS spec project that is mobile responsive and safe for later skin porting.

### Success Criteria
- [ ] Separate project folder created with HTML/CSS/JS only (no React, no Tailwind runtime)
- [ ] Pages cover Home, Collection, Product Detail, Cart, Checkout, Account, Wishlist, Brand/Philosophy
- [ ] Responsive behavior preserved for mobile and desktop
- [ ] All interactions implemented with DOM-based JS only (no SPA routing, no data fetching)
- [ ] Asset + icon strategy finalized (inline SVG or static assets)

### User Impact
Delivers a Cafe24-compatible design spec that can be safely mapped into skin templates for both PC and mobile.

---

## Architecture Decisions

| Decision | Rationale | Trade-offs |
|----------|-----------|------------|
| Separate spec project under `specs/haar-cafe24/` | Keeps Cafe24-ready output isolated from React app | Requires parallel maintenance during porting |
| HTML pages per view (no SPA) | Matches Cafe24 template model and avoids routing conflicts | Repeated header/footer in static files |
| CSS variables for design tokens | Tailwind classes replaced with reusable primitives | Initial setup time |
| JS limited to UI toggles only | Aligns with Cafe24 safety constraints | Complex UI patterns must be simplified |

---

## Dependencies

### Required Before Starting
- [ ] Confirm target project folder name: `specs/haar-cafe24/`
- [ ] Confirm required pages list (default: all App views)

### External Dependencies
- None (pure HTML/CSS/JS)

---

## Test Strategy

### Testing Approach
Use static validation and manual UI checks. No automated tests required for this spec project.

### Coverage Requirements by Phase
- Phase 1: Structure and token mapping validated
- Phase 2: Layout parity checks (desktop + mobile)
- Phase 3: Interaction checks (menu, modals, filters)
- Phase 4: Final cross-page QA

### Validation Commands
```
# Optional HTML/CSS validation (if tools are available)
# npx html-validate "specs/haar-cafe24/**/*.html"
# npx stylelint "specs/haar-cafe24/css/**/*.css"
```

---

## Implementation Phases

### Phase 1: Discovery and Mapping
Goal: Define spec project structure and mapping from `haar/` views to Cafe24-friendly pages.
Estimated Time: 2-3 hours
Status: IN_PROGRESS

#### Tasks
- [x] Inventory view components in `haar/components/` and map to page list
- [x] Extract typography/color/spacing tokens from `haar/DESIGN_TOKENS.md`
- [x] Define responsive breakpoints from Tailwind usage
- [x] Decide icon strategy (inline SVG vs exported static assets)
- [x] Draft Cafe24 mapping table for later porting (page -> template)

#### Quality Gate
- [ ] Mapping table reviewed and agreed
- [x] Token list consolidated into CSS variables
- [ ] Page list signed off (Home, Collection, Product, Cart, Checkout, Account, Wishlist, Philosophy)

---

### Phase 2: Base Layout + Global Styles
Goal: Build shared layout, header/footer, and core CSS foundation in spec project.
Estimated Time: 3-4 hours
Status: PENDING

#### Tasks
- [x] Create `specs/haar-cafe24/` folder with `/pages`, `/css`, `/js`, `/assets`, `/icons`
- [x] Build `css/tokens.css` from design tokens
- [x] Build `css/base.css` (reset, typography, layout, utilities)
- [x] Implement shared header/footer HTML and styles
- [x] Implement global background effects (grain, abstract center) with CSS

#### Quality Gate
- [ ] Header/footer match `haar` design on desktop
- [ ] Mobile header layout verified
- [ ] CSS uses only custom classes (no Tailwind)

---

### Phase 3: Page Templates (Static HTML)
Goal: Convert each view into static HTML pages with responsive layout.
Estimated Time: 4-6 hours
Status: PENDING

#### Tasks
- [x] Home page layout (hero + atmosphere + featured sections)
- [x] Collection page layout + filter UI (static)
- [x] Product detail page layout
- [x] Cart page layout
- [x] Checkout page layout
- [x] Account/Wishlist pages layout
- [x] Philosophy/brand page layout

#### Quality Gate
- [ ] Desktop and mobile layouts match `haar` reference
- [ ] No JS required for core rendering
- [ ] Image aspect ratios and spacing consistent

---

### Phase 4: UI Interactions (Vanilla JS)
Goal: Add minimal UI interactions with DOM-based JS only.
Estimated Time: 2-3 hours
Status: PENDING

#### Tasks
- [x] Mobile menu open/close
- [x] Collection filter modal open/close (no data filtering logic)
- [x] Product image gallery interactions (if needed)
- [x] Cart quantity UI increments (input value only)
- [x] Any hover/scroll effects implemented with CSS or minimal JS

#### Quality Gate
- [ ] No SPA navigation or fetch calls
- [ ] JS only toggles classes or input values
- [ ] No innerHTML replacement of dynamic blocks

---

### Phase 5: Spec Packaging + Handoff Notes
Goal: Prepare the project for later Cafe24 template porting.
Estimated Time: 1-2 hours
Status: PENDING

#### Tasks
- [x] Add `README.md` in spec folder with porting notes
- [x] Document mapping from spec pages to Cafe24 templates
- [x] List replacement-code insertion points
- [x] Compile asset manifest (icons, images)

#### Quality Gate
- [ ] All pages render without console errors
- [ ] Handoff notes include mapping + JS safety checklist

---

## Risk Assessment

| Risk | Probability | Impact | Mitigation Strategy |
|------|-------------|--------|---------------------|
| SPA-like behavior sneaks into spec | Medium | High | Enforce DOM-only JS and no fetch usage |
| Responsive mismatch vs `haar` | Medium | Medium | Mobile-first CSS and checkpoint screenshots |
| Icon dependency mismatch | Low | Medium | Use inline SVG or pre-exported icons |

---

## Rollback Strategy

### If Phase 1 Fails
- Undo plan changes only (no code impact)

### If Phase 2 Fails
- Remove `specs/haar-cafe24/` and restart layout setup

### If Phase 3 Fails
- Revert only the affected page HTML and CSS

---

## Progress Tracking

Completion Status
- Phase 1: 0%
- Phase 2: 0%
- Phase 3: 0%
- Phase 4: 0%
- Phase 5: 0%

Overall Progress: 0%

---

## Notes and Learnings
- Use `doc/design_libs/` summaries for Tailwind token mapping and motion references.
- Treat `haar/` as visual reference only; do not copy React logic.

---

## References
- `doc/design_libs/index.json`
- `doc/design_libs/tailwind/ai-summary.json`
- `doc/design_libs/framer-motion/ai-summary.json`
- `doc/design_libs/iconify/ai-summary.json`
- `doc/design_libs/radix-colors/ai-summary.json`
- `haar/DESIGN_TOKENS.md`
- `haar/components/*.tsx`
- `specs/haar-cafe24/PORTING_MAP.md`
