# Design System Reference — Leonis IDP

## Document Purpose

Defines the visual design token system, component specifications, and reusable UI primitives for Leonis IDP. This document es la fuente de verdad para decisiones visuales.

**Sistema de temas:** Leonis soporta Light Mode y Dark Mode. Ver `theming-system.md` para la implementación completa. Los tokens de color están organizados en dos capas:
1. **Escala de color base** — valores raw fijos, nunca usados directamente en componentes
2. **Tokens semánticos** — variables que cambian por tema; son los únicos que los componentes deben referenciar

**Regla crítica:** Todo CSS de componente debe usar tokens semánticos (`var(--bg-surface)`, `var(--text-primary)`, `var(--border-default)`, etc.). Nunca referenciar `var(--color-gray-200)` directamente en estilos de componentes.

---

## Color Tokens

### Brand Colors

```css
--color-primary-50:  #EFF6FF;
--color-primary-100: #DBEAFE;
--color-primary-200: #BFDBFE;
--color-primary-500: #3B82F6;   /* Primary interactive */
--color-primary-600: #2563EB;   /* Primary hover */
--color-primary-700: #1D4ED8;   /* Primary active/pressed */
--color-primary-900: #1E3A8A;   /* Primary text on light */
```

### Neutral Scale

```css
--color-gray-0:   #FFFFFF;
--color-gray-50:  #F9FAFB;
--color-gray-100: #F3F4F6;
--color-gray-200: #E5E7EB;
--color-gray-300: #D1D5DB;
--color-gray-400: #9CA3AF;
--color-gray-500: #6B7280;
--color-gray-600: #4B5563;
--color-gray-700: #374151;
--color-gray-800: #1F2937;
--color-gray-900: #111827;
```

### Semantic Colors

```css
/* Success */
--color-success-50:  #F0FDF4;
--color-success-100: #DCFCE7;
--color-success-500: #22C55E;
--color-success-600: #16A34A;
--color-success-700: #15803D;

/* Warning */
--color-warning-50:  #FFFBEB;
--color-warning-100: #FEF3C7;
--color-warning-500: #F59E0B;
--color-warning-600: #D97706;
--color-warning-700: #B45309;

/* Danger */
--color-danger-50:  #FEF2F2;
--color-danger-100: #FEE2E2;
--color-danger-500: #EF4444;
--color-danger-600: #DC2626;
--color-danger-700: #B91C1C;

/* Info */
--color-info-50:  #EFF6FF;
--color-info-100: #DBEAFE;
--color-info-500: #3B82F6;
--color-info-600: #2563EB;
```

### Tokens Semánticos (Theme-aware)

Estos tokens cambian de valor según el tema activo. Ver definición completa en `theming-system.md`.

#### Backgrounds
```css
--bg-page             /* Fondo de página */
--bg-surface          /* Cards, panels, modales */
--bg-surface-raised   /* Cards sobre --bg-surface */
--bg-surface-overlay  /* Modales, popovers */
--bg-surface-subtle   /* Zonas de menor jerarquía, header de tabla */
--bg-sidebar          /* Fondo del sidebar (siempre oscuro) */
--bg-sidebar-hover    /* Hover en items del sidebar */
--bg-sidebar-active   /* Item activo del sidebar */
--bg-code             /* Surface para monospace, connection strings */
```

#### Text
```css
--text-primary        /* Texto principal */
--text-secondary      /* Texto de apoyo */
--text-muted          /* Texto de menor importancia, labels */
--text-disabled       /* Texto deshabilitado */
--text-inverse        /* Texto sobre fondos de color (siempre legible) */
--text-link           /* Links */
--text-link-hover     /* Links hover */
--text-code           /* Texto en superficies monospace */
```

#### Borders
```css
--border-default      /* Bordes estándar (cards, inputs, separadores) */
--border-subtle       /* Bordes de menor jerarquía */
--border-strong       /* Bordes de mayor énfasis */
--border-focus        /* Outline de focus */
--border-danger       /* Bordes en estado de error */
--border-code         /* Bordes en superficies monospace */
```

#### Interactive
```css
--interactive-primary          /* CTA principal bg */
--interactive-primary-hover
--interactive-primary-pressed
--interactive-primary-subtle   /* Bg hover suave en zonas primary */
--interactive-danger           /* Botón destructivo bg */
--interactive-danger-hover
--interactive-danger-subtle
--interactive-secondary-bg
--interactive-secondary-border
--interactive-secondary-text
--interactive-secondary-hover
```

#### Status (Badges)
```css
--status-success-bg / --status-success-text / --status-success-dot / --status-success-border
--status-warning-bg / --status-warning-text / --status-warning-dot / --status-warning-border
--status-danger-bg  / --status-danger-text  / --status-danger-dot  / --status-danger-border
--status-info-bg    / --status-info-text    / --status-info-dot    / --status-info-border
--status-neutral-bg / --status-neutral-text / --status-neutral-dot / --status-neutral-border
```

#### Otros
```css
--shadow-sm / --shadow-md / --shadow-lg / --shadow-xl
--overlay-bg                  /* Fondo del modal overlay */
--skeleton-from / --skeleton-via / --skeleton-to  /* Gradiente shimmer */
--input-bg / --input-border / --input-border-focus / --input-border-error
--input-text / --input-placeholder / --input-disabled-bg
--chip-production-bg / --chip-production-text / --chip-production-border
--chip-test-bg / --chip-test-text / --chip-test-border
```

---

## Typography Tokens

### Font Family

```css
--font-sans: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
--font-mono: 'JetBrains Mono', 'Fira Code', 'Cascadia Code', monospace;
```

### Font Scale

```css
--text-xs:   12px / 1.4;
--text-sm:   14px / 1.5;
--text-base: 16px / 1.5;
--text-lg:   18px / 1.5;
--text-xl:   20px / 1.4;
--text-2xl:  24px / 1.3;
--text-3xl:  30px / 1.2;
```

### Font Weight

```css
--weight-normal:   400;
--weight-medium:   500;
--weight-semibold: 600;
--weight-bold:     700;
```

---

## Spacing Tokens

```css
--space-1:  4px;
--space-2:  8px;
--space-3:  12px;
--space-4:  16px;
--space-5:  20px;
--space-6:  24px;
--space-8:  32px;
--space-10: 40px;
--space-12: 48px;
--space-16: 64px;
```

---

## Border & Shadow Tokens

```css
--border-radius-sm: 4px;
--border-radius-md: 8px;
--border-radius-lg: 12px;
--border-radius-full: 9999px;

--shadow-sm: 0 1px 2px rgba(0,0,0,0.05);
--shadow-md: 0 1px 3px rgba(0,0,0,0.10), 0 1px 2px rgba(0,0,0,0.06);
--shadow-lg: 0 4px 6px rgba(0,0,0,0.07), 0 2px 4px rgba(0,0,0,0.05);
--shadow-xl: 0 10px 15px rgba(0,0,0,0.10), 0 4px 6px rgba(0,0,0,0.05);

--border-color: var(--color-gray-200);
```

---

## Component Specifications

### Button

**Variants:**

| Variant | Background | Text | Border | Use Case |
|---------|-----------|------|--------|---------|
| primary | `--interactive-primary` | `--text-inverse` | None | Main CTA |
| secondary | `--interactive-secondary-bg` | `--interactive-secondary-text` | `--interactive-secondary-border` | Secondary action |
| danger | `--interactive-danger` | `--text-inverse` | None | Destructive action |
| danger-outline | `--interactive-secondary-bg` | `--interactive-danger` | `--interactive-danger` | Soft destructive |
| ghost | Transparent | `--text-secondary` | None | Tertiary action |

**Sizes:**

| Size | Height | Padding H | Font Size |
|------|--------|-----------|-----------|
| sm | 32px | 12px | 14px |
| md | 40px | 16px | 14px |
| lg | 48px | 20px | 16px |

**States:**
- Default: as specified above
- Hover: darken background 10%, `cursor: pointer`
- Active/Pressed: darken background 15%
- Disabled: 40% opacity, `cursor: not-allowed`
- Loading: spinner icon (16px) + "Processing..." label, disabled state

**Border radius:** 8px on all buttons

---

### Status Badge

**Structure:** `[dot] [label]`

Dot size: 8px circle  
Font: 12px, weight 500  
Padding: 4px 8px  
Border radius: 9999px (pill)

**Styles per status (usan tokens semánticos — adaptan automáticamente al tema):**

| Status | Bg | Text | Dot | Animación |
|--------|-----|------|-----|-----------|
| ACTIVE | `--status-success-bg` | `--status-success-text` | `--status-success-dot` | solid |
| SUCCESS | `--status-success-bg` | `--status-success-text` | `--status-success-dot` | solid |
| READY | `--status-success-bg` | `--status-success-text` | `--status-success-dot` | solid |
| STABLE | `--status-success-bg` | `--status-success-text` | `--status-success-dot` | solid |
| RUNNING | `--status-info-bg` | `--status-info-text` | `--status-info-dot` | pulse |
| BUILDING | `--status-info-bg` | `--status-info-text` | `--status-info-dot` | pulse |
| PROVISIONING | `--status-info-bg` | `--status-info-text` | `--status-info-dot` | pulse |
| BETA | `--status-warning-bg` | `--status-warning-text` | `--status-warning-dot` | solid |
| MAINTAINED | `--status-warning-bg` | `--status-warning-text` | `--status-warning-dot` | solid |
| DEGRADED | `--status-warning-bg` | `--status-warning-text` | `--status-warning-dot` | pulse |
| FAILED | `--status-danger-bg` | `--status-danger-text` | `--status-danger-dot` | solid |
| DEPRECATED | `--status-danger-bg` | `--status-danger-text` | `--status-danger-dot` | solid |
| DESTROYED | `--status-danger-bg` | `--status-danger-text` | `--status-danger-dot` | solid |
| INACTIVE | `--status-neutral-bg` | `--status-neutral-text` | `--status-neutral-dot` | solid |
| PENDING | `--status-neutral-bg` | `--status-neutral-text` | `--status-neutral-dot` | solid |
| DETACHED | `--status-neutral-bg` | `--status-neutral-text` | `--status-neutral-dot` | solid |
| ARCHIVED | `--status-neutral-bg` | `--status-neutral-text` | `--status-neutral-dot` | solid |
| ROLLED_BACK | `--status-neutral-bg` | `--status-neutral-text` | `--status-neutral-dot` | solid |

**Pulse animation (for in-progress statuses):**
```css
@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.4; }
}
dot { animation: pulse 1.5s ease-in-out infinite; }
```

---

### Role Badge

**Structure:** Text-only badge (no dot)

| Role | Bg | Text |
|------|-----|------|
| ADMIN | `--status-info-bg` | `--status-info-text` |
| MANAGER | `--status-warning-bg` | `--status-warning-text` |
| TECH_LEAD | `--status-info-bg` | `--status-info-text` |
| DEVELOPER | `--status-neutral-bg` | `--status-neutral-text` |

Font: 11px, weight 600, uppercase

---

### Form Input

**Text Input:**
```
Height: 40px
Padding: 8px 12px
Border: 1px solid var(--input-border)
Border radius: 8px
Font: 14px
Background: var(--input-bg)
Color: var(--input-text)

Focus: border-color: var(--input-border-focus), box-shadow: 0 0 0 3px color-mix(in srgb, var(--border-focus) 20%, transparent)
Error: border-color: var(--input-border-error), box-shadow: 0 0 0 3px color-mix(in srgb, var(--border-danger) 20%, transparent)
Disabled: background: var(--input-disabled-bg), cursor: not-allowed
Placeholder: color: var(--input-placeholder)
```

**Select/Dropdown:**
- Same dimensions as text input
- Custom chevron icon (right side)
- Options dropdown: `var(--bg-surface-overlay)` bg, border `var(--border-default)`, shadow-lg, max-height: 240px, scrollable

**Textarea:**
- Min-height: 80px
- Resize: vertical only
- Same border/focus styles as text input

**Label:**
```
Font: 14px, weight 500
Color: var(--text-primary)
Margin-bottom: 6px
```

**Helper Text:**
```
Font: 12px, weight 400
Color: var(--text-muted)
Margin-top: 6px
```

**Error Text:**
```
Font: 12px, weight 400
Color: var(--status-danger-text)
Margin-top: 6px
```

---

### Modal

**Overlay:**
```
Background: var(--overlay-bg)
Position: fixed, full-screen
Z-index: 400
Transition: opacity 150ms ease
```

**Dialog Container:**
```
Background: var(--bg-surface-overlay)
Border: 1px solid var(--border-default)
Border-radius: 12px
Shadow: var(--shadow-xl)
Z-index: 500
Padding: 24px
Max-width: depends on size (480/640/800px)
Width: 90vw (responsive)
Position: centered (flexbox centering)
```

**Modal Header:**
```
[Title (H3, 18px, weight 600, color: var(--text-primary))]  [X close button]
Border-bottom: 1px solid var(--border-default)
Padding-bottom: 16px
Margin-bottom: 20px
```

**Modal Footer:**
```
Border-top: 1px solid var(--border-default)
Padding-top: 16px
Margin-top: 20px
Display: flex, justify-content: flex-end, gap: 8px
```

---

### Data Table

**Container:**
```
Background: var(--bg-surface)
Border: 1px solid var(--border-default)
Border-radius: 8px
Overflow: hidden (for border-radius clipping)
```

**Header Row:**
```
Background: var(--bg-surface-subtle)
Font: 12px, weight 600, uppercase, tracking: 0.05em
Color: var(--text-muted)
Height: 44px
Padding: 0 16px
Border-bottom: 1px solid var(--border-default)
```

**Data Row:**
```
Font: 14px, weight 400
Color: var(--text-primary)
Height: 52px
Padding: 0 16px
Border-bottom: 1px solid var(--border-subtle)
Transition: background-color 100ms ease
```

**Hover Row:**
```
Background: var(--bg-surface-subtle)
```

**Actions Column:**
```
Width: 48px minimum
Text-align: right
```

---

### Dropdown Menu (3-Dot)

```
Background: var(--bg-surface-overlay)
Border: 1px solid var(--border-default)
Border-radius: 8px
Shadow: var(--shadow-md)
Padding: 4px 0
Min-width: 160px

Menu Item:
  Height: 36px
  Padding: 0 12px
  Font: 14px
  Color: var(--text-secondary)
  Hover: background var(--bg-surface-subtle)

Destructive Menu Item:
  Color: var(--interactive-danger)
  Hover: background var(--interactive-danger-subtle)

Separator:
  Height: 1px
  Background: var(--border-subtle)
  Margin: 4px 0
```

---

### Information Card

```
Background: var(--bg-surface)
Border: 1px solid var(--border-default)
Border-radius: 8px
Padding: 24px
```

**Field within card:**
```
Label: 12px, weight 500, uppercase, color: var(--text-muted), letter-spacing: 0.05em
Value: 14px, weight 400, color: var(--text-primary)
Gap label-value: 4px
Gap between fields: 20px
```

---

### Notification Toast

```
Max-width: 380px
Min-width: 300px
Background: var(--bg-surface-overlay)
Border: 1px solid var(--border-default)
Border-radius: 8px
Padding: 12px 16px
Shadow: var(--shadow-lg)

Position: fixed, top: 16px, right: 16px

Success: border-left: 4px solid var(--status-success-dot)
Error:   border-left: 4px solid var(--status-danger-dot)
Warning: border-left: 4px solid var(--status-warning-dot)
Info:    border-left: 4px solid var(--status-info-dot)

Title: 14px, weight 600, color: var(--text-primary)
Message: 14px, weight 400, color: var(--text-secondary)
Close button: top-right, color: var(--text-muted)
```

---

### Skeleton Loader

```css
.skeleton {
  background: linear-gradient(
    90deg,
    var(--skeleton-from) 25%,
    var(--skeleton-via)  50%,
    var(--skeleton-to)   75%
  );
  background-size: 200% 100%;
  animation: shimmer 1.5s infinite;
  border-radius: 4px;
}

@keyframes shimmer {
  0% { background-position: 200% 0; }
  100% { background-position: -200% 0; }
}
```

Los tokens `--skeleton-from/via/to` cambian automáticamente entre light y dark. Ver `theming-system.md`.

Skeleton row: same height as actual row (52px for table rows, variable for cards)

---

### Language Icon Mapping

Used alongside language names in Service and Library displays:

| Language | Icon (text fallback) |
|---------|---------------------|
| GO | go-icon or "Go" |
| PYTHON | python-icon or "Py" |
| TYPESCRIPT | ts-icon or "TS" |
| DART | dart-icon or "Dart" |
| SWIFT | swift-icon or "Swift" |
| KOTLIN | kotlin-icon or "Kt" |

### Cloud Provider Icon Mapping

| Provider | Icon |
|---------|------|
| GCP | gcp-logo |
| AWS | aws-logo |

---

## Responsive Breakpoints

```css
--breakpoint-sm:  640px;   /* Mobile landscape */
--breakpoint-md:  768px;   /* Tablet portrait */
--breakpoint-lg:  1024px;  /* Desktop minimum */
--breakpoint-xl:  1280px;  /* Large desktop */
--breakpoint-2xl: 1536px;  /* Wide desktop */
```
