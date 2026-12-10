"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { legacySessionCookie } from "./biffle";
import { authTokenCookie } from "./biffle/session";

export async function signOut() {
  const jar = await cookies();
  jar.delete(authTokenCookie);
  jar.delete(legacySessionCookie);
  redirect("/");
}
