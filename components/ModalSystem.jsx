/**
 * Modal System — Leonis IDP
 * 
 * Three modal variants:
 *   - ConfirmModal: destructive action confirmations
 *   - TypeToConfirmModal: irreversible actions requiring typed phrase
 *   - FormModal: forms rendered within a modal
 * 
 * Uses FormSystem components (TextInput, SubmitButton, FormErrorBanner).
 * Uses semantic tokens from colors_and_type.css.
 */

const MODAL_SIZES = {
  sm: '480px',
  md: '640px',
  lg: '800px',
};

/* =========================================================
   GhostCloseButton (internal)
   ========================================================= */
function GhostCloseButton({ onClick }) {
  const [hovered, setHovered] = React.useState(false);

  return React.createElement('button', {
    type: 'button',
    'aria-label': 'Close modal',
    onClick,
    onMouseEnter: () => setHovered(true),
    onMouseLeave: () => setHovered(false),
    style: {
      width: '32px',
      height: '32px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'none',
      border: 'none',
      borderRadius: 'var(--radius-sm)',
      cursor: 'pointer',
      color: hovered ? 'var(--text-primary)' : 'var(--text-muted)',
      transition: 'color 0.15s, background 0.15s',
      flexShrink: 0,
    },
  },
    React.createElement('svg', {
      width: 18, height: 18, viewBox: '0 0 18 18', fill: 'none',
    },
      React.createElement('path', {
        d: 'M4.5 4.5L13.5 13.5M13.5 4.5L4.5 13.5',
        stroke: 'currentColor',
        strokeWidth: 1.5,
        strokeLinecap: 'round',
      })
    )
  );
}


/* =========================================================
   SecondaryButton (Cancel)
   ========================================================= */
function SecondaryButton({ label = 'Cancel', onClick, disabled }) {
  const [hovered, setHovered] = React.useState(false);

  return React.createElement('button', {
    type: 'button',
    onClick,
    disabled,
    onMouseEnter: () => setHovered(true),
    onMouseLeave: () => setHovered(false),
    style: {
      height: '40px',
      padding: '0 16px',
      fontSize: '14px',
      fontWeight: 600,
      fontFamily: 'var(--font-sans)',
      borderRadius: 'var(--radius-md)',
      border: '1px solid var(--interactive-secondary-border)',
      background: hovered ? 'var(--interactive-secondary-hover)' : 'var(--interactive-secondary-bg)',
      color: 'var(--interactive-secondary-text)',
      cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? 0.4 : 1,
      transition: 'background 0.15s',
    },
  }, label);
}


/* =========================================================
   ModalOverlay + Dialog (base shell)
   ========================================================= */
function ModalShell({ open, size = 'sm', onClose, preventOverlayClose, children }) {
  if (!open) return null;

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget && !preventOverlayClose && onClose) {
      onClose();
    }
  };

  return React.createElement('div', {
    className: 'modal-overlay',
    onClick: handleOverlayClick,
    style: {
      position: 'fixed',
      inset: 0,
      background: 'var(--overlay-bg)',
      zIndex: 400,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      animation: 'modalFadeIn 150ms ease',
    },
  },
    React.createElement('div', {
      role: 'dialog',
      'aria-modal': 'true',
      'aria-labelledby': 'modal-title',
      className: 'modal-dialog',
      style: {
        position: 'relative',
        background: 'var(--bg-surface)',
        borderRadius: 'var(--radius-lg)',
        boxShadow: 'var(--shadow-xl)',
        width: `min(${MODAL_SIZES[size] || MODAL_SIZES.sm}, calc(100vw - 32px))`,
        maxHeight: 'calc(100vh - 64px)',
        overflowY: 'auto',
        padding: '24px',
        zIndex: 500,
        animation: 'modalSlideUp 150ms ease',
      },
    }, children)
  );
}


/* =========================================================
   ModalHeader
   ========================================================= */
function ModalHeader({ title, onClose }) {
  return React.createElement('div', {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingBottom: '16px',
      marginBottom: '20px',
      borderBottom: '1px solid var(--border-default)',
    },
  },
    React.createElement('h2', {
      id: 'modal-title',
      style: {
        fontSize: '18px',
        fontWeight: 600,
        fontFamily: 'var(--font-sans)',
        color: 'var(--text-primary)',
        margin: 0,
        lineHeight: 1.3,
      },
    }, title),
    onClose && React.createElement(GhostCloseButton, { onClick: onClose })
  );
}


/* =========================================================
   ModalFooter
   ========================================================= */
function ModalFooter({ children }) {
  return React.createElement('div', {
    style: {
      display: 'flex',
      justifyContent: 'flex-end',
      alignItems: 'center',
      gap: '8px',
      paddingTop: '16px',
      marginTop: '20px',
      borderTop: '1px solid var(--border-default)',
    },
  }, children);
}


/* =========================================================
   ConfirmModal
   ========================================================= */
function ConfirmModal({
  open, title, body, confirmLabel,
  cancelLabel = 'Cancel', variant = 'danger',
  loading, error, onConfirm, onClose,
  preventOverlayClose,
}) {
  return React.createElement(ModalShell, {
    open, size: 'sm', onClose, preventOverlayClose,
  },
    React.createElement(ModalHeader, { title, onClose }),

    /* Body */
    React.createElement('div', {
      style: {
        fontSize: '14px',
        lineHeight: '1.5',
        color: 'var(--text-secondary)',
        fontFamily: 'var(--font-sans)',
      },
    }, body),

    /* Error Banner */
    error && React.createElement('div', { style: { marginTop: '16px' } },
      React.createElement(FormErrorBanner, { message: error })
    ),

    /* Footer */
    React.createElement(ModalFooter, null,
      React.createElement(SecondaryButton, {
        label: cancelLabel,
        onClick: onClose,
        disabled: loading,
      }),
      React.createElement(SubmitButton, {
        label: confirmLabel,
        variant,
        loading,
        onClick: onConfirm,
      })
    )
  );
}


/* =========================================================
   TypeToConfirmModal
   ========================================================= */
function TypeToConfirmModal({
  open, title, body, confirmLabel,
  cancelLabel = 'Cancel', confirmPhrase = 'DESTROY',
  loading, error, onConfirm, onClose,
}) {
  const [typed, setTyped] = React.useState('');
  const canConfirm = typed === confirmPhrase;

  React.useEffect(() => {
    if (!open) setTyped('');
  }, [open]);

  return React.createElement(ModalShell, {
    open, size: 'sm', onClose, preventOverlayClose: true,
  },
    React.createElement(ModalHeader, { title, onClose }),

    /* Body */
    React.createElement('div', {
      style: {
        fontSize: '14px',
        lineHeight: '1.5',
        color: 'var(--text-secondary)',
        fontFamily: 'var(--font-sans)',
      },
    }, body),

    /* Type-to-confirm input */
    React.createElement('div', { style: { marginTop: '16px' } },
      React.createElement(TextInput, {
        name: 'confirm-phrase',
        label: React.createElement('span', null,
          'Type ',
          React.createElement('code', {
            style: {
              fontFamily: 'var(--font-mono)',
              fontSize: '13px',
              background: 'var(--bg-code)',
              border: '1px solid var(--border-code)',
              borderRadius: 'var(--radius-sm)',
              padding: '1px 6px',
              color: 'var(--text-code)',
            },
          }, confirmPhrase),
          ' to confirm'
        ),
        value: typed,
        onChange: setTyped,
        placeholder: confirmPhrase,
        monospace: true,
        required: true,
      })
    ),

    /* Error Banner */
    error && React.createElement('div', { style: { marginTop: '16px' } },
      React.createElement(FormErrorBanner, { message: error })
    ),

    /* Footer */
    React.createElement(ModalFooter, null,
      React.createElement(SecondaryButton, {
        label: cancelLabel,
        onClick: onClose,
        disabled: loading,
      }),
      React.createElement(SubmitButton, {
        label: confirmLabel,
        variant: 'danger',
        loading,
        disabled: !canConfirm,
        onClick: onConfirm,
      })
    )
  );
}


/* =========================================================
   FormModal
   ========================================================= */
function FormModal({
  open, title, size = 'md', onClose, children,
  submitLabel, onSubmit, loading, error,
  cancelLabel = 'Cancel',
}) {
  return React.createElement(ModalShell, {
    open, size, onClose,
  },
    React.createElement(ModalHeader, { title, onClose }),

    /* Form content */
    React.createElement('div', null, children),

    /* Error Banner */
    error && React.createElement('div', { style: { marginTop: '16px' } },
      React.createElement(FormErrorBanner, { message: error })
    ),

    /* Footer (only if submit handler provided) */
    onSubmit && React.createElement(ModalFooter, null,
      React.createElement(SecondaryButton, {
        label: cancelLabel,
        onClick: onClose,
        disabled: loading,
      }),
      React.createElement(SubmitButton, {
        label: submitLabel || 'Submit',
        loading,
        onClick: onSubmit,
      })
    )
  );
}


/* =========================================================
   Expose all globally
   ========================================================= */
Object.assign(window, {
  ModalShell, ModalHeader, ModalFooter,
  GhostCloseButton, SecondaryButton,
  ConfirmModal, TypeToConfirmModal, FormModal,
});
