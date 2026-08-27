import type { Metadata } from "next";
import Image from "next/image";
import { SiteFooter, SiteHeader } from "../components/SiteChrome";

export const metadata: Metadata = {
  title: "Photography — Wyatt Kaufman",
  description: "UW Football, travel, portrait, automotive, and commissioned photography by Wyatt Kaufman.",
};

type Photograph = {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
};

type Collection = {
  id: string;
  number: string;
  title: string;
  note: string;
  images: Photograph[];
};

const collections: Collection[] = [
  {
    id: "uw-football",
    number: "01",
    title: "UW Football",
    note: "The quiet before kickoff, the rush of the tunnel, and the people who make Husky Stadium move.",
    images: [
      { src: "/photography/uw-quarterback-kneeling.jpg", alt: "Washington quarterback kneeling on the purple turf before kickoff", caption: "Before kickoff", width: 1466, height: 2200 },
      { src: "/photography/husky-stadium-entrance.jpg", alt: "Washington football entrance with smoke, band, crowd, and team at Husky Stadium", caption: "Husky Stadium", width: 2200, height: 1466 },
      { src: "/photography/uw-player-tunnel.jpg", alt: "Washington player number one emerging from the purple stadium tunnel", caption: "Into the light", width: 1760, height: 2200 },
      { src: "/photography/uw-goal-line-run.jpg", alt: "Washington ball carrier turning toward the end zone against Rutgers defenders", caption: "Goal-line turn", width: 2200, height: 1466 },
      { src: "/photography/uw-player-four.jpg", alt: "Washington player number four smiling toward the camera on the field", caption: "Gameday energy", width: 2200, height: 1466 },
      { src: "/photography/uw-quarterback-tunnel.jpg", alt: "Washington quarterback number nine waiting at the mouth of the tunnel", caption: "Tunnel vision", width: 2200, height: 1466 },
      { src: "/photography/uw-captain-portrait.jpg", alt: "Close portrait of a Washington captain in black uniform and gold helmet", caption: "Captain", width: 1466, height: 2200 },
      { src: "/photography/uw-lineman-portrait.jpg", alt: "Washington lineman number seventy at field level beneath a bright sky", caption: "Field level", width: 1466, height: 2200 },
      { src: "/photography/uw-end-zone-catch.jpg", alt: "Washington receiver leaping for a warmup catch in the end zone", caption: "High point", width: 1466, height: 2200 },
      { src: "/photography/uw-practice-reception.jpg", alt: "Washington receiver jumping for a catch during indoor practice", caption: "Practice reps", width: 2200, height: 1466 },
      { src: "/photography/uw-football-team-arrival.jpg", alt: "Washington football players walking together in suits on game day", caption: "The arrival", width: 2200, height: 1466 },
      { src: "/photography/uw-supa-sam.jpg", alt: "Washington stadium DJ Supa Sam at his booth in purple", caption: "Supa Sam", width: 2200, height: 1466 },
      { src: "/photography/uw-flag-runner.jpg", alt: "Washington flag runner carrying a large purple flag through the end zone", caption: "Washington", width: 1466, height: 2200 },
      { src: "/photography/uw-rutgers-surreal.jpg", alt: "Surreal edited photograph of Washington and Rutgers players facing one another", caption: "Collision study", width: 2200, height: 1466 },
      { src: "/photography/uw-pre-game-football-toss.jpg", alt: "Washington player balancing a football during pregame at an empty Husky Stadium", caption: "Pregame ritual", width: 1466, height: 2200 },
    ],
  },
  {
    id: "travel",
    number: "02",
    title: "Travel & Street",
    note: "Unexpected geometry, passing gestures, and scenes that make a place feel distinct.",
    images: [
      { src: "/photography/coastal-vans.jpg", alt: "Two white camper vans parked beneath coastal hills", caption: "Coastal study", width: 2200, height: 936 },
      { src: "/photography/bicycle-above-the-hills.jpg", alt: "A bicycle balanced above a hillside beneath an open sky", caption: "Bicycle above the hills", width: 2200, height: 1466 },
      { src: "/photography/space-needle-seaplane.jpg", alt: "A seaplane passing the Space Needle with the Olympic Mountains behind", caption: "Seattle crossing", width: 2200, height: 1466 },
      { src: "/photography/split-courtyard.jpg", alt: "A child walking across a quiet arched courtyard", caption: "Across the square", width: 2200, height: 1466 },
      { src: "/photography/women-and-pigeons.jpg", alt: "Woman in a striped shirt seated against a stone wall among pigeons", caption: "Company", width: 2200, height: 1466 },
      { src: "/photography/adriatic-lighthouse.jpg", alt: "Small red and white lighthouse beside a calm beach", caption: "Red and white", width: 1466, height: 2200 },
      { src: "/photography/child-in-arched-gateway.jpg", alt: "Silhouette of a child crossing through a sunlit arched gateway", caption: "Through the gate", width: 1466, height: 2200 },
      { src: "/photography/adriatic-lifeguard-chair.jpg", alt: "White lifeguard chair framed by palms and blue sky", caption: "Lifeguard station", width: 1466, height: 2200 },
      { src: "/photography/seattle-pedicab.jpg", alt: "Pedicab rider gesturing while stopped on a sunny Seattle street", caption: "Street signal", width: 2200, height: 1466 },
      { src: "/photography/blue-angels-jet.jpg", alt: "Blue Angels jet banking through a bright sky in black and white", caption: "Blue Angel", width: 2200, height: 1474 },
    ],
  },
  {
    id: "portraits",
    number: "03",
    title: "Portraits",
    note: "Natural light, a strong sense of place, and enough room for personality to come through.",
    images: [
      { src: "/photography/wyatt-kaufman-portrait.jpg", alt: "Wyatt Kaufman in a navy suit outdoors", caption: "Wyatt", width: 1466, height: 2200 },
      { src: "/photography/golden-field-portrait.jpg", alt: "Young woman seated beneath a tree in golden evening light", caption: "Under the tree", width: 2200, height: 1466 },
      { src: "/photography/golden-hour-field-portrait.jpg", alt: "Young woman in a white dress standing in a sunlit field", caption: "Golden field", width: 1466, height: 2200 },
      { src: "/photography/lighthouse-portrait-dance.jpg", alt: "Two friends dancing in front of a lighthouse at sunset", caption: "Lighthouse dance", width: 1467, height: 2200 },
      { src: "/photography/shoreline-sunset-portrait.jpg", alt: "Young woman in a white dress standing beside the water at sunset", caption: "Last light", width: 2200, height: 1466 },
      { src: "/photography/shoreline-sunset-vertical.jpg", alt: "Full-length shoreline portrait in warm sunset light", caption: "At the waterline", width: 1466, height: 2200 },
      { src: "/photography/shoreline-friends-sunset.jpg", alt: "Two friends holding hands in the water beneath the setting sun", caption: "Together", width: 1466, height: 2200 },
      { src: "/photography/shoreline-friends-embrace.jpg", alt: "Two friends embracing in the water at golden hour", caption: "Sunset embrace", width: 2200, height: 1466 },
      { src: "/photography/shoreline-portrait-yellow-dress.jpg", alt: "Young woman in a yellow dress standing at the edge of the water", caption: "Shoreline portrait", width: 1466, height: 2200 },
      { src: "/photography/outdoor-portrait-white-dress.jpg", alt: "Close outdoor portrait of a young woman in a white dress", caption: "Soft light", width: 1466, height: 2200 },
    ],
  },
  {
    id: "commissioned",
    number: "04",
    title: "Motion & Commissioned",
    note: "Architecture, machines, and live sport—cleanly composed without losing a sense of motion.",
    images: [
      { src: "/photography/porsche-gt3-pit-lane.jpg", alt: "Blue Porsche GT3 moving through the Oulton Park pit lane", caption: "Pit exit", width: 1466, height: 2200 },
      { src: "/photography/porsche-track-pan.jpg", alt: "Blue Porsche photographed with a panning blur at speed", caption: "At speed", width: 2200, height: 1466 },
      { src: "/photography/porsche-pit-lane.jpg", alt: "Porsche waiting beside the garages at Oulton Park", caption: "Pit lane", width: 2200, height: 1466 },
      { src: "/photography/interior-fireplace.jpg", alt: "Bright staged living room with tiled fireplace and wood floors", caption: "Residential interior", width: 2200, height: 1466 },
      { src: "/photography/interior-kitchen.jpg", alt: "Warm wood kitchen with farmhouse sink and black countertops", caption: "Kitchen study", width: 2200, height: 1466 },
      { src: "/photography/night-lacrosse-check.jpg", alt: "Night lacrosse action as a ball carrier falls under a defensive check", caption: "Under the lights", width: 2200, height: 1466 },
      { src: "/photography/usc-lacrosse-team.jpg", alt: "USC lacrosse team posed together on the field", caption: "Team portrait", width: 1466, height: 2200 },
    ],
  },
];

export default function PhotographyPage() {
  return (
    <main id="top" className="inner-page photography-page photo-archive">
      <SiteHeader active="photography" />

      <section className="archive-hero" aria-labelledby="archive-title">
        <div className="archive-hero-copy">
          <p className="portfolio-kicker">Selected work · 42 photographs</p>
          <h1 id="archive-title">The<br /><em>photography</em><br />archive.</h1>
        </div>
        <figure className="archive-hero-frame">
          <Image
            src="/photography/uw-quarterback-kneeling.jpg"
            alt="Washington quarterback kneeling on the purple turf before kickoff"
            fill
            priority
            sizes="(max-width: 820px) 100vw, 58vw"
          />
          <figcaption><span>UW Football</span><span>Before kickoff</span></figcaption>
        </figure>
        <div className="archive-hero-note">
          <p>Sports, travel, portraiture, automotive, and commissioned work by Wyatt Kaufman.</p>
          <nav aria-label="Photography collections">
            {collections.map((collection) => (
              <a href={`#${collection.id}`} key={collection.id}><span>{collection.number}</span>{collection.title}</a>
            ))}
          </nav>
        </div>
      </section>

      <section className="archive-travel-lead" aria-labelledby="travel-lead-title">
        <header>
          <p className="portfolio-kicker">Travel studies</p>
          <h2 id="travel-lead-title">Found along the way.</h2>
          <a href="#travel">View the series <span>↓</span></a>
        </header>
        <figure>
          <Image src="/photography/coastal-vans.jpg" alt="Two white camper vans parked beneath coastal hills" fill sizes="(max-width: 820px) 100vw, 64vw" />
          <figcaption>Coastal study</figcaption>
        </figure>
        <figure>
          <Image src="/photography/bicycle-above-the-hills.jpg" alt="A bicycle balanced above a hillside beneath an open sky" fill sizes="(max-width: 820px) 100vw, 36vw" />
          <figcaption>Bicycle above the hills</figcaption>
        </figure>
      </section>

      {collections.map((collection) => (
        <section className="archive-collection" id={collection.id} key={collection.id} aria-labelledby={`${collection.id}-title`}>
          <header className="archive-collection-header">
            <span>{collection.number}</span>
            <h2 id={`${collection.id}-title`}>{collection.title}</h2>
            <p>{collection.note}</p>
            <span>{String(collection.images.length).padStart(2, "0")} frames</span>
          </header>
          <div className="archive-grid">
            {collection.images.map((item, index) => (
              <figure className="archive-frame" key={`${item.src}-${index}`}>
                <Image
                  src={item.src}
                  alt={item.alt}
                  width={item.width}
                  height={item.height}
                  sizes="(max-width: 720px) 100vw, (max-width: 1100px) 50vw, 33vw"
                />
                <figcaption><span>{item.caption}</span><span>{String(index + 1).padStart(2, "0")}</span></figcaption>
              </figure>
            ))}
          </div>
        </section>
      ))}

      <section className="archive-contact">
        <p className="portfolio-kicker">Available for select assignments</p>
        <h2>Have a story worth photographing?</h2>
        <a className="button button-light" href="/#contact">Start a conversation <span>↗</span></a>
      </section>

      <SiteFooter />
    </main>
  );
}
