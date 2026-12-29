import React from "react";
import type { Metadata } from "next";
import { prisma, isDatabaseConfigured } from "@/lib/prisma";
import { getSiteSettings } from "@/lib/settings";
import { FALLBACK_EVENTS } from "@/lib/fallback-data";
import { SiteShell } from "@/components/layout/SiteShell";
import { EventsClient } from "@/components/events/EventsClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Events & Exhibitions",
  description: "Explore exhibitions WhiteFire Diamonds attended (Singapore G31, IIJS, 100+ shows), events conducted, and featured jewellery showcases with fixed prices.",
};

export default async function EventsPage() {
  const settings = await getSiteSettings();
  let events: any[] = [];
  if (isDatabaseConfigured) {
    try {
      events = await prisma.event.findMany({
        where: { isPublished: true },
        orderBy: [{ isFeatured: "desc" }, { sortOrder: "asc" }, { createdAt: "desc" }],
      });
    } catch {
      // fall through
    }
  }
  const finalEvents = events.length > 0 ? events : FALLBACK_EVENTS;

  return (
    <SiteShell settings={settings}>
      <EventsClient events={finalEvents} />
    </SiteShell>
  );
}
