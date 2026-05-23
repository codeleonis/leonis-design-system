# Theming System — Light & Dark Mode

## Architecture

Leonis usa **CSS Custom Properties + atributo `data-theme`** en el elemento `<html>`. No se usa `prefers-color-scheme` como mecanismo principal — el usuario tiene control explícito sobre el tema, que se persiste en `localStorage`. La preferencia del sistema operativo se usa solo como valor inicial si no hay preferencia guardada.

```
<html data-theme="light"> ... </html>
<html data-theme="dark">  ... </html>
```

Todos los componentes usan **tokens semánticos** (ej. `var(--bg-surface)`) en lugar de tokens de color crudos (ej. `var(--color-gray-200)`). Los tokens semánticos son los únicos que cambian entre temas. Las escalas de color base son constantes.

---

## Implementación — ThemeProvider

```typescript
type Theme = 'light' | 'dark';

const STORAGE_KEY = 'leonis-theme';

function getInitialTheme(): Theme {
  const stored = localStorage.getItem(STORAGE_KEY) as Theme | null;
  if (stored === 'light' || stored === 'dark') return stored;
  // Fallback: preferencia del sistema
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function applyTheme(theme: Theme) {
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem(STORAGE_KEY, theme);
}
```

```tsx
export const ThemeContext = createContext<{
  theme: Theme;
  toggleTheme: () => void;
}>({ theme: 'light', toggleTheme: () => {} });

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>(getInitialTheme);

  useEffect(() => { applyTheme(theme); }, [theme]);

  const toggleTheme = () => setTheme(t => t === 'light' ? 'dark' : 'light');

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export const useTheme = () => useContext(ThemeContext);
```

`ThemeProvider` envuelve el root de la aplicación. El atributo `data-theme` se aplica en `<html>` antes del primer render para evitar flash.

---

## Script de Prevención de Flash (FOUC)

Insertar inline en `<head>`, antes de cualquier stylesheet:

```html
<script>
  (function() {
    var stored = localStorage.getItem('leonis-theme');
    var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    var theme = stored === 'light' || stored === 'dark'
      ? stored
      : (prefersDark ? 'dark' : 'light');
    document.documentElement.setAttribute('data-theme', theme);
  })();
</script>
```

Esto garantiza que el atributo esté presente antes de que el CSS se aplique, eliminando el parpadeo de tema incorrecto en el primer render.

---

## Definición de Tokens Semánticos

Los tokens semánticos son el contrato entre el design system y los componentes. **Ningún componente debe referenciar tokens de color crudos (`--color-gray-*`, `--color-blue-*`, etc.) directamente.**

### Estructura en CSS

```css
/* ===== LIGHT MODE (default) ===== */
:root,
[data-theme="light"] {

  /* Backgrounds */
  --bg-page:            #F9FAFB;
  --bg-surface:         #FFFFFF;
  --bg-surface-raised:  #FFFFFF;
  --bg-surface-overlay: #FFFFFF;
  --bg-surface-subtle:  #F3F4F6;
  --bg-sidebar:         #111827;
  --bg-sidebar-hover:   #1F2937;
  --bg-sidebar-active:  #1D4ED8;

  /* Text */
  --text-primary:    #111827;
  --text-secondary:  #4B5563;
  --text-muted:      #6B7280;
  --text-disabled:   #9CA3AF;
  --text-inverse:    #FFFFFF;
  --text-link:       #2563EB;
  --text-link-hover: #1D4ED8;

  /* Borders */
  --border-default:  #E5E7EB;
  --border-subtle:   #F3F4F6;
  --border-strong:   #D1D5DB;
  --border-focus:    #3B82F6;
  --border-danger:   #EF4444;

  /* Interactive — Primary */
  --interactive-primary:          #2563EB;
  --interactive-primary-hover:    #1D4ED8;
  --interactive-primary-pressed:  #1E40AF;
  --interactive-primary-subtle:   #EFF6FF;

  /* Interactive — Danger */
  --interactive-danger:           #DC2626;
  --interactive-danger-hover:     #B91C1C;
  --interactive-danger-subtle:    #FEF2F2;

  /* Interactive — Secondary */
  --interactive-secondary-bg:     #FFFFFF;
  --interactive-secondary-border: #E5E7EB;
  --interactive-secondary-text:   #374151;
  --interactive-secondary-hover:  #F9FAFB;

  /* Status — Success */
  --status-success-bg:   #DCFCE7;
  --status-success-text: #15803D;
  --status-success-dot:  #22C55E;
  --status-success-border: #BBF7D0;

  /* Status — Warning */
  --status-warning-bg:   #FEF3C7;
  --status-warning-text: #B45309;
  --status-warning-dot:  #F59E0B;
  --status-warning-border: #FDE68A;

  /* Status — Danger */
  --status-danger-bg:    #FEE2E2;
  --status-danger-text:  #B91C1C;
  --status-danger-dot:   #EF4444;
  --status-danger-border: #FECACA;

  /* Status — Info */
  --status-info-bg:    #DBEAFE;
  --status-info-text:  #1D4ED8;
  --status-info-dot:   #3B82F6;
  --status-info-border: #BFDBFE;

  /* Status — Neutral */
  --status-neutral-bg:   #F3F4F6;
  --status-neutral-text: #374151;
  --status-neutral-dot:  #9CA3AF;
  --status-neutral-border: #E5E7EB;

  /* Shadows */
  --shadow-sm: 0 1px 2px rgba(0,0,0,0.05);
  --shadow-md: 0 1px 3px rgba(0,0,0,0.10), 0 1px 2px rgba(0,0,0,0.06);
  --shadow-lg: 0 4px 6px rgba(0,0,0,0.07), 0 2px 4px rgba(0,0,0,0.05);
  --shadow-xl: 0 10px 15px rgba(0,0,0,0.10), 0 4px 6px rgba(0,0,0,0.05);

  /* Overlay */
  --overlay-bg: rgba(0, 0, 0, 0.50);

  /* Skeleton */
  --skeleton-from: #F3F4F6;
  --skeleton-via:  #E5E7EB;
  --skeleton-to:   #F3F4F6;

  /* Code / Monospace surface */
  --bg-code:     #F9FAFB;
  --border-code: #E5E7EB;
  --text-code:   #111827;

  /* Input */
  --input-bg:           #FFFFFF;
  --input-border:       #D1D5DB;
  --input-border-focus: #3B82F6;
  --input-border-error: #EF4444;
  --input-text:         #111827;
  --input-placeholder:  #9CA3AF;
  --input-disabled-bg:  #F9FAFB;

  /* Scope / Environment chips */
  --chip-production-bg:     #FEF3C7;
  --chip-production-text:   #92400E;
  --chip-production-border: #FDE68A;
  --chip-test-bg:           #DBEAFE;
  --chip-test-text:         #1E40AF;
  --chip-test-border:       #BFDBFE;
}


/* ===== DARK MODE ===== */
[data-theme="dark"] {

  /* Backgrounds */
  --bg-page:            #0D1117;
  --bg-surface:         #161B22;
  --bg-surface-raised:  #1C2128;
  --bg-surface-overlay: #1C2128;
  --bg-surface-subtle:  #0D1117;
  --bg-sidebar:         #0D1117;
  --bg-sidebar-hover:   #161B22;
  --bg-sidebar-active:  #1D4ED8;

  /* Text */
  --text-primary:    #E6EDF3;
  --text-secondary:  #8B949E;
  --text-muted:      #6E7681;
  --text-disabled:   #484F58;
  --text-inverse:    #0D1117;
  --text-link:       #58A6FF;
  --text-link-hover: #79B8FF;

  /* Borders */
  --border-default:  #30363D;
  --border-subtle:   #21262D;
  --border-strong:   #484F58;
  --border-focus:    #58A6FF;
  --border-danger:   #F85149;

  /* Interactive — Primary */
  --interactive-primary:          #238636;
  --interactive-primary-hover:    #2EA043;
  --interactive-primary-pressed:  #196127;
  --interactive-primary-subtle:   #0D2B1A;

  /* Nota: en dark mode el primary es verde (estilo GitHub Dark),
     más legible que azul intenso sobre fondo oscuro.
     Si se prefiere mantener azul: usar #388BFD / #1F6FEB */

  /* Interactive — Danger */
  --interactive-danger:           #DA3633;
  --interactive-danger-hover:     #F85149;
  --interactive-danger-subtle:    #1A0B0B;

  /* Interactive — Secondary */
  --interactive-secondary-bg:     #21262D;
  --interactive-secondary-border: #30363D;
  --interactive-secondary-text:   #C9D1D9;
  --interactive-secondary-hover:  #30363D;

  /* Status — Success */
  --status-success-bg:    rgba(46, 160, 67, 0.15);
  --status-success-text:  #3FB950;
  --status-success-dot:   #3FB950;
  --status-success-border: rgba(46, 160, 67, 0.30);

  /* Status — Warning */
  --status-warning-bg:    rgba(210, 153, 34, 0.15);
  --status-warning-text:  #D29922;
  --status-warning-dot:   #D29922;
  --status-warning-border: rgba(210, 153, 34, 0.30);

  /* Status — Danger */
  --status-danger-bg:    rgba(248, 81, 73, 0.15);
  --status-danger-text:  #F85149;
  --status-danger-dot:   #F85149;
  --status-danger-border: rgba(248, 81, 73, 0.30);

  /* Status — Info */
  --status-info-bg:    rgba(56, 139, 253, 0.15);
  --status-info-text:  #58A6FF;
  --status-info-dot:   #58A6FF;
  --status-info-border: rgba(56, 139, 253, 0.30);

  /* Status — Neutral */
  --status-neutral-bg:    rgba(110, 118, 129, 0.15);
  --status-neutral-text:  #8B949E;
  --status-neutral-dot:   #6E7681;
  --status-neutral-border: rgba(110, 118, 129, 0.30);

  /* Shadows — más intensas en dark para contraste */
  --shadow-sm: 0 1px 2px rgba(0,0,0,0.30);
  --shadow-md: 0 1px 3px rgba(0,0,0,0.40), 0 1px 2px rgba(0,0,0,0.30);
  --shadow-lg: 0 4px 6px rgba(0,0,0,0.40), 0 2px 4px rgba(0,0,0,0.30);
  --shadow-xl: 0 10px 15px rgba(0,0,0,0.50), 0 4px 6px rgba(0,0,0,0.30);

  /* Overlay */
  --overlay-bg: rgba(0, 0, 0, 0.75);

  /* Skeleton */
  --skeleton-from: #21262D;
  --skeleton-via:  #30363D;
  --skeleton-to:   #21262D;

  /* Code / Monospace surface */
  --bg-code:     #161B22;
  --border-code: #30363D;
  --text-code:   #E6EDF3;

  /* Input */
  --input-bg:           #0D1117;
  --input-border:       #30363D;
  --input-border-focus: #58A6FF;
  --input-border-error: #F85149;
  --input-text:         #E6EDF3;
  --input-placeholder:  #484F58;
  --input-disabled-bg:  #161B22;

  /* Scope / Environment chips */
  --chip-production-bg:     rgba(210, 153, 34, 0.15);
  --chip-production-text:   #D29922;
  --chip-production-border: rgba(210, 153, 34, 0.30);
  --chip-test-bg:           rgba(56, 139, 253, 0.15);
  --chip-test-text:         #58A6FF;
  --chip-test-border:       rgba(56, 139, 253, 0.30);
}
```

---

## Tabla de Referencia Rápida

| Token semántico | Light | Dark |
|----------------|-------|------|
| `--bg-page` | #F9FAFB | #0D1117 |
| `--bg-surface` | #FFFFFF | #161B22 |
| `--bg-surface-raised` | #FFFFFF | #1C2128 |
| `--bg-surface-overlay` | #FFFFFF | #1C2128 |
| `--bg-surface-subtle` | #F3F4F6 | #0D1117 |
| `--text-primary` | #111827 | #E6EDF3 |
| `--text-secondary` | #4B5563 | #8B949E |
| `--text-muted` | #6B7280 | #6E7681 |
| `--text-link` | #2563EB | #58A6FF |
| `--border-default` | #E5E7EB | #30363D |
| `--border-subtle` | #F3F4F6 | #21262D |
| `--border-strong` | #D1D5DB | #484F58 |
| `--input-bg` | #FFFFFF | #0D1117 |
| `--input-border` | #D1D5DB | #30363D |

---

## ThemeToggle Component

Botón que alterna entre light y dark. Se coloca en el sidebar inferior o en el TopBar.

```typescript
interface ThemeToggleProps {
  variant?: 'icon-only' | 'icon-label';
}
```

```tsx
export function ThemeToggle({ variant = 'icon-only' }: ThemeToggleProps) {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <button
      className="theme-toggle"
      onClick={toggleTheme}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      title={isDark ? 'Light mode' : 'Dark mode'}
    >
      {isDark ? <SunIcon size={16} /> : <MoonIcon size={16} />}
      {variant === 'icon-label' && (
        <span>{isDark ? 'Light mode' : 'Dark mode'}</span>
      )}
    </button>
  );
}
```

```css
.theme-toggle {
  display: flex;
  align-items: center;
  gap: 6px;
  background: transparent;
  border: 1px solid var(--border-default);
  border-radius: var(--border-radius-md);
  padding: 6px 8px;
  color: var(--text-secondary);
  cursor: pointer;
  transition: color 0.15s, border-color 0.15s, background 0.15s;
}
.theme-toggle:hover {
  color: var(--text-primary);
  background: var(--bg-surface-subtle);
  border-color: var(--border-strong);
}
```

**Posición en el layout:** esquina inferior del sidebar, encima del avatar de usuario.

---

## Comportamientos Específicos por Componente en Dark Mode

### Sidebar
El sidebar ya tiene fondo oscuro en light mode (`--bg-sidebar: #111827`). En dark mode se unifica con el fondo de página (`--bg-sidebar: #0D1117`) y se refuerza con un borde derecho sutil:
```css
[data-theme="dark"] .sidebar {
  border-right: 1px solid var(--border-default);
}
```

### Modal Overlay
El overlay es más opaco en dark mode (`rgba(0,0,0,0.75)` vs `0.50`) para mantener el contraste del diálogo sobre el fondo oscuro.

### Skeleton
El gradiente de shimmer usa los tokens `--skeleton-from/via/to` que cambian automáticamente.

```css
.skeleton {
  background: linear-gradient(
    90deg,
    var(--skeleton-from) 25%,
    var(--skeleton-via) 50%,
    var(--skeleton-to) 75%
  );
  background-size: 200% 100%;
  animation: shimmer 1.5s infinite;
}
```

### Connection String Box
```css
.connection-string-box {
  background: var(--bg-code);
  border-color: var(--border-code);
  color: var(--text-code);
}
```

### Status Badges en Dark Mode
Los badges en dark mode usan fondo con `rgba` semitransparente en lugar de colores sólidos `-100`. Esto evita que los fondos pastel queden chillones sobre dark surface. Los valores están en los tokens `--status-*-bg`.

### Tablas — Header Row
```css
/* Light */
thead tr { background: var(--bg-surface-subtle); }
/* Dark — misma variable, pero --bg-surface-subtle = #0D1117 en dark */
```

### Focus Ring
```css
*:focus-visible {
  outline: 2px solid var(--border-focus);
  outline-offset: 2px;
}
/* --border-focus: #3B82F6 (light) / #58A6FF (dark) */
```

---

## Transición de Tema

El cambio de tema aplica una transición suave en propiedades de color/fondo para evitar cortes abruptos:

```css
*,
*::before,
*::after {
  transition:
    background-color 200ms ease,
    border-color 200ms ease,
    color 200ms ease,
    box-shadow 200ms ease;
}
```

**Excepción:** Desactivar la transición durante el script de prevención de FOUC (cuando el atributo se aplica en `<head>`). La transición solo aplica después de que React monta.

```css
.no-transition * { transition: none !important; }
```

```tsx
// En ThemeProvider: agregar y quitar .no-transition en el primer mount
useEffect(() => {
  document.body.classList.add('no-transition');
  requestAnimationFrame(() => {
    document.body.classList.remove('no-transition');
  });
}, []);
```

---

## Reglas para la IA que Implementa

1. **Nunca usar `--color-gray-*`, `--color-blue-*`, etc. directamente en CSS de componentes.** Siempre usar tokens semánticos.
2. **El sidebar oscuro en light mode es intencional.** No "arreglarlo" para que sea claro en light mode.
3. **Los colores de estado en dark mode usan rgba, no valores sólidos.** Respetar esta decisión — los tokens ya están definidos correctamente.
4. **El primary button en dark mode es verde.** Esta es una decisión inspirada en GitHub Dark que mejora la legibilidad. Si se prefiere azul, cambiar `--interactive-primary` en el bloque `[data-theme="dark"]`.
5. **La escala de colores raw (`--color-gray-*`) sigue existiendo** — úsala solo dentro del archivo de tokens para definir los valores de los tokens semánticos.
