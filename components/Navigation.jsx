/**
 * Navigation — Leonis IDP
 *
 * Sidebar, Breadcrumb, TopBar (mobile).
 * Shell components for the application layout.
 *
 * Uses semantic tokens from colors_and_type.css.
 */


/* =========================================================
   Nav Icons (simple SVG icon set)
   ========================================================= */
function NavIcon({ name, size = 20 }) {
  const icons = {
    dashboard: React.createElement('path', {
      d: 'M3 5a2 2 0 012-2h4v8H3V5zm0 10a2 2 0 002 2h4v-8H3v6zm14-12h-4v18h4a2 2 0 002-2V5a2 2 0 00-2-2z',
      fill: 'currentColor', fillRule: 'evenodd', opacity: 0.85,
    }),
    applications: React.createElement('g', null,
      React.createElement('rect', { x: 3, y: 3, width: 7, height: 7, rx: 1.5, fill: 'currentColor', opacity: 0.85 }),
      React.createElement('rect', { x: 13, y: 3, width: 7, height: 7, rx: 1.5, fill: 'currentColor', opacity: 0.5 }),
      React.createElement('rect', { x: 3, y: 13, width: 7, height: 7, rx: 1.5, fill: 'currentColor', opacity: 0.5 }),
      React.createElement('rect', { x: 13, y: 13, width: 7, height: 7, rx: 1.5, fill: 'currentColor', opacity: 0.3 }),
    ),
    library: React.createElement('g', null,
      React.createElement('path', { d: 'M4 4h4v16H4a1 1 0 01-1-1V5a1 1 0 011-1z', fill: 'currentColor', opacity: 0.85 }),
      React.createElement('path', { d: 'M10 4h4v16h-4z', fill: 'currentColor', opacity: 0.6 }),
      React.createElement('path', { d: 'M16 4h4a1 1 0 011 1v14a1 1 0 01-1 1h-4V4z', fill: 'currentColor', opacity: 0.4 }),
    ),
    teams: React.createElement('g', null,
      React.createElement('circle', { cx: 9, cy: 7, r: 3.5, fill: 'currentColor', opacity: 0.85 }),
      React.createElement('path', { d: 'M2 19c0-3.314 3.134-6 7-6s7 2.686 7 6', fill: 'currentColor', opacity: 0.5 }),
      React.createElement('circle', { cx: 17, cy: 8, r: 2.5, fill: 'currentColor', opacity: 0.5 }),
      React.createElement('path', { d: 'M22 19c0-2.21-1.79-4-4-4-1 0-2 .36-2.7 1', fill: 'none', stroke: 'currentColor', strokeWidth: 1.5, opacity: 0.4 }),
    ),
    developers: React.createElement('g', null,
      React.createElement('circle', { cx: 12, cy: 8, r: 4, fill: 'currentColor', opacity: 0.85 }),
      React.createElement('path', { d: 'M4 21c0-3.866 3.582-7 8-7s8 3.134 8 7', fill: 'currentColor', opacity: 0.5 }),
    ),
    permissions: React.createElement('g', null,
      React.createElement('rect', { x: 5, y: 10, width: 14, height: 10, rx: 2, fill: 'currentColor', opacity: 0.5 }),
      React.createElement('path', { d: 'M8 10V7a4 4 0 018 0v3', fill: 'none', stroke: 'currentColor', strokeWidth: 2, opacity: 0.85 }),
      React.createElement('circle', { cx: 12, cy: 15, r: 1.5, fill: 'currentColor', opacity: 0.85 }),
    ),
    settings: React.createElement('g', null,
      React.createElement('circle', { cx: 12, cy: 12, r: 3, fill: 'none', stroke: 'currentColor', strokeWidth: 2, opacity: 0.85 }),
      React.createElement('path', {
        d: 'M12 1v3m0 16v3m-8.5-9.5h3m13 0h3M5.64 5.64l2.12 2.12m8.48 8.48l2.12 2.12m0-12.72l-2.12 2.12m-8.48 8.48l-2.12 2.12',
        stroke: 'currentColor', strokeWidth: 1.5, strokeLinecap: 'round', opacity: 0.5,
      }),
    ),
    menu: React.createElement('g', null,
      React.createElement('path', { d: 'M4 6h16M4 12h16M4 18h16', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round' }),
    ),
    signout: React.createElement('g', null,
      React.createElement('path', { d: 'M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4', fill: 'none', stroke: 'currentColor', strokeWidth: 1.5 }),
      React.createElement('path', { d: 'M16 17l5-5-5-5M21 12H9', fill: 'none', stroke: 'currentColor', strokeWidth: 1.5, strokeLinecap: 'round', strokeLinejoin: 'round' }),
    ),
  };

  return React.createElement('svg', {
    width: size, height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    style: { flexShrink: 0 },
  }, icons[name] || null);
}


/* =========================================================
   Sidebar
   ========================================================= */
/* Role → permission map */
const ROLE_PERMISSIONS = {
  ADMIN:     ['create-team', 'manage-idp-users', 'manage-permissions', 'manage-idp-settings'],
  MANAGER:   ['create-team'],
  DEVELOPER: [],
  VIEWER:    [],
};

function Sidebar({ currentPath = '/applications', currentUser, onNavigate, onLogout }) {
  const user = currentUser || {
    username: 'johnatand',
    role: 'ADMIN',
    avatarUrl: null,
  };

  const permissions = ROLE_PERMISSIONS[user.role] || [];
  const canAccess = (perm) => !perm || permissions.includes(perm);

  const isActive = (navPath) => {
    if (navPath === '/dashboard') return currentPath === '/dashboard';
    return currentPath === navPath || currentPath.startsWith(navPath + '/');
  };

  const navItemStyle = (path) => ({
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    height: '40px',
    padding: '0 12px',
    fontSize: '14px',
    fontWeight: 500,
    fontFamily: 'var(--font-sans)',
    color: isActive(path) ? '#FFFFFF' : 'rgba(255,255,255,0.7)',
    background: isActive(path) ? 'var(--interactive-primary)' : 'transparent',
    borderRadius: '6px',
    cursor: 'pointer',
    transition: 'all 100ms ease',
    border: 'none',
    width: '100%',
    textAlign: 'left',
    textDecoration: 'none',
  });

  const sectionLabel = (text) => React.createElement('div', {
    style: {
      fontSize: '10px',
      fontWeight: 600,
      textTransform: 'uppercase',
      letterSpacing: '0.1em',
      color: 'rgba(255,255,255,0.35)',
      padding: '0 12px',
      marginTop: '16px',
      marginBottom: '4px',
      fontFamily: 'var(--font-sans)',
    },
  }, text);

  const navItem = (label, path, icon) => React.createElement('button', {
    key: path,
    type: 'button',
    style: navItemStyle(path),
    onClick: () => onNavigate && onNavigate(path),
    onMouseEnter: e => {
      if (!isActive(path)) {
        e.currentTarget.style.background = 'rgba(255,255,255,0.08)';
        e.currentTarget.style.color = 'rgba(255,255,255,0.95)';
      }
    },
    onMouseLeave: e => {
      if (!isActive(path)) {
        e.currentTarget.style.background = 'transparent';
        e.currentTarget.style.color = 'rgba(255,255,255,0.7)';
      }
    },
  },
    React.createElement(NavIcon, { name: icon, size: 20 }),
    label
  );

  const roleBadgeColors = {
    ADMIN: { bg: 'rgba(239,68,68,0.2)', text: '#FCA5A5' },
    MANAGER: { bg: 'rgba(245,158,11,0.2)', text: '#FCD34D' },
    DEVELOPER: { bg: 'rgba(59,130,246,0.2)', text: '#93C5FD' },
    VIEWER: { bg: 'rgba(156,163,175,0.2)', text: '#D1D5DB' },
  };
  const rc = roleBadgeColors[user.role] || roleBadgeColors.DEVELOPER;

  const initials = (user.username || 'U').substring(0, 2).toUpperCase();

  return React.createElement('aside', {
    style: {
      width: '240px',
      height: '100%',
      background: 'var(--bg-sidebar)',
      display: 'flex',
      flexDirection: 'column',
      padding: '16px 12px',
      fontFamily: 'var(--font-sans)',
      overflow: 'hidden',
    },
  },
    /* Logo */
    React.createElement('div', {
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
        padding: '4px 12px',
        marginBottom: '20px',
      },
    },
      React.createElement('div', {
        style: {
          width: '32px', height: '32px',
          borderRadius: '8px',
          background: 'var(--interactive-primary)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: '#fff', fontWeight: 700, fontSize: '14px',
        },
      }, 'L'),
      React.createElement('span', {
        style: { fontSize: '16px', fontWeight: 700, color: '#FFFFFF', letterSpacing: '-0.01em' },
      }, 'Leonis')
    ),

    /* Main nav */
    React.createElement('nav', {
      style: { display: 'flex', flexDirection: 'column', gap: '2px', flex: 1 },
    },
      navItem('Dashboard', '/dashboard', 'dashboard'),
      navItem('Applications', '/applications', 'applications'),
      navItem('Library', '/library', 'library'),

      /* Manage section — hidden if no items visible */
      (canAccess('create-team') || canAccess('manage-idp-users') || canAccess('manage-permissions')) && sectionLabel('Manage'),
      canAccess('create-team') && navItem('Teams', '/teams', 'teams'),
      canAccess('manage-idp-users') && navItem('Developers', '/developers', 'developers'),
      canAccess('manage-permissions') && navItem('Permissions', '/permissions', 'permissions'),

      /* Platform section — hidden if no items visible */
      canAccess('manage-idp-settings') && sectionLabel('Platform'),
      canAccess('manage-idp-settings') && navItem('Settings', '/settings', 'settings'),
    ),

    /* Divider */
    React.createElement('div', {
      style: { height: '1px', background: 'rgba(255,255,255,0.1)', margin: '12px 0' },
    }),

    /* User section */
    React.createElement('div', {
      style: { padding: '0 4px' },
    },
      React.createElement('div', {
        style: { display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' },
      },
        React.createElement('div', {
          style: {
            width: '36px', height: '36px', borderRadius: '50%',
            background: 'rgba(255,255,255,0.15)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: 'rgba(255,255,255,0.8)', fontSize: '13px', fontWeight: 600,
            flexShrink: 0,
          },
        }, initials),
        React.createElement('div', {
          style: { minWidth: 0 },
        },
          React.createElement('div', {
            style: {
              fontSize: '14px', color: '#FFFFFF', fontWeight: 500,
              overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
            },
          }, `@${user.username}`),
          React.createElement('span', {
            style: {
              display: 'inline-block',
              fontSize: '10px', fontWeight: 600,
              padding: '1px 6px',
              borderRadius: 'var(--radius-full)',
              background: rc.bg, color: rc.text,
              textTransform: 'uppercase',
              letterSpacing: '0.04em',
              marginTop: '2px',
            },
          }, user.role)
        )
      ),

      React.createElement('button', {
        type: 'button',
        onClick: onLogout,
        style: {
          display: 'flex', alignItems: 'center', gap: '8px',
          width: '100%', height: '36px',
          padding: '0 8px',
          fontSize: '13px', fontWeight: 500,
          fontFamily: 'var(--font-sans)',
          color: 'rgba(255,255,255,0.5)',
          background: 'none', border: 'none',
          borderRadius: '6px',
          cursor: 'pointer',
          transition: 'color 0.15s, background 0.15s',
          textAlign: 'left',
        },
        onMouseEnter: e => {
          e.currentTarget.style.color = '#FCA5A5';
          e.currentTarget.style.background = 'rgba(239,68,68,0.1)';
        },
        onMouseLeave: e => {
          e.currentTarget.style.color = 'rgba(255,255,255,0.5)';
          e.currentTarget.style.background = 'none';
        },
      },
        React.createElement(NavIcon, { name: 'signout', size: 18 }),
        'Sign Out'
      )
    )
  );
}


/* =========================================================
   Breadcrumb
   ========================================================= */
function Breadcrumb({ segments = [] }) {
  return React.createElement('nav', {
    'aria-label': 'Breadcrumb',
    style: { fontFamily: 'var(--font-sans)' },
  },
    React.createElement('ol', {
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        listStyle: 'none',
        margin: 0, padding: 0,
        flexWrap: 'wrap',
      },
    },
      segments.map((seg, i) => {
        const isLast = i === segments.length - 1;
        const items = [];

        if (i > 0) {
          items.push(React.createElement('li', {
            key: `sep-${i}`,
            'aria-hidden': 'true',
            style: { fontSize: '14px', color: 'var(--text-disabled)', userSelect: 'none' },
          }, '\u203A'));
        }

        const labelStyle = {
          fontSize: '14px',
          fontWeight: 400,
          maxWidth: seg.truncate ? `${seg.truncate}ch` : '160px',
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          whiteSpace: 'nowrap',
          display: 'inline-block',
        };

        if (isLast) {
          items.push(React.createElement('li', {
            key: `seg-${i}`,
            'aria-current': 'page',
            style: { ...labelStyle, color: 'var(--text-primary)', fontWeight: 500 },
          }, seg.label));
        } else {
          items.push(React.createElement('li', { key: `seg-${i}` },
            React.createElement('a', {
              href: seg.path || '#',
              onClick: e => e.preventDefault(),
              style: {
                ...labelStyle,
                color: 'var(--text-muted)',
                textDecoration: 'none',
                cursor: 'pointer',
                transition: 'color 0.15s',
              },
              onMouseEnter: e => {
                e.currentTarget.style.color = 'var(--text-primary)';
                e.currentTarget.style.textDecoration = 'underline';
              },
              onMouseLeave: e => {
                e.currentTarget.style.color = 'var(--text-muted)';
                e.currentTarget.style.textDecoration = 'none';
              },
            }, seg.label)
          ));
        }
        return items;
      }).flat()
    )
  );
}


/* =========================================================
   TopBar (mobile/tablet)
   ========================================================= */
function TopBar({ onMenuClick, username }) {
  const initials = (username || 'U').substring(0, 2).toUpperCase();

  return React.createElement('header', {
    style: {
      height: '56px',
      background: 'var(--bg-sidebar)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 16px',
      fontFamily: 'var(--font-sans)',
    },
  },
    React.createElement('div', {
      style: { display: 'flex', alignItems: 'center', gap: '12px' },
    },
      React.createElement('button', {
        type: 'button',
        'aria-label': 'Open menu',
        onClick: onMenuClick,
        style: {
          width: '40px', height: '40px',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          background: 'none', border: 'none',
          color: 'rgba(255,255,255,0.8)', cursor: 'pointer',
          borderRadius: '6px',
        },
      }, React.createElement(NavIcon, { name: 'menu', size: 22 })),
      React.createElement('span', {
        style: { fontSize: '16px', fontWeight: 700, color: '#FFFFFF' },
      }, 'Leonis')
    ),
    React.createElement('div', {
      style: {
        width: '32px', height: '32px', borderRadius: '50%',
        background: 'rgba(255,255,255,0.15)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        color: 'rgba(255,255,255,0.8)', fontSize: '12px', fontWeight: 600,
      },
    }, initials)
  );
}


/* =========================================================
   Expose globally
   ========================================================= */
Object.assign(window, {
  Sidebar, Breadcrumb, TopBar, NavIcon,
});
