import type { Metadata } from "next";
import { SiteFooter, SiteHeader } from "../components/SiteChrome";

export const metadata: Metadata = {
  title: "Projects & Interests — Wyatt Kaufman",
  description: "Projects, ongoing ideas, and hands-on interests from Wyatt Kaufman.",
};

export default function ProjectsPage() {
  return (
    <main id="top" className="inner-page projects-page">
      <SiteHeader active="projects" />

      <section className="page-hero projects-hero">
        <p className="eyebrow"><span /> Work & exploration</p>
        <div>
          <h1>Projects<br /><em>&amp; Interests</em></h1>
          <p>A selection of projects, ongoing ideas, and hands-on interests that reflect how I learn, plan, and build.</p>
        </div>
        <div className="page-index">
          <span>Selected work</span>
          <span>Scroll to the work ↓</span>
        </div>
      </section>

      <section className="project-case project-light networthy-section" aria-labelledby="networthy-title">
        <div className="case-index"><span>Project 01</span><p>Networthy</p></div>
        <div className="case-layout networthy-layout">
          <div className="case-copy">
            <p className="mini-label">Live digital product</p>
            <h2 id="networthy-title">Networthy</h2>
            <p className="case-lead">
              Financial planning tools designed to make complicated decisions feel clear, practical, and human.
            </p>
            <p className="case-description">
              Networthy starts with what someone wants their money to make possible, then pairs that goal with transparent assumptions and useful numbers. The live site includes planning guidance and six free calculators that run privately in the browser.
            </p>
            <div className="case-facts">
              <div><span>Purpose</span><p>Make financial planning easier to understand and act on</p></div>
              <div><span>Experience</span><p>Guided education, scenario modeling, and private calculators</p></div>
              <div><span>Principle</span><p>Show the assumptions instead of hiding the difficult parts</p></div>
              <div><span>Status</span><p>Live at networthy.work</p></div>
            </div>
            <a className="project-link" href="https://networthy.work" target="_blank" rel="noreferrer">
              Open the full Networthy site <span aria-hidden="true">↗</span>
            </a>
          </div>

          <div className="embedded-site" aria-label="Interactive preview of the Networthy website">
            <div className="embedded-site-label">
              <span>Interactive project preview</span>
              <p>You are viewing this inside wyattkaufman.com</p>
            </div>
            <div className="browser-frame">
              <div className="browser-toolbar" aria-hidden="true">
                <div className="browser-dots"><i /><i /><i /></div>
                <div className="browser-address"><span className="browser-lock">◆</span> networthy.work</div>
                <span className="browser-live">Live site</span>
              </div>
              <iframe
                src="https://networthy.work"
                title="Networthy live website preview"
                loading="lazy"
                sandbox="allow-forms allow-popups allow-popups-to-escape-sandbox allow-same-origin allow-scripts"
                referrerPolicy="strict-origin-when-cross-origin"
              />
            </div>
            <p className="embedded-site-note">
              Scroll and explore inside the window. Networthy remains a separate live website; Wyatt Kaufman’s navigation stays above.
            </p>
          </div>
        </div>
      </section>

      <section className="project-case project-blue" aria-labelledby="acridge-title">
        <div className="case-index"><span>Project 02</span><p>Acridge</p></div>
        <div className="case-layout reverse">
          <div className="case-copy">
            <p className="mini-label">Case study framework</p>
            <h2 id="acridge-title">Acridge</h2>
            <p className="case-lead">
              A closer look at my work connected to Acridge, with space for the context, responsibilities, process, and takeaways.
            </p>
            <div className="case-facts">
              <div><span>Context</span><p>Add the project background</p></div>
              <div><span>Contribution</span><p>Add what you worked on</p></div>
              <div><span>In progress</span><p>Add work samples and notes</p></div>
              <div><span>Takeaways</span><p>Add what the experience taught you</p></div>
            </div>
          </div>
          <div className="project-canvas acridge-canvas" aria-label="Reserved visual area for Acridge">
            <span>Acridge visual / documents / process</span>
            <i /><i />
          </div>
        </div>
      </section>

      <section className="speaker-section" aria-labelledby="speaker-title">
        <div className="case-index light"><span>Interest 03</span><p>Speaker systems</p></div>
        <div className="speaker-layout">
          <div className="speaker-copy">
            <p className="mini-label">Hands-on learning</p>
            <h2 id="speaker-title">Building better<br /><em>listening experiences.</em></h2>
            <p>
              I enjoy learning how speaker systems come together—from equipment selection and placement to setup and refinement. This space documents what I’m learning and the systems I explore.
            </p>
            <div className="speaker-topics">
              <span>Equipment selection</span><span>Room &amp; placement</span><span>Signal path</span><span>Tuning &amp; listening</span>
            </div>
          </div>
          <div className="speaker-visual" aria-label="Reserved area for speaker system photographs and setup diagrams">
            <div className="speaker-unit"><i /><i /><i /></div>
            <div className="sound-lines"><i /><i /><i /></div>
            <p>Add setup photo / equipment / diagram</p>
          </div>
        </div>
      </section>

      <section className="idea-section" aria-labelledby="ideas-title">
        <div className="section-kicker"><span>04</span><p>Interest notebook</p></div>
        <div className="idea-heading">
          <h2 id="ideas-title">Questions worth<br /><em>following.</em></h2>
          <p>A place for developing interests, experiments, and work that is not finished yet.</p>
        </div>
        <div className="idea-cards">
          <article><span>01</span><h3>Economics &amp; decisions</h3><p>Questions about incentives, behavior, markets, and the systems behind everyday choices.</p></article>
          <article><span>02</span><h3>AI &amp; learning</h3><p>Exploring how artificial intelligence changes the way people find information and develop new skills.</p></article>
          <article><span>03</span><h3>Visual storytelling</h3><p>Connecting photography, place, and observation through focused collections and photo essays.</p></article>
        </div>
      </section>

      <section className="project-contact">
        <p>Have an opportunity or shared interest?</p>
        <h2>Let’s talk.</h2>
        <a className="button button-light" href="/#contact">Contact me <span>↗</span></a>
      </section>

      <SiteFooter />
    </main>
  );
}
