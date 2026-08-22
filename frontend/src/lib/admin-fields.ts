/**
 * Field readers for the admin content actions. The public write routes bound every
 * field they accept; these give the admin forms the same property. An unbounded
 * field is one paste away from a multi-megabyte document, and these feed the public
 * site. Lives in lib/ for the same reason as bulk-ids.ts: a "use server" module may
 * only export async functions, so it cannot host a plain helper.
 */

/** Read a trimmed text field, rejecting anything over `max` characters. */
export function readText(formData: FormData, name: string, max: number): string {
  const value = String(formData.get(name) ?? "").trim();
  if (value.length > max) throw new Error(`${name} must be ${max} characters or fewer.`);
  return value;
}

/**
 * An optional URL the public site will re-render into an <img src>. Held to https://
 * because anything else is either mixed content that breaks the page or a scheme with
 * no business being stored (javascript:, data:). Blank stays allowed.
 */
export function readHttpsUrl(formData: FormData, name: string): string {
  const value = readText(formData, name, 500);
  if (value && !/^https:\/\/\S+$/i.test(value)) {
    throw new Error(`${name} must be a full https:// URL.`);
  }
  return value;
}
