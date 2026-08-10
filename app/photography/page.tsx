import type { Metadata } from "next";
import { SiteFooter, SiteHeader } from "../components/SiteChrome";

export const metadata: Metadata = {
  title: "Photography — Wyatt Kaufman",
  description: "Places, people, and details photographed by Wyatt Kaufman.",
};

const gallery = [
  { number: "01", label: "Featured photograph", caption: "A place worth remembering", className: "gallery-feature" },
  { number: "02", label: "Portrait photograph", caption: "People", className: "gallery-portrait" },
  { number: "03", label: "Detail photograph", caption: "Small observations", className: "gallery-square" },
  { number: "04", label: "Landscape photograph", caption: "Places", className: "gallery-wide" },
  { number: "05", label: "Street photograph", caption: "Passing moments", className: "gallery-standard" },
  { number: "06", label: "Travel photograph", caption: "Elsewhere", className: "gallery-tall" },
  { number: "07", label: "People or event photograph", caption: "In motion", className: "gallery-standard" },
  { number: "08", label: "Closing photograph", caption: "Last frame", className: "gallery-closing" },
];

export default function PhotographyPage() {
  return (
    <main id="top" className="inner-page photography-page">
      <SiteHeader active="photography" />

      <section className="page-hero">
        <p className="eyebrow"><span /> Through my lens</p>
        <div>
          <h1>Photography</h1>
          <p>A collection of places, people, and details that have caught my attention.</p>
        </div>
        <div className="page-index">
          <span>Visual archive</span>
          <span>Places · People · Details</span>
        </div>
      </section>

      <section className="gallery-section" aria-labelledby="gallery-title">
        <div className="gallery-intro">
          <p className="mini-label">Selected frames</p>
          <h2 id="gallery-title">Photography helps me slow down and pay attention.</h2>
          <p>
            This page is designed with enough space for images to lead. Add your photographs over time, then use captions only when a location, date, or short story adds something meaningful.
          </p>
        </div>

        <div className="collection-filter" aria-label="Future photography collections">
          <span className="active">All work</span><span>Places</span><span>People</span><span>Details</span>
        </div>

        <div className="editorial-gallery">
          {gallery.map((item) => (
            <figure className={"gallery-item " + item.className} key={item.number}>
              <div className="gallery-placeholder"><span>Add {item.label.toLowerCase()}</span></div>
              <figcaption><span>{item.number}</span><p>{item.caption}</p><span>Location / Date</span></figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="gallery-cta">
        <p className="mini-label">The collection will keep growing</p>
        <h2>Every photograph begins with noticing.</h2>
        <a className="button button-navy" href="/#contact">Start a conversation <span>↗</span></a>
      </section>

      <SiteFooter />
    </main>
  );
}
