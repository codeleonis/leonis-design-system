/**
 * PermissionGuard — Leonis IDP
 *
 * Declarative permission gating for UI elements.
 * PermissionGuard, RoleGuard, PermissionProvider, ForbiddenPage.
 *
 * Uses semantic tokens from colors_and_type.css.
 */

/* =========================================================
   Role hierarchy + permission map
   ========================================================= */
const ROLE_LEVELS = {
  DEVELOPER: 1, TECH_LEAD: 2, MANAGER: 3, ADMIN: 4,
};

const DEVELOPER_PERMS = [
  'create-project', 'create-service', 'attach-cloud-resource',
  'deploy:dev', 'deploy:staging', 'view-logs', 'view-metrics',
];
const TECH_LEAD_PERMS = [
  ...DEVELOPER_PERMS,
  'deploy:prod', 'run-migration', 'manage-team-members', 'approve-pull-request',
];
const MANAGER_PERMS = [
  ...TECH_LEAD_PERMS,
  'detach-cloud-resource', 'destroy-cloud-resource', 'delete-project',
  'delete-service', 'delete-environment', 'create-team', 'delete-team',
  'manage-permissions', 'assign-roles',
];
const ADMIN_PERMS = [
  ...MANAGER_PERMS,
  'manage-idp-settings', 'manage-cloud-providers', 'manage-registry',
  'view-platform-audit-logs', 'manage-idp-users',
];

const ROLE_PERMISSION_MAP = {
  DEVELOPER: DEVELOPER_PERMS,
  TECH_LEAD: TECH_LEAD_PERMS,
  MANAGER: MANAGER_PERMS,
  ADMIN: ADMIN_PERMS,
};


/* =========================================================
   Permission Context
   ========================================================= */
const PermissionContext = React.createContext({
  developer: null,
  grants: [],
  loaded: false,
});

function PermissionProvider({ developer, grants = [], children }) {
  const value = React.useMemo(() => ({
    developer,
    grants,
    loaded: !!developer,
  }), [developer, grants]);

  return React.createElement(PermissionContext.Provider, { value }, children);
}

function usePermissions() {
  return React.useContext(PermissionContext);
}


/* =========================================================
   canDo — permission resolution
   ========================================================= */
function canDo(developer, grants, permission, teamId, appId) {
  if (!developer) return false;

  const rolePerms = ROLE_PERMISSION_MAP[developer.role] || [];
  const roleCovers = rolePerms.includes(permission);

  const matchesScope = (g) => {
    if (teamId && g.teamId && g.teamId !== teamId) return false;
    if (appId && g.appId && g.appId !== appId) return false;
    return true;
  };

  const relevant = (grants || []).filter(g =>
    g.permission === permission &&
    (!g.expires_at || new Date(g.expires_at) > new Date()) &&
    matchesScope(g)
  );

  const explicitRevoke = relevant.find(g => g.effect === 'REVOKE');
  if (explicitRevoke) return false;

  const explicitGrant = relevant.find(g => g.effect === 'GRANT');
  if (explicitGrant) return true;

  return roleCovers;
}


/* =========================================================
   PermissionGuard
   ========================================================= */
function PermissionGuard({
  permission, permissions, allPermissions,
  minRole, teamId, appId,
  fallback = null, children,
}) {
  const { developer, grants, loaded } = usePermissions();

  if (!loaded) return null;

  let allowed = true;

  if (permission) {
    allowed = canDo(developer, grants, permission, teamId, appId);
  }

  if (permissions && permissions.length > 0) {
    allowed = permissions.some(p => canDo(developer, grants, p, teamId, appId));
  }

  if (allPermissions && allPermissions.length > 0) {
    allowed = allPermissions.every(p => canDo(developer, grants, p, teamId, appId));
  }

  if (minRole) {
    const userLevel = ROLE_LEVELS[developer.role] || 0;
    const requiredLevel = ROLE_LEVELS[minRole] || 0;
    allowed = allowed && userLevel >= requiredLevel;
  }

  return allowed ? children : fallback;
}


/* =========================================================
   RoleGuard (simpler)
   ========================================================= */
function RoleGuard({ minLevel = 1, children }) {
  const { developer, loaded } = usePermissions();
  if (!loaded) return null;

  const userLevel = ROLE_LEVELS[developer.role] || 0;
  return userLevel >= minLevel ? children : null;
}


/* =========================================================
   PermissionNote (fallback helper)
   ========================================================= */
function PermissionNote({ message }) {
  return React.createElement('span', {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '6px',
      fontSize: '13px',
      color: 'var(--text-muted)',
      fontFamily: 'var(--font-sans)',
      fontStyle: 'italic',
    },
  },
    React.createElement('svg', {
      width: 14, height: 14, viewBox: '0 0 14 14', fill: 'none',
      style: { flexShrink: 0 },
    },
      React.createElement('circle', { cx: 7, cy: 7, r: 6, stroke: 'var(--text-disabled)', strokeWidth: 1.2 }),
      React.createElement('path', { d: 'M7 4.5v3', stroke: 'var(--text-disabled)', strokeWidth: 1.2, strokeLinecap: 'round' }),
      React.createElement('circle', { cx: 7, cy: 9.5, r: 0.6, fill: 'var(--text-disabled)' })
    ),
    message
  );
}


/* =========================================================
   ForbiddenPage (403)
   ========================================================= */
function ForbiddenPage({ requiredRole, onBack }) {
  return React.createElement('div', {
    style: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '400px',
      fontFamily: 'var(--font-sans)',
      textAlign: 'center',
      padding: '48px 24px',
    },
  },
    /* 403 number */
    React.createElement('div', {
      style: {
        fontSize: '64px',
        fontWeight: 700,
        color: 'var(--text-disabled)',
        lineHeight: 1,
        marginBottom: '8px',
        letterSpacing: '-0.02em',
      },
    }, '403'),

    /* Title */
    React.createElement('h1', {
      style: {
        fontSize: '20px',
        fontWeight: 600,
        color: 'var(--text-primary)',
        margin: '0 0 8px',
      },
    }, 'Access Restricted'),

    /* Description */
    React.createElement('p', {
      style: {
        fontSize: '14px',
        color: 'var(--text-secondary)',
        margin: '0 0 16px',
        maxWidth: '320px',
        lineHeight: 1.5,
      },
    }, "You don't have permission to view this page."),

    /* Required role badge */
    requiredRole && React.createElement('div', {
      style: {
        display: 'inline-flex',
        alignItems: 'center',
        gap: '6px',
        padding: '6px 12px',
        borderRadius: 'var(--radius-full)',
        background: 'var(--status-neutral-bg)',
        border: '1px solid var(--status-neutral-border)',
        fontSize: '13px',
        color: 'var(--text-secondary)',
        marginBottom: '24px',
      },
    },
      'Required: ',
      React.createElement('span', {
        style: { fontWeight: 600, color: 'var(--text-primary)' },
      }, `${requiredRole} role`),
      ' or higher'
    ),

    /* Back button */
    React.createElement('button', {
      type: 'button',
      onClick: onBack,
      style: {
        height: '40px',
        padding: '0 20px',
        fontSize: '14px',
        fontWeight: 600,
        fontFamily: 'var(--font-sans)',
        borderRadius: 'var(--radius-md)',
        border: 'none',
        background: 'var(--interactive-primary)',
        color: 'var(--text-inverse)',
        cursor: 'pointer',
        display: 'inline-flex',
        alignItems: 'center',
        gap: '8px',
        transition: 'background 0.15s',
      },
      onMouseEnter: e => { e.currentTarget.style.background = 'var(--interactive-primary-hover)'; },
      onMouseLeave: e => { e.currentTarget.style.background = 'var(--interactive-primary)'; },
    },
      React.createElement('svg', {
        width: 16, height: 16, viewBox: '0 0 16 16', fill: 'none',
      }, React.createElement('path', {
        d: 'M10 3L5 8l5 5', stroke: 'currentColor', strokeWidth: 1.5,
        strokeLinecap: 'round', strokeLinejoin: 'round',
      })),
      'Back to Dashboard'
    )
  );
}


/* =========================================================
   Expose globally
   ========================================================= */
Object.assign(window, {
  ROLE_LEVELS, ROLE_PERMISSION_MAP,
  PermissionContext, PermissionProvider, usePermissions,
  canDo, PermissionGuard, RoleGuard,
  PermissionNote, ForbiddenPage,
});
