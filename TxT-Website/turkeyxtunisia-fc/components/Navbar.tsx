import Image from "next/image";
import Link from "next/link";

const LINKS = [
  { href: "/squad", label: "Squad" },
  { href: "/matches", label: "Matches" },
  { href: "/stats", label: "Stats" },
  { href: "/competitions", label: "Competitions" },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-line/80 bg-bg/90 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center gap-3">
          <Image src="/crest.png" alt="TurkeyxTunisia FC crest" width={36} height={36} className="h-9 w-9 object-contain" priority />
          <span className="font-display text-lg tracking-wide text-ivory">
            TurkeyxTunisia <span className="text-gold">FC</span>
          </span>
        </Link>
        <ul className="hidden gap-8 font-sans text-sm uppercase tracking-widest text-muted md:flex">
          {LINKS.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="transition-colors hover:text-gold">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
