# Component: PermissionGuard

## Purpose

A declarative React component that conditionally renders UI elements based on the authenticated user's resolved permissions. This is the canonical way to hide UI elements from users who lack the required permissions.

## Props Interface

```typescript
interface PermissionGuardProps {
  permission?: string;                        // single permission key
  permissions?: string[];                     // any of these permissions (OR logic)
  allPermissions?: string[];                  // all of these (AND logic)
  minRole?: 'DEVELOPER' | 'TECH_LEAD' | 'MANAGER' | 'ADMIN';
  teamId?: string;                            // for team-scoped checks
  appId?: string;                             // for app-scoped checks
  fallback?: ReactNode;                       // rendered when denied (default: null)
  children: ReactNode;
}
```

## Usage Examples

```tsx
// Hide create button from non-MANAGER
<PermissionGuard permission="create-team">
  <Button onClick={openCreateTeam}>New Team</Button>
</PermissionGuard>

// Show danger action to MANAGER+
<PermissionGuard minRole="MANAGER">
  <Button variant="danger-outline">Delete Service</Button>
</PermissionGuard>

// Team-scoped permission
<PermissionGuard permission="manage-team-members" teamId={teamId}>
  <Button>Add Member</Button>
</PermissionGuard>

// Fallback content for denied
<PermissionGuard 
  permission="manage-registry" 
  fallback={<p className="permission-note">Admin access required to publish.</p>}
>
  <Button>Publish Version</Button>
</PermissionGuard>
```

## Implementation Requirements

1. **Client-side resolution:** Permission resolution must happen client-side using the authenticated user's session data (role + explicit permission grants loaded at auth time).

2. **Permission data source:** Load developer's effective permissions at login. Store in React context. Re-fetch when grants are modified.

3. **Default behavior:** If permissions are not yet loaded, render nothing (hide defensively).

4. **Server-side backup:** The UI guards prevent unauthorized UI renders, but the API always enforces permissions server-side. The UI guard is a UX enhancement, not the security layer.

## Permission Resolution Logic

```typescript
function canDo(
  developer: Developer,
  grants: PermissionGrant[],
  permission: string,
  teamId?: string,
  appId?: string
): boolean {
  // 1. Check if role covers permission
  const roleCovers = ROLE_PERMISSION_MAP[developer.role]?.includes(permission);
  
  // 2. Find explicit grants/revokes
  const relevantGrants = grants.filter(g => 
    g.permission === permission &&
    !isExpired(g.expires_at) &&
    matchesScope(g, teamId, appId)
  );
  
  const explicitGrant = relevantGrants.find(g => g.effect === 'GRANT');
  const explicitRevoke = relevantGrants.find(g => g.effect === 'REVOKE');
  
  // 3. Explicit revoke always wins
  if (explicitRevoke) return false;
  
  // 4. Explicit grant overrides role
  if (explicitGrant) return true;
  
  // 5. Fall back to role-based check
  return roleCovers ?? false;
}
```

## Role Permission Map (Static)

```typescript
const ROLE_PERMISSION_MAP: Record<string, string[]> = {
  DEVELOPER: [
    'create-project', 'create-service', 'attach-cloud-resource',
    'deploy:dev', 'deploy:staging', 'view-logs', 'view-metrics'
  ],
  TECH_LEAD: [
    ...DEVELOPER_PERMISSIONS,
    'deploy:prod', 'run-migration', 'manage-team-members', 'approve-pull-request'
  ],
  MANAGER: [
    ...TECH_LEAD_PERMISSIONS,
    'detach-cloud-resource', 'destroy-cloud-resource', 'delete-project',
    'delete-service', 'delete-environment', 'create-team', 'delete-team',
    'manage-permissions', 'assign-roles'
  ],
  ADMIN: [
    ...MANAGER_PERMISSIONS,
    'manage-idp-settings', 'manage-cloud-providers', 'manage-registry',
    'view-platform-audit-logs', 'manage-idp-users'
  ],
};
```

## RoleGuard (Simpler Variant)

For role-only checks without permission grants:

```typescript
interface RoleGuardProps {
  minLevel: 1 | 2 | 3 | 4;  // 1=DEVELOPER, 2=TECH_LEAD, 3=MANAGER, 4=ADMIN
  children: ReactNode;
}

const ROLE_LEVELS = {
  DEVELOPER: 1, TECH_LEAD: 2, MANAGER: 3, ADMIN: 4
};
```

## Forbidden Page Component

For route-level access denial (user navigates directly to a restricted route):

```
403 — Access Restricted

You don't have permission to view this page.

Required: [Manager role] or higher

[← Back to Dashboard]
```

Background: white, centered content, not sidebar (for full-page 403).
Include link back to dashboard so user is not stuck.
