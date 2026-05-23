# Component: Async Feedback System

## Purpose

Provides consistent patterns for communicating async operations to the user: polling indicators, notification toasts, progress states, and in-progress entity displays.

## 1. NotificationToast

Global notification component, rendered in top-right corner.

```typescript
interface Toast {
  id: string;
  type: 'success' | 'error' | 'warning' | 'info';
  title: string;
  message?: string;
  autoDismiss?: number;   // ms, undefined = never
}

interface NotificationSystemProps {
  toasts: Toast[];
  onDismiss: (id: string) => void;
}
```

**Placement:** `position: fixed; top: 16px; right: 16px; z-index: 600;`

**Stack behavior:** Up to 3 toasts visible. New ones push from top. Old ones slide down.

**Auto-dismiss defaults:**
- success: 4000ms
- info: 4000ms
- warning: 6000ms
- error: never (requires manual dismiss)

**Visual per type:**

```css
.toast {
  width: 360px;
  background: white;
  border-radius: 8px;
  box-shadow: var(--shadow-lg);
  padding: 12px 16px;
  border-left: 4px solid;
  display: flex;
  gap: 12px;
  animation: slideIn 200ms ease;
}

.toast.success { border-left-color: var(--color-success-500); }
.toast.error   { border-left-color: var(--color-danger-500); }
.toast.warning { border-left-color: var(--color-warning-500); }
.toast.info    { border-left-color: var(--color-info-500); }
```

**Content structure:**
```
[Type Icon]  [Title]              [× dismiss]
             [Message (optional)]
```

---

## 2. PollingIndicator

Shows polling is active for a section. Placed near section header.

```typescript
interface PollingIndicatorProps {
  active: boolean;        // true when polling is in progress
  lastUpdated?: Date;     // when last successful poll completed
  onRefresh: () => void;  // manual refresh trigger
}
```

**Visual (when active):**
```
⟳  Checking status...  [Refresh ↺]
```

**Visual (idle):**
```
Updated just now  [Refresh ↺]
```

Font: 12px, gray-500. Refresh button: 12px link-style (no background).

---

## 3. EntityStatusPoller

Hook (not visual component) that manages polling logic.

```typescript
interface UsePollingOptions {
  fetchFn: () => Promise<T>;
  interval: number;           // ms, recommend 10000
  stopCondition: (data: T) => boolean;  // true = stop polling
}

function usePolling<T>(options: UsePollingOptions): {
  data: T | null;
  loading: boolean;
  error: Error | null;
  refresh: () => void;
}
```

**Standard stop conditions per entity:**

| Entity | Stop When |
|--------|----------|
| Service | `status !== "PROVISIONING"` |
| Environment | `compute_status !== "PROVISIONING"` |
| CloudResource | `!["PROVISIONING", "DESTROYING"].includes(status)` |
| ServiceVersion | `!["PENDING", "BUILDING"].includes(build_status)` |
| Deployment | `!["RUNNING"].includes(status)` |
| EnvironmentResource | `wiring_status !== "PROVISIONING"` |
| Repository | `status !== "PROVISIONING"` |

**Behavior:**
- Starts immediately on mount (if condition not already met)
- Polls every `interval` ms
- Stops when `stopCondition` returns true
- Cleans up on unmount (no memory leaks)
- Exponential backoff on repeated errors (optional enhancement)

---

## 4. InlineProgress (Button Loading State)

```typescript
interface LoadingButtonProps {
  loading: boolean;
  children: ReactNode;
  loadingLabel?: string;    // e.g., "Creating..."
  onClick: () => void;
  disabled?: boolean;
  variant?: ButtonVariant;
}
```

**Behavior:**
- `loading=true`: disabled + spinner (16px) + `loadingLabel` text
- `loading=false`: normal state

---

## 5. UploadProgress

Used in PublishVersionModal during artifact upload.

```typescript
interface UploadProgressProps {
  progress: number;        // 0–100
  phase: 'uploading' | 'publishing' | 'done' | 'error';
  fileName?: string;
  error?: string;
}
```

**Visual:**
```
Uploading mylib-1.2.0.tar.gz...
[████████████████░░░░░░] 73%

Uploading... (phase: uploading)
Publishing... (phase: publishing, progress bar at 100%)
Error: [error message] (phase: error, red)
```

---

## 6. AsyncOperationBanner

Shown on entity detail pages when a long-running operation is in progress.

```typescript
interface AsyncBannerProps {
  message: string;
  type: 'info' | 'warning';
}
```

**Example:**
```
┌─────────────────────────────────────────────────────────────────┐
│ ℹ️  Service is being provisioned. This may take a few minutes. │
└─────────────────────────────────────────────────────────────────┘
```

Background: info-50, border: info-200, text: info-700, left-border: info-500.

---

## Standard Notification Messages

### Entity Created (async)

| Entity | Notification |
|--------|-------------|
| Service | "Service created. Repository provisioning in progress." |
| Environment | "Environment created. Cloud provisioning in progress." |
| Cloud Resource | "Resource attached. Infrastructure provisioning in progress." |
| Service Version | "Version created. Build pipeline starting." |
| Deployment | "Deployment triggered. Running..." |

### Entity Terminal Status

| Entity + Status | Notification |
|----------------|-------------|
| Service ACTIVE | "Service is ready." |
| Environment ACTIVE | "Environment is ready." |
| CloudResource ACTIVE | "Resource provisioned and ready." |
| ServiceVersion READY | "Build complete. Version ready to deploy." |
| ServiceVersion FAILED | "Build failed. Check GitHub Actions." |
| Deployment SUCCESS | "Deployment succeeded." |
| Deployment FAILED | "Deployment failed." |

### Entity Deleted/Revoked

| Action | Notification |
|--------|-------------|
| Service deleted | "Service deleted." |
| Environment deleted | "Environment deleted." |
| Permission revoked | "Permission revoked." |
| Team deleted | "Team deleted." |
| Member removed | "@[username] removed from [Team]." |
