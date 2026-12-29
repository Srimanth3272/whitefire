"use client";

import React, { useState } from "react";
import Link from "next/link";
import { MapPin, Calendar, Sparkles, X, ShieldCheck, ArrowRight } from "lucide-react";
import type { EventDTO, EventGalleryPhoto } from "@/lib/fallback-data";
import { formatCurrency, safeJsonParse } from "@/lib/utils";

export function EventsClient({ events }: { events: EventDTO[] }) {
  const [filter, setFilter] = useState<"ALL" | "ATTENDED" | "CONDUCTED" | "UPCOMING">("ALL");
  const [selectedEvent, setSelectedEvent] = useState<EventDTO | null>(null);

  const filtered = filter === "ALL" ? events : events.filter((e) => e.eventType === filter);
  const counts = {
    ALL: events.length,
    ATTENDED: events.filter((e) => e.eventType === "ATTENDED").length,
    CONDUCTED: events.filter((e) => e.eventType === "CONDUCTED").length,
    UPCOMING: events.filter((e) => e.eventType === "UPCOMING").length,
  };

  const labelFor = (t: string) => {
    if (t === "ATTENDED") return "Event Attended";
    if (t === "CONDUCTED") return "Event Conducted";
    return "Upcoming Showcase";
  };

  return (
    <div className="mx-auto max-w-[1380px] px-5 sm:px-8 py-14 sm:py-16">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
        <div>
          <p className="wf-eyebrow mb-2">100+ Trade Shows &amp; Exhibitions</p>
          <h1 className="font-serif text-4xl sm:text-6xl text-ivory">Events &amp; Exhibitions</h1>
          <p className="mt-3 text-sm text-ivory-muted max-w-2xl leading-relaxed">
            Highlights from exhibitions WhiteFire Diamonds attended across India and internationally (including Singapore Booth G31 &amp; IIJS), curated pavilions we conducted, and featured jewellery showcases with admin-fixed pricing.
          </p>
        </div>

        <Link href="/admin" className="wf-btn-outline self-start lg:self-auto text-xs py-2.5">
          <ShieldCheck className="h-3.5 w-3.5 text-gold-300" />
          Admin: Manage Events &amp; Costs
        </Link>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap gap-2.5 mb-10">
        {(
          [
            ["ALL", "All Events"],
            ["ATTENDED", "Events Attended"],
            ["CONDUCTED", "Events Conducted"],
            ["UPCOMING", "Upcoming"],
          ] as const
        ).map(([key, label]) => (
          <button
            key={key}
            type="button"
            onClick={() => setFilter(key)}
            className={`rounded-full px-5 py-2.5 text-xs font-medium border transition ${
              filter === key
                ? "bg-gold-gradient text-obsidian-950 border-transparent shadow-gold-pill"
                : "border-gold-400/20 bg-obsidian-850 text-ivory-muted hover:border-gold-400/50 hover:text-ivory"
            }`}
          >
            {label} ({counts[key]})
          </button>
        ))}
      </div>

      {/* Events Grid */}
      {filtered.length === 0 ? (
        <div className="wf-card py-20 text-center space-y-3">
          <Sparkles className="h-9 w-9 text-gold-400 mx-auto" />
          <p className="font-serif text-3xl text-ivory">No events listed in this category yet</p>
          <p className="text-xs text-ivory-dim">Authenticated administrators can add upcoming events, jewellery photos, and fixed costs inside /admin.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
          {filtered.map((ev) => {
            const gallery = safeJsonParse<EventGalleryPhoto[]>(ev.galleryImages, []);
            return (
              <div
                key={ev.id}
                className="wf-card group overflow-hidden flex flex-col cursor-pointer"
                onClick={() => setSelectedEvent(ev)}
              >
                <div className="relative h-72 overflow-hidden bg-obsidian-950">
                  <img
                    src={ev.coverImage}
                    alt={ev.title}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-obsidian-950/90 via-obsidian-950/20 to-transparent" />
                  <div className="absolute left-4 top-4 flex flex-wrap gap-2">
                    <span className={ev.eventType === "CONDUCTED" ? "wf-pill-gold" : "wf-badge"}>
                      {labelFor(ev.eventType)}
                    </span>
                    {ev.isFeatured && <span className="wf-badge">Featured</span>}
                  </div>
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-2 text-xs text-ivory-muted">
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 text-gold-300" /> {ev.location}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5 text-gold-300" /> {ev.eventDate}
                    </span>
                  </div>
                </div>

                <div className="p-6 flex flex-1 flex-col space-y-3">
                  <h2 className="font-serif text-3xl text-ivory group-hover:text-gold-100 transition leading-snug">
                    {ev.title}
                  </h2>
                  <p className="text-xs leading-relaxed text-ivory-muted">{ev.summary}</p>

                  {/* Showcase Mini Thumbnails */}
                  {gallery.length > 0 && (
                    <div className="flex items-center gap-2 pt-2">
                      {gallery.slice(0, 4).map((img, i) => (
                        <img
                          key={i}
                          src={img.url}
                          alt={img.caption || ev.title}
                          className="h-12 w-14 rounded-lg object-cover border border-gold-400/25"
                        />
                      ))}
                      {gallery.length > 4 && (
                        <span className="text-[11px] text-gold-300">+{gallery.length - 4} more</span>
                      )}
                    </div>
                  )}

                  <div className="mt-auto pt-4 border-t border-gold-400/10 flex items-center justify-between gap-3">
                    <div>
                      <p className="text-[10px] uppercase tracking-wider text-ivory-dim">
                        {ev.costLabel || "Event Pricing / Showcase"}
                      </p>
                      <p className="text-base font-medium text-gold-200">
                        {ev.fixedCost ? formatCurrency(ev.fixedCost, "INR") : "Trade Invitation / On Request"}
                      </p>
                    </div>
                    <span className="wf-link-arrow text-xs shrink-0">
                      Open Gallery <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Event Archival Strip from Uploaded Highlights */}
      <section className="mt-20">
        <div className="wf-divider mb-12" />
        <p className="wf-eyebrow mb-2">Archival Exhibition Highlights</p>
        <h2 className="font-serif text-3xl sm:text-4xl text-ivory mb-8">Moments Across Our Global Journey</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {[
            { src: "/images/events/event-pavilion.jpg", cap: "Signature Booth" },
            { src: "/images/events/event-mine-to-market.jpg", cap: "Mine to Market" },
            { src: "/images/events/event-recognition.jpg", cap: "Partner Recognition" },
            { src: "/images/events/event-diamond-display.jpg", cap: "Diamond Lounge" },
            { src: "/images/events/event-trade-stall.jpg", cap: "Trade Stall" },
            { src: "/images/events/event-singapore.jpg", cap: "Singapore G31" },
          ].map((photo) => (
            <div key={photo.src} className="wf-card overflow-hidden">
              <img src={photo.src} alt={photo.cap} className="h-36 w-full object-cover" />
              <p className="p-2.5 text-center text-[11px] text-ivory-muted">{photo.cap}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Lightbox Modal */}
      {selectedEvent && (
        <div
          className="fixed inset-0 z-[95] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm overflow-y-auto"
          onClick={() => setSelectedEvent(null)}
        >
          <div
            className="wf-card w-full max-w-4xl p-6 sm:p-8 my-8 max-h-[90vh] overflow-y-auto space-y-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className={selectedEvent.eventType === "CONDUCTED" ? "wf-pill-gold" : "wf-badge"}>
                  {labelFor(selectedEvent.eventType)}
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl text-ivory mt-2">{selectedEvent.title}</h2>
                <p className="text-xs text-ivory-muted mt-1">
                  {selectedEvent.location} &nbsp;•&nbsp; {selectedEvent.eventDate}
                </p>
              </div>
              <button type="button" onClick={() => setSelectedEvent(null)} className="text-ivory-dim hover:text-ivory">
                <X className="h-6 w-6" />
              </button>
            </div>

            <p className="text-sm text-ivory-muted leading-relaxed">{selectedEvent.description}</p>

            {selectedEvent.fixedCost && (
              <div className="rounded-xl border border-gold-400/25 bg-gold-400/5 px-5 py-3.5 flex items-center justify-between">
                <span className="text-xs text-gold-200 uppercase tracking-wider">{selectedEvent.costLabel || "Admin Fixed Showcase Cost"}</span>
                <span className="font-serif text-3xl text-gold-100">{formatCurrency(selectedEvent.fixedCost, "INR")}</span>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {safeJsonParse<EventGalleryPhoto[]>(selectedEvent.galleryImages, []).map((g, idx) => (
                <div key={idx} className="overflow-hidden rounded-xl border border-gold-400/20 bg-obsidian-950">
                  <img src={g.url} alt={g.caption || ""} className="h-48 w-full object-cover" />
                  <div className="p-3 space-y-1">
                    {g.caption && <p className="text-xs text-ivory">{g.caption}</p>}
                    {g.fixedPrice ? (
                      <p className="text-xs font-medium text-gold-300">
                        Fixed Showcase Cost: {formatCurrency(g.fixedPrice, "INR")}
                      </p>
                    ) : null}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
