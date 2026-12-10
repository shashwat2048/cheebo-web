import { ButtonLink } from "@/components/ui";

export default function NotFound() {
  return (
    <main className="mx-auto max-w-xl px-5 py-24">
      <p className="text-sm font-semibold text-purple">404</p>
      <h1 className="mt-3 text-5xl font-semibold tracking-tight">
        This page left the room.
      </h1>
      <p className="mt-4 text-muted">The link does not match a Cheebo page.</p>
      <div className="mt-8">
        <ButtonLink href="/" tone="dark">
          Go home
        </ButtonLink>
      </div>
    </main>
  );
}
