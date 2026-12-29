"use client";

import React, { createContext, useContext, useEffect, useState, useCallback } from "react";
import type { SupportedLocale } from "@/lib/i18n";

interface ToastItem {
  id: string;
  message: string;
  type: "success" | "error" | "info";
}

interface CompareItem {
  id: string;
  slug: string;
  name: string;
  image: string;
}

interface StoreContextValue {
  locale: SupportedLocale;
  setLocale: (loc: SupportedLocale) => void;
  visitorKey: string;
  wishlistIds: string[];
  toggleWishlist: (productId: string, productName?: string) => Promise<void>;
  compareItems: CompareItem[];
  toggleCompare: (item: CompareItem) => void;
  clearCompare: () => void;
  whatsappNumber: string;
  globalShowPrices: boolean;
  notify: (message: string, type?: ToastItem["type"]) => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

export function StoreProvider({
  children,
  whatsappNumber,
  globalShowPrices,
}: {
  children: React.ReactNode;
  whatsappNumber: string;
  globalShowPrices: boolean;
}) {
  const [locale, setLocale] = useState<SupportedLocale>("EN");
  const [visitorKey, setVisitorKey] = useState<string>("");
  const [wishlistIds, setWishlistIds] = useState<string[]>([]);
  const [compareItems, setCompareItems] = useState<CompareItem[]>([]);
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const notify = useCallback((message: string, type: ToastItem["type"] = "info") => {
    const id = `${Date.now()}-${Math.random()}`;
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3400);
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    let key = localStorage.getItem("wf_visitor_key");
    if (!key) {
      key = `wf_${Math.random().toString(36).slice(2)}${Date.now().toString(36)}`;
      localStorage.setItem("wf_visitor_key", key);
    }
    setVisitorKey(key);

    try {
      const savedCompare = JSON.parse(localStorage.getItem("wf_compare") || "[]");
      if (Array.isArray(savedCompare)) setCompareItems(savedCompare);
    } catch {
      // ignore
    }

    fetch(`/api/wishlist?visitorKey=${encodeURIComponent(key)}`)
      .then((r) => r.json())
      .then((d) => {
        if (Array.isArray(d.items)) {
          setWishlistIds(d.items.map((i: { productId: string }) => i.productId));
        }
      })
      .catch(() => {});
  }, []);

  const toggleWishlist = useCallback(
    async (productId: string, productName?: string) => {
      if (!visitorKey) return;
      try {
        const res = await fetch("/api/wishlist", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ visitorKey, productId }),
        });
        const data = await res.json();
        if (data.wishlisted) {
          setWishlistIds((prev) => (prev.includes(productId) ? prev : [...prev, productId]));
          notify(`${productName || "Item"} saved to Wishlist`, "success");
        } else {
          setWishlistIds((prev) => prev.filter((id) => id !== productId));
          notify(`${productName || "Item"} removed from Wishlist`, "info");
        }
      } catch {
        notify("Unable to update wishlist right now", "error");
      }
    },
    [visitorKey, notify]
  );

  const toggleCompare = useCallback(
    (item: CompareItem) => {
      setCompareItems((prev) => {
        const exists = prev.some((x) => x.id === item.id);
        let next: CompareItem[];
        if (exists) {
          next = prev.filter((x) => x.id !== item.id);
          notify(`Removed ${item.name} from comparison`, "info");
        } else {
          if (prev.length >= 4) {
            notify("Compare up to 4 pieces at once", "error");
            return prev;
          }
          next = [...prev, item];
          notify(`Added ${item.name} to comparison`, "success");
        }
        try {
          localStorage.setItem("wf_compare", JSON.stringify(next));
        } catch {
          // ignore
        }
        return next;
      });
    },
    [notify]
  );

  const clearCompare = useCallback(() => {
    setCompareItems([]);
    try {
      localStorage.removeItem("wf_compare");
    } catch {
      // ignore
    }
  }, []);

  return (
    <StoreContext.Provider
      value={{
        locale,
        setLocale,
        visitorKey,
        wishlistIds,
        toggleWishlist,
        compareItems,
        toggleCompare,
        clearCompare,
        whatsappNumber,
        globalShowPrices,
        notify,
      }}
    >
      {children}
      {/* Toast Notifications */}
      <div className="no-print fixed right-5 top-20 z-[80] flex flex-col gap-2 pointer-events-none">
        {toasts.map((t) => (
          <div
            key={t.id}
            className={`pointer-events-auto rounded-xl border px-4 py-3 text-xs font-medium shadow-luxury backdrop-blur-md transition-all ${
              t.type === "success"
                ? "border-gold-400/50 bg-obsidian-850/95 text-gold-100"
                : t.type === "error"
                ? "border-red-500/40 bg-obsidian-850/95 text-red-200"
                : "border-gold-400/25 bg-obsidian-850/95 text-ivory"
            }`}
          >
            {t.message}
          </div>
        ))}
      </div>
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used inside StoreProvider");
  return ctx;
}
