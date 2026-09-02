import Link from "next/link";

type HeaderProps = {
  active?: "photography" | "projects";
};

export function SiteHeader({ active }: HeaderProps) {
  return (
    <header className="site-header">
      <Link className="wordmark" href="/" aria-label="Wyatt Kaufman, home">
        <span>WK</span>
        <strong>Wyatt Kaufman</strong>
      </Link>
      <nav aria-label="Main navigation">
        <Link href="/#about">About</Link>
        <Link className={active === "photography" ? "is-active" : undefined} href="/photography">Photography</Link>
        <Link className={active === "projects" ? "is-active" : undefined} href="/projects">Projects</Link>
        <Link className="nav-contact" href="/#contact">Contact</Link>
      </nav>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer>
      <Link className="wordmark footer-mark" href="/"><span>WK</span><strong>Wyatt Kaufman</strong></Link>
      <p>Economics · Artificial Intelligence · Photography</p>
      <a href="#top">Back to top ↑</a>
    </footer>
  );
}
