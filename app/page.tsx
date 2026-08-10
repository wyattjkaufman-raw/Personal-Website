import Image from "next/image";

const currentItems = [
  { label: "Learning", value: "How thoughtful systems turn ideas into action" },
  { label: "Reading", value: "Stories about craft, place, and creative work" },
  { label: "Exploring", value: "New landscapes through a camera lens" },
  { label: "Working on", value: "A more intentional home for my work" },
];

const timeline = [
  { year: "Now", text: "Building, photographing, and collecting ideas worth pursuing." },
  { year: "Next", text: "Turning experiments into thoughtful, useful experiences." },
  { year: "Always", text: "Staying curious, paying attention, and making things with care." },
];

const collections = ["Landscapes", "People", "Travel", "Street", "Details"];

const projects = [
  {
    number: "01",
    status: "In progress",
    title: "This digital home",
    description:
      "A personal website designed as both portfolio and living notebook—where finished work can sit beside the thinking that shaped it.",
    tags: ["Website", "Design", "Planning"],
  },
  {
    number: "02",
    status: "Collecting",
    title: "Stories in photographs",
    description:
      "A growing set of place-based photo essays that connect individual images through atmosphere, memory, and small observed details.",
    tags: ["Photography", "Storytelling", "Travel"],
  },
  {
    number: "03",
    status: "Exploring",
    title: "Better planning systems",
    description:
      "Experiments in making plans feel flexible, visual, and useful—without losing the unexpected ideas that appear along the way.",
    tags: ["Systems", "Notes", "Experiments"],
  },
];

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="Wyatt Kaufman, back to top">
          <span>WK</span>
          Wyatt Kaufman
        </a>
        <nav aria-label="Main navigation">
          <a href="#about">About</a>
          <a href="#photography">Photography</a>
          <a href="#projects">Projects</a>
          <a className="nav-contact" href="#contact">Contact</a>
        </nav>
      </header>

      <section className="hero" id="top" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="eyebrow"><span /> Photographer · Builder · Planner</p>
          <h1 id="hero-title">Turning curiosity into things worth sharing.</h1>
          <p className="hero-intro">
            I’m Wyatt—a photographer, builder, and planner interested in turning ideas into thoughtful experiences.
          </p>
          <div className="hero-actions">
            <a className="button button-light" href="#projects">Explore my work <span>↗</span></a>
            <a className="text-link" href="#photography">View photography <span>↓</span></a>
          </div>
          <div className="hero-note" aria-hidden="true">
            <span>01</span>
            <p>Ideas, images &amp;<br />works in progress</p>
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
              src="/wyatt-portrait.jpg"
              alt="Wyatt Kaufman smiling in a dark suit"
              width={723}
              height={1086}
              priority
              sizes="(max-width: 800px) 86vw, 46vw"
            />
            <figcaption><span>Portrait</span><span>2026</span></figcaption>
          </figure>
          <p className="side-note">Based in California · Open to ideas</p>
        </div>
      </section>

      <section className="section about" id="about" aria-labelledby="about-title">
        <div className="section-kicker"><span>01</span><p>About me</p></div>
        <div className="section-heading about-heading">
          <h2 id="about-title">A working portrait,<br /><em>still being made.</em></h2>
          <p>
            I’m drawn to the space between a good idea and the finished thing: the questions, rough notes, detours, and decisions that give work its character.
          </p>
        </div>

        <div className="about-grid">
          <div className="about-story">
            <p className="large-copy">
              I use photography to pay closer attention, planning to give ideas shape, and design to bring them into the world.
            </p>
            <p>
              This site is a place for both outcomes and process—a growing record of what I’ve made, what I’m learning, and what has captured my attention lately.
            </p>
            <div className="values" aria-label="Personal values">
              <span>Curiosity</span><span>Care</span><span>Clarity</span><span>Follow-through</span>
            </div>
          </div>

          <aside className="currently" aria-labelledby="currently-title">
            <div className="card-heading">
              <p id="currently-title">Currently…</p>
              <span>Updated occasionally</span>
            </div>
            {currentItems.map((item) => (
              <div className="current-row" key={item.label}>
                <span>{item.label}</span>
                <p>{item.value}</p>
              </div>
            ))}
          </aside>
        </div>

        <div className="timeline-wrap">
          <p className="mini-label">A short timeline</p>
          <div className="timeline">
            {timeline.map((item) => (
              <article key={item.year}>
                <span>{item.year}</span>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>

        <div className="facts-strip">
          <p>Three things worth knowing</p>
          <span>01 · I notice the small details</span>
          <span>02 · I enjoy a well-made plan</span>
          <span>03 · I’ll take the scenic route</span>
        </div>
      </section>

      <section className="section photography" id="photography" aria-labelledby="photography-title">
        <div className="section-kicker light"><span>02</span><p>Photography</p></div>
        <div className="section-heading photo-heading">
          <h2 id="photography-title">Places, moments,<br />and the space <em>between.</em></h2>
          <p>
            A gallery organized as stories rather than a stream—images connected by place, atmosphere, and memory.
          </p>
        </div>

        <div className="collection-filter" aria-label="Photography collection ideas">
          {collections.map((collection, index) => (
            <span className={index === 0 ? "active" : ""} key={collection}>{collection}</span>
          ))}
        </div>

        <div className="photo-grid">
          <figure className="photo-slot slot-large">
            <div><span>Add featured landscape</span></div>
            <figcaption><span>01 / Featured story</span><p>Somewhere worth remembering</p></figcaption>
          </figure>
          <figure className="photo-slot slot-tall">
            <div><span>Add portrait or street image</span></div>
            <figcaption><span>02 / Observed</span><p>A passing moment</p></figcaption>
          </figure>
          <figure className="photo-slot slot-small">
            <div><span>Add detail photograph</span></div>
            <figcaption><span>03 / Detail</span><p>What caught my eye</p></figcaption>
          </figure>
          <figure className="photo-slot slot-wide">
            <div><span>Add travel photograph</span></div>
            <figcaption><span>04 / On the road</span><p>Notes from elsewhere</p></figcaption>
          </figure>
        </div>

        <article className="behind-photo">
          <div className="behind-placeholder"><span>Behind-the-photo image</span></div>
          <div className="behind-copy">
            <p className="mini-label">Behind the photo · No. 01</p>
            <h3>The story beyond the frame.</h3>
            <p>
              Selected photographs can open into a short field note: where I was, what made me stop, and the choices that shaped the final image.
            </p>
            <div className="camera-note"><span>Location</span><p>Add place</p><span>Camera</span><p>Add equipment</p></div>
          </div>
        </article>
      </section>

      <section className="section projects" id="projects" aria-labelledby="projects-title">
        <div className="section-kicker"><span>03</span><p>Projects &amp; interests</p></div>
        <div className="section-heading projects-heading">
          <h2 id="projects-title">The things I make,<br />and <em>how I get there.</em></h2>
          <p>
            Finished work is only part of the story. These case studies make room for planning, false starts, decisions, and what I learned along the way.
          </p>
        </div>

        <div className="projects-list">
          {projects.map((project) => (
            <article className="project-card" key={project.number}>
              <div className="project-topline"><span>{project.number}</span><p>{project.status}</p></div>
              <div className="project-blank" aria-label={`Reserved image area for ${project.title}`}>
                <span>Project image / planning notes</span>
              </div>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="project-tags">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
              <a href="#contact" aria-label={`Discuss ${project.title}`}>View the process <span>↗</span></a>
            </article>
          ))}
        </div>

        <div className="process-band" aria-label="Case study structure">
          <p>Each case study</p>
          <ol>
            <li><span>01</span>Why it began</li>
            <li><span>02</span>Planning &amp; early notes</li>
            <li><span>03</span>Challenges &amp; choices</li>
            <li><span>04</span>Result &amp; reflection</li>
          </ol>
        </div>

        <div className="idea-garden">
          <div>
            <p className="mini-label">The idea garden</p>
            <h3>Not everything needs to be finished to be worth sharing.</h3>
          </div>
          <p>
            A living collection of questions, sketches, future projects, and experiments—kept visible so the best ones have a chance to grow.
          </p>
          <div className="idea-list">
            <span>Photo essays about familiar places</span>
            <span>A visual system for better trips</span>
            <span>Small websites with a strong point of view</span>
            <span>Tools that make planning feel lighter</span>
          </div>
        </div>

        <div className="interests">
          <p className="mini-label">A constellation of interests</p>
          <div>
            {[
              ["Photography", "01"], ["Design", "02"], ["Technology", "03"],
              ["Travel", "04"], ["Planning", "05"], ["Music", "06"],
            ].map(([interest, number]) => <span key={interest}>{interest}<sup>{number}</sup></span>)}
          </div>
        </div>
      </section>

      <section className="contact" id="contact" aria-labelledby="contact-title">
        <div className="contact-number">04</div>
        <p className="eyebrow"><span /> Contact me</p>
        <h2 id="contact-title">Let’s make something<br /><em>worth talking about.</em></h2>
        <p className="contact-intro">
          Have a project in mind, want to talk photography, or simply found something here interesting? I’d be happy to hear from you.
        </p>
        <div className="contact-grid" id="contact-details">
          <div className="contact-option">
            <span>01 / Email</span>
            <p>Add your preferred email</p>
          </div>
          <div className="contact-option">
            <span>02 / Photography</span>
            <p>Add your photo profile</p>
          </div>
          <div className="contact-option">
            <span>03 / Professional</span>
            <p>Add your professional profile</p>
          </div>
        </div>
        <div className="availability">
          <span className="status-dot" />
          <p>Based in California · Pacific time · Open to thoughtful collaborations</p>
        </div>
      </section>

      <footer>
        <a className="wordmark footer-mark" href="#top"><span>WK</span>Wyatt Kaufman</a>
        <p>A personal collection of ideas, images, and works in progress.</p>
        <a href="#top">Back to top ↑</a>
      </footer>
    </main>
  );
}
