import type { Metadata } from "next";
import { SiteFooter, SiteHeader } from "../components/SiteChrome";
import { Projects } from "./Projects";

export const metadata: Metadata = {
  title: "Projects — Wyatt Kaufman",
  description: "Try four tools I’ve built for pricing, saving money, preparing quotes and measuring demand.",
};

export default function ProjectsPage() {
  return (
    <div id="top">
      <SiteHeader active="projects" />
      <main className="inner light" id="content">
        <div className="shell content-width">
          <div className="page-heading">
            <h1>Projects</h1>
          </div>
          <Projects />
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
