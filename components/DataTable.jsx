/**
 * DataTable — Leonis IDP
 *
 * Primary list component for all entities.
 * States: loading (skeleton), error, empty, populated.
 * Uses semantic <table> with accessibility.
 *
 * Usage:
 *   <DataTable
 *     caption="Applications list"
 *     columns={[
 *       { key: 'name', header: 'Name', render: row => row.name },
 *       { key: 'status', header: 'Status', render: row => <StatusBadge status={row.status} size="sm" /> },
 *     ]}
 *     rows={data}
 *     onRowClick={row => navigate(row.id)}
 *   />
 */

/* =========================================================
   ThreeDotMenu (actions column helper)
   ========================================================= */
function ThreeDotMenu({ items = [] }) {
  const [open, setOpen] = React.useState(false);
  const ref = React.useRef(null);

  React.useEffect(() => {
    const handler = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const btnStyle = {
    width: '32px',
    height: '32px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'none',
    border: '1px solid transparent',
    borderRadius: 'var(--radius-sm)',
    cursor: 'pointer',
    color: 'var(--text-muted)',
    transition: 'color 0.15s, background 0.15s, border-color 0.15s',
  };

  return React.createElement('div', {
    ref,
    style: { position: 'relative', display: 'inline-flex' },
  },
    React.createElement('button', {
      type: 'button',
      'aria-label': 'Row actions',
      'aria-haspopup': 'menu',
      'aria-expanded': open,
      style: btnStyle,
      onClick: (e) => { e.stopPropagation(); setOpen(!open); },
      onMouseEnter: e => {
        e.currentTarget.style.color = 'var(--text-primary)';
        e.currentTarget.style.background = 'var(--bg-surface-subtle)';
        e.currentTarget.style.borderColor = 'var(--border-default)';
      },
      onMouseLeave: e => {
        e.currentTarget.style.color = 'var(--text-muted)';
        e.currentTarget.style.background = 'none';
        e.currentTarget.style.borderColor = 'transparent';
      },
    },
      React.createElement('svg', {
        width: 16, height: 16, viewBox: '0 0 16 16', fill: 'currentColor',
      },
        React.createElement('circle', { cx: 8, cy: 3, r: 1.5 }),
        React.createElement('circle', { cx: 8, cy: 8, r: 1.5 }),
        React.createElement('circle', { cx: 8, cy: 13, r: 1.5 })
      )
    ),
    open && React.createElement('div', {
      role: 'menu',
      style: {
        position: 'absolute',
        top: '100%',
        right: 0,
        marginTop: '4px',
        background: 'var(--bg-surface-overlay)',
        border: '1px solid var(--border-default)',
        borderRadius: 'var(--radius-md)',
        boxShadow: 'var(--shadow-lg)',
        minWidth: '160px',
        padding: '4px 0',
        zIndex: 300,
      },
    },
      items.map((item, i) =>
        item.separator
          ? React.createElement('div', {
              key: `sep-${i}`,
              style: { height: '1px', background: 'var(--border-subtle)', margin: '4px 0' },
            })
          : React.createElement('button', {
              key: item.label,
              role: 'menuitem',
              type: 'button',
              style: {
                display: 'block',
                width: '100%',
                padding: '8px 12px',
                fontSize: '14px',
                fontFamily: 'var(--font-sans)',
                textAlign: 'left',
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                color: item.danger ? 'var(--status-danger-text)' : 'var(--text-secondary)',
                transition: 'background 0.1s',
              },
              onClick: (e) => { e.stopPropagation(); item.onClick && item.onClick(); setOpen(false); },
              onMouseEnter: e => { e.currentTarget.style.background = 'var(--bg-surface-subtle)'; },
              onMouseLeave: e => { e.currentTarget.style.background = 'none'; },
            }, item.label)
      )
    )
  );
}


/* =========================================================
   DataTable
   ========================================================= */
function DataTable({
  columns = [],
  rows = [],
  loading = false,
  error,
  emptyState,
  onRowClick,
  caption,
  skeletonRowCount = 5,
}) {
  const containerStyle = {
    background: 'var(--bg-surface)',
    border: '1px solid var(--border-default)',
    borderRadius: 'var(--radius-md)',
    overflow: 'auto',
    fontFamily: 'var(--font-sans)',
  };

  const tableStyle = {
    width: '100%',
    borderCollapse: 'collapse',
    tableLayout: 'auto',
  };

  const thStyle = {
    background: 'var(--bg-surface-subtle)',
    fontSize: '12px',
    fontWeight: 600,
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
    color: 'var(--text-muted)',
    height: '44px',
    padding: '0 16px',
    textAlign: 'left',
    borderBottom: '1px solid var(--border-default)',
    whiteSpace: 'nowrap',
  };

  const tdStyle = {
    padding: '0 16px',
    fontSize: '14px',
    color: 'var(--text-primary)',
    height: '52px',
    verticalAlign: 'middle',
  };

  /* Header row (always rendered) */
  const thead = React.createElement('thead', null,
    React.createElement('tr', null,
      columns.map(col =>
        React.createElement('th', {
          key: col.key,
          scope: 'col',
          style: { ...thStyle, width: col.width || 'auto' },
        }, col.header)
      )
    )
  );

  /* Loading skeleton */
  if (loading) {
    const skeletonRows = Array.from({ length: skeletonRowCount }, (_, ri) =>
      React.createElement('tr', { key: `skel-${ri}` },
        columns.map((col, ci) =>
          React.createElement('td', {
            key: `skel-${ri}-${ci}`,
            style: tdStyle,
          },
            React.createElement('div', {
              className: 'skeleton-bar',
              style: {
                height: '14px',
                width: ci === 0 ? '60%' : ci === columns.length - 1 ? '24px' : '40%',
                borderRadius: '4px',
              },
            })
          )
        )
      )
    );

    return React.createElement('div', { style: containerStyle, 'aria-busy': 'true' },
      React.createElement('table', { style: tableStyle },
        caption && React.createElement('caption', {
          style: { position: 'absolute', width: '1px', height: '1px', overflow: 'hidden', clip: 'rect(0,0,0,0)' },
        }, caption),
        thead,
        React.createElement('tbody', null, skeletonRows)
      )
    );
  }

  /* Error state */
  if (error) {
    return React.createElement('div', { style: containerStyle },
      React.createElement('table', { style: tableStyle },
        caption && React.createElement('caption', {
          style: { position: 'absolute', width: '1px', height: '1px', overflow: 'hidden', clip: 'rect(0,0,0,0)' },
        }, caption),
        thead
      ),
      React.createElement('div', {
        style: {
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '48px 24px',
          gap: '12px',
        },
      },
        React.createElement('svg', {
          width: 32, height: 32, viewBox: '0 0 32 32', fill: 'none',
        },
          React.createElement('circle', {
            cx: 16, cy: 16, r: 14, stroke: 'var(--status-warning-dot)',
            strokeWidth: 2, fill: 'var(--status-warning-bg)',
          }),
          React.createElement('path', {
            d: 'M16 10v8M16 21v1', stroke: 'var(--status-warning-dot)',
            strokeWidth: 2, strokeLinecap: 'round',
          })
        ),
        React.createElement('span', {
          style: { fontSize: '14px', color: 'var(--text-secondary)', textAlign: 'center' },
        }, error),
        React.createElement('button', {
          type: 'button',
          style: {
            height: '36px',
            padding: '0 16px',
            fontSize: '14px',
            fontWeight: 600,
            fontFamily: 'var(--font-sans)',
            borderRadius: 'var(--radius-md)',
            border: '1px solid var(--interactive-secondary-border)',
            background: 'var(--interactive-secondary-bg)',
            color: 'var(--interactive-secondary-text)',
            cursor: 'pointer',
          },
        }, 'Try again')
      )
    );
  }

  /* Empty state */
  if (rows.length === 0 && emptyState) {
    return React.createElement('div', { style: containerStyle },
      React.createElement('table', { style: tableStyle },
        caption && React.createElement('caption', {
          style: { position: 'absolute', width: '1px', height: '1px', overflow: 'hidden', clip: 'rect(0,0,0,0)' },
        }, caption),
        thead
      ),
      React.createElement('div', {
        role: 'status',
        style: {
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '48px 24px',
          gap: '8px',
        },
      },
        React.createElement('svg', {
          width: 40, height: 40, viewBox: '0 0 40 40', fill: 'none',
        },
          React.createElement('rect', {
            x: 4, y: 8, width: 32, height: 24, rx: 4,
            stroke: 'var(--text-disabled)', strokeWidth: 1.5, fill: 'none',
          }),
          React.createElement('path', {
            d: 'M4 16h32', stroke: 'var(--text-disabled)', strokeWidth: 1.5,
          }),
          React.createElement('path', {
            d: 'M12 24h16', stroke: 'var(--text-disabled)', strokeWidth: 1.5, strokeLinecap: 'round',
          })
        ),
        React.createElement('span', {
          style: { fontSize: '15px', fontWeight: 600, color: 'var(--text-primary)' },
        }, emptyState.title),
        emptyState.description && React.createElement('span', {
          style: { fontSize: '14px', color: 'var(--text-muted)', textAlign: 'center', maxWidth: '320px' },
        }, emptyState.description),
        emptyState.action && emptyState.action.visible && React.createElement('button', {
          type: 'button',
          onClick: emptyState.action.onClick,
          style: {
            marginTop: '8px',
            height: '36px',
            padding: '0 16px',
            fontSize: '14px',
            fontWeight: 600,
            fontFamily: 'var(--font-sans)',
            borderRadius: 'var(--radius-md)',
            border: 'none',
            background: 'var(--interactive-primary)',
            color: 'var(--text-inverse)',
            cursor: 'pointer',
          },
        }, emptyState.action.label)
      )
    );
  }

  /* Populated */
  const tbody = React.createElement('tbody', null,
    rows.map((row, ri) =>
      React.createElement('tr', {
        key: row.id || ri,
        className: 'data-table-row',
        style: {
          borderBottom: ri < rows.length - 1 ? '1px solid var(--border-default)' : 'none',
          cursor: onRowClick ? 'pointer' : 'default',
          transition: 'background-color 100ms ease',
        },
        onClick: () => onRowClick && onRowClick(row),
        onMouseEnter: e => { e.currentTarget.style.background = 'var(--bg-surface-subtle)'; },
        onMouseLeave: e => { e.currentTarget.style.background = 'transparent'; },
      },
        columns.map(col =>
          React.createElement('td', {
            key: col.key,
            style: { ...tdStyle, width: col.width || 'auto' },
          }, col.render(row))
        )
      )
    )
  );

  return React.createElement('div', { style: containerStyle },
    React.createElement('table', { style: tableStyle },
      caption && React.createElement('caption', {
        style: { position: 'absolute', width: '1px', height: '1px', overflow: 'hidden', clip: 'rect(0,0,0,0)' },
      }, caption),
      thead,
      tbody
    )
  );
}

/* =========================================================
   Expose globally
   ========================================================= */
Object.assign(window, { DataTable, ThreeDotMenu });
