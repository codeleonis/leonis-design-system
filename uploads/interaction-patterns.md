# Interaction Patterns — Leonis IDP

## Document Purpose

Defines all recurring interaction patterns used throughout Leonis IDP. Any interaction not defined here must be explicitly added to this document before implementation.

---

## Pattern Catalog

### 1. List → Detail Navigation

**Trigger:** Click on entity name in a table row
**Behavior:** Navigate to entity detail page (URL change)
**Visual feedback:** Row highlights on hover (cursor: pointer)
**Do not use:** Modal for entity detail display

```
Table Row (hover) → cursor:pointer, background: Gray 50
Click → navigate to /[section]/[id]
```

---

### 2. Table Row Actions (3-Dot Menu)

Used when a row has multiple possible actions.

**Trigger:** Click the `⋯` (ellipsis) button in the actions column
**Behavior:** Dropdown menu appears with available actions
**Rules:**
- Menu items that the user cannot perform are hidden (not disabled)
- Destructive actions are always last in the list, separated by a divider
- Destructive action menu items are red text
- Menu closes on: action selection, click outside, Escape key

```
Default actions (non-destructive): Black text
Destructive actions: Red text (#DC2626)
Separator: 1px Gray 200
```

---

### 3. Primary Action Button (Create/Trigger)

**Position:** Top-right of page header or section header
**Behavior:** Opens a form (navigate or modal)
**Button state rules:**
- Always available based on permissions (if no permission, button is hidden)
- Disabled only when an entity state prevents it (e.g., archived application cannot create new service)
- Shows tooltip on disabled explaining WHY it's disabled

---

### 4. Form Submission Pattern

**Steps:**
1. User fills form fields
2. On field blur: inline validation fires
3. User clicks submit button
4. Button label changes to "Processing..." + spinner appears
5. Button is disabled (prevents double-submit)
6. On success:
   - Navigate to created entity detail (for creates)
   - Show success notification
7. On error:
   - Button returns to original label
   - API error displayed inline (near submit button or as form-level error banner)
   - Field-specific errors displayed under the relevant field

**Validation Timing:**
- On blur (individual field): check local validation rules (required, length, pattern)
- On submit: validate all fields before sending to API
- On API response: map server errors to field errors

---

### 5. Destructive Action — Confirm Modal

Used for: delete, detach, archive, deprecate.

**Steps:**
1. User clicks destructive action button/menu item
2. Confirmation modal opens
3. Modal explains consequences
4. Modal has: [Cancel] and [Confirm action] (danger variant)
5. User confirms → action executes → modal closes → success notification

```
Modal Title: "Delete [Entity Name]?"
Modal Body: Consequence description (max 2 sentences)
Cancel Button: Ghost/outline (left)
Confirm Button: Danger variant (right), label = action verb ("Delete Service")
```

---

### 6. Destructive Action — Type-to-Confirm

Used for: destroy cloud resource (PRODUCTION scope), irreversible infrastructure changes.

**Additional step after Confirm Modal:**

4. Modal includes a text input
5. Input label: `Type "DESTROY" to confirm`
6. Confirm button disabled until input value === "DESTROY" (case-sensitive)
7. Submit executes → loading state → success/error

```
Input placeholder: "DESTROY"
Button disabled until: input.value === "DESTROY"
Button label during loading: "Destroying..."
```

---

### 7. Async Operation Feedback

Used for any operation returning HTTP 202 Accepted.

**Entities that always return 202 on creation:**
- Service (PROVISIONING)
- Environment (PROVISIONING)
- Cloud Resource (PROVISIONING)
- Service Version (PENDING → BUILDING)
- Deployment (RUNNING)

**Pattern:**
1. User triggers async action
2. API returns 202
3. Show success notification: "[Entity] created. Provisioning in progress."
4. Navigate to entity detail page
5. Entity status badge shows PROVISIONING with animated pulse
6. Page auto-refreshes status every 10 seconds (polling)
7. When status changes to ACTIVE: update badge, show notification "Provisioning complete"
8. When status changes to FAILED: update badge to red, show error notification

**Polling Implementation:**
- Poll interval: 10 seconds
- Poll endpoint: `GET /[entity-type]/[id]`
- Stop polling on: ACTIVE, FAILED, INACTIVE, DESTROYED (terminal states)
- Show "Checking status..." label on manual refresh button

---

### 8. Status Badge Interaction

**Hover behavior:** Tooltip shows full status name and timestamp of last status change
**Click behavior:** None (badges are not clickable)
**Location:** Always in the page header for entity detail views; in status column for list views

---

### 9. Search / Filter Pattern

Used for: Library search, Developer list.

**Filter types:**
- Text search input (searches name/description)
- Dropdown filter (language, role, status)

**Behavior:**
- Filter applies on change (not on submit)
- Results update without page reload
- Empty state shows when no results match filters
- Clear all filters option when filters active
- Filter state is preserved on back navigation

---

### 10. Copy to Clipboard

Used for: UUIDs, slugs, artifact URLs, VPC CIDRs, environment variable names.

**Trigger:** Hover over monospace field → copy icon appears
**Action:** Click icon → text copies to clipboard
**Feedback:** Icon changes to checkmark for 2 seconds → reverts

```
Icon: clipboard icon (default state)
Icon: checkmark icon (success state, 2s)
No toast notification needed (icon feedback is sufficient)
```

---

### 11. Relative Timestamp

Used for all `created_at`, `triggered_at`, `completed_at`, `published_at`, `expires_at` fields.

**Display:**
- Default: Relative time ("2 hours ago", "3 days ago", "just now")
- Hover: Absolute timestamp in ISO format (e.g., "2026-05-23 14:30:22 UTC")

**Update:** Relative time updates every 60 seconds without page reload.

---

### 12. Expandable Row (Sub-Entity Preview)

Used in service list within Application detail.

**Trigger:** Click expand icon on row (not the entity name link)
**Behavior:** Row expands inline to show summary of sub-entities (Environments)
**Content:** Compact environment list (name, type, status)
**Collapse:** Click expand icon again, or navigate away

---

### 13. Tab Navigation

**Tabs always:**
- Show the active tab with primary color underline (2px) and bold text
- Are keyboard navigable (Left/Right arrows, Enter)
- Change content without URL change (or with URL hash for deep-linking)
- Preserve scroll position within the tab when switching

**Tab with count badge:**
```
[Environments] (3)
```
Badge: Gray background, number of items in that tab's list.

---

### 14. Modal Pattern

**Open triggers:** Action buttons, form CTAs, confirmation requests
**Overlay:** Semi-transparent black (`rgba(0,0,0,0.5)`)
**Dismiss:**
- Click overlay
- Click X button
- Press Escape
**Exception:** Type-to-confirm modals cannot be dismissed by clicking overlay (accidental close prevention)

**Sizes:**
| Size | Max Width | Used For |
|------|-----------|---------|
| sm | 480px | Confirmation dialogs, simple forms |
| md | 640px | Add member, create permission grant |
| lg | 800px | Complex forms with multiple sections |

**Never:** Open a modal from within another modal (no nested modals)

---

### 15. Empty State Pattern

Every list view must have an empty state.

**Structure:**
```
[Illustration or Icon]
[Primary message: "No [entities] yet."]
[Secondary message: descriptive context]
[CTA Button: Primary action]
```

**Permission-aware empty states:**
- If user cannot create: CTA button is hidden, secondary message explains access requirements
- Example: "Contact your Manager to create the first service for this application."

---

### 16. Loading Skeleton Pattern

Used during initial data fetch on list and detail views.

**List skeleton:** 5 placeholder rows with animated shimmer
**Detail skeleton:** Matches actual layout (header + info card + tab placeholder)
**Form skeleton:** Form fields replaced with shimmer bars

**Shimmer animation:**
```css
background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
animation: shimmer 1.5s infinite;
```

---

### 17. Permission Guard Pattern

When user lacks permission for an action:

1. **Complete page access denied:** Show 403 page with explanation and role requirement
2. **Section within page denied:** Section hidden (not rendered at all)
3. **Individual action denied:** Button hidden (not rendered, not disabled)
4. **Data view denied (listing others' permissions):** Empty state with message

**Never show:** Disabled buttons with no explanation for WHY they are disabled. Either show the button (permitted) or hide it (not permitted).

Exception: Buttons disabled due to **entity state** (not permissions) should be shown as disabled WITH tooltip explaining the required state.

---

### 18. Notification Dismissal

**Auto-dismiss:** success, warning, info notifications after specified duration
**Manual dismiss:** Click X button on any notification
**Persistence:** Error notifications never auto-dismiss
**Stack behavior:** New notifications appear at top of stack, pushing others down

---

### 19. Branch Display (Version Creation)

**Trigger:** User types branch name in version creation form
**Behavior:** Branch field validates pattern on blur: `main`, `develop`, `feature/*`, `hotfix/*`
**Visual feedback:**
- Valid: green border, checkmark icon
- Invalid: red border, error message "Branch must be: main, develop, feature/..., or hotfix/..."

**Derived fields display:**
- If branch = "main": Show chip "All Environments"
- If branch = other: Show chip "Test Only"
- Suffix field: pre-fill with "SNAPSHOT" if branch ≠ "main", empty if "main"

---

### 20. Semver Display and Increment Preview

In the Create Version form:

**Behavior:** When user selects increment type (Major/Minor/Patch):
- Show current version (last version for that service)
- Show preview of resulting version
- Example: `1.2.3 → 1.3.0` (Minor selected)

```
Current: 1.2.3
Increment: [Major] [Minor ✓] [Patch]
Next version: 1.3.0
```
