"use client";

import React from "react";
import { Share2, Copy } from "lucide-react";
import { useStore } from "@/components/providers/StoreProvider";

export function ShareButtons({ title, slug }: { title: string; slug: string }) {
  const { notify } = useStore();
  const shareUrl = typeof window !== "undefined" ? `${window.location.origin}/blog/${slug}` : `https://www.whitefire.net/blog/${slug}`;

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      notify("Article link copied to clipboard", "success");
    } catch {
      notify("Copy link manually from address bar", "info");
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-2.5">
      <a
        href={`https://wa.me/?text=${encodeURIComponent(`${title} — ${shareUrl}`)}`}
        target="_blank"
        rel="noopener noreferrer"
        className="wf-btn-outline py-2 px-4 text-xs"
      >
        <Share2 className="h-3.5 w-3.5 text-gold-300" /> Share on WhatsApp
      </a>
      <button type="button" onClick={copyLink} className="wf-btn-outline py-2 px-4 text-xs">
        <Copy className="h-3.5 w-3.5" /> Copy Link
      </button>
    </div>
  );
}
