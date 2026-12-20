/* eslint-disable @next/next/no-html-link-for-pages */

const linkedin = "https://www.linkedin.com/in/wyattkaufman";
const email = "wyattjkaufman@gmail.com";

export function SiteHeader({ active }: { active?: "photography" | "projects" }) {
  return (
    <header className="site-header">
      <a className="skip" href="#content">Skip to content</a>
      <a className="home-link micro" href="/#top" aria-label="Wyatt Kaufman, home">Home</a>
      <nav className="main-nav micro" aria-label="Main">
        <a href="/#about">About</a>
        <a href="/projects" aria-current={active === "projects" ? "page" : undefined}>Projects</a>
        <a href="/photography" aria-current={active === "photography" ? "page" : undefined}>Photography</a>
        <a href="/#contact">Contact</a>
      </nav>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer id="contact">
      <div className="shell content-width">
        <div className="contact">
          <h2>Get in touch</h2>
          <div>
            <a href={`mailto:${email}`}>{email}</a>
            <a href={linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          </div>
        </div>
        <div className="endline">
          <span>© Wyatt Kaufman</span>
          <a className="micro" href="#top">Back to top</a>
        </div>
      </div>
    </footer>
  );
}
