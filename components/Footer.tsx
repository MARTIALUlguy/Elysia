import Link from "next/link";
import { CATEGORIES } from "@/lib/types";

export default function Footer() {
  return (
    <footer className="border-t border-rule/10 py-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 text-sm text-ink-muted sm:flex-row sm:items-center sm:justify-between">
        <p className="font-display tracking-wide">
          Entre l&rsquo;ordre de la Trame et le chaos de l&rsquo;Astralithe.
        </p>
        <nav className="flex flex-wrap gap-x-4 gap-y-2">
          {CATEGORIES.map((c) => (
            <Link key={c.slug} href={`/${c.slug}`} className="hover:text-accent">
              {c.label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
