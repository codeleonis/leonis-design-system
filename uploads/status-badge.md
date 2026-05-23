# Component: StatusBadge

## Purpose

The StatusBadge is the single canonical component for displaying entity status throughout Leonis IDP. All status values across all entity types must render through this component for visual consistency.

## Props Interface

```typescript
interface StatusBadgeProps {
  status: string;          // Backend status value (see mapping table)
  size?: 'sm' | 'md';     // default: md
  animate?: boolean;       // auto-derived from in-progress statuses
}
```

## Status → Visual Mapping

| Status Value | Label | Color Scheme | Dot Behavior |
|-------------|-------|-------------|-------------|
| ACTIVE | Active | success-100 bg / success-700 text | pulse: false |
| SUCCESS | Succeeded | success-100 / success-700 | false |
| READY | Ready | success-100 / success-700 | false |
| STABLE | Stable | success-100 / success-700 | false |
| RUNNING | Running | info-100 / info-700 | pulse: true |
| BUILDING | Building | info-100 / info-700 | true |
| PROVISIONING | Provisioning | info-100 / info-700 | true |
| BETA | Beta | warning-100 / warning-700 | false |
| MAINTAINED | Maintained | warning-100 / warning-700 | false |
| DEGRADED | Degraded | warning-100 / warning-700 | true |
| FAILED | Failed | danger-100 / danger-700 | false |
| DEPRECATED | Deprecated | danger-100 / danger-700 | false |
| DESTROYED | Destroyed | danger-100 / danger-700 | false |
| DESTROYING | Destroying | danger-100 / danger-700 | true |
| INACTIVE | Inactive | gray-100 / gray-600 | false |
| PENDING | Pending | gray-100 / gray-600 | false |
| DETACHED | Detached | gray-100 / gray-600 | false |
| ARCHIVED | Archived | gray-100 / gray-600 | false |
| ROLLED_BACK | Rolled Back | gray-100 / gray-600 | false |

## Visual Specification

```
Structure: [dot] [label]

Dot: 8px × 8px, border-radius: 50%
Dot color: matches text color (500 shade)
Label: 12px, weight 500
Padding: 4px 8px
Border-radius: 9999px (pill shape)
Gap (dot to label): 6px
```

## Sizes

| Size | Font | Dot | Padding |
|------|------|-----|---------|
| sm | 11px | 6px | 2px 6px |
| md | 12px | 8px | 4px 8px |

## Pulse Animation

Applied when `dot.pulse === true` (in-progress states: RUNNING, BUILDING, PROVISIONING, DEGRADED, DESTROYING):

```css
@keyframes badge-pulse {
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.5; transform: scale(0.8); }
}

.dot-pulse {
  animation: badge-pulse 1.5s ease-in-out infinite;
}
```

## Hover Behavior

On hover, show tooltip with:
- Full status label
- Timestamp of last status change (if available from entity)

```
Tooltip: "Active since 2 hours ago"
         "Provisioning for 3 minutes"
```

## Accessibility

```html
<span role="status" aria-label="Status: [Label]">
  <span class="dot" aria-hidden="true"></span>
  [Label]
</span>
```

Color is not the only differentiator — text label is always present.

## Usage Examples

```jsx
<StatusBadge status="ACTIVE" />
<StatusBadge status="PROVISIONING" />
<StatusBadge status="FAILED" size="sm" />
```

## Anti-Patterns

- NEVER create custom badge styles for status values — always use this component
- NEVER use color-only to convey status (always include text label)
- NEVER translate/truncate the status label (use the canonical display names from terminology.md)
