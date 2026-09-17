/* eslint-disable @next/next/no-html-link-for-pages */

type HeaderProps = {
  active?: "photography" | "projects";
};

export function SiteHeader({ active }: HeaderProps) {
  return (
    <header className="site-header">
      <a className="wordmark" href="/#top" aria-label="Wyatt Kaufman, home">
        <span>WK</span>
        <strong>Wyatt Kaufman</strong>
      </a>
      <nav aria-label="Main navigation">
        <a href="/#top">Home</a>
        <a href="/#about">About</a>
        <a className={active === "photography" ? "is-active" : undefined} href="/photography">Photography</a>
        <a className={active === "projects" ? "is-active" : undefined} href="/projects">Projects</a>
        <a className="nav-contact" href="/#contact">Contact</a>
      </nav>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer>
      <a className="wordmark footer-mark" href="/#top"><span>WK</span><strong>Wyatt Kaufman</strong></a>
      <p>Economics · Artificial Intelligence · Photography</p>
      <a href="#top">Back to top ↑</a>
    </footer>
  );
}
