"use client";

import { useEffect, useState, useTransition } from "react";
import { useRouter } from "next/navigation";

/**
 * Search box for the registrations list. The term lives in the URL (?q=), so
 * the server component stays the single source of truth and any given search is
 * a shareable, back-button-able link. Typing is debounced so a query runs once
 * the parent stops typing, not once per keystroke.
 *
 * The current term and status arrive as props rather than via useSearchParams —
 * the Next docs prefer reading them from the page and passing them down.
 */
export function RegistrationsSearch({
  initialQuery,
  status,
}: {
  initialQuery: string;
  status: string;
}) {
  const router = useRouter();
  const [value, setValue] = useState(initialQuery);
  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    // On mount — and again once the URL catches up — these are equal, so this
    // guard stops the effect from firing a redundant navigation.
    if (value === initialQuery) return;

    const timer = setTimeout(() => {
      const params = new URLSearchParams();
      if (status !== "all") params.set("status", status);
      const term = value.trim();
      if (term) params.set("q", term);
      const qs = params.toString();
      startTransition(() => {
        router.replace(`/admin/registrations${qs ? `?${qs}` : ""}`, { scroll: false });
      });
    }, 250);

    return () => clearTimeout(timer);
  }, [value, initialQuery, status, router]);

  return (
    <div className="a-search" data-busy={isPending}>
      <svg className="a-search-ico" viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="11" cy="11" r="7" />
        <path d="M20 20l-3.5-3.5" />
      </svg>
      <input
        className="a-input"
        type="search"
        value={value}
        onChange={(event) => setValue(event.target.value)}
        placeholder="Search name, reference, email or phone…"
        aria-label="Search registrations"
      />
      {value && (
        <button
          type="button"
          className="a-search-clear"
          onClick={() => setValue("")}
          aria-label="Clear search"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>
      )}
    </div>
  );
}
