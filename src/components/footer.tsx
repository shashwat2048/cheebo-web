import Link from "next/link";
import { CheeboLogo } from "@/components/cheebo-logo";
import { footer } from "@/lib/site";

type FooterLink = { href: string; label: string };

// Mobile order follows Figma; Pricing (not in the Figma footer) goes last.
const mobileLinks: readonly FooterLink[] = [
  ...footer.product.filter((link) => link.href !== "/pricing"),
  ...footer.company,
  ...footer.legal,
  ...footer.product.filter((link) => link.href === "/pricing"),
];

function chunk<T>(items: readonly T[], size: number): T[][] {
  const rows: T[][] = [];
  for (let i = 0; i < items.length; i += size) rows.push(items.slice(i, i + size));
  return rows;
}

function FooterLinkItem({ link }: { link: FooterLink }) {
  return (
    <Link href={link.href} className="hover:text-white">
      {link.label}
    </Link>
  );
}

export function Footer() {
  return (
    <footer className="bg-ink text-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-6 lg:px-5 lg:py-16">
        <CheeboLogo />
        <p className="text-lg leading-[1.45] font-medium text-white">
          Good conversations. Real connections.
        </p>
        <nav aria-label="Footer" className="font-medium text-[#dad1e5]">
          {/* Mobile: rows of three, separated by bullets. */}
          <ul className="flex flex-col gap-6 text-[13px] leading-[1.45] lg:hidden">
            {chunk(mobileLinks, 3).map((row) => (
              <li key={row[0].label}>
                {row.map((link, i) => (
                  <span key={link.label}>
                    {i > 0 && <span aria-hidden="true"> • </span>}
                    <FooterLinkItem link={link} />
                  </span>
                ))}
              </li>
            ))}
          </ul>
          {/* Desktop: two spaced rows. */}
          <div className="hidden flex-col gap-6 text-[15px] leading-[1.45] lg:flex">
            {[footer.product, [...footer.company, ...footer.legal]].map((row) => (
              <ul key={row[0].label} className="flex flex-wrap gap-x-[1.1em] gap-y-2">
                {row.map((link) => (
                  <li key={link.label}>
                    <FooterLinkItem link={link} />
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </nav>
        <p className="text-xs leading-[1.45] text-[#b9afc4]">
          © Cheebo  •  Made for meaningful connections.
        </p>
      </div>
    </footer>
  );
}
