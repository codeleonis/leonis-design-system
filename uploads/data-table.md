# Component: DataTable

## Purpose

The DataTable is the primary component for displaying lists of entities throughout Leonis IDP. It handles loading, empty, error, and populated states consistently.

## Usage Contexts

Used for: Applications, Services, Environments, Cloud Resources, Deployments, Versions, Teams, Developers, Permission Grants, Library Versions, Team Members, Network Policy Rules, Environment Resource Wirings.

## Props Interface

```typescript
interface DataTableProps<T> {
  columns: ColumnDef<T>[];
  rows: T[];
  loading?: boolean;
  error?: string;
  emptyState?: EmptyStateProps;
  onRowClick?: (row: T) => void;
  rowClassName?: (row: T) => string;
  skeletonRowCount?: number; // default: 5
}

interface ColumnDef<T> {
  key: string;
  header: string;
  width?: string;          // CSS width
  render: (row: T) => ReactNode;
  sortable?: boolean;      // reserved for future
  className?: string;
}

interface EmptyStateProps {
  title: string;
  description?: string;
  action?: {
    label: string;
    onClick: () => void;
    visible: boolean;      // based on permissions
  };
}
```

## States

### Loading
Renders `skeletonRowCount` skeleton rows with animated shimmer. Column widths match actual columns.

### Error
```
[warning icon]
[error message prop]
[Try again] button
```

### Empty
Renders EmptyStateProps content: icon + title + description + optional CTA.

### Populated
Renders all rows with defined columns.

## Visual Specification

```css
.table-container {
  background: white;
  border: 1px solid var(--color-gray-200);
  border-radius: 8px;
  overflow: hidden;
}

.table-header {
  background: var(--color-gray-50);
  font-size: 12px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--color-gray-500);
  height: 44px;
}

.table-row {
  height: 52px;
  border-bottom: 1px solid var(--color-gray-200);
  transition: background-color 100ms ease;
}

.table-row:hover {
  background: var(--color-gray-50);
}

.table-row:last-child {
  border-bottom: none;
}

.table-cell {
  padding: 0 16px;
  font-size: 14px;
  color: var(--color-gray-900);
}
```

## Actions Column Convention

The last column is always the actions column:
- Header: empty string
- Width: 48px–80px
- Content: 3-dot menu button OR direct action buttons
- Right-aligned

## Row Click Behavior

If `onRowClick` is provided, the entire row is clickable with cursor:pointer. This is only used when the row itself navigates (alternative to name cell link). Prefer name-cell links over full-row click for tables with multiple interactive cells.

## Accessibility

- `<table>` semantic element (not div-based)
- `<th scope="col">` for column headers
- `<caption class="sr-only">` describing table purpose
- `aria-busy="true"` on container when loading
- Empty state: `role="status"` on empty state container
