---
name: cafe24-skin-debugger
description: Diagnose why Cafe24 skin changes do not apply. Use when a skin update is not visible, CSS overrides are ignored, PC/mobile differ, module scopes break replacement codes, or layout/import paths are wrong.
---

# Cafe24 Skin Debugger

## Overview

Find why Cafe24 templates, CSS, or JS changes do not show in the storefront and propose safe, minimal fixes particularly around scope, load order, and module boundaries.

## Source Notes

- Official docs (doc/cafe24_api/design/*): module scope and replacement code usage.
- Official summary (doc/cafe24_api/SUMMARY.md): template directives and module constraints.
- Practice-based: CSS load order/specificity, cache/preview behavior, and JS safety guidance.

## Workflow

### 1) Confirm active skin and device scope
- Verify the active skin number and whether PC/mobile share the same tree.
- Confirm changes are in the active skin, not another skin.
- Check if mobile requires separate updates in `mobile*`.

### 2) Entry points and imports
- Start at `layout/basic/layout.html`.
- Verify header/footer imports and the `<!--@contents-->` slot.
- Check `<!--@import-->` paths exist and are correct.

### 3) CSS load order and specificity
- Confirm custom CSS is loaded after module CSS.
- Check for base selectors like `#header`, `#footer` overriding custom classes.
- Note per-page CSS loading order in templates.

### 4) Module scope and replacement codes
- Ensure `{$...}` variables are inside the correct `module="..."`.
- Confirm module names match the page (product_listnormal, product_detail, Order_BasketPackage).
- Avoid deleting or moving module wrapper nodes.

### 5) HTML structure and JS hooks
- Verify target classes/IDs exist in the rendered template.
- Ensure JS selectors match the server-rendered DOM.
- Avoid client-side re-fetching of Cafe24 data.

### 6) Cache and deployment checks
- Check admin preview vs live storefront.
- Clear theme cache and confirm file timestamp updates.
- If using API updates, confirm the target `path` and `skin_no`.

## Quick Checks
- Active skin and device scope match?
- Edit applied to PC and mobile trees?
- Custom CSS loaded after module CSS?
- `<!--@layout-->` and `<!--@contents-->` preserved?
- Replacement codes inside correct module?
- Base `#header/#footer` not overriding?

## Diagnostic Commands
Use `rg` for fast checks:

```bash
rg -n "<!--@layout|<!--@contents|<!--@import|<!--@css|<!--@js" skin5
rg -n "module=\"|\\{\\$" skin5
rg -n "#header|#footer" skin5/layout/basic/css
rg -n "layout/basic/layout.html|header.html|footer.html" skin5
```

## Output
- Root cause list with evidence (file path + line).
- Fix list ordered by impact.
- Note on whether mobile needs the same changes.

## References
- `references/cafe24-skin-debug-checklist.md`
- `references/cafe24-js-safety.md`
