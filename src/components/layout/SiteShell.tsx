import React from "react";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { DiamondAssistant } from "@/components/ui/DiamondAssistant";
import { CompareFloatingBar } from "@/components/ui/CompareFloatingBar";
import type { SiteSettingsMap } from "@/lib/settings";

export function SiteShell({
  settings,
  children,
}: {
  settings: SiteSettingsMap;
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col bg-obsidian">
      <Navbar brandShort={settings.brand_short} brandSub={settings.brand_sub} />
      <main className="flex-1">{children}</main>
      <Footer settings={settings} />
      <CompareFloatingBar />
      <DiamondAssistant />
    </div>
  );
}
