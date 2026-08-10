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
          <span>Networthy · Acridge · Speaker systems</span>
        </div>
      </section>

      <section className="project-case project-light" aria-labelledby="networthy-title">
        <div className="case-index"><span>Project 01</span><p>Networthy</p></div>
        <div className="case-layout">
          <div className="case-copy">
            <p className="mini-label">Case study framework</p>
            <h2 id="networthy-title">Networthy</h2>
            <p className="case-lead">
              An overview of Networthy, including the idea, my involvement, the planning process, and what I learned along the way.
            </p>
            <div className="case-facts">
              <div><span>Overview</span><p>Add the purpose and context</p></div>
              <div><span>My role</span><p>Add your responsibilities</p></div>
              <div><span>Process</span><p>Add planning and development notes</p></div>
              <div><span>Reflection</span><p>Add outcomes and lessons learned</p></div>
            </div>
          </div>
          <div className="project-canvas networthy-canvas" aria-label="Reserved visual area for Networthy">
            <span>Networthy visual / website / planning</span>
            <i /><i /><i />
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
