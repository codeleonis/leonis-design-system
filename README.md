# Leonis Design System

A comprehensive design system for **Leonis IDP** (Internal Developer Platform) — a SaaS enterprise platform for managing applications, services, environments, and cloud resources.

## Sources

This design system was built from the following documentation:

- **GitHub:** [codeleonis/leonis-design-system](https://github.com/codeleonis/leonis-design-system) (currently contains only a README — the design system is defined in the documentation files below)
- **Documentation files** (uploaded to `/uploads/`):
  - `design-principles.md` — Foundational design principles, roles, semantics
  - `design-system-reference.md` — Full token system, component specs
  - `theming-system.md` — Light/dark mode architecture with CSS custom properties
  - `layout-rules.md` — Structural layout, page headers, z-index system
  - `navigation-system.md` — Sidebar, routing, breadcrumbs, notifications
  - `interaction-patterns.md` — 20 recurring interaction patterns
  - `responsive-rules.md` — 5 breakpoints, adaptive layouts, mobile behavior
  - `accessibility-rules.md` — WCAG 2.1 AA compliance, keyboard nav, ARIA
  - `terminology.md` — Canonical terminology for all entities and actions

---

## Content Fundamentals

**Tone:** Professional, concise, developer-oriented. Technical without jargon overload.

**Casing:** Sentence case for UI labels and descriptions. UPPERCASE for role badges (ADMIN, MANAGER), status values (ACTIVE, FAILED), and section labels in the sidebar (MANAGE, PLATFORM).

**Terminology:** Strict canonical terms — "Developer" not "User", "Application" not "Project", "Service" not "Microservice", "Environment" not "Stage". See `uploads/terminology.md` for the full glossary.

**Actions:** Past tense for notifications ("Service deleted."), imperative for buttons ("Create Service"), gerund for in-progress ("Building...", "Provisioning...").

**Emoji:** Not used. Status communication uses colored dots (StatusBadge) and typed icons (SVG).

**Vibe:** Enterprise-grade but approachable. GitHub-inspired dark mode. Clean, structured, information-dense without clutter.

---

## Visual Foundations

### Colors
- **Primary:** Blue scale (#2563EB primary, #1D4ED8 hover) — used for interactive elements, active states, links
- **Neutral:** Gray scale (#111827 darkest → #F9FAFB lightest) — backgrounds, text, borders
- **Semantic:** Success (green #22C55E), Warning (amber #F59E0B), Danger (red #EF4444), Info (blue #3B82F6)
- **Dark mode:** GitHub Dark-inspired (#0D1117 bg, #161B22 surface). Primary buttons switch to green (#238636) in dark mode

### Typography
- **Sans:** Inter (400, 500, 600, 700) — all UI text
- **Mono:** JetBrains Mono (400, 500) — code, slugs, IDs, technical values
- **Scale:** 12px (xs) → 30px (3xl). Body: 14px. Page titles: 20px.

### Spacing
- **Base grid:** 8px
- **Scale:** 4px, 8px, 12px, 16px, 20px, 24px, 32px, 40px, 48px, 64px

### Borders & Radii
- **Radii:** 4px (sm), 8px (md), 12px (lg), 9999px (full/pills)
- **Borders:** 1px solid, three intensities (subtle, default, strong)

### Shadows
- 4 levels: sm, md, lg, xl — darker in dark mode

### Backgrounds
- Light: #F9FAFB page, #FFFFFF surface, #F3F4F6 subtle
- Dark: #0D1117 page, #161B22 surface, #1C2128 raised
- Sidebar: always dark (#111827 light mode, #0D1117 dark mode)

### Hover States
- Buttons: darker shade of current color (primary → primary-hover)
- Rows/items: subtle background (#F9FAFB light, surface-subtle dark)
- Links: darker blue + underline
- Danger hover: red highlight on sign-out, destructive actions

### Animation
- Transitions: 100ms–200ms ease for interactive states
- Modals: fadeIn 150ms overlay + slideUp 150ms dialog
- Toasts: slideIn 200ms from right
- StatusBadge pulse: 1.5s ease-in-out infinite for in-progress states
- Skeleton shimmer: 1.5s infinite gradient sweep
- All animations respect `prefers-reduced-motion: reduce`

### Cards
- White surface, 1px border (gray-200), 8px radius, appropriate shadow level
- No colored left-border accent — borders are uniform

### Imagery
- No illustrations, no stock photos, no gradients as backgrounds
- Pure UI — data-dense, icon-minimal, text-first approach

---

## Iconography

Leonis uses a **minimal custom SVG icon set** — simple, geometric, single-color icons at 20×24px.

- **No icon font** — inline SVGs in components
- **No emoji** — never used in UI
- **Icon style:** Filled with opacity layers (0.85 primary, 0.5 secondary, 0.3 tertiary) for depth
- **Navigation icons:** dashboard, applications, library, teams, developers, permissions, settings, signout, menu
- **Status dots:** Colored circles (6–8px) inside StatusBadge — not icons

Icons are defined in `components/Navigation.jsx` (NavIcon component) and can be extended.

---

## File Index

### Tokens
| File | Description |
|------|-------------|
| `colors_and_type.css` | Complete CSS custom properties — colors (base + semantic), typography, spacing, radii, shadows. Light + dark mode |

### Components
| File | Components |
|------|-----------|
| `components/StatusBadge.jsx` | StatusBadge (19 states, 5 color schemes, 2 sizes, pulse animation) |
| `components/FormSystem.jsx` | TextInput, Textarea, SelectDropdown, RadioGroup, SegmentedControl, FileDropzone, SubmitButton, FormErrorBanner |
| `components/ModalSystem.jsx` | ConfirmModal, TypeToConfirmModal, FormModal, ModalShell, ModalHeader, ModalFooter, SecondaryButton |
| `components/DataTable.jsx` | DataTable (4 states: populated/loading/error/empty), ThreeDotMenu |
| `components/AsyncFeedback.jsx` | NotificationToast, NotificationStack, PollingIndicator, UploadProgress, AsyncOperationBanner, usePolling |
| `components/Navigation.jsx` | Sidebar (role-based nav filtering), Breadcrumb (truncation, aria), TopBar (mobile), NavIcon |
| `components/PermissionGuard.jsx` | PermissionGuard, RoleGuard, PermissionProvider, PermissionNote, ForbiddenPage (403) |

### Preview Cards
All in `preview/` — each is a self-contained HTML file registered in the Design System tab with light/dark toggle.

---

## SKILL.md

See `SKILL.md` for agent integration instructions.
