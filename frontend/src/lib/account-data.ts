import { isValidObjectId } from "mongoose";
import { connectDatabase } from "@/lib/mongodb";
import User from "@/models/User";

export type AccountView = {
  name: string;
  email: string;
  position: string;
  lastLoginAt: string;
  createdAt: string;
};

type LeanUser = {
  name?: string;
  email?: string;
  position?: string;
  lastLoginAt?: Date;
  createdAt?: Date;
};

/** The signed-in admin's own account. `passwordHash` is never selected. */
export async function getAccount(id: string): Promise<AccountView | null> {
  if (!isValidObjectId(id)) return null;
  await connectDatabase();
  const u = (await User.findById(id)
    .select("name email position lastLoginAt createdAt")
    .lean()) as LeanUser | null;
  if (!u) return null;
  return {
    name: u.name ?? "",
    email: u.email ?? "",
    position: u.position ?? "",
    lastLoginAt: u.lastLoginAt ? u.lastLoginAt.toISOString() : "",
    createdAt: u.createdAt ? u.createdAt.toISOString() : "",
  };
}
