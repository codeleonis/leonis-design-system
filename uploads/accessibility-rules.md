# Accessibility Rules — Leonis IDP

## Document Purpose

Defines accessibility requirements for Leonis IDP. Target compliance: WCAG 2.1 Level AA.

---

## Core Requirements

### 1. Keyboard Navigation

All interactive elements must be operable via keyboard:

| Key | Behavior |
|-----|---------|
| Tab | Move focus to next interactive element |
| Shift+Tab | Move focus to previous interactive element |
| Enter | Activate button, submit form, confirm action |
| Space | Toggle checkbox, activate button |
| Escape | Close modal, close dropdown, cancel action |
| Arrow keys | Navigate within: tabs, dropdown menus, radio groups |

**Focus order:** Logical DOM order (top-to-bottom, left-to-right). Never use `tabindex > 0`.

**Focus trap:** Modals must trap keyboard focus. Tab cycles within modal until closed.

### 2. Focus Indicator

All focusable elements must have visible focus ring:

```css
:focus-visible {
  outline: 2px solid var(--color-primary-500);
  outline-offset: 2px;
  border-radius: inherit; /* follows component shape */
}

/* Sidebar (dark bg) */
.sidebar :focus-visible {
  outline-color: #FFFFFF;
}
```

Never use `outline: none` without providing an alternative visible focus indicator.

### 3. Color Contrast

| Element | Minimum Ratio |
|---------|--------------|
| Normal text (≤18px) | 4.5:1 |
| Large text (≥18px or ≥14px bold) | 3:1 |
| Interactive components (borders, icons) | 3:1 |
| Disabled elements | No requirement (explicitly marked) |

**Status badge contrast must be verified:**
All badge foreground/background combinations must meet 4.5:1 minimum.

### 4. Alternative Text

| Element | Alt Text Requirement |
|---------|---------------------|
| Developer avatar | `[Name]'s avatar` |
| Cloud provider logo | `GCP` or `AWS` (full name) |
| Language icon | Language name (e.g., `Go`, `TypeScript`) |
| Decorative icons | `aria-hidden="true"` |
| Status dot | Conveyed via adjacent text; dot is aria-hidden |
| Action icon buttons | `aria-label` required |

### 5. ARIA Attributes

**Required ARIA patterns:**

```html
<!-- Status badge -->
<span role="status" aria-label="Status: Active">
  <span class="dot" aria-hidden="true"></span>
  Active
</span>

<!-- Icon-only button -->
<button aria-label="Delete service">
  <svg aria-hidden="true">...</svg>
</button>

<!-- Modal -->
<div role="dialog" aria-modal="true" aria-labelledby="modal-title">
  <h2 id="modal-title">Delete Service?</h2>
  ...
</div>

<!-- Table with sort -->
<th scope="col" aria-sort="ascending">Name</th>

<!-- Loading state -->
<div role="status" aria-live="polite" aria-label="Loading services...">
  [skeleton content]
</div>

<!-- Error message -->
<span role="alert" id="field-error">
  Field is required
</span>
<input aria-describedby="field-error" aria-invalid="true" />

<!-- Nav -->
<nav aria-label="Primary navigation">
  <ul>...</ul>
</nav>

<!-- Tab panel -->
<div role="tablist" aria-label="Service details">
  <button role="tab" aria-selected="true" aria-controls="panel-overview">Overview</button>
  ...
</div>
<div role="tabpanel" id="panel-overview" aria-labelledby="tab-overview">...</div>
```

### 6. Live Regions

Async status changes must be announced to screen readers:

```html
<!-- Notification area -->
<div role="alert" aria-live="assertive" aria-atomic="true">
  <!-- Error notifications injected here -->
</div>

<div role="status" aria-live="polite" aria-atomic="true">
  <!-- Success, info notifications injected here -->
</div>

<!-- Polling status updates -->
<div aria-live="polite" aria-label="Provisioning status">
  Provisioning... (updates as status changes)
</div>
```

### 7. Form Accessibility

- Every input must have an associated `<label>` (via `for`/`id` or `aria-labelledby`)
- Required fields: `aria-required="true"` + visual indicator (asterisk)
- Error state: `aria-invalid="true"` + `aria-describedby` pointing to error message
- Groups of related fields: `<fieldset>` + `<legend>` or `role="group"` + `aria-labelledby`
- Autocomplete attributes on relevant fields:
  - Username input: `autocomplete="username"`
  - No personal data fields in IDP (user doesn't enter own email)

### 8. Screen Reader Text Utilities

For visually hidden but accessible content:

```css
.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border-width: 0;
}
```

Usage: status labels alongside icon-only indicators, table sort directions, "opens in new tab" notifications.

### 9. Landmark Regions

```html
<body>
  <header role="banner"><!-- top bar --></header>
  <nav aria-label="Primary navigation"><!-- sidebar --></nav>
  <main id="main-content"><!-- page content --></main>
</body>
```

Skip-to-main link (first focusable element on page):
```html
<a href="#main-content" class="skip-link">Skip to main content</a>
```

### 10. Motion Reduction

```css
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
  
  /* Keep status indicator visible but static */
  .status-dot.pulse {
    animation: none;
    opacity: 1;
  }
}
```

---

## Component-Specific Rules

### Data Table

- `<table>` element (not CSS grid/flex fake table)
- `<th scope="col">` for column headers
- `<th scope="row">` for row headers (entity name column)
- Caption: `<caption class="sr-only">` describing table purpose
- Sort state: `aria-sort="ascending|descending|none"` on sortable headers
- Loading state: `aria-busy="true"` on table container

### Dropdown Menu (3-Dot)

```html
<button 
  aria-haspopup="true" 
  aria-expanded="false" 
  aria-label="More actions for [entity name]"
>
  ⋯
</button>
<ul role="menu" aria-label="Actions">
  <li role="menuitem">Edit</li>
  <li role="menuitem" class="danger">Delete</li>
</ul>
```

Arrow keys navigate within menu. Enter activates item. Escape closes.

### Status Badges

Include text alongside color — color alone must not be the only status indicator.

```html
<span class="badge badge-active" role="status">
  <span class="dot" aria-hidden="true"></span>
  Active
</span>
```

### Tabs

```html
<div role="tablist">
  <button role="tab" id="tab-1" aria-selected="true" aria-controls="panel-1">
    Overview
  </button>
  <button role="tab" id="tab-2" aria-selected="false" aria-controls="panel-2">
    Services
  </button>
</div>
<div role="tabpanel" id="panel-1" aria-labelledby="tab-1">
  <!-- content -->
</div>
```

Arrow left/right keys move between tabs. Enter/Space activates.

---

## Testing Checklist

Before any screen is considered complete, verify:

- [ ] All interactive elements reachable by keyboard (Tab order)
- [ ] Focus ring visible on all focusable elements
- [ ] Modals trap focus and return focus to trigger on close
- [ ] All images have appropriate alt text or aria-hidden
- [ ] Form fields have labels; errors use aria-invalid + aria-describedby
- [ ] Live regions announce async state changes
- [ ] Color is not the sole differentiator for any state
- [ ] Contrast ratios pass 4.5:1 for all text
- [ ] Screen reader announces table column headers
- [ ] Status badges convey meaning through text, not just color
