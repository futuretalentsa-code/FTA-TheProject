/**
 * Indeterminate spinner, shared by the two pre-dashboard forms (log in, set
 * password). Styling lives in admin.css so the global reduced-motion rule can
 * stop it; the text label beside it always carries the state on its own.
 */
export function Spinner() {
  return (
    <svg className="a-spinner" viewBox="0 0 20 20" aria-hidden>
      <circle cx="10" cy="10" r="7" />
    </svg>
  );
}
