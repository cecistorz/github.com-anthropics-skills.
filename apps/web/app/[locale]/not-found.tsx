import Link from "next/link";

/** Rendered inside the locale layout; bilingual because the locale is not passed to not-found. */
export default function NotFound() {
  return (
    <section className="page-shell not-found">
      <p className="label label--accent">404</p>
      <h1 className="page-title">Página não encontrada <span className="not-found__alt" lang="en">Page not found</span></h1>
      <p className="page-intro">O endereço não existe ou foi movido. · <span lang="en">The address does not exist or has moved.</span></p>
      <p><Link href="/pt" className="text-link">Primeira página</Link> · <Link href="/en" className="text-link" lang="en">Front page</Link></p>
    </section>
  );
}
