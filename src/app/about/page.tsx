import React from "react";
import type { Metadata } from "next";
import { getSiteSettings } from "@/lib/settings";
import { SiteShell } from "@/components/layout/SiteShell";
import { AboutClient } from "@/components/about/AboutClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "About Us — Heritage & Leadership",
  description:
    "Discover the Bothra family legacy behind WhiteFire Diamonds India Pvt Ltd, Gee Beers Exports, Belgium associations, and award-winning Director Karan Bothra.",
};

export default async function AboutPage() {
  const settings = await getSiteSettings();
  return (
    <SiteShell settings={settings}>
      <AboutClient />
    </SiteShell>
  );
}
