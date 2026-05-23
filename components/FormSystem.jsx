/**
 * Form System — Leonis IDP
 * 
 * All form field components: TextInput, Textarea, SelectDropdown,
 * SearchableSelect, RadioGroup, SegmentedControl, FileDropzone,
 * SubmitButton, FormErrorBanner.
 * 
 * Uses semantic tokens from colors_and_type.css.
 */

/* =========================================================
   Shared form styles
   ========================================================= */
const formStyles = {
  field: {
    display: 'flex',
    flexDirection: 'column',
  },
  label: {
    display: 'block',
    fontSize: '14px',
    fontWeight: 500,
    color: 'var(--text-primary)',
    marginBottom: '6px',
    fontFamily: 'var(--font-sans)',
  },
  requiredStar: {
    color: 'var(--status-danger-dot)',
    marginLeft: '2px',
  },
  helper: {
    fontSize: '12px',
    color: 'var(--text-muted)',
    marginTop: '6px',
    fontFamily: 'var(--font-sans)',
  },
  error: {
    fontSize: '12px',
    color: 'var(--status-danger-text)',
    marginTop: '6px',
    fontFamily: 'var(--font-sans)',
  },
  inputBase: {
    height: '40px',
    padding: '8px 12px',
    border: '1px solid var(--input-border)',
    borderRadius: 'var(--radius-md)',
    fontSize: '14px',
    fontFamily: 'var(--font-sans)',
    background: 'var(--input-bg)',
    color: 'var(--input-text)',
    outline: 'none',
    transition: 'border-color 0.15s, box-shadow 0.15s',
    width: '100%',
    boxSizing: 'border-box',
  },
};


/* =========================================================
   FormLabel (internal helper)
   ========================================================= */
function FormLabel({ label, required, htmlFor }) {
  if (!label) return null;
  return React.createElement('label', {
    style: formStyles.label,
    htmlFor,
  },
    label,
    required && React.createElement('span', {
      'aria-hidden': 'true',
      style: formStyles.requiredStar,
    }, ' *')
  );
}


/* =========================================================
   FormMessage (internal helper)
   ========================================================= */
function FormMessage({ error, helperText }) {
  if (error) {
    return React.createElement('span', {
      role: 'alert',
      style: formStyles.error,
    }, error);
  }
  if (helperText) {
    return React.createElement('span', {
      style: formStyles.helper,
    }, helperText);
  }
  return null;
}


/* =========================================================
   TextInput
   ========================================================= */
function TextInput({
  name, label, value = '', onChange, onBlur,
  placeholder, helperText, error, required,
  disabled, maxLength, showCount, monospace, prefix,
}) {
  const id = `field-${name}`;
  const hasError = !!error;

  const inputStyle = {
    ...formStyles.inputBase,
    fontFamily: monospace ? 'var(--font-mono)' : 'var(--font-sans)',
    borderColor: hasError ? 'var(--input-border-error)' : 'var(--input-border)',
    boxShadow: hasError ? '0 0 0 3px color-mix(in srgb, var(--border-danger) 20%, transparent)' : 'none',
    background: disabled ? 'var(--input-disabled-bg)' : 'var(--input-bg)',
    color: 'var(--input-text)',
    cursor: disabled ? 'not-allowed' : undefined,
    paddingLeft: prefix ? undefined : '12px',
  };

  const handleFocus = (e) => {
    if (!hasError) {
      e.target.style.borderColor = 'var(--input-border-focus)';
      e.target.style.boxShadow = '0 0 0 3px color-mix(in srgb, var(--border-focus) 20%, transparent)';
    }
  };
  const handleBlurInternal = (e) => {
    if (!hasError) {
      e.target.style.borderColor = 'var(--input-border)';
      e.target.style.boxShadow = 'none';
    }
    onBlur && onBlur();
  };

  const input = React.createElement('input', {
    id, name, type: 'text',
    value, placeholder,
    disabled, maxLength,
    'aria-required': required || undefined,
    'aria-invalid': hasError || undefined,
    'aria-describedby': hasError ? `${id}-error` : helperText ? `${id}-helper` : undefined,
    style: inputStyle,
    onChange: e => onChange && onChange(e.target.value),
    onFocus: handleFocus,
    onBlur: handleBlurInternal,
  });

  const wrapperStyle = prefix ? {
    display: 'flex',
    alignItems: 'center',
    border: `1px solid ${hasError ? 'var(--input-border-error)' : 'var(--input-border)'}`,
    borderRadius: 'var(--radius-md)',
    background: disabled ? 'var(--input-disabled-bg)' : 'var(--input-bg)',
    overflow: 'hidden',
    transition: 'border-color 0.15s, box-shadow 0.15s',
  } : null;

  const prefixEl = prefix ? React.createElement('span', {
    style: {
      padding: '8px 0 8px 12px',
      fontSize: '14px',
      color: 'var(--text-muted)',
      fontFamily: monospace ? 'var(--font-mono)' : 'var(--font-sans)',
      whiteSpace: 'nowrap',
      userSelect: 'none',
    },
  }, prefix) : null;

  const countEl = showCount && maxLength ? React.createElement('span', {
    style: {
      ...formStyles.helper,
      textAlign: 'right',
    },
  }, `${(value || '').length}/${maxLength}`) : null;

  const inputEl = prefix
    ? React.createElement('div', { style: wrapperStyle },
        prefixEl,
        React.createElement('input', {
          id, name, type: 'text',
          value, placeholder, disabled, maxLength,
          'aria-required': required || undefined,
          'aria-invalid': hasError || undefined,
          style: {
            ...formStyles.inputBase,
            border: 'none',
            boxShadow: 'none',
            background: 'transparent',
            fontFamily: monospace ? 'var(--font-mono)' : 'var(--font-sans)',
          },
          onChange: e => onChange && onChange(e.target.value),
          onBlur: () => onBlur && onBlur(),
        })
      )
    : input;

  return React.createElement('div', { style: formStyles.field },
    React.createElement(FormLabel, { label, required, htmlFor: id }),
    inputEl,
    React.createElement('div', { style: { display: 'flex', justifyContent: 'space-between' } },
      React.createElement(FormMessage, { error, helperText }),
      countEl
    )
  );
}


/* =========================================================
   Textarea
   ========================================================= */
function Textarea({
  name, label, value = '', onChange, onBlur,
  placeholder, helperText, error, required,
  disabled, maxLength, showCount, rows = 3,
}) {
  const id = `field-${name}`;
  const hasError = !!error;

  const style = {
    ...formStyles.inputBase,
    height: 'auto',
    minHeight: '80px',
    resize: 'vertical',
    lineHeight: '1.5',
    padding: '10px 12px',
    borderColor: hasError ? 'var(--input-border-error)' : 'var(--input-border)',
    boxShadow: hasError ? '0 0 0 3px color-mix(in srgb, var(--border-danger) 20%, transparent)' : 'none',
    background: disabled ? 'var(--input-disabled-bg)' : 'var(--input-bg)',
    color: 'var(--input-text)',
    cursor: disabled ? 'not-allowed' : undefined,
  };

  const handleFocus = (e) => {
    if (!hasError) {
      e.target.style.borderColor = 'var(--input-border-focus)';
      e.target.style.boxShadow = '0 0 0 3px color-mix(in srgb, var(--border-focus) 20%, transparent)';
    }
  };
  const handleBlurInternal = (e) => {
    if (!hasError) {
      e.target.style.borderColor = 'var(--input-border)';
      e.target.style.boxShadow = 'none';
    }
    onBlur && onBlur();
  };

  const countEl = showCount && maxLength ? React.createElement('span', {
    style: { ...formStyles.helper, textAlign: 'right' },
  }, `${(value || '').length}/${maxLength}`) : null;

  return React.createElement('div', { style: formStyles.field },
    React.createElement(FormLabel, { label, required, htmlFor: id }),
    React.createElement('textarea', {
      id, name, value, placeholder,
      disabled, maxLength, rows,
      'aria-required': required || undefined,
      'aria-invalid': hasError || undefined,
      style,
      onChange: e => onChange && onChange(e.target.value),
      onFocus: handleFocus,
      onBlur: handleBlurInternal,
    }),
    React.createElement('div', { style: { display: 'flex', justifyContent: 'space-between' } },
      React.createElement(FormMessage, { error, helperText }),
      countEl
    )
  );
}


/* =========================================================
   SelectDropdown
   ========================================================= */
function SelectDropdown({
  name, label, value, onChange,
  options = [], placeholder = 'Select...',
  error, required, disabled, loading,
}) {
  const id = `field-${name}`;
  const [open, setOpen] = React.useState(false);
  const ref = React.useRef(null);
  const hasError = !!error;

  const selectedOption = options.find(o => o.value === value);

  React.useEffect(() => {
    const handler = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') setOpen(false);
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      setOpen(!open);
    }
  };

  const triggerStyle = {
    ...formStyles.inputBase,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    cursor: disabled ? 'not-allowed' : 'pointer',
    background: disabled ? 'var(--input-disabled-bg)' : 'var(--input-bg)',
    borderColor: hasError ? 'var(--input-border-error)' : open ? 'var(--input-border-focus)' : undefined,
    boxShadow: hasError
      ? '0 0 0 3px color-mix(in srgb, var(--border-danger) 20%, transparent)'
      : open ? '0 0 0 3px color-mix(in srgb, var(--border-focus) 20%, transparent)' : undefined,
    userSelect: 'none',
  };

  const dropdownStyle = {
    position: 'absolute',
    top: '100%',
    left: 0,
    right: 0,
    marginTop: '4px',
    background: 'var(--bg-surface-overlay)',
    border: '1px solid var(--border-default)',
    borderRadius: 'var(--radius-md)',
    boxShadow: 'var(--shadow-lg)',
    maxHeight: '240px',
    overflowY: 'auto',
    zIndex: 300,
    padding: '4px 0',
  };

  const chevron = React.createElement('svg', {
    width: 16, height: 16, viewBox: '0 0 16 16', fill: 'none',
    style: { flexShrink: 0, transform: open ? 'rotate(180deg)' : 'none', transition: 'transform 0.15s' },
  }, React.createElement('path', {
    d: 'M4 6l4 4 4-4', stroke: 'var(--text-muted)',
    strokeWidth: 1.5, strokeLinecap: 'round', strokeLinejoin: 'round',
  }));

  const shimmerItem = (i) => React.createElement('div', {
    key: i,
    style: {
      height: '20px', margin: '8px 12px',
      borderRadius: '4px',
      background: 'linear-gradient(90deg, var(--skeleton-from) 25%, var(--skeleton-via) 50%, var(--skeleton-to) 75%)',
      backgroundSize: '200% 100%',
      animation: 'shimmer 1.5s infinite',
    },
  });

  return React.createElement('div', { style: { ...formStyles.field, position: 'relative' }, ref },
    React.createElement(FormLabel, { label, required, htmlFor: id }),
    React.createElement('div', {
      id, role: 'combobox',
      'aria-expanded': open, 'aria-haspopup': 'listbox',
      'aria-required': required || undefined,
      'aria-invalid': hasError || undefined,
      tabIndex: disabled ? -1 : 0,
      style: triggerStyle,
      onClick: () => !disabled && setOpen(!open),
      onKeyDown: handleKeyDown,
    },
      React.createElement('span', {
        style: { color: selectedOption ? 'var(--input-text)' : 'var(--input-placeholder)' },
      }, selectedOption ? selectedOption.label : placeholder),
      chevron
    ),
    open && React.createElement('div', { style: dropdownStyle, role: 'listbox' },
      loading
        ? [0,1,2].map(shimmerItem)
        : options.map(opt =>
            React.createElement('div', {
              key: opt.value,
              role: 'option',
              'aria-selected': opt.value === value,
              style: {
                height: '36px',
                padding: '0 12px',
                display: 'flex',
                alignItems: 'center',
                fontSize: '14px',
                fontFamily: 'var(--font-sans)',
                color: opt.disabled ? 'var(--text-disabled)' : 'var(--text-secondary)',
                cursor: opt.disabled ? 'not-allowed' : 'pointer',
                background: opt.value === value ? 'var(--interactive-primary-subtle)' : 'transparent',
                transition: 'background 0.1s',
              },
              onMouseEnter: e => { if (!opt.disabled) e.currentTarget.style.background = 'var(--bg-surface-subtle)'; },
              onMouseLeave: e => { e.currentTarget.style.background = opt.value === value ? 'var(--interactive-primary-subtle)' : 'transparent'; },
              onClick: () => {
                if (!opt.disabled) {
                  onChange && onChange(opt.value);
                  setOpen(false);
                }
              },
            },
              opt.label,
              opt.value === value && React.createElement('svg', {
                width: 16, height: 16, viewBox: '0 0 16 16', fill: 'none',
                style: { marginLeft: 'auto', flexShrink: 0 },
              }, React.createElement('path', {
                d: 'M3 8.5l3 3 7-7', stroke: 'var(--interactive-primary)',
                strokeWidth: 1.5, strokeLinecap: 'round', strokeLinejoin: 'round',
              }))
            )
          )
    ),
    React.createElement(FormMessage, { error })
  );
}


/* =========================================================
   RadioGroup
   ========================================================= */
function RadioGroup({
  name, label, value, onChange,
  options = [], layout = 'vertical',
  error, variant = 'default',
}) {
  const isCard = variant === 'card';

  const groupStyle = {
    display: 'flex',
    flexDirection: isCard ? 'row' : layout === 'horizontal' ? 'row' : 'column',
    gap: isCard ? '12px' : layout === 'horizontal' ? '20px' : '10px',
    flexWrap: 'wrap',
  };

  const radioCircle = (checked) => React.createElement('span', {
    style: {
      width: '18px', height: '18px', borderRadius: '50%', flexShrink: 0,
      border: `2px solid ${checked ? 'var(--interactive-primary)' : 'var(--input-border)'}`,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      transition: 'border-color 0.15s',
    },
  }, checked && React.createElement('span', {
    style: {
      width: '8px', height: '8px', borderRadius: '50%',
      background: 'var(--interactive-primary)',
    },
  }));

  const defaultItem = (opt) => {
    const checked = opt.value === value;
    return React.createElement('label', {
      key: opt.value,
      style: {
        display: 'flex', alignItems: 'flex-start', gap: '8px',
        cursor: opt.disabled ? 'not-allowed' : 'pointer',
        opacity: opt.disabled ? 0.4 : 1,
        fontFamily: 'var(--font-sans)',
      },
    },
      React.createElement('input', {
        type: 'radio', name, value: opt.value,
        checked, disabled: opt.disabled,
        onChange: () => onChange && onChange(opt.value),
        style: { position: 'absolute', opacity: 0, width: 0, height: 0 },
      }),
      radioCircle(checked),
      React.createElement('div', null,
        React.createElement('span', {
          style: { fontSize: '14px', fontWeight: 500, color: 'var(--text-primary)' },
        }, opt.label),
        opt.description && React.createElement('span', {
          style: { display: 'block', fontSize: '12px', color: 'var(--text-muted)', marginTop: '2px' },
        }, opt.description)
      )
    );
  };

  const cardItem = (opt) => {
    const checked = opt.value === value;
    return React.createElement('label', {
      key: opt.value,
      style: {
        flex: '1 1 0',
        minWidth: '120px',
        padding: '14px 16px',
        border: `${checked ? '2px' : '1px'} solid ${checked ? 'var(--interactive-primary)' : 'var(--border-default)'}`,
        borderRadius: 'var(--radius-md)',
        background: checked ? 'var(--interactive-primary-subtle)' : 'var(--bg-surface)',
        cursor: opt.disabled ? 'not-allowed' : 'pointer',
        opacity: opt.disabled ? 0.4 : 1,
        fontFamily: 'var(--font-sans)',
        textAlign: 'center',
        transition: 'border-color 0.15s, background 0.15s',
      },
    },
      React.createElement('input', {
        type: 'radio', name, value: opt.value,
        checked, disabled: opt.disabled,
        onChange: () => onChange && onChange(opt.value),
        style: { position: 'absolute', opacity: 0, width: 0, height: 0 },
      }),
      React.createElement('span', {
        style: { fontSize: '14px', fontWeight: checked ? 600 : 500, color: 'var(--text-primary)' },
      }, opt.label),
      opt.description && React.createElement('span', {
        style: { display: 'block', fontSize: '12px', color: 'var(--text-muted)', marginTop: '4px' },
      }, opt.description)
    );
  };

  return React.createElement('div', { style: formStyles.field, role: 'radiogroup', 'aria-label': label },
    React.createElement(FormLabel, { label }),
    React.createElement('div', { style: groupStyle },
      options.map(isCard ? cardItem : defaultItem)
    ),
    React.createElement(FormMessage, { error })
  );
}


/* =========================================================
   SegmentedControl
   ========================================================= */
function SegmentedControl({ name, value, onChange, options = [] }) {
  const containerStyle = {
    display: 'inline-flex',
    border: '1px solid var(--border-default)',
    borderRadius: 'var(--radius-md)',
    overflow: 'hidden',
    background: 'var(--bg-surface-subtle)',
  };

  return React.createElement('div', { style: containerStyle, role: 'radiogroup', 'aria-label': name },
    options.map((opt, i) => {
      const selected = opt.value === value;
      return React.createElement('button', {
        key: opt.value,
        role: 'radio',
        'aria-checked': selected,
        type: 'button',
        style: {
          display: 'flex', alignItems: 'center', gap: '6px',
          padding: '8px 16px',
          fontSize: '14px', fontWeight: selected ? 600 : 400,
          fontFamily: 'var(--font-sans)',
          border: 'none',
          background: selected ? 'var(--interactive-primary)' : 'transparent',
          color: selected ? 'var(--text-inverse)' : 'var(--text-secondary)',
          cursor: 'pointer',
          transition: 'background 0.15s, color 0.15s',
          borderRight: i < options.length - 1 ? '1px solid var(--border-default)' : 'none',
        },
        onClick: () => onChange && onChange(opt.value),
      },
        opt.icon && opt.icon,
        opt.label
      );
    })
  );
}


/* =========================================================
   FileDropzone
   ========================================================= */
function FileDropzone({
  name, label, accept, maxSize = 52428800,
  value, onChange, error,
}) {
  const [dragOver, setDragOver] = React.useState(false);
  const inputRef = React.useRef(null);
  const hasError = !!error;

  const formatSize = (bytes) => {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1048576) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / 1048576).toFixed(1) + ' MB';
  };

  const zoneStyle = {
    border: `2px dashed ${
      hasError ? 'var(--input-border-error)'
      : dragOver ? 'var(--interactive-primary)'
      : 'var(--border-default)'
    }`,
    borderRadius: 'var(--radius-md)',
    padding: '24px',
    textAlign: 'center',
    cursor: 'pointer',
    background: dragOver ? 'var(--interactive-primary-subtle)' : 'var(--bg-surface)',
    transition: 'border-color 0.15s, background 0.15s',
    fontFamily: 'var(--font-sans)',
  };

  const handleDrop = (e) => {
    e.preventDefault(); setDragOver(false);
    const file = e.dataTransfer?.files?.[0];
    if (file) onChange && onChange(file);
  };

  if (value) {
    return React.createElement('div', { style: formStyles.field },
      React.createElement(FormLabel, { label }),
      React.createElement('div', {
        style: {
          ...zoneStyle, border: '1px solid var(--border-default)',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          textAlign: 'left', padding: '12px 16px',
        },
      },
        React.createElement('div', null,
          React.createElement('span', {
            style: { fontSize: '14px', fontWeight: 500, color: 'var(--text-primary)' },
          }, value.name),
          React.createElement('span', {
            style: { fontSize: '12px', color: 'var(--text-muted)', marginLeft: '8px' },
          }, formatSize(value.size))
        ),
        React.createElement('button', {
          type: 'button',
          'aria-label': 'Remove file',
          style: {
            background: 'none', border: 'none', cursor: 'pointer',
            fontSize: '18px', color: 'var(--text-muted)', padding: '4px',
            lineHeight: 1,
          },
          onClick: () => onChange && onChange(null),
        }, '\u00D7')
      ),
      React.createElement(FormMessage, { error })
    );
  }

  return React.createElement('div', { style: formStyles.field },
    React.createElement(FormLabel, { label }),
    React.createElement('div', {
      style: zoneStyle,
      onDragOver: e => { e.preventDefault(); setDragOver(true); },
      onDragLeave: () => setDragOver(false),
      onDrop: handleDrop,
      onClick: () => inputRef.current?.click(),
    },
      React.createElement('input', {
        ref: inputRef, type: 'file', accept, name,
        style: { display: 'none' },
        onChange: e => {
          const file = e.target?.files?.[0];
          if (file) onChange && onChange(file);
        },
      }),
      React.createElement('div', {
        style: { fontSize: '14px', color: 'var(--text-secondary)' },
      }, dragOver ? 'Drop to upload' : 'Drop file here or click to browse'),
      !dragOver && React.createElement('div', {
        style: { fontSize: '12px', color: 'var(--text-muted)', marginTop: '4px' },
      }, `Max size: ${formatSize(maxSize)}`)
    ),
    React.createElement(FormMessage, { error })
  );
}


/* =========================================================
   SubmitButton
   ========================================================= */
function SubmitButton({
  label, onClick, loading, disabled,
  variant = 'primary', size = 'md',
}) {
  const isDisabled = disabled || loading;
  const isDanger = variant === 'danger';

  const heights = { sm: '32px', md: '40px', lg: '48px' };
  const paddings = { sm: '0 12px', md: '0 16px', lg: '0 20px' };
  const fontSizes = { sm: '14px', md: '14px', lg: '16px' };

  const style = {
    height: heights[size],
    padding: paddings[size],
    fontSize: fontSizes[size],
    fontWeight: 600,
    fontFamily: 'var(--font-sans)',
    borderRadius: 'var(--radius-md)',
    border: 'none',
    cursor: isDisabled ? 'not-allowed' : 'pointer',
    opacity: isDisabled ? 0.4 : 1,
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
    transition: 'background 0.15s, opacity 0.15s',
    background: isDanger ? 'var(--interactive-danger)' : 'var(--interactive-primary)',
    color: 'var(--text-inverse)',
  };

  const spinner = loading ? React.createElement('svg', {
    width: 16, height: 16, viewBox: '0 0 16 16', fill: 'none',
    style: { animation: 'spin 1s linear infinite' },
  }, React.createElement('circle', {
    cx: 8, cy: 8, r: 6, stroke: 'currentColor', strokeWidth: 2,
    strokeDasharray: '28 10', strokeLinecap: 'round',
  })) : null;

  return React.createElement('button', {
    type: 'submit',
    disabled: isDisabled,
    style,
    onClick,
    onMouseEnter: e => {
      if (!isDisabled) e.currentTarget.style.background = isDanger
        ? 'var(--interactive-danger-hover)' : 'var(--interactive-primary-hover)';
    },
    onMouseLeave: e => {
      e.currentTarget.style.background = isDanger
        ? 'var(--interactive-danger)' : 'var(--interactive-primary)';
    },
  }, spinner, loading ? 'Processing...' : label);
}


/* =========================================================
   FormErrorBanner
   ========================================================= */
function FormErrorBanner({ message, onDismiss }) {
  if (!message) return null;

  return React.createElement('div', {
    role: 'alert',
    style: {
      background: 'var(--status-danger-bg)',
      border: '1px solid var(--status-danger-border)',
      borderRadius: 'var(--radius-md)',
      padding: '12px 16px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      fontFamily: 'var(--font-sans)',
      fontSize: '14px',
      color: 'var(--status-danger-text)',
    },
  },
    React.createElement('span', null, message),
    onDismiss && React.createElement('button', {
      type: 'button',
      'aria-label': 'Dismiss error',
      onClick: onDismiss,
      style: {
        background: 'none', border: 'none', cursor: 'pointer',
        fontSize: '18px', color: 'var(--status-danger-text)',
        padding: '0 0 0 12px', lineHeight: 1,
      },
    }, '\u00D7')
  );
}


/* =========================================================
   Expose all globally
   ========================================================= */
Object.assign(window, {
  FormLabel, FormMessage,
  TextInput, Textarea,
  SelectDropdown, RadioGroup,
  SegmentedControl, FileDropzone,
  SubmitButton, FormErrorBanner,
});
