/**
 * Async Feedback System — Leonis IDP
 *
 * NotificationToast, PollingIndicator, UploadProgress,
 * AsyncOperationBanner, usePolling hook.
 *
 * Uses semantic tokens from colors_and_type.css.
 * Reuses StatusBadge color schemes and FormSystem patterns.
 */


/* =========================================================
   Toast Icons (per type)
   ========================================================= */
function ToastIcon({ type }) {
  const size = 20;
  const colors = {
    success: 'var(--status-success-dot)',
    error:   'var(--status-danger-dot)',
    warning: 'var(--status-warning-dot)',
    info:    'var(--status-info-dot)',
  };
  const color = colors[type] || colors.info;

  const paths = {
    success: React.createElement('path', {
      d: 'M6 10l2.5 2.5L14 7', stroke: color, strokeWidth: 1.5,
      strokeLinecap: 'round', strokeLinejoin: 'round', fill: 'none',
    }),
    error: React.createElement('g', null,
      React.createElement('path', { d: 'M10 6.5v4', stroke: color, strokeWidth: 1.5, strokeLinecap: 'round' }),
      React.createElement('circle', { cx: 10, cy: 13.5, r: 0.75, fill: color })
    ),
    warning: React.createElement('g', null,
      React.createElement('path', { d: 'M10 7v3.5', stroke: color, strokeWidth: 1.5, strokeLinecap: 'round' }),
      React.createElement('circle', { cx: 10, cy: 13.5, r: 0.75, fill: color })
    ),
    info: React.createElement('g', null,
      React.createElement('circle', { cx: 10, cy: 6.5, r: 0.75, fill: color }),
      React.createElement('path', { d: 'M10 9v5', stroke: color, strokeWidth: 1.5, strokeLinecap: 'round' })
    ),
  };

  return React.createElement('svg', {
    width: size, height: size, viewBox: '0 0 20 20', fill: 'none',
    style: { flexShrink: 0, marginTop: '1px' },
  },
    React.createElement('circle', {
      cx: 10, cy: 10, r: 9, stroke: color, strokeWidth: 1.5, fill: 'none',
    }),
    paths[type]
  );
}


/* =========================================================
   NotificationToast
   ========================================================= */
function NotificationToast({ toast, onDismiss }) {
  const borderColors = {
    success: 'var(--status-success-dot)',
    error:   'var(--status-danger-dot)',
    warning: 'var(--status-warning-dot)',
    info:    'var(--status-info-dot)',
  };

  return React.createElement('div', {
    role: 'alert',
    className: 'leonis-toast',
    style: {
      width: '360px',
      background: 'var(--bg-surface)',
      borderRadius: 'var(--radius-md)',
      boxShadow: 'var(--shadow-lg)',
      padding: '12px 16px',
      borderLeft: `4px solid ${borderColors[toast.type] || borderColors.info}`,
      display: 'flex',
      gap: '12px',
      fontFamily: 'var(--font-sans)',
      animation: 'toastSlideIn 200ms ease',
      border: '1px solid var(--border-default)',
      borderLeftWidth: '4px',
      borderLeftColor: borderColors[toast.type] || borderColors.info,
    },
  },
    React.createElement(ToastIcon, { type: toast.type }),
    React.createElement('div', { style: { flex: 1, minWidth: 0 } },
      React.createElement('div', {
        style: {
          fontSize: '14px',
          fontWeight: 600,
          color: 'var(--text-primary)',
          lineHeight: 1.4,
        },
      }, toast.title),
      toast.message && React.createElement('div', {
        style: {
          fontSize: '13px',
          color: 'var(--text-secondary)',
          marginTop: '2px',
          lineHeight: 1.4,
        },
      }, toast.message)
    ),
    React.createElement('button', {
      type: 'button',
      'aria-label': 'Dismiss notification',
      onClick: () => onDismiss && onDismiss(toast.id),
      style: {
        background: 'none',
        border: 'none',
        cursor: 'pointer',
        color: 'var(--text-muted)',
        fontSize: '16px',
        padding: '0',
        lineHeight: 1,
        flexShrink: 0,
        alignSelf: 'flex-start',
        marginTop: '1px',
        transition: 'color 0.15s',
      },
      onMouseEnter: e => { e.currentTarget.style.color = 'var(--text-primary)'; },
      onMouseLeave: e => { e.currentTarget.style.color = 'var(--text-muted)'; },
    }, '\u00D7')
  );
}


/* =========================================================
   NotificationStack (container for toasts)
   ========================================================= */
function NotificationStack({ toasts = [], onDismiss }) {
  return React.createElement('div', {
    'aria-live': 'polite',
    style: {
      position: 'fixed',
      top: '16px',
      right: '16px',
      zIndex: 600,
      display: 'flex',
      flexDirection: 'column',
      gap: '8px',
      maxWidth: '100vw',
    },
  },
    toasts.slice(0, 3).map(t =>
      React.createElement(NotificationToast, {
        key: t.id,
        toast: t,
        onDismiss,
      })
    )
  );
}


/* =========================================================
   PollingIndicator
   ========================================================= */
function PollingIndicator({ active, lastUpdated, onRefresh }) {
  const spinnerStyle = {
    display: 'inline-block',
    width: '14px',
    height: '14px',
    border: '2px solid var(--border-default)',
    borderTopColor: 'var(--status-info-dot)',
    borderRadius: '50%',
    animation: active ? 'spin 0.8s linear infinite' : 'none',
    flexShrink: 0,
  };

  const formatTime = (date) => {
    if (!date) return '';
    const diff = Math.floor((Date.now() - date.getTime()) / 1000);
    if (diff < 10) return 'just now';
    if (diff < 60) return `${diff}s ago`;
    if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
    return `${Math.floor(diff / 3600)}h ago`;
  };

  return React.createElement('div', {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '8px',
      fontFamily: 'var(--font-sans)',
      fontSize: '12px',
      color: 'var(--text-muted)',
    },
  },
    React.createElement('span', { style: spinnerStyle }),
    React.createElement('span', null,
      active ? 'Checking status...' : `Updated ${formatTime(lastUpdated)}`
    ),
    React.createElement('button', {
      type: 'button',
      onClick: onRefresh,
      style: {
        background: 'none',
        border: 'none',
        cursor: 'pointer',
        fontSize: '12px',
        color: 'var(--text-link)',
        fontFamily: 'var(--font-sans)',
        padding: 0,
        textDecoration: 'none',
        transition: 'color 0.15s',
      },
      onMouseEnter: e => { e.currentTarget.style.color = 'var(--text-link-hover)'; },
      onMouseLeave: e => { e.currentTarget.style.color = 'var(--text-link)'; },
    }, 'Refresh')
  );
}


/* =========================================================
   UploadProgress
   ========================================================= */
function UploadProgress({ progress = 0, phase = 'uploading', fileName, error }) {
  const phaseLabels = {
    uploading: 'Uploading',
    publishing: 'Publishing',
    done: 'Complete',
    error: 'Error',
  };

  const barColor = phase === 'error'
    ? 'var(--status-danger-dot)'
    : phase === 'done'
      ? 'var(--status-success-dot)'
      : 'var(--status-info-dot)';

  const textColor = phase === 'error'
    ? 'var(--status-danger-text)'
    : 'var(--text-secondary)';

  return React.createElement('div', {
    style: {
      fontFamily: 'var(--font-sans)',
      fontSize: '13px',
      display: 'flex',
      flexDirection: 'column',
      gap: '8px',
    },
  },
    /* Label */
    React.createElement('div', {
      style: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        color: textColor,
      },
    },
      React.createElement('span', null,
        `${phaseLabels[phase] || phase}${fileName ? ` ${fileName}` : ''}${phase !== 'done' && phase !== 'error' ? '...' : ''}`
      ),
      phase !== 'error' && React.createElement('span', {
        style: { fontWeight: 600, fontFamily: 'var(--font-mono)', fontSize: '12px' },
      }, `${Math.round(progress)}%`)
    ),

    /* Bar */
    React.createElement('div', {
      style: {
        height: '6px',
        borderRadius: '3px',
        background: 'var(--bg-surface-subtle)',
        overflow: 'hidden',
        border: '1px solid var(--border-subtle)',
      },
    },
      React.createElement('div', {
        role: 'progressbar',
        'aria-valuenow': progress,
        'aria-valuemin': 0,
        'aria-valuemax': 100,
        style: {
          height: '100%',
          width: `${Math.min(100, Math.max(0, progress))}%`,
          background: barColor,
          borderRadius: '3px',
          transition: 'width 0.3s ease',
        },
      })
    ),

    /* Error message */
    error && React.createElement('span', {
      role: 'alert',
      style: { fontSize: '12px', color: 'var(--status-danger-text)' },
    }, error)
  );
}


/* =========================================================
   AsyncOperationBanner
   ========================================================= */
function AsyncOperationBanner({ message, type = 'info' }) {
  const schemes = {
    info: {
      bg: 'var(--status-info-bg)',
      border: 'var(--status-info-border)',
      left: 'var(--status-info-dot)',
      text: 'var(--status-info-text)',
      icon: React.createElement('g', null,
        React.createElement('circle', { cx: 10, cy: 5.5, r: 0.75, fill: 'currentColor' }),
        React.createElement('path', { d: 'M10 8.5v6', stroke: 'currentColor', strokeWidth: 1.5, strokeLinecap: 'round' })
      ),
    },
    warning: {
      bg: 'var(--status-warning-bg)',
      border: 'var(--status-warning-border)',
      left: 'var(--status-warning-dot)',
      text: 'var(--status-warning-text)',
      icon: React.createElement('g', null,
        React.createElement('path', { d: 'M10 6v4', stroke: 'currentColor', strokeWidth: 1.5, strokeLinecap: 'round' }),
        React.createElement('circle', { cx: 10, cy: 13.5, r: 0.75, fill: 'currentColor' })
      ),
    },
  };

  const s = schemes[type] || schemes.info;

  return React.createElement('div', {
    role: 'status',
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
      padding: '12px 16px',
      background: s.bg,
      border: `1px solid ${s.border}`,
      borderLeft: `4px solid ${s.left}`,
      borderRadius: 'var(--radius-md)',
      fontFamily: 'var(--font-sans)',
      fontSize: '14px',
      color: s.text,
      lineHeight: 1.5,
    },
  },
    React.createElement('svg', {
      width: 20, height: 20, viewBox: '0 0 20 20', fill: 'none',
      style: { flexShrink: 0, color: s.left },
    },
      React.createElement('circle', { cx: 10, cy: 10, r: 9, stroke: 'currentColor', strokeWidth: 1.5 }),
      s.icon
    ),
    message
  );
}


/* =========================================================
   usePolling hook
   ========================================================= */
function usePolling({ fetchFn, interval = 10000, stopCondition }) {
  const [data, setData] = React.useState(null);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState(null);
  const timerRef = React.useRef(null);
  const mountedRef = React.useRef(true);

  const doFetch = React.useCallback(async () => {
    try {
      setLoading(true);
      const result = await fetchFn();
      if (!mountedRef.current) return;
      setData(result);
      setError(null);
      if (stopCondition && stopCondition(result)) {
        clearInterval(timerRef.current);
      }
    } catch (err) {
      if (mountedRef.current) setError(err);
    } finally {
      if (mountedRef.current) setLoading(false);
    }
  }, [fetchFn, stopCondition]);

  React.useEffect(() => {
    mountedRef.current = true;
    doFetch();
    timerRef.current = setInterval(doFetch, interval);
    return () => {
      mountedRef.current = false;
      clearInterval(timerRef.current);
    };
  }, [interval]);

  return { data, loading, error, refresh: doFetch };
}


/* =========================================================
   Expose globally
   ========================================================= */
Object.assign(window, {
  NotificationToast, NotificationStack, ToastIcon,
  PollingIndicator, UploadProgress,
  AsyncOperationBanner, usePolling,
});
