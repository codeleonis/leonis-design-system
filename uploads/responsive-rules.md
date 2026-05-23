# Responsive Rules — Leonis IDP

## Document Purpose

Defines breakpoint behavior, adaptive layouts, and mobile-specific interaction patterns for Leonis IDP. While the primary target audience is desktop enterprise users, the UI must remain functional on tablet and usable on mobile.

---

## Device Priority

| Priority | Viewport | Context |
|----------|---------|---------|
| 1 (Primary) | Desktop (≥1024px) | Day-to-day IDP usage |
| 2 (Secondary) | Tablet (768px–1023px) | Monitoring, quick checks |
| 3 (Tertiary) | Mobile (≤767px) | Emergency access, read-only |

---

## Breakpoint Definitions

```css
/* Mobile first: default styles apply below 640px */
sm:  640px  /* Mobile landscape: minimal layout adjustments */
md:  768px  /* Tablet: 2-column grids, simplified sidebar */
lg:  1024px /* Desktop: full layout, expanded sidebar, all features */
xl:  1280px /* Wide desktop: more data density */
2xl: 1536px /* Ultra-wide: max-width container caps activate */
```

---

## Sidebar Behavior by Breakpoint

| Breakpoint | Sidebar Behavior |
|-----------|-----------------|
| ≥1024px | Always visible, fixed left, 240px width |
| 768px–1023px | Hidden by default, hamburger menu → overlay drawer (280px) |
| ≤767px | Hidden by default, hamburger menu → full-width overlay drawer |

**Desktop sidebar collapse (optional feature):**
- User can collapse sidebar to 64px (icon-only mode)
- Collapse state persisted in localStorage
- Hover on collapsed sidebar shows tooltip labels

**Mobile/Tablet drawer:**
- Opens on hamburger button click (top-left in top bar)
- Closes on: overlay click, nav item click, Escape key
- Overlay: `rgba(0,0,0,0.5)` backdrop

---

## Layout Adaptations by Breakpoint

### Global Layout

| Element | ≥1024px | 768px–1023px | ≤767px |
|---------|---------|-------------|-------|
| Left sidebar | Fixed, 240px | Hidden (drawer) | Hidden (drawer) |
| Main content margin-left | 240px | 0 | 0 |
| Content padding | 32px | 24px | 16px |
| Top bar | Optional | Required (hamburger) | Required (hamburger) |

### Page Header

| Element | ≥1024px | 768px–1023px | ≤767px |
|---------|---------|-------------|-------|
| Title + Actions | Single row | Single row | Stacked (title above, actions below) |
| Breadcrumb | Full | Truncated middle | Last 2 segments only |
| Action buttons | Full text | Full text | Icon-only with tooltip |

### Data Tables

| Element | ≥1024px | 768px–1023px | ≤767px |
|---------|---------|-------------|-------|
| Layout | Full table | Full table (scroll) | Card list view |
| Column visibility | All columns | Hide low-priority columns | Name + Status + Actions only |
| Row height | 52px | 52px | 64px (touch target) |
| Horizontal scroll | Not needed | If needed | N/A (card layout) |

**Mobile card list view (replacing table):**
```
┌───────────────────────────────┐
│ [Entity Name]    [Status]     │
│ Type · Language               │
│ Created 2h ago           [⋯] │
└───────────────────────────────┘
```

### Info Cards (Detail Views)

| Breakpoint | Grid |
|-----------|------|
| ≥1024px | 2-column field layout |
| 768px–1023px | 2-column field layout |
| ≤767px | 1-column field layout (stacked) |

### Dashboard Summary Cards

| Breakpoint | Grid |
|-----------|------|
| ≥1024px | 4-column grid |
| 768px–1023px | 2-column grid |
| ≤767px | 1-column grid (stacked) |

### Forms

| Breakpoint | Layout |
|-----------|--------|
| ≥1024px | Max-width 720px, centered |
| 768px–1023px | Max-width 600px, centered |
| ≤767px | Full width, 16px side padding |

**Side-by-side field groups on desktop:**
Some forms may have 2 fields in one row (e.g., cloud provider + region). On mobile, these always stack to 1 column.

### Modals

| Breakpoint | Behavior |
|-----------|---------|
| ≥1024px | Centered dialog, max-width per size tier |
| 768px–1023px | Centered dialog, 90vw |
| ≤767px | Bottom sheet (slides up from bottom), 100% width, rounded top corners |

**Mobile bottom sheet:**
```css
.modal-mobile {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  border-radius: 16px 16px 0 0;
  max-height: 90vh;
  overflow-y: auto;
  padding: 20px 16px;
}
```

---

## Touch Interaction Rules

For tablet and mobile:

1. **Minimum touch target:** 44×44px (all interactive elements)
2. **Row tap area:** Full row width, 64px height minimum
3. **Button minimum height:** 44px on mobile (vs 40px on desktop)
4. **Dropdown menus:** Replaced with native select or full-screen picker on mobile
5. **Hover states:** Not applicable; use focus states instead
6. **Long press:** Not used (desktop-first patterns only)

---

## Navigation Adaptations

### Mobile Navigation (≤767px)

```
┌──────────────────────────────────┐
│ ☰  Leonis              [Avatar]  │  ← Top bar
└──────────────────────────────────┘

[Main content area, full width]
```

Hamburger (☰) opens full-width drawer overlay with navigation.

### Tablet Navigation (768px–1023px)

Same as mobile but drawer is 280px (not full-width).

---

## Column Priority (Tables on Tablet)

When columns are hidden on tablet (768px–1023px), hide by this priority (lowest priority hidden first):

1. Hide: VPC CIDR
2. Hide: Artifact URL
3. Hide: Cloud Provider (if duplicated elsewhere)
4. Hide: Region
5. Hide: Commit SHA
6. Keep: Name, Status, Type/Role, Created At, Actions

---

## Text Truncation Rules

Long text values (entity names, descriptions) must be truncated with ellipsis:

```css
.truncate {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 200px; /* Varies by column */
}
```

Hover over truncated text shows full value in browser tooltip (`title` attribute).

---

## Responsive Images

- Developer avatars: Always circular, responsive sizing
  - Table: 32×32px
  - Detail header: 48×48px
  - Sidebar: 36×36px
- Cloud provider logos: SVG format (scale freely)
- Language icons: SVG format (scale freely)

---

## Print Behavior (Not a Priority)

- Not explicitly supported
- Basic print stylesheet hides: sidebar, action buttons, notifications
- Tables print with visible borders
- No custom print-specific layouts
