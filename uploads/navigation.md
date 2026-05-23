# Component: Navigation

## Purpose

Defines the Sidebar navigation component and Breadcrumb component used throughout Leonis IDP.

## Sidebar Component

### Props

```typescript
interface SidebarProps {
  currentUser: Developer;
  currentPath: string;
  onLogout: () => void;
}
```

### Sections

```typescript
const MAIN_NAV = [
  { label: 'Dashboard', path: '/dashboard', icon: DashboardIcon, permission: null },
  { label: 'Applications', path: '/applications', icon: AppIcon, permission: null },
  { label: 'Library', path: '/library', icon: LibraryIcon, permission: null },
];

const MANAGE_NAV = [
  { label: 'Teams', path: '/teams', icon: TeamIcon, permission: 'create-team' },
  { label: 'Developers', path: '/developers', icon: DeveloperIcon, permission: 'manage-idp-users' },
  { label: 'Permissions', path: '/permissions', icon: PermIcon, permission: 'manage-permissions' },
];

const PLATFORM_NAV = [
  { label: 'Settings', path: '/settings', icon: SettingsIcon, permission: 'manage-idp-settings' },
];
```

**Visibility rule:** Nav items with a `permission` are hidden if the current user cannot perform that permission.

### Active State Detection

Active nav item matches by route prefix:
```typescript
function isActive(navPath: string, currentPath: string): boolean {
  return currentPath === navPath || currentPath.startsWith(navPath + '/');
}
```

Exception: Dashboard only matches exact `/dashboard`, not prefix.

### Sidebar Structure

```
┌────────────────────────┐
│  [Logo]  Leonis        │  → 48px logo, 16px padding
│                        │
│  Dashboard             │  → nav item
│  Applications          │
│  Library               │
│                        │
│  MANAGE                │  → section label (12px, uppercase, gray-400)
│  Teams                 │
│  Developers            │
│  Permissions           │
│                        │
│  PLATFORM              │  → section label (hidden if no items visible)
│  Settings              │
│                        │
│  ────────────────────  │
│  [Avatar] @johnatand  │  → user section
│  [ADMIN badge]         │
│  [Sign Out]            │
└────────────────────────┘
```

### Nav Item CSS

```css
.nav-item {
  display: flex;
  align-items: center;
  gap: 10px;
  height: 40px;
  padding: 0 12px;
  font-size: 14px;
  font-weight: 500;
  color: rgba(255, 255, 255, 0.7);
  border-radius: 6px;
  cursor: pointer;
  transition: all 100ms ease;
}

.nav-item:hover {
  background: rgba(255, 255, 255, 0.08);
  color: rgba(255, 255, 255, 0.95);
}

.nav-item.active {
  background: var(--color-primary-600);
  color: white;
}
```

### Section Label CSS

```css
.nav-section-label {
  font-size: 10px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: rgba(255, 255, 255, 0.35);
  padding: 0 12px;
  margin-top: 16px;
  margin-bottom: 4px;
}
```

### User Section

Bottom of sidebar, fixed:
```
[Avatar 36px]  @johnatand (14px, white)
               [ROLE badge]

[Sign Out ↪]
```

Sign Out button: text button (ghost), full-width, left-aligned, danger color on hover.

---

## Breadcrumb Component

### Props

```typescript
interface BreadcrumbProps {
  segments: BreadcrumbSegment[];
}

interface BreadcrumbSegment {
  label: string;
  path?: string;             // if undefined, segment is non-clickable (current page)
  truncate?: number;         // max chars before truncation
}
```

### Visual

```
Applications  ›  Payment Platform  ›  payment-api  ›  production
```

- Separator: `›` (›), gray-400
- Clickable segments: gray-500, hover: gray-800, underline on hover
- Current segment (last): gray-700, no link, no hover
- Font: 14px, weight 400
- Gap: 8px between segments and separators

### Truncation

Long segment labels are truncated: `max-width: 160px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;`

On mobile: Show only last 2 segments with `... ›` prefix.

### Accessibility

```html
<nav aria-label="Breadcrumb">
  <ol>
    <li><a href="/applications">Applications</a></li>
    <li aria-hidden="true">›</li>
    <li><a href="/applications/uuid">Payment Platform</a></li>
    <li aria-hidden="true">›</li>
    <li aria-current="page">payment-api</li>
  </ol>
</nav>
```

---

## TopBar Component (Mobile/Tablet)

Rendered only when viewport < 1024px:

```
┌────────────────────────────────┐
│ ☰  Leonis          [Avatar]   │
└────────────────────────────────┘
```

- Height: 56px
- Background: sidebar background (#111827)
- ☰ button: opens sidebar drawer overlay
- Avatar: links to user profile
- Leonis text: links to /dashboard
