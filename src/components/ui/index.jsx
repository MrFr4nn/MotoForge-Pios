import styles from './ui.module.css';

// ─── BUTTON ──────────────────────────────────────────────────────────────────
export function Button({
  children,
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  type = 'button',
  fullWidth = false,
  onClick,
  className = '',
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className={[
        styles.btn,
        styles[`btn--${variant}`],
        styles[`btn--${size}`],
        fullWidth ? styles['btn--full'] : '',
        loading ? styles['btn--loading'] : '',
        className,
      ].join(' ')}
    >
      {loading && <span className={styles.spinner} aria-hidden="true" />}
      {children}
    </button>
  );
}

// ─── INPUT ───────────────────────────────────────────────────────────────────
export function Input({
  label,
  id,
  error,
  hint,
  className = '',
  ...props
}) {
  return (
    <div className={styles.fieldGroup}>
      {label && (
        <label htmlFor={id} className={styles.label}>
          {label}
        </label>
      )}
      <input
        id={id}
        className={[
          styles.input,
          error ? styles['input--error'] : '',
          className,
        ].join(' ')}
        {...props}
      />
      {error && <span className={styles.fieldError}>{error}</span>}
      {hint && !error && <span className={styles.fieldHint}>{hint}</span>}
    </div>
  );
}

// ─── SELECT ──────────────────────────────────────────────────────────────────
export function Select({ label, id, error, children, className = '', ...props }) {
  return (
    <div className={styles.fieldGroup}>
      {label && <label htmlFor={id} className={styles.label}>{label}</label>}
      <select
        id={id}
        className={[styles.input, styles.select, error ? styles['input--error'] : '', className].join(' ')}
        {...props}
      >
        {children}
      </select>
      {error && <span className={styles.fieldError}>{error}</span>}
    </div>
  );
}

// ─── TEXTAREA ────────────────────────────────────────────────────────────────
export function Textarea({ label, id, error, rows = 4, className = '', ...props }) {
  return (
    <div className={styles.fieldGroup}>
      {label && <label htmlFor={id} className={styles.label}>{label}</label>}
      <textarea
        id={id}
        rows={rows}
        className={[styles.input, styles.textarea, error ? styles['input--error'] : '', className].join(' ')}
        {...props}
      />
      {error && <span className={styles.fieldError}>{error}</span>}
    </div>
  );
}

// ─── CARD ─────────────────────────────────────────────────────────────────────
export function Card({ children, className = '', noPad = false }) {
  return (
    <div className={[styles.card, noPad ? styles['card--nopad'] : '', className].join(' ')}>
      {children}
    </div>
  );
}

// ─── BADGE ────────────────────────────────────────────────────────────────────
const BADGE_VARIANTS = {
  // Event status
  Draft:              'gray',
  RegistrationOpen:   'success',
  RegistrationClosed: 'warning',
  Ongoing:            'info',
  Finished:           'default',

  // Registration status
  Pending:    'warning',
  Confirmed:  'success',
  Rejected:   'danger',
  Withdrawn:  'gray',
};

export function Badge({ label, variant }) {
  const resolvedVariant = variant || BADGE_VARIANTS[label] || 'default';
  return (
    <span className={[styles.badge, styles[`badge--${resolvedVariant}`]].join(' ')}>
      {label}
    </span>
  );
}

// ─── SPINNER ──────────────────────────────────────────────────────────────────
export function Spinner({ size = 'md', center = false }) {
  return (
    <div className={center ? styles.spinnerCenter : ''}>
      <span className={[styles.spinner, styles[`spinner--${size}`]].join(' ')} role="status" aria-label="Učitavanje..." />
    </div>
  );
}

// ─── ALERT ───────────────────────────────────────────────────────────────────
export function Alert({ type = 'error', children, onClose }) {
  return (
    <div className={[styles.alert, styles[`alert--${type}`]].join(' ')} role="alert">
      <span>{children}</span>
      {onClose && (
        <button className={styles.alertClose} onClick={onClose} aria-label="Zatvori">
          ×
        </button>
      )}
    </div>
  );
}

// ─── EMPTY STATE ──────────────────────────────────────────────────────────────
export function EmptyState({ icon = '◎', title, message, action }) {
  return (
    <div className={styles.emptyState}>
      <div className={styles.emptyIcon}>{icon}</div>
      <h3 className={styles.emptyTitle}>{title}</h3>
      {message && <p className={styles.emptyMessage}>{message}</p>}
      {action}
    </div>
  );
}

// ─── CONFIRM DIALOG ──────────────────────────────────────────────────────────
export function ConfirmDialog({ open, title, message, onConfirm, onCancel, confirmLabel = 'Potvrdi', danger = false }) {
  if (!open) return null;
  return (
    <div className={styles.overlay}>
      <div className={styles.dialog}>
        <h3 className={styles.dialogTitle}>{title}</h3>
        <p className={styles.dialogMessage}>{message}</p>
        <div className={styles.dialogActions}>
          <Button variant="ghost" onClick={onCancel}>Odustani</Button>
          <Button variant={danger ? 'danger' : 'primary'} onClick={onConfirm}>{confirmLabel}</Button>
        </div>
      </div>
    </div>
  );
}
