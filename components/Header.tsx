import Link from "next/link";
import { CATEGORIES } from "@/lib/types";
import { buildSearchIndex } from "@/lib/content";
import SearchOverlay from "./SearchOverlay";

export default function Header() {
  const index = buildSearchIndex();

  return (
    <header className="sticky top-0 z-40 border-b border-rule/10 bg-bg/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4">
        <Link href="/" className="group flex items-center gap-2">
          <span className="font-display text-xl tracking-wide text-ink">
            <span className="text-accent">Aetheria</span>
            <span className="mx-1 text-ink-muted">&amp;</span>
            <span style={{ color: "rgb(155 77 255)" }}>Élysia</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-5 lg:flex">
          {CATEGORIES.map((c) => (
            <Link
              key={c.slug}
              href={`/${c.slug}`}
              className="text-sm uppercase tracking-[0.14em] text-ink-muted transition-colors hover:text-accent"
            >
              {c.label}
            </Link>
          ))}
        </nav>

        <SearchOverlay index={index} />
      </div>
    </header>
  );
}
