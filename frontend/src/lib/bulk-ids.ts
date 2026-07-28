import { isValidObjectId } from "mongoose";

/**
 * Read the `ids` field of a bulk-action FormData.
 *
 * Ids arriving from the client are untrusted. A malformed one would make the
 * whole $in query throw a CastError and take the good ids down with it, so they
 * are filtered to valid ObjectIds before the query is built.
 *
 * Lives here rather than in an actions file because a "use server" module may
 * only export async functions — it cannot share a plain helper.
 */
export function readBulkIds(formData: FormData): string[] {
  return formData
    .getAll("ids")
    .map(String)
    .filter((id) => isValidObjectId(id));
}
