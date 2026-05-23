# Navigation System — Leonis IDP

## Document Purpose

Defines the complete navigation architecture, routing model, breadcrumb system, and contextual navigation patterns for the Leonis IDP frontend.

---

## Navigation Architecture

Leonis IDP uses a **two-tier navigation model**:

1. **Primary Navigation (Left Sidebar):** Global sections accessible at all times
2. **Contextual Navigation (In-page tabs/sections):** Sub-navigation within entity detail views

---

## Primary Navigation Sidebar

### Structure

The left sidebar is always visible on desktop (≥1024px). On mobile, it collapses to a hamburger-triggered drawer.

```
┌─────────────────────┐
│  [LEONIS LOGO]      │
│  ─────────────────  │
│  Dashboard          │  /dashboard
│  Applications       │  /applications
│  Library            │  /library
│  ─────────────────  │
│  [MANAGER+ SECTION] │
│  Teams              │  /teams
│  Developers         │  /developers
│  Permissions        │  /permissions
│  ─────────────────  │
│  [ADMIN SECTION]    │
│  Settings           │  /settings
│  ─────────────────  │
│  [USER SECTION]     │
│  [☀/🌙 ThemeToggle] │  ← light/dark toggle
│  [Avatar] [Name]    │
│  [Role Badge]       │
│  Logout             │
└─────────────────────┘
```

### Sidebar Width

- Expanded: 240px
- Collapsed (icon only): 64px (desktop optional feature)

### Navigation Item States

| State | Visual |
|-------|--------|
| Default | Gray text, no background |
| Hover | Light gray background (#F5F5F5) |
| Active/Current | Primary color text, light primary background |
| Disabled | Gray text, 40% opacity, no pointer events |
| Permission-locked | Hidden (item not rendered) |

### Role-Based Visibility

| Nav Item | Minimum Role | Condition |
|----------|-------------|-----------|
| Dashboard | DEVELOPER | Always visible when authenticated |
| Applications | DEVELOPER | Always visible when authenticated |
| Library | DEVELOPER | Always visible when authenticated |
| Teams | MANAGER | Only if user has `create-team` OR `delete-team` permission |
| Developers | ADMIN | Only if user has `manage-idp-users` permission |
| Permissions | MANAGER | Only if user has `manage-permissions` permission |
| Settings | ADMIN | Only if user has `manage-idp-settings` permission |

**Rule:** Never show a nav item the user cannot access. Do not show a locked/disabled nav item — simply hide it.

---

## URL Structure / Routing

### Route Map

```
/                                           → redirect to /dashboard
/login                                      → Authentication screen
/auth/callback                              → OAuth callback handler (no UI, redirect)
/dashboard                                  → Dashboard overview

/applications                               → Application list
/applications/new                           → Create application form
/applications/:appId                        → Application detail
/applications/:appId/edit                   → Edit application name
/applications/:appId/services/new           → Create service form (within app context)
/applications/:appId/services/:serviceId    → Service detail
/applications/:appId/services/:serviceId/environments/new  → Create environment
/applications/:appId/services/:serviceId/environments/:envId  → Environment detail
/applications/:appId/services/:serviceId/deployments        → Deployment list for service

/teams                                      → Team list (MANAGER+)
/teams/new                                  → Create team form
/teams/:teamId                              → Team detail with members

/developers                                 → Developer list (ADMIN)
/permissions                                → Permission grants list (MANAGER+)
/permissions/new                            → Create permission grant form

/library                                    → Library list
/library/new                                → Create library (ADMIN)
/library/:libraryId                         → Library detail with implementations
/library/:libraryId/implementations/:implId → Implementation detail with versions

/settings                                   → Platform settings (ADMIN)
```

### Route Parameters

| Parameter | Format | Example |
|-----------|--------|---------|
| `:appId` | UUID | `550e8400-e29b-41d4-a716-446655440000` |
| `:serviceId` | UUID | `550e8400-e29b-41d4-a716-446655440000` |
| `:envId` | UUID | `550e8400-e29b-41d4-a716-446655440000` |
| `:teamId` | UUID | `550e8400-e29b-41d4-a716-446655440000` |
| `:libraryId` | UUID | `550e8400-e29b-41d4-a716-446655440000` |
| `:implId` | UUID | `550e8400-e29b-41d4-a716-446655440000` |

---

## Breadcrumb System

Breadcrumbs appear on all pages below level 1 (i.e., every page except root dashboard, lists).

### Breadcrumb Rules

1. Breadcrumb always starts with the top-level section (e.g., "Applications")
2. Each segment is clickable and navigates to that level
3. Current page segment is not clickable (no link)
4. Maximum depth: 5 levels
5. On mobile: truncate middle segments with ellipsis, always show first and last

### Breadcrumb Examples

| Current Page | Breadcrumb |
|-------------|-----------|
| Application detail | Applications › [App Name] |
| Service detail | Applications › [App Name] › [Service Name] |
| Environment detail | Applications › [App Name] › [Service Name] › [Env Name] |
| Library implementation | Library › [Library Name] › [Language] |
| Team detail | Teams › [Team Name] |

### Breadcrumb Data Requirements

Each breadcrumb segment requires:
- Display label (entity name or section name)
- Navigation path (URL)
- Entity type (for icon if used)

---

## In-Page Navigation (Tabs)

Used within entity detail views to segment related content.

### Application Detail Tabs

```
[Overview] [Services] [Team]
```

### Service Detail Tabs

```
[Overview] [Environments] [Deployments] [Repository]
```

### Environment Detail Tabs

```
[Overview] [Resources] [Network Policy] [Deployments]
```

### Library Detail Tabs

```
[Overview] [Implementations]
```

### Implementation Detail Tabs

```
[Versions]
```

### Tab Rules

1. Active tab has primary color underline and text
2. Tab count badges for sub-entities (e.g., "Environments (3)")
3. Tab content area has consistent padding
4. No nested tabs (maximum one level of in-page tabs)
5. Tab state preserved on browser back navigation

---

## Contextual Actions (Toolbar Pattern)

Each list view and detail view has a contextual action area in the top-right:

```
[Page Title]                    [Secondary Action] [Primary Action]
```

Examples:
- Applications list: `[Applications]  [New Application]`
- Service detail: `[my-service]  [Delete Service] [Create Environment]`
- Team detail: `[my-team]  [Delete Team] [Add Member]`

### Action Button Priority

1. **Primary (filled):** The most likely next action (Create, Trigger, Publish)
2. **Secondary (outlined):** Alternative or less common actions (Edit, Deprecate)
3. **Danger (outlined red):** Destructive actions (Delete, Destroy, Detach)

---

## Navigation State Management

### Active State Detection

Active nav item is determined by route prefix matching:
- `/applications*` → Applications active
- `/teams*` → Teams active
- `/library*` → Library active
- `/developers*` → Developers active
- `/permissions*` → Permissions active
- `/dashboard` → Dashboard active

### Back Navigation

- Browser back button always works correctly
- Entity detail views have explicit back-to-list navigation (breadcrumb)
- Modals do not change the URL
- Form pages (new, edit) have explicit "Cancel" that returns to previous route

### Redirect Rules

| Condition | Redirect |
|-----------|---------|
| Unauthenticated user accesses protected route | → `/login` with `redirect` query param |
| After successful login | → `/dashboard` or stored `redirect` param |
| After logout | → `/login` |
| Invalid route | → 404 page |
| After entity deletion | → Parent list view |
| After entity creation | → Created entity detail view |

---

## Notification / Alert System (Global)

A global notification stack appears in the top-right corner. Used for:
- Async operation confirmations ("Service created. Provisioning in progress.")
- Error alerts from API calls
- Session expiry warnings

### Notification Types

| Type | Color | Duration |
|------|-------|---------|
| success | Green | Auto-dismiss 4s |
| error | Red | Persistent until dismissed |
| warning | Amber | Auto-dismiss 6s |
| info | Blue | Auto-dismiss 4s |

### Notification Stack Rules

- Maximum 3 visible simultaneously
- Stack vertically from top-right
- Each notification is individually dismissible
- Error notifications never auto-dismiss (require explicit action)
