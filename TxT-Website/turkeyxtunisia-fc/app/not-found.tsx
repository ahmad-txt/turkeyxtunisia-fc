import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto flex max-w-2xl flex-col items-center px-6 py-32 text-center">
      <h1 className="font-display text-3xl text-ivory">Page not found</h1>
      <p className="mt-3 font-sans text-muted">
        That page doesn't exist — or that player isn't in the current squad.
      </p>
      <Link
        href="/"
        className="mt-6 rounded-sm border border-gold px-6 py-3 font-sans text-sm uppercase tracking-widest text-gold hover:bg-gold hover:text-bg"
      >
        Back to home
      </Link>
    </section>
  );
}
