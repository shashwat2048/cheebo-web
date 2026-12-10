import Image from "next/image";

export const bifflePlayStore = "https://play.google.com/store/apps/details?id=ai.biffle";

export function GooglePlayLink({ href, appName = href ? "Cheebo" : "Biffle" }: { href?: string; appName?: string }) {
  return (
    <a
      href={href || bifflePlayStore}
      aria-label={`Get ${appName} on Google Play`}
      className="inline-flex items-center gap-3 rounded-2xl bg-ink px-4 py-2.5 leading-tight text-white"
    >
      <Image src="/images/google-play.png" width={28} height={28} unoptimized alt="" />
      <span>
        <span className="block text-xs text-white/75">Get {appName} on</span>
        <span className="text-base font-semibold">Google Play</span>
      </span>
    </a>
  );
}

/** Google Play logo in a white circle, sized to sit inside a pill button. */
export function GooglePlayIcon() {
  return (
    <span aria-hidden="true" className="flex size-7 shrink-0 items-center justify-center rounded-full bg-white">
      <Image src="/images/google-play.png" width={16} height={16} unoptimized alt="" />
    </span>
  );
}
