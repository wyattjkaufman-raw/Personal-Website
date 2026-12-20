import type { Metadata } from "next";
import { SiteFooter, SiteHeader } from "../components/SiteChrome";
import { Gallery } from "./Gallery";

export const metadata: Metadata = {
  title: "Photography — Wyatt Kaufman",
  description: "UW football, travel, street, portrait and commissioned photography by Wyatt Kaufman.",
};

export default function PhotographyPage() {
  return (
    <div id="top">
      <SiteHeader active="photography" />
      <main className="inner light" id="content">
        <div className="shell content-width">
          <Gallery />
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
