# Component: Form System

## Purpose

Defines all form field components, validation behavior, and submission patterns used in Leonis IDP forms. All forms must use these components for consistency.

## Form Field Components

### TextInput

```typescript
interface TextInputProps {
  name: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  onBlur?: () => void;
  placeholder?: string;
  helperText?: string;
  error?: string;
  required?: boolean;
  disabled?: boolean;
  maxLength?: number;
  showCount?: boolean;       // show character counter
  monospace?: boolean;       // use mono font
  prefix?: string;           // e.g., "@leonis/"
}
```

**Visual:**
```
[Label] *
[_________________________] (maxLength/showCount: [12/64])
[Helper text or error message]
```

States: default, focus (blue ring), error (red ring + error text), disabled (gray bg).

---

### Textarea

Same as TextInput with:
- `min-height: 80px`
- `resize: vertical`
- `rows` prop for initial height

---

### SelectDropdown

```typescript
interface SelectDropdownProps {
  name: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: { value: string; label: string; disabled?: boolean }[];
  placeholder?: string;
  error?: string;
  required?: boolean;
  loading?: boolean;         // shows skeleton in dropdown while loading
  searchable?: boolean;      // enables filter input within dropdown
}
```

Custom select (not native `<select>`). Has custom chevron, custom options list.
Loading state: options list shows shimmer while data is being fetched.

---

### SearchableSelect

Extended SelectDropdown with text filter input at top of dropdown.
Used for: Developer selector, Team selector, Application selector in forms.

```
[Label]
[Select or search ▾]
  ↓ when open:
  [Search input]
  ────────────────
  Option 1
  Option 2
  Option 3
```

---

### RadioGroup

```typescript
interface RadioGroupProps {
  name: string;
  label?: string;
  value: string;
  onChange: (value: string) => void;
  options: { value: string; label: string; description?: string; disabled?: boolean }[];
  layout?: 'vertical' | 'horizontal';   // default: vertical
  error?: string;
}
```

**Card variant RadioGroup** (for Service Type selection):
- Each option rendered as a clickable card
- Selected card: primary border (2px) + light primary background
- Unselected: gray border (1px) + white background

---

### DateTimePicker

```typescript
interface DateTimePickerProps {
  name: string;
  label: string;
  value: Date | null;
  onChange: (value: Date | null) => void;
  minDate?: Date;         // for expiration: must be in future
  placeholder?: string;
  error?: string;
  clearable?: boolean;
}
```

Native `<input type="datetime-local">` with custom styling. Clear button when value is set.

---

### FileDropzone

```typescript
interface FileDropzoneProps {
  name: string;
  label?: string;
  accept?: string;           // MIME types or extensions
  maxSize?: number;          // bytes, default: 52428800 (50MB)
  value?: File | null;
  onChange: (file: File | null) => void;
  error?: string;
}
```

**States:**
- Empty: dashed border, upload icon, "Drop file here or click to browse" text, max size note
- Drag-over: solid primary border, highlight background, "Drop to upload" text
- File selected: filename + formatted file size + remove (×) button
- Error: red border + error message below

---

### SegmentedControl (Cloud Provider / Type selectors)

```typescript
interface SegmentedControlProps {
  name: string;
  value: string;
  onChange: (value: string) => void;
  options: { value: string; label: string; icon?: ReactNode }[];
}
```

Horizontal pill group. Selected option: filled background. Others: outlined.

## Form Layout

### Standard Field Spacing

```css
.form-field + .form-field {
  margin-top: 24px;
}

.form-label {
  display: block;
  font-size: 14px;
  font-weight: 500;
  color: var(--color-gray-700);
  margin-bottom: 6px;
}

.form-helper {
  font-size: 12px;
  color: var(--color-gray-500);
  margin-top: 6px;
}

.form-error {
  font-size: 12px;
  color: var(--color-danger-600);
  margin-top: 6px;
}
```

### Required Field Indicator

```html
<label>Field Name <span aria-hidden="true" class="required-star">*</span></label>
```

Required star: red (danger-500), after label text.
Screenreaders use `aria-required="true"` on the input.

## Form Validation Timing

| Event | Validation Action |
|-------|-----------------|
| On first blur | Run single field validation |
| On subsequent change | Update validation live |
| On submit | Validate all fields simultaneously |
| On API response | Map server errors to fields |

## Submit Button States

| State | Label | Icon |
|-------|-------|------|
| Default | [primary action label] | None |
| Loading | "[action]-ing..." | Spinner (16px) |
| Success | ✓ | Checkmark (auto-dismiss 2s) |
| Disabled | [primary action label] | None |

## Error Message Precedence

1. Server-side field error (from API response, field-specific)
2. Client-side validation error (from local validation rules)
3. Form-level error banner (for non-field-specific server errors)

## Form-Level Error Banner

Appears above the submit row when API returns a non-field-specific error:

```
┌─────────────────────────────────────────────────────┐
│ ⚠ Failed to create service. Please try again.       │
│                                              [×]    │
└─────────────────────────────────────────────────────┘
```

Background: danger-50, border: danger-200, text: danger-700.
