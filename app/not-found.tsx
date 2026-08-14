import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center px-5 py-32 text-center">
      <p className="font-display text-sm uppercase tracking-[0.2em] text-accent">
        Perdu entre les dimensions
      </p>
      <h1 className="mt-4 font-display text-4xl text-ink">Cette fiche n&rsquo;existe pas</h1>
      <p className="mt-4 text-ink-muted">
        Ni la Trame ni l&rsquo;Astralithe ne portent trace de cette page.
      </p>
      <Link
        href="/"
        className="mt-8 rounded-full border border-accent/40 px-6 py-2.5 text-accent hover:bg-accent/10"
      >
        Retour à l&rsquo;accueil
      </Link>
    </div>
  );
}
