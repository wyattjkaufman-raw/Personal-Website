import Image from "next/image";
import { Peaks } from "./components/Peaks";
import { SiteFooter, SiteHeader } from "./components/SiteChrome";

const highlights = [
  ["uw-football", "uw-goal-line-run", "UW Football"],
  ["travel", "space-needle-seaplane", "Travel & Street"],
  ["selected", "blue-angels-jet", "Blue Angels jet, selected photographs"],
  ["commissioned", "porsche-track-pan", "Motion & Commissioned"],
];

export default function Home() {
  return (
    <div id="top">
      <SiteHeader />
      <main id="content">
        <section className="hero shell" aria-labelledby="hero-title">
          <div className="introduction">
            <div>
              <h1 id="hero-title">Wyatt <span>Kaufman</span></h1>
              <p>I study economics at the University of Washington. I build software and run a photography business in Seattle.</p>
              <a href="/projects" className="button micro">View projects</a>
            </div>
            <a href="#about" className="explore micro">About me</a>
          </div>
          <Peaks />
        </section>

        <section className="about light" id="about" aria-labelledby="about-title">
          <div className="shell bio content-width">
            <div className="story">
              <h2 id="about-title">About me</h2>
              <p className="lead">I started MediaByWyatt in 2024. Since then, I’ve photographed <a href="/photography#commissioned">Porsches at Oulton Park</a> and spent a season on the sidelines with <a href="/photography#uw-football">UW Football</a>.</p>
              <p>Running a business made economics personal for me. When I quote a shoot, I have to price the time I’ll spend editing, too. And if I raise my rates, how many bookings can I afford to lose?</p>
              <p>I like building tools to work through those questions. My latest project, <a href="/projects#strana">Strana</a>, lets business owners test an idea with a consultant and come back later to see how close their forecast was.</p>
            </div>
            <section className="currently offset" aria-labelledby="current-title">
              <div className="current-header">
                <h3 id="current-title">Currently</h3>
                <Image className="portrait" src="/portraits/smile.webp" alt="Wyatt Kaufman smiling in a charcoal suit and navy tie"
                  width={1728} height={2304} loading="eager" unoptimized />
              </div>
              <dl>
                <div><dt>Studying</dt><dd>Economics at the University of Washington</dd></div>
                <div><dt>Consulting</dt><dd>Montlake Consulting Group</dd></div>
                <div><dt>Building</dt><dd><a href="/projects#strana">Strana</a> and <a href="/projects#networthy">Networthy</a></dd></div>
                <div><dt>Off campus</dt><dd>Cycling, photography and hi-fi audio</dd></div>
              </dl>
            </section>
          </div>
        </section>

        <section className="photo-strip light" aria-labelledby="photo-title">
          <div className="shell content-width">
            <div className="section-title">
              <h2 id="photo-title">Photography</h2>
              <a className="action" href="/photography">View gallery</a>
            </div>
            <div className="highlights">
              {highlights.map(([collection, photo, label]) => (
                <a href={`/photography#${collection}`} key={photo} aria-label={label}>
                  <Image src={`/thumbs/${photo}.webp`} width={600} height={400} loading="eager" unoptimized alt="" />
                </a>
              ))}
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
