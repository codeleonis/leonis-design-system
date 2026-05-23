# Layout Rules — Leonis IDP

## Document Purpose

Defines the structural layout system that governs every page in Leonis IDP. All screens must conform to these layout specifications.

---

## Global Layout Structure

```
┌───────────────────────────────────────────────────────────┐
│                    TOP BAR (optional)                      │
├──────────────┬────────────────────────────────────────────┤
│              │                                            │
│   LEFT       │              MAIN CONTENT AREA             │
│  SIDEBAR     │                                            │
│  (240px)     │   ┌──────────────────────────────────────┐ │
│              │   │  PAGE HEADER                         │ │
│              │   │  (Title + Breadcrumb + Actions)      │ │
│              │   ├──────────────────────────────────────┤ │
│              │   │                                      │ │
│              │   │  PAGE BODY                           │ │
│              │   │  (Tabs / Content)                    │ │
│              │   │                                      │ │
│              │   └──────────────────────────────────────┘ │
│              │                                            │
└──────────────┴────────────────────────────────────────────┘
```

---

## Sidebar Layout

### Dimensions

| State | Width |
|-------|-------|
| Expanded (default desktop) | 240px |
| Collapsed (icon-only, optional) | 64px |
| Mobile drawer (overlay) | 280px |

### Sidebar Sections

```
┌────────────────────────┐
│  [Logo]  LEONIS        │  → 48px height, 16px padding
│  ──────────────────    │
│  [Icon] Dashboard      │  → 40px height, 12px hor padding
│  [Icon] Applications   │  → 40px height, 12px hor padding
│  [Icon] Library        │  → 40px height, 12px hor padding
│  ──────────────────    │
│  MANAGE                │  → Section label, 10px, uppercase, gray
│  [Icon] Teams          │  → 40px height (MANAGER+)
│  [Icon] Developers     │  → 40px height (ADMIN)
│  [Icon] Permissions    │  → 40px height (MANAGER+)
│  ──────────────────    │
│  PLATFORM              │  → Section label (ADMIN)
│  [Icon] Settings       │  → 40px height (ADMIN)
│  ──────────────────    │
│                        │
│  ← Collapse (optional) │  → 40px, bottom of nav links
│  ──────────────────    │
│  [Avatar]              │  → User section, 56px height
│  Name                  │
│  [Role Badge]          │
│  Logout                │
└────────────────────────┘
```

### Sidebar Fixed Behavior

- Sidebar is position-fixed on desktop
- Does NOT scroll with page content
- Main content area has `margin-left: 240px` on desktop

---

## Main Content Area

### Content Area Structure

Every page within the main content area follows:

```
┌──────────────────────────────────────────────────────────┐
│ PAGE HEADER                                              │
│ Breadcrumb (16px top padding)                           │
│ [H1 Title]              [Action Buttons]                │
│ Subtitle / description (optional)                       │
│ ──────────────────────────────────────────────────────  │
│                                                         │
│ PAGE BODY                                               │
│ (Tab bar if applicable)                                 │
│ (Content sections)                                      │
│                                                         │
└──────────────────────────────────────────────────────────┘
```

### Content Area Padding

- Top: 32px
- Right: 32px
- Bottom: 48px
- Left: 32px

### Maximum Content Width

- For list views with tables: No max-width (full available width)
- For detail views: max-width: 1200px
- For create/edit forms: max-width: 720px
- For auth screens: max-width: 480px (centered)

---

## Page Header Specification

```
┌──────────────────────────────────────────────────────────┐
│ Applications › My Application › my-service               │  ← Breadcrumb (14px)
│                                                          │
│ my-service                    [Delete] [New Environment] │  ← Title + CTAs
│ REST API · TypeScript · GCP   [ACTIVE ●]                 │  ← Subtitle + Status
└──────────────────────────────────────────────────────────┘
```

### Header Elements

| Element | Typography | Alignment |
|---------|-----------|-----------|
| Breadcrumb | 14px, Gray 500 | Left |
| Page Title (H1) | 24px, weight 700 | Left |
| Subtitle | 14px, Gray 600 | Left |
| Status Badge | See design-system-reference.md | Left (after subtitle) |
| Action Buttons | Standard button sizes | Right |

### Vertical Spacing in Header

- Breadcrumb → Title: 8px gap
- Title → Subtitle: 4px gap
- Header → Tab bar: 24px gap
- Header → Page body (no tabs): 32px gap

---

## List View Layout

Used for: Applications, Teams, Developers, Permissions, Libraries, Deployments, Rollbacks.

```
┌──────────────────────────────────────────────────────────┐
│ [Header: Title + Actions]                                │
│ ──────────────────────────────────────────────────────── │
│ [Filter Bar (if applicable)]                             │
│ ──────────────────────────────────────────────────────── │
│ [Data Table]                                             │
│   ┌──────────────────────────────────────────────────┐   │
│   │ COL HEADER  │ COL HEADER │ COL HEADER │ ACTIONS  │   │
│   ├─────────────┼────────────┼────────────┼──────────┤   │
│   │ Row 1       │ Value      │ [Badge]    │ [⋯]      │   │
│   │ Row 2       │ Value      │ [Badge]    │ [⋯]      │   │
│   │ Row 3       │ Value      │ [Badge]    │ [⋯]      │   │
│   └──────────────────────────────────────────────────┘   │
│ [Pagination / Count]                                     │
└──────────────────────────────────────────────────────────┘
```

### Table Specifications

| Property | Value |
|----------|-------|
| Row height | 52px |
| Header height | 44px |
| Header background | Gray 50 |
| Row background | White |
| Row hover background | Gray 50 |
| Column padding (horizontal) | 16px |
| Column padding (vertical) | 12px |
| Dividers | 1px, Gray 200 (horizontal only) |
| Border radius | 8px (table container) |
| Shadow | `0 1px 3px rgba(0,0,0,0.08)` |

### Table Columns — Minimum Required

- **Entity name column:** Always first, bold, clickable link
- **Status column:** Status badge
- **Metadata columns:** Type, Language, Role, etc. as applicable
- **Timestamps:** Created At (relative time on hover shows absolute)
- **Actions column:** Always last, right-aligned, 3-dot menu or direct buttons

---

## Detail View Layout

Used for: Application detail, Service detail, Environment detail, Library detail.

```
┌──────────────────────────────────────────────────────────┐
│ [Breadcrumb]                                             │
│ [Page Header]                                            │
│ ──────────────────────────────────────────────────────── │
│ [Tab Bar]                                                │
│ ──────────────────────────────────────────────────────── │
│                                                          │
│ [Info Card Section]  (Overview tab)                      │
│ ┌─────────────────────────────────────────────────────┐  │
│ │ Field Group 1           │ Field Group 2             │  │
│ │  Name: value            │  Status: [Badge]          │  │
│ │  Created: time          │  Team: link               │  │
│ └─────────────────────────────────────────────────────┘  │
│                                                          │
│ [Sub-entity Section] (e.g., Services, Environments)      │
│ [Section Title]                   [Section CTA]          │
│ [Data Table or Card Grid]                                │
│                                                          │
└──────────────────────────────────────────────────────────┘
```

### Info Card Specification

- Background: White
- Border: 1px solid Gray 200
- Border radius: 8px
- Padding: 24px
- Grid: 2-column on desktop, 1-column on mobile
- Field spacing: 16px between fields

### Field Display Pattern

```
Label (12px, Gray 500, uppercase, tracking-wider)
Value (14px, Gray 900)
```

---

## Form View Layout

Used for: Create Application, Create Service, Create Environment, Create Version, Grant Permission.

```
┌──────────────────────────────────────────────────────────┐
│ [Breadcrumb]                                             │
│ New Application                                          │
│ ──────────────────────────────────────────────────────── │
│                                                          │
│ ┌─────────────────────────────────────────────────────┐  │
│ │ SECTION TITLE (if grouped)                          │  │
│ │                                                     │  │
│ │ [Field Label]                                       │  │
│ │ [Input]                                             │  │
│ │ [Helper text or error]                              │  │
│ │                                                     │  │
│ │ [Field Label]                                       │  │
│ │ [Input]                                             │  │
│ │                                                     │  │
│ └─────────────────────────────────────────────────────┘  │
│                                                          │
│                          [Cancel] [Create Application]   │
└──────────────────────────────────────────────────────────┘
```

### Form Layout Rules

- Max width: 720px, centered within content area
- Section cards: White background, 8px border radius, 24px padding
- Field spacing: 24px vertical gap between fields
- Label to input: 6px gap
- Helper text: 6px below input
- Submit row: 24px top margin, right-aligned

---

## Card Grid Layout

Used for: Dashboard summary cards.

```
┌────────────┐ ┌────────────┐ ┌────────────┐ ┌────────────┐
│  Card 1    │ │  Card 2    │ │  Card 3    │ │  Card 4    │
│  [Number]  │ │  [Number]  │ │  [Number]  │ │  [Number]  │
│  Label     │ │  Label     │ │  Label     │ │  Label     │
└────────────┘ └────────────┘ └────────────┘ └────────────┘
```

- Desktop: 4 columns
- Tablet (768px–1023px): 2 columns
- Mobile: 1 column
- Card dimensions: min-height 100px
- Card spacing: 16px gap

---

## Z-Index Layers

| Layer | Z-Index | Usage |
|-------|---------|-------|
| Base content | 0 | Page content |
| Sidebar | 100 | Left navigation |
| Sticky table headers | 200 | Table headers on scroll |
| Dropdown menus | 300 | Action menus, selects |
| Modal overlay | 400 | Modal background |
| Modal content | 500 | Modal dialog |
| Notifications | 600 | Toast alerts (top-right) |
| Tooltip | 700 | Hover tooltips |
