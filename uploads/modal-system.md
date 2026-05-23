# Component: Modal System

## Purpose

Provides a consistent overlay dialog system for confirmations, forms, and informational dialogs throughout Leonis IDP.

## Modal Variants

### 1. ConfirmModal
For destructive action confirmations.

```typescript
interface ConfirmModalProps {
  open: boolean;
  title: string;
  body: string | ReactNode;
  confirmLabel: string;
  cancelLabel?: string;       // default: "Cancel"
  variant: 'danger' | 'primary';
  loading?: boolean;
  error?: string;
  onConfirm: () => void;
  onClose: () => void;
  preventOverlayClose?: boolean;  // true for type-to-confirm
}
```

### 2. TypeToConfirmModal
For irreversible destructive actions requiring explicit confirmation typing.

```typescript
interface TypeToConfirmModalProps extends ConfirmModalProps {
  confirmPhrase: string;     // "DESTROY"
}
```

Confirm button disabled until input value === confirmPhrase (case-sensitive).
Overlay click does NOT close this modal variant.

### 3. FormModal
For forms rendered within a modal.

```typescript
interface FormModalProps {
  open: boolean;
  title: string;
  size: 'sm' | 'md' | 'lg';
  children: ReactNode;       // form content
  onClose: () => void;
}
```

## Modal Sizes

| Size | Max Width | Used For |
|------|-----------|---------|
| sm | 480px | ConfirmModal, TypeToConfirmModal |
| md | 640px | FormModal with moderate fields (Add Member, Create Permission Grant) |
| lg | 800px | FormModal with complex fields (multiple sections) |

## Overlay

```css
.modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.5);
  z-index: 400;
  display: flex;
  align-items: center;
  justify-content: center;
}
```

## Dialog Container

```css
.modal-dialog {
  position: relative;
  background: white;
  border-radius: 12px;
  box-shadow: var(--shadow-xl);
  width: min(var(--modal-max-width), calc(100vw - 32px));
  max-height: calc(100vh - 64px);
  overflow-y: auto;
  padding: 24px;
  z-index: 500;
}
```

## Modal Header

```
[H2 Title]                [× close button]
─────────────────────────────────────────  ← border-bottom: 1px
```

- H2: 18px, weight 600
- X button: 32×32px, ghost variant, gray-400 icon, hover gray-700
- Margin-bottom: 20px

## Modal Footer

```
─────────────────────────────────────────  ← border-top: 1px
                  [Cancel] [Primary Action]
```

- Margin-top: 20px
- Right-aligned buttons
- Gap between buttons: 8px

## Open/Close Animations

```css
/* Overlay */
.modal-overlay {
  animation: fadeIn 150ms ease;
}

/* Dialog */
.modal-dialog {
  animation: slideUp 150ms ease;
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

@keyframes slideUp {
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: translateY(0); }
}
```

## Focus Trap

When modal opens:
1. Save the triggering element reference
2. Focus first focusable element within modal (Cancel button or first input)
3. Tab cycles only within modal
4. When modal closes: return focus to triggering element

## Keyboard Behavior

| Key | Behavior |
|-----|---------|
| Tab | Move to next focusable element within modal |
| Shift+Tab | Move to previous focusable element within modal |
| Escape | Close modal (except TypeToConfirmModal) |
| Enter | Activate focused button |

## Error Display Within Modal

When an API error occurs after the user confirms:

```
┌─────────────────────────────────────────────┐
│ [Title]                              [×]    │
│ ─────────────────────────────────────────  │
│ [Body text]                                 │
│                                             │
│ ┌─ Error Banner ─────────────────────────┐ │
│ │ ⚠ [Error message from API]            │ │
│ └───────────────────────────────────────┘ │
│ ─────────────────────────────────────────  │
│                       [Cancel] [Retry]      │
└─────────────────────────────────────────────┘
```

Modal stays open, error shown inline, button reverts to normal label.

## Mobile Behavior (≤767px)

Transform to bottom sheet:
```css
@media (max-width: 767px) {
  .modal-overlay { align-items: flex-end; }
  .modal-dialog {
    width: 100%;
    max-width: 100%;
    border-radius: 16px 16px 0 0;
    padding-bottom: 32px;
  }
}
```

## Accessibility

```html
<div role="dialog" aria-modal="true" aria-labelledby="modal-title">
  <h2 id="modal-title">[Title]</h2>
  ...
</div>
```

Focus trap implementation using `focus-trap` or equivalent.
