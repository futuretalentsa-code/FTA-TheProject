import { isValidObjectId } from "mongoose";

/**
 * Read the `ids` field of a bulk-action FormData. Client ids are untrusted, and one
 * malformed value would make the whole $in query throw a CastError and take the good
 * ids with it, so they are filtered to valid ObjectIds first. Lives here rather than
 * in an actions file because a "use server" module may only export async functions.
 */
export function readBulkIds(formData: FormData): string[] {
  return formData
    .getAll("ids")
    .map(String)
    .filter((id) => isValidObjectId(id));
}
