/**
 * StatusBadge — Leonis IDP
 * 
 * The single canonical component for displaying entity status.
 * All status values across all entity types render through this component.
 * 
 * Usage:
 *   <StatusBadge status="ACTIVE" />
 *   <StatusBadge status="PROVISIONING" size="sm" />
 *   <StatusBadge status="FAILED" size="sm" />
 */

const STATUS_CONFIG = {
  // Success family
  ACTIVE:       { label: 'Active',       scheme: 'success', pulse: false },
  SUCCESS:      { label: 'Succeeded',    scheme: 'success', pulse: false },
  READY:        { label: 'Ready',        scheme: 'success', pulse: false },
  STABLE:       { label: 'Stable',       scheme: 'success', pulse: false },

  // Info family (in-progress)
  RUNNING:      { label: 'Running',      scheme: 'info',    pulse: true },
  BUILDING:     { label: 'Building',     scheme: 'info',    pulse: true },
  PROVISIONING: { label: 'Provisioning', scheme: 'info',    pulse: true },

  // Warning family
  BETA:         { label: 'Beta',         scheme: 'warning', pulse: false },
  MAINTAINED:   { label: 'Maintained',   scheme: 'warning', pulse: false },
  DEGRADED:     { label: 'Degraded',     scheme: 'warning', pulse: true },

  // Danger family
  FAILED:       { label: 'Failed',       scheme: 'danger',  pulse: false },
  DEPRECATED:   { label: 'Deprecated',   scheme: 'danger',  pulse: false },
  DESTROYED:    { label: 'Destroyed',    scheme: 'danger',  pulse: false },
  DESTROYING:   { label: 'Destroying',   scheme: 'danger',  pulse: true },

  // Neutral family
  INACTIVE:     { label: 'Inactive',     scheme: 'neutral', pulse: false },
  PENDING:      { label: 'Pending',      scheme: 'neutral', pulse: false },
  DETACHED:     { label: 'Detached',     scheme: 'neutral', pulse: false },
  ARCHIVED:     { label: 'Archived',     scheme: 'neutral', pulse: false },
  ROLLED_BACK:  { label: 'Rolled Back',  scheme: 'neutral', pulse: false },
};

function StatusBadge({ status, size = 'md' }) {
  const config = STATUS_CONFIG[status];

  if (!config) {
    return React.createElement('span', {
      className: 'leonis-badge leonis-badge--neutral leonis-badge--md',
      role: 'status',
      'aria-label': `Status: ${status}`,
    }, React.createElement('span', {
      className: 'leonis-badge__dot',
      'aria-hidden': 'true',
    }), status);
  }

  const { label, scheme, pulse } = config;
  const sizeClass = `leonis-badge--${size}`;
  const schemeClass = `leonis-badge--${scheme}`;

  return React.createElement('span', {
    className: `leonis-badge ${schemeClass} ${sizeClass}`,
    role: 'status',
    'aria-label': `Status: ${label}`,
  },
    React.createElement('span', {
      className: `leonis-badge__dot${pulse ? ' leonis-badge__dot--pulse' : ''}`,
      'aria-hidden': 'true',
    }),
    label
  );
}

// Expose globally
window.StatusBadge = StatusBadge;
