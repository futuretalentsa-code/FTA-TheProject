"use client";

/* A delete control with a native confirm guard. The server action is passed in
   from the (server) list page; the confirm intercepts submission client-side. */
export function DeleteButton({
  action,
  id,
  name,
}: {
  action: (formData: FormData) => void;
  id: string;
  name: string;
}) {
  return (
    <form
      action={action}
      onSubmit={(e) => {
        if (!confirm(`Delete "${name}"? This can't be undone.`)) e.preventDefault();
      }}
    >
      <input type="hidden" name="id" value={id} />
      <button type="submit" className="a-icon-btn danger" aria-label={`Delete ${name}`} title="Delete">
        <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M4 7h16M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2m2 0-1 13a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1L6 7" />
        </svg>
      </button>
    </form>
  );
}
