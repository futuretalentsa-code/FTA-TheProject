"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  useTransition,
} from "react";

/**
 * Row selection for an admin list table — shared by Registrations and Messages.
 *
 * The provider is a Client Component but the table rows stay server-rendered —
 * they are passed through as `children`, and only the checkboxes themselves are
 * client islands reading this context.
 *
 * Deliberately no <form>: the per-row Delete control is already a form, and
 * wrapping the table in another one would nest forms, which is invalid HTML and
 * breaks submission. The bulk bar calls the server actions directly instead,
 * building FormData by hand.
 *
 * The actions arrive as props rather than imports so one component serves both
 * lists; server actions are passed by reference from the server page, which is
 * also what keeps the collection's Mongoose imports out of this bundle.
 */
type BulkAction = (formData: FormData) => Promise<void>;
type SelectionValue = {
  selected: Set<string>;
  toggle: (id: string) => void;
  isSelected: (id: string) => boolean;
};

const SelectionContext = createContext<SelectionValue | null>(null);

function useSelection() {
  const ctx = useContext(SelectionContext);
  if (!ctx) throw new Error("Selection components must be inside <SelectionProvider>.");
  return ctx;
}

export function SelectionProvider({
  pageIds,
  statuses,
  noun,
  updateStatusAction,
  deleteAction,
  children,
}: {
  pageIds: string[];
  /* Passed in from the server page. Importing REGISTRATION_STATUSES here would
     reach into registrations-data.ts, which imports Mongoose — and pull the
     whole MongoDB driver into the browser bundle. */
  statuses: readonly string[];
  /** Singular name of a row, for the delete confirmation ("registration"). */
  noun: string;
  updateStatusAction: BulkAction;
  deleteAction: BulkAction;
  children: React.ReactNode;
}) {
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [isPending, startTransition] = useTransition();
  const [status, setStatus] = useState<string>(statuses[0] ?? "");

  // Rows change under us — a status filter, a search, or a bulk delete. Reset the
  // selection so the count can never describe rows that are no longer on screen.
  // Adjusted during render rather than in an effect: React re-runs this component
  // immediately with the new state, before anything is painted or children run.
  const pageKey = pageIds.join(",");
  const [lastPageKey, setLastPageKey] = useState(pageKey);
  if (lastPageKey !== pageKey) {
    setLastPageKey(pageKey);
    setSelected(new Set());
  }

  const value = useMemo<SelectionValue>(
    () => ({
      selected,
      isSelected: (id) => selected.has(id),
      toggle: (id) =>
        setSelected((prev) => {
          const next = new Set(prev);
          if (next.has(id)) next.delete(id);
          else next.add(id);
          return next;
        }),
    }),
    [selected],
  );

  const count = selected.size;

  function run(action: BulkAction, extra?: [string, string]) {
    const fd = new FormData();
    selected.forEach((id) => fd.append("ids", id));
    if (extra) fd.set(extra[0], extra[1]);
    startTransition(async () => {
      await action(fd);
      setSelected(new Set());
    });
  }

  return (
    <SelectionContext.Provider value={value}>
      {count > 0 && (
        <div className="a-bulkbar" role="region" aria-label="Bulk actions">
          <span className="a-bulkbar-count">
            {count} selected
          </span>

          <div className="a-bulkbar-group">
            <label className="a-bulkbar-label" htmlFor="bulk-status">
              Set status
            </label>
            <select
              id="bulk-status"
              className="a-input a-bulkbar-select"
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              disabled={isPending}
            >
              {statuses.map((s) => (
                <option key={s} value={s}>
                  {s[0].toUpperCase() + s.slice(1)}
                </option>
              ))}
            </select>
            <button
              type="button"
              className="a-btn a-btn-primary a-bulkbar-btn"
              disabled={isPending}
              onClick={() => run(updateStatusAction, ["status", status])}
            >
              {isPending ? "Working…" : "Apply"}
            </button>
          </div>

          <div className="a-bulkbar-spacer" />

          <button
            type="button"
            className="a-btn a-bulkbar-btn a-bulkbar-danger"
            disabled={isPending}
            onClick={() => {
              if (!confirm(`Delete ${count} ${noun}${count === 1 ? "" : "s"}? This can't be undone.`)) return;
              run(deleteAction);
            }}
          >
            Delete
          </button>
          <button
            type="button"
            className="a-btn a-btn-ghost a-bulkbar-btn"
            disabled={isPending}
            onClick={() => setSelected(new Set())}
          >
            Clear
          </button>
        </div>
      )}
      {children}
    </SelectionContext.Provider>
  );
}

/** Per-row checkbox. */
export function RowCheckbox({ id, label }: { id: string; label: string }) {
  const { isSelected, toggle } = useSelection();
  return (
    <input
      type="checkbox"
      className="a-check"
      checked={isSelected(id)}
      onChange={() => toggle(id)}
      aria-label={`Select ${label}`}
    />
  );
}

/** Header checkbox — selects or clears every row currently on the page. */
export function SelectAllCheckbox({ pageIds }: { pageIds: string[] }) {
  const { selected, toggle } = useSelection();
  const ref = useRef<HTMLInputElement>(null);

  const onPage = pageIds.filter((id) => selected.has(id)).length;
  const all = pageIds.length > 0 && onPage === pageIds.length;
  const some = onPage > 0 && !all;

  // "Partially selected" has no HTML attribute — it can only be set on the DOM node.
  useEffect(() => {
    if (ref.current) ref.current.indeterminate = some;
  }, [some]);

  return (
    <input
      ref={ref}
      type="checkbox"
      className="a-check"
      checked={all}
      onChange={() => {
        const shouldSelect = !all;
        pageIds.forEach((id) => {
          if (selected.has(id) !== shouldSelect) toggle(id);
        });
      }}
      aria-label={all ? "Clear selection" : "Select all rows"}
    />
  );
}
