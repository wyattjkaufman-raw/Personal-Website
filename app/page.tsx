import Image from "next/image";
import { SiteFooter, SiteHeader } from "./components/SiteChrome";

const currentItems = [
  { label: "Studying", value: "Economics and related coursework at the University of Washington" },
  { label: "Exploring", value: "How AI is changing the way people learn, work, and make decisions" },
  { label: "Creating", value: "Personal projects and photography" },
  { label: "Interested in", value: "Technology, sound systems, planning, and practical problem solving" },
];

const focusAreas = [
  {
    number: "01",
    title: "Economics",
    subtitle: "Systems & incentives",
    text: "Understanding how incentives, institutions, and individual decisions shape outcomes.",
  },
  {
    number: "02",
    title: "Artificial Intelligence",
    subtitle: "Tools & possibility",
    text: "Learning how emerging AI tools can expand what people understand, create, and accomplish.",
  },
  {
    number: "03",
    title: "Photography",
    subtitle: "Observation & story",
    text: "Using a camera to notice details, document places, and see familiar things more carefully.",
  },
];

export default function Home() {
  return (
    <main>
      <SiteHeader />

      <section className="hero" id="top" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="eyebrow"><span /> University of Washington student</p>
          <h1 id="hero-title">Exploring economics, AI, and the ideas shaping our future.</h1>
          <p className="hero-intro">
            I’m Wyatt Kaufman, a University of Washington student with a strong interest in economics and artificial intelligence. I also pursue photography as a way to observe and better understand the world around me.
          </p>
          <div className="hero-actions">
            <a className="button button-light" href="/projects">View my projects <span>↗</span></a>
            <a className="text-link" href="/photography">Explore photography <span>↗</span></a>
          </div>
          <div className="hero-note" aria-hidden="true">
            <span>Focus</span>
            <p>Economics · Artificial Intelligence<br />Photography · Technology</p>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-color-block" aria-hidden="true" />
          <div className="hero-outline" aria-hidden="true" />
          <div className="dot-field" aria-hidden="true">
            {Array.from({ length: 20 }).map((_, index) => <i key={index} />)}
          </div>
          <figure className="portrait-frame">
            <Image
              src="/wyatt-portrait-final.png"
              alt="Wyatt Kaufman smiling with his arms crossed in a dark suit"
              width={1024}
              height={1536}
              priority
              sizes="(max-width: 800px) 88vw, 46vw"
            />
            <figcaption><span>Wyatt Kaufman</span><span>UW Student</span></figcaption>
          </figure>
          <p className="side-note">University of Washington · Seattle</p>
        </div>
      </section>

      <section className="section about" id="about" aria-labelledby="about-title">
        <div className="section-kicker"><span>01</span><p>About me</p></div>
        <div className="section-heading about-heading">
          <h2 id="about-title">Curious by nature.<br /><em>Analytical in practice.</em></h2>
          <p>
            I’m drawn to questions about how systems work, how technology changes them, and how thoughtful ideas become useful in the real world.
          </p>
        </div>

        <div className="about-grid">
          <div className="about-story">
            <p className="large-copy">
              I’m a University of Washington student interested in the intersection of economics, emerging technology, and real-world problem solving.
            </p>
            <p>
              I enjoy learning through both study and hands-on work—whether that means examining economic incentives, exploring a new application of AI, developing a project, configuring a speaker system, or heading out with a camera.
            </p>
            <div className="values" aria-label="Personal qualities">
              <span>Curiosity</span><span>Analysis</span><span>Creativity</span><span>Follow-through</span>
            </div>
          </div>

          <aside className="currently" aria-labelledby="currently-title">
            <div className="card-heading">
              <p id="currently-title">Currently…</p>
              <span>Areas of focus</span>
            </div>
            {currentItems.map((item) => (
              <div className="current-row" key={item.label}>
                <span>{item.label}</span>
                <p>{item.value}</p>
              </div>
            ))}
          </aside>
        </div>

        <div className="focus-grid" aria-label="Primary interests">
          {focusAreas.map((area) => (
            <article className="focus-card" key={area.number}>
              <div><span>{area.number}</span><p>{area.subtitle}</p></div>
              <h3>{area.title}</h3>
              <p>{area.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="pathways" aria-labelledby="pathways-title">
        <div className="section-kicker"><span>02</span><p>Explore</p></div>
        <div className="pathways-intro">
          <h2 id="pathways-title">Two sides of how<br />I <em>learn and create.</em></h2>
          <p>Explore the work in depth on dedicated pages with more room for projects, process, and photographs.</p>
        </div>
        <div className="pathway-grid">
          <a className="pathway-card pathway-projects" href="/projects">
            <div className="pathway-top"><span>Selected work</span><span>01 ↗</span></div>
            <div className="pathway-art project-art" aria-hidden="true"><i /><i /><i /></div>
            <div>
              <h3>Projects</h3>
              <p>Networthy—with a live interactive preview—Acridge, speaker systems, and the thinking behind what I build.</p>
            </div>
          </a>
          <a className="pathway-card pathway-photography" href="/photography">
            <div className="pathway-top"><span>Visual collection</span><span>02 ↗</span></div>
            <div className="pathway-art photo-art" aria-hidden="true"><i /><i /></div>
            <div>
              <h3>Photography</h3>
              <p>Places, people, and small details seen through my lens.</p>
            </div>
          </a>
        </div>
      </section>

      <section className="contact" id="contact" aria-labelledby="contact-title">
        <div className="contact-number">03</div>
        <p className="eyebrow"><span /> Contact</p>
        <h2 id="contact-title">Let’s connect.</h2>
        <p className="contact-intro">
          Whether you’d like to discuss an opportunity, a project, economics, AI, photography, or a shared interest, I’d be glad to hear from you.
        </p>
        <div className="contact-grid">
          <a className="contact-option" href="mailto:wyattjkaufman@gmail.com">
            <span>01 / Email</span>
            <p>wyattjkaufman@gmail.com</p>
          </a>
          <a
            className="contact-option"
            href="https://www.linkedin.com/in/wyattkaufman"
            target="_blank"
            rel="noreferrer"
          >
            <span>02 / LinkedIn</span>
            <p>linkedin.com/in/wyattkaufman</p>
          </a>
          <div className="contact-option">
            <span>03 / University</span>
            <p>University of Washington</p>
          </div>
        </div>
        <div className="availability">
          <span className="status-dot" />
          <p>Seattle, Washington · Open to thoughtful opportunities and conversations</p>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
