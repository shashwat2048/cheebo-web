"use client";

import { clearLinkrunnerUser } from "@/lib/linkrunner";
import { signOut } from "@/lib/session-actions";

export function SignOutButton() {
  return (
    <form action={signOut} onSubmit={clearLinkrunnerUser} className="mt-6">
      <button type="submit" className="text-sm font-semibold text-purple">Log out</button>
    </form>
  );
}
