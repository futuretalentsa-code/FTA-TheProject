/**
 * Field readers for the admin content actions (sponsors, coaches, programs,
 * settings). The public write routes bound every field they accept; these give
 * the admin forms the same property. With two trusted admins the caps are less
 * about malice than consistency — but an unbounded field is still one paste
 * away from a multi-megabyte document, and these forms feed the public site.
 *
 * Lives in lib/ for the same reason as bulk-ids.ts: a "use server" module may
 * only export async functions, so it cannot host a plain helper.
 */

/** Read a trimmed text field, rejecting anything over `max` characters. */
export function readText(formData: FormData, name: string, max: number): string {
  const value = String(formData.get(name) ?? "").trim();
  if (value.length > max) throw new Error(`${name} must be ${max} characters or fewer.`);
  return value;
}

/**
 * Read an optional URL field that the public site will re-render (sponsor
 * logos into <img src>, coach photos). Held to https:// because anything else
 * is either mixed content that breaks the page (http://) or a scheme that has
 * no business being stored at all (javascript:, data:). Blank stays allowed —
 * every caller treats "no URL yet" as "show the placeholder".
 */
export function readHttpsUrl(formData: FormData, name: string): string {
  const value = readText(formData, name, 500);
  if (value && !/^https:\/\/\S+$/i.test(value)) {
    throw new Error(`${name} must be a full https:// URL.`);
  }
  return value;
}
