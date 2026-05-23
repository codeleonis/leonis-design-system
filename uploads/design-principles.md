# Design Principles — Leonis IDP

## Document Purpose

This document defines the foundational design principles that govern every interface decision in the Leonis Internal Developer Platform. These principles are non-negotiable constraints that must be applied consistently across all screens, components, flows, and interactions.

---

## Platform Identity

**Leonis IDP** is a SaaS enterprise Internal Developer Platform that enables development teams to create, deploy, manage, and monitor software services on cloud infrastructure (GCP and AWS). It serves a hierarchical audience of technical users with different roles and permission levels.

**Primary users:**
- DEVELOPER (level 1): Creates services, deploys to TEST, manages day-to-day operations
- TECH_LEAD (level 2): Deploys to PRODUCTION, manages team members, approves PRs
- MANAGER (level 3): Manages teams, permissions, resources; can delete entities
- ADMIN (level 4): Platform-wide control, library registry, user management

---

## Core Design Principles

### 1. Clarity Over Cleverness

Every UI element must communicate its purpose without ambiguity. Labels are explicit. Status indicators are unambiguous. Actions describe their exact effect. No metaphors that require interpretation.

**Applied to:** Button labels, status badges, modal titles, form field labels, error messages, empty states.

**Forbidden:** Ambiguous icon-only buttons (except globally recognized icons with mandatory tooltips), vague error messages ("Something went wrong"), undefined loading states.

### 2. Permission-First Visibility

The UI must reflect the authenticated user's role and permission set at all times. Elements the user cannot act upon must be visually distinct (disabled, locked, or hidden). No user should encounter a permission error after initiating an action.

**Applied to:** Action buttons, navigation items, form fields, destructive operations, admin panels.

**Rule:** Render conditional elements based on resolved permissions fetched at session start. If permission resolution fails, default to most restrictive state.

### 3. Async-Aware Design

Many operations in Leonis are asynchronous (service creation, environment provisioning, cloud resource attachment, deployments). The UI must communicate async state explicitly:
- Initiation (action fired, 202 Accepted)
- In-progress (PROVISIONING, BUILDING, RUNNING)
- Terminal success (ACTIVE, READY, SUCCESS)
- Terminal failure (FAILED, DEGRADED, DESTROYED)

**Forbidden:** Treating async operations as synchronous. Every 202 response triggers a distinct in-progress UI state.

### 4. Destructive Action Safety

Any action that is irreversible or high-impact requires progressive confirmation. Two-tier confirmation for destructive operations:
- Tier 1: Warning modal explaining consequences
- Tier 2: Type-to-confirm input (e.g., type "DESTROY") for operations that match the `destroyCloudResourceRequest.Confirm = "DESTROY"` pattern

**Destructive operations:** Delete team, delete service, delete environment, detach cloud resource, destroy cloud resource, archive application.

### 5. Data Density Balance

Enterprise IDP users are technical and prefer information-dense UIs. However, density must not create cognitive overload. Apply structured density:
- Tables: High density (small row height, compact padding)
- Forms: Medium density (standard padding, clear grouping)
- Dashboards: Low density (breathing room, visual hierarchy)

### 6. Status Centrality

Status is the most important data point in Leonis. Every entity has a status field that determines what actions are available. Status must:
- Always be visually prominent (badge with color coding)
- Be consistently styled across all entity types
- Drive conditional rendering of action buttons
- Be the first visual priority in entity lists and detail views

### 7. Hierarchy Mirrors Architecture

The application's information architecture reflects the domain hierarchy:
```
Organization
  └── Teams
        └── Applications
              └── Services
                    ├── Environments
                    │     ├── Cloud Resource Wirings
                    │     └── Network Policy Rules
                    └── Deployments
                          └── Rollbacks
```

Navigation and breadcrumbs must always communicate where the user is within this hierarchy.

### 8. Error Immediacy

Errors must be surfaced at the earliest possible moment:
- Inline validation on blur for form fields
- API error surfaced immediately adjacent to the triggering action
- System errors displayed in persistent notification banners
- Validation errors list all failures simultaneously (not one-by-one)

### 9. Progressive Disclosure

Show minimum required information initially. Reveal detail on demand. Applied as:
- List views show summary data; detail views show complete data
- Collapsed sections for advanced configuration
- Expandable rows for sub-entities (environments within a service)
- Modals for secondary operations (add member, create rule)

### 10. Consistency Over Innovation

Every component pattern, naming convention, and interaction model must be reused consistently. A new pattern is only introduced when no existing pattern satisfies the need. Component reuse is always preferred over custom implementations.

---

## Visual Language Conventions

### Color Semantics

| Color Role | Usage | Examples |
|-----------|-------|---------|
| **Primary** | Main actions, active states, brand elements | Primary CTA button, active nav item |
| **Success / Green** | Positive status, completion | ACTIVE, SUCCESS, READY, STABLE |
| **Warning / Amber** | Degraded state, beta, deprecated | DEGRADED, BETA, MAINTAINED |
| **Danger / Red** | Errors, failures, destructive actions | FAILED, DESTROYED, INACTIVE, error states |
| **Neutral / Gray** | Inactive, provisioning, secondary info | PROVISIONING, BUILDING, PENDING |
| **Info / Blue** | Informational, in-progress | RUNNING, BUILDING |

### Status Badge Color Mapping

| Status Value | Color | Dot Type |
|-------------|-------|---------|
| ACTIVE | Green | Solid |
| SUCCESS | Green | Solid |
| READY | Green | Solid |
| STABLE | Green | Solid |
| ACTIVE (wiring) | Green | Solid |
| RUNNING | Blue | Animated pulse |
| BUILDING | Blue | Animated pulse |
| PROVISIONING | Blue | Animated pulse |
| BETA | Amber | Solid |
| MAINTAINED | Amber | Solid |
| DEGRADED | Amber | Animated pulse |
| FAILED | Red | Solid |
| DEPRECATED | Red | Solid |
| DESTROYED | Red | Solid |
| INACTIVE | Gray | Solid |
| PENDING | Gray | Solid |
| DETACHED | Gray | Solid |
| ARCHIVED | Gray | Solid |
| ROLLED_BACK | Gray | Solid |

### Typography Hierarchy

| Level | Usage | Weight |
|-------|-------|--------|
| H1 | Page title | 700 |
| H2 | Section title | 600 |
| H3 | Card/panel title | 600 |
| Body | Primary content | 400 |
| Small | Secondary metadata, timestamps | 400 |
| Mono | IDs, slugs, versions, commit SHAs, URLs | 400 |
| Label | Form labels, table headers | 500 |

### Monospace Usage

The following data types must always render in monospace font:
- Entity IDs (UUIDs)
- Slugs (`[a-z0-9-]+`)
- Semantic versions (`MAJOR.MINOR.PATCH`)
- Commit SHAs
- Artifact URLs
- VPC CIDRs
- Build tokens
- Environment variable names (`env_var_name`)
- Branch names

### Spacing Scale

Use an 8px base grid:
- `xs`: 4px
- `sm`: 8px
- `md`: 16px
- `lg`: 24px
- `xl`: 32px
- `2xl`: 48px
- `3xl`: 64px

---

## Tone of Voice

- **Labels:** Imperative verbs for actions ("Create Service", "Trigger Deployment", "Destroy Resource")
- **Confirmations:** Explicit and consequence-aware ("Destroying this resource will remove it from your cloud provider and cannot be undone.")
- **Errors:** Specific and actionable ("The slug must contain only lowercase letters, numbers, and hyphens.")
- **Empty states:** Descriptive with a primary action ("No services yet. Create the first service for this application.")
- **Success messages:** Brief and confirmatory ("Service created. Provisioning in progress.")

---

## Anti-Patterns (Forbidden)

1. Icon-only buttons without tooltip
2. Loading spinners without context label
3. Empty tables without empty state message
4. Action buttons active when resource status blocks the action
5. Generic error messages without error codes
6. Nested modals
7. Inline navigation within modals
8. Tabs used for primary navigation (reserved for secondary in-page navigation)
9. Accordion used for primary content hierarchy
10. Success messages that auto-dismiss before the user can read them (minimum 3 seconds)
