import { auth } from "@clerk/nextjs/server";
import { UserRole } from "./types";

export async function checkRole(role: UserRole) {
  const { sessionClaims } = await auth();
  // @ts-ignore - sessionClaims type needs augmentation
  return sessionClaims?.metadata?.role === role;
}

export async function getCurrentUser() {
  const { userId, sessionClaims } = await auth();
  return {
    userId,
    // @ts-ignore
    role: sessionClaims?.metadata?.role as UserRole | undefined,
  };
}
