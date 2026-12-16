import Image from "next/image";
import Link from "next/link";
import { ThemeToggle } from "./ThemeToggle";

// No menu (Brittany, 2026-12-16): the home page is the one landing page. Everything else is linked in the footer.
const FOOTER_LINKS = [
  { label: "Website Dev", href: "/websites" },
  { label: "Guides", href: "/guides" },
  { label: "Resources", href: "/resources" },
  { label: "Privacy", href: "/privacy" },
];

export function Wordmark({ small = false }: { small?: boolean }) {
  return (
    <Link href="/" aria-label="Unbound24 home" className="logo-chip shrink-0">
      <Image
        src="/unbound-logo.png"
        alt="Unbound"
        width={500}
        height={150}
        priority={!small}
        className={small ? "h-7 w-auto" : "h-7 w-auto sm:h-10"}
      />
    </Link>
  );
}

export function SiteNav() {
  return (
    <div className="sticky top-0 z-[55] bg-background/95 backdrop-blur-[2px] border-b-2 border-border">
      <div className="flex items-center justify-between gap-4 px-4 py-3 max-w-[1200px] mx-auto sm:px-8">
        <Wordmark />
        <ThemeToggle />
      </div>
    </div>
  );
}

export function SiteFooter() {
  return (
    <footer className="py-10 border-t-2 border-border">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-8 flex flex-col items-center justify-between gap-5 sm:flex-row">
        <Wordmark small />
        <nav aria-label="Footer" className="flex flex-wrap items-center justify-center gap-x-6">
          {FOOTER_LINKS.map((link) => (
            <Link key={link.href} href={link.href} className="py-2 text-sm font-bold text-muted hover:text-foreground transition">
              {link.label}
            </Link>
          ))}
        </nav>
        <p className="text-sm text-muted">
          &copy; {new Date().getFullYear()} Unbound Consulting LLC
        </p>
      </div>
    </footer>
  );
}
