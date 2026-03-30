# Cafe24 Skin Debug Checklist

Use this when a change "does not apply" or the output looks like the default skin.

## Source Status

- Official: module scope and replacement code rules (doc/cafe24_api/design/modules.json, doc/cafe24_api/design/replacement-codes.json).
- Practice-based: CSS load order/specificity, cache behavior, and JS patterns.

## Symptoms and Likely Causes

### Change does not appear anywhere
- Edited the wrong skin or the wrong device tree (PC vs mobile).
- Admin preview cached old template.
- Edited a file not referenced by the active layout.

### Change appears in preview but not live
- Storefront cache not cleared.
- Theme changes not published or saved in the active skin.

### Header/Footer changes ignored
- Layout imports a different header/footer path.
- Base `#header/#footer` rules override custom classes.
- Header/footer is duplicated in a different layout file.

### Custom CSS ignored
- CSS loaded before module CSS.
- CSS file not referenced by `<!--@css(...)-->`.
- Specificity too low compared to base selectors.

### Replacement code shows blank or raw
- Variable placed outside correct module scope.
- Module name mismatch (list vs detail module).
- Module wrapper removed or moved.

### Product list/detail markup not matching
- `list_product.html` is not imported by the list template.
- Wrong page template edited (`product/list.html` vs `product/list2.html`).

## Safe Fix Patterns

### Load order fix
- Move custom `<!--@css-->` below module CSS in the template.

### Specificity fix
- Prefer `body.theme-... #header.haar-header` over `.haar-header` alone.

### Scope fix
- Move `{$...}` into the correct `module="..."` container.

### Path fix
- Validate the import path in `<!--@import(...)-->` exists in the skin tree.

## Evidence to Collect

- File paths + line numbers.
- The active layout file used by the page.
- The exact `module="..."` scope around the failing variable.
- CSS load order in the template.

## Escalation

If changes are made via API:
- Confirm `skin_no` matches the active skin.
- Confirm `path` matches the exact file path.
- Verify the updated `source` contains the expected changes.
