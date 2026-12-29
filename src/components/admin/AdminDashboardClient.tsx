"use client";

import React, { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  LayoutDashboard,
  Diamond,
  History,
  FileText,
  Mail,
  Users,
  Settings,
  ShieldAlert,
  LogOut,
  ExternalLink,
  Plus,
  Pencil,
  Trash2,
  IndianRupee,
  Download,
  Sparkles,
  Upload,
  CheckCircle2,
  X,
  MessageCircle,
  Eye,
  Calendar,
} from "lucide-react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";
import type { SessionAdmin } from "@/lib/auth";
import { formatCurrency, formatDateTime, getStatusLabel, buildWhatsAppLink } from "@/lib/utils";
import { MarkdownRenderer } from "@/components/blog/MarkdownRenderer";

type TabId = "overview" | "products" | "prices" | "events" | "blog" | "enquiries" | "newsletter" | "settings" | "logs";

interface AdminProduct {
  id: string;
  sku: string;
  name: string;
  slug: string;
  categoryId: string;
  category: { id: string; name: string };
  shortSummary: string | null;
  description: string;
  goldType: string;
  goldPurity: string;
  diamondCarat: number | null;
  diamondColour: string | null;
  diamondClarity: string | null;
  jewelleryWeight: number | null;
  settingType: string | null;
  price: number;
  discountPrice: number | null;
  currency: string;
  priceVisible: boolean;
  stockStatus: string;
  stockQty: number;
  certification: string | null;
  isFeatured: boolean;
  isNewArrival: boolean;
  isPublished: boolean;
  isSampleData: boolean;
  viewsCount: number;
  images: { id: string; url: string; alt: string | null; isPrimary: boolean }[];
  _count?: { priceHistory: number };
}

export function AdminDashboardClient({ admin }: { admin: SessionAdmin }) {
  const router = useRouter();
  const [tab, setTab] = useState<TabId>("overview");
  const [toast, setToast] = useState<{ msg: string; type: "ok" | "err" } | null>(null);

  const showToast = (msg: string, type: "ok" | "err" = "ok") => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3500);
  };

  // Data states
  const [overview, setOverview] = useState<any>(null);
  const [products, setProducts] = useState<AdminProduct[]>([]);
  const [prodCategories, setProdCategories] = useState<{ id: string; name: string }[]>([]);
  const [priceHistory, setPriceHistory] = useState<any[]>([]);
  const [posts, setPosts] = useState<any[]>([]);
  const [blogCategories, setBlogCategories] = useState<{ id: string; name: string }[]>([]);
  const [enquiries, setEnquiries] = useState<any[]>([]);
  const [subscribers, setSubscribers] = useState<any[]>([]);
  const [settingsRows, setSettingsRows] = useState<{ key: string; value: string; group: string; description: string | null }[]>([]);
  const [logs, setLogs] = useState<any[]>([]);
  const [settingsDraft, setSettingsDraft] = useState<Record<string, string>>({});
  const [eventsList, setEventsList] = useState<any[]>([]);
  const [eventModal, setEventModal] = useState<any | null>(null);
  const [eventGallery, setEventGallery] = useState<{ url: string; caption: string; fixedPrice: string }[]>([]);

  // Product modal states
  const [productModal, setProductModal] = useState<Partial<AdminProduct> | null>(null);
  const [prodImageUrls, setProdImageUrls] = useState<string[]>([]);
  const [prodSearch, setProdSearch] = useState("");
  const [uploadingImgs, setUploadingImgs] = useState(false);

  // Price modal states
  const [priceModalProd, setPriceModalProd] = useState<AdminProduct | null>(null);
  const [priceForm, setPriceForm] = useState({ newPrice: "", newDiscountPrice: "", reason: "", confirmed: false });

  // Blog modal states
  const [blogModal, setBlogModal] = useState<any | null>(null);
  const [blogPreview, setBlogPreview] = useState(false);
  const [aiTopic, setAiTopic] = useState("");
  const [aiLoading, setAiLoading] = useState(false);

  const loadAll = useCallback(async (activeTab: TabId) => {
    try {
      if (activeTab === "overview") {
        const res = await fetch("/api/admin/overview");
        if (res.ok) setOverview(await res.json());
      } else if (activeTab === "products") {
        const res = await fetch("/api/admin/products");
        if (res.ok) {
          const d = await res.json();
          setProducts(d.products);
          setProdCategories(d.categories);
        }
      } else if (activeTab === "prices") {
        const res = await fetch("/api/admin/price-history");
        if (res.ok) setPriceHistory((await res.json()).history);
      } else if (activeTab === "blog") {
        const res = await fetch("/api/admin/blog");
        if (res.ok) {
          const d = await res.json();
          setPosts(d.posts);
          setBlogCategories(d.categories);
        }
      } else if (activeTab === "enquiries") {
        const res = await fetch("/api/admin/enquiries");
        if (res.ok) setEnquiries((await res.json()).enquiries);
      } else if (activeTab === "newsletter") {
        const res = await fetch("/api/admin/newsletter");
        if (res.ok) setSubscribers((await res.json()).subscribers);
      } else if (activeTab === "settings") {
        const res = await fetch("/api/admin/settings");
        if (res.ok) {
          const rows = (await res.json()).settings;
          setSettingsRows(rows);
          const map: Record<string, string> = {};
          for (const r of rows) map[r.key] = r.value;
          setSettingsDraft(map);
        }
      } else if (activeTab === "logs") {
        const res = await fetch("/api/admin/logs");
        if (res.ok) setLogs((await res.json()).logs);
      } else if (activeTab === "events") {
        const res = await fetch("/api/admin/events");
        if (res.ok) setEventsList((await res.json()).events);
      }
    } catch {
      showToast("Failed to load section data", "err");
    }
  }, []);

  useEffect(() => {
    loadAll(tab);
  }, [tab, loadAll]);

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  };

  const handleUploadFiles = async (files: FileList | null, target: "product" | "blog" | "event" | "eventGallery") => {
    if (!files || files.length === 0) return;
    setUploadingImgs(true);
    try {
      const fd = new FormData();
      Array.from(files).forEach((f) => fd.append("files", f));
      const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Upload failed");
      if (target === "product") {
        setProdImageUrls((prev) => [...prev, ...data.urls]);
      } else if (target === "blog" && blogModal) {
        setBlogModal({ ...blogModal, coverImage: data.urls[0] });
      } else if (target === "event" && eventModal) {
        setEventModal({ ...eventModal, coverImage: data.urls[0] });
      } else if (target === "eventGallery") {
        setEventGallery((prev) => [
          ...prev,
          ...data.urls.map((u: string) => ({ url: u, caption: "Showcase Jewellery Piece", fixedPrice: "" })),
        ]);
      }
      showToast(`Uploaded ${data.urls.length} image(s)`);
    } catch (e) {
      showToast(e instanceof Error ? e.message : "Upload error", "err");
    } finally {
      setUploadingImgs(false);
    }
  };

  const saveEvent = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!eventModal) return;
    const isEdit = Boolean(eventModal.id);
    const payload = {
      ...eventModal,
      fixedCost: eventModal.fixedCost !== "" && eventModal.fixedCost !== null && eventModal.fixedCost !== undefined ? Number(eventModal.fixedCost) : null,
      galleryImages: eventGallery
        .filter((g) => g.url.trim())
        .map((g) => ({
          url: g.url,
          caption: g.caption || undefined,
          fixedPrice: g.fixedPrice ? Number(g.fixedPrice) : null,
        })),
    };
    const res = await fetch(isEdit ? `/api/admin/events/${eventModal.id}` : "/api/admin/events", {
      method: isEdit ? "PATCH" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    if (!res.ok) {
      showToast(data.error || "Failed to save event", "err");
      return;
    }
    showToast(isEdit ? "Event updated!" : "Event created!");
    setEventModal(null);
    loadAll("events");
  };

  const deleteEvent = async (id: string) => {
    if (!confirm("Delete this event permanently?")) return;
    const res = await fetch(`/api/admin/events/${id}`, { method: "DELETE" });
    if (res.ok) {
      showToast("Event deleted");
      loadAll("events");
    } else showToast("Insufficient permissions", "err");
  };

  const saveProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!productModal) return;
    const isEdit = Boolean(productModal.id);
    const payload = {
      ...productModal,
      price: Number(productModal.price || 0),
      discountPrice: productModal.discountPrice ? Number(productModal.discountPrice) : null,
      diamondCarat: productModal.diamondCarat ? Number(productModal.diamondCarat) : null,
      jewelleryWeight: productModal.jewelleryWeight ? Number(productModal.jewelleryWeight) : null,
      stockQty: Number(productModal.stockQty ?? 1),
      images: prodImageUrls.length
        ? prodImageUrls.map((url, idx) => ({ url, alt: productModal.name || "WhiteFire Jewellery", isPrimary: idx === 0 }))
        : undefined,
    };

    const res = await fetch(isEdit ? `/api/admin/products/${productModal.id}` : "/api/admin/products", {
      method: isEdit ? "PATCH" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    if (!res.ok) {
      showToast(data.error || "Save failed", "err");
      return;
    }
    showToast(isEdit ? "Product updated" : "Product created");
    setProductModal(null);
    loadAll("products");
  };

  const archiveProduct = async (id: string) => {
    if (!confirm("Archive this product? It will be hidden from the public website.")) return;
    const res = await fetch(`/api/admin/products/${id}`, { method: "DELETE" });
    if (res.ok) {
      showToast("Product archived");
      loadAll("products");
    } else {
      showToast("Insufficient permission or delete failed", "err");
    }
  };

  const submitPriceUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!priceModalProd) return;
    const res = await fetch(`/api/admin/products/${priceModalProd.id}/price`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        newPrice: Number(priceForm.newPrice),
        newDiscountPrice: priceForm.newDiscountPrice ? Number(priceForm.newDiscountPrice) : null,
        reason: priceForm.reason,
        confirmed: priceForm.confirmed,
      }),
    });
    const data = await res.json();
    if (!res.ok) {
      showToast(data.error || "Price update rejected", "err");
      return;
    }
    showToast(`Price updated live for ${priceModalProd.sku}!`);
    setPriceModalProd(null);
    loadAll("products");
  };

  const runAiBlogAssist = async () => {
    if (!aiTopic.trim()) {
      showToast("Enter a topic first for AI outline generation", "err");
      return;
    }
    setAiLoading(true);
    try {
      const catName = blogCategories.find((c) => c.id === blogModal?.categoryId)?.name || "Diamond Education";
      const res = await fetch("/api/admin/ai/blog-assist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ topic: aiTopic, category: catName, tone: "Luxury Editorial" }),
      });
      const data = await res.json();
      if (data.draft) {
        setBlogModal({
          ...blogModal,
          title: data.draft.suggestedTitle,
          slug: data.draft.suggestedSlug,
          excerpt: data.draft.excerpt,
          seoTitle: data.draft.seoTitle,
          metaDescription: data.draft.metaDescription,
          content: data.draft.outlineMarkdown,
          status: "DRAFT",
        });
        showToast("AI draft generated — please review before publishing!");
      }
    } finally {
      setAiLoading(false);
    }
  };

  const saveBlogPost = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!blogModal) return;
    const isEdit = Boolean(blogModal.id);
    const payload = {
      ...blogModal,
      tags: typeof blogModal.tagsText === "string"
        ? blogModal.tagsText.split(",").map((s: string) => s.trim()).filter(Boolean)
        : undefined,
    };
    const res = await fetch(isEdit ? `/api/admin/blog/${blogModal.id}` : "/api/admin/blog", {
      method: isEdit ? "PATCH" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    if (!res.ok) {
      showToast(data.error || "Failed to save article", "err");
      return;
    }
    showToast(`Article saved (${data.post?.status})`);
    setBlogModal(null);
    loadAll("blog");
  };

  const deleteBlogPost = async (id: string) => {
    if (!confirm("Delete this article permanently?")) return;
    const res = await fetch(`/api/admin/blog/${id}`, { method: "DELETE" });
    if (res.ok) {
      showToast("Article deleted");
      loadAll("blog");
    } else showToast("Insufficient permissions", "err");
  };

  const updateEnquiry = async (id: string, status: string, internalNotes?: string) => {
    const res = await fetch(`/api/admin/enquiries/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status, ...(internalNotes !== undefined ? { internalNotes } : {}) }),
    });
    if (res.ok) {
      showToast(`Enquiry updated to ${status}`);
      loadAll("enquiries");
    }
  };

  const saveSettings = async () => {
    const updates = Object.entries(settingsDraft).map(([key, value]) => ({ key, value }));
    const res = await fetch("/api/admin/settings", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ updates }),
    });
    if (res.ok) showToast("Website settings saved & live!");
    else showToast("Only Super Admin can change global settings", "err");
  };

  const navItems: { id: TabId; label: string; icon: any }[] = [
    { id: "overview", label: "Overview", icon: LayoutDashboard },
    { id: "products", label: "Products & Pricing", icon: Diamond },
    { id: "prices", label: "Price Audit Trail", icon: History },
    { id: "events", label: "Events & Costs", icon: Calendar },
    { id: "blog", label: "Blog CMS", icon: FileText },
    { id: "enquiries", label: "Enquiries (B2B)", icon: Mail },
    { id: "newsletter", label: "Newsletter", icon: Users },
    { id: "settings", label: "Site Settings", icon: Settings },
    { id: "logs", label: "Activity Logs", icon: ShieldAlert },
  ];

  const filteredProducts = products.filter(
    (p) =>
      !prodSearch.trim() ||
      p.name.toLowerCase().includes(prodSearch.toLowerCase()) ||
      p.sku.toLowerCase().includes(prodSearch.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-obsidian flex flex-col lg:flex-row">
      {/* Toast */}
      {toast && (
        <div
          className={`fixed right-5 top-5 z-[100] rounded-xl border px-4 py-3 text-xs font-medium shadow-luxury ${
            toast.type === "ok"
              ? "border-gold-400/50 bg-obsidian-850 text-gold-100"
              : "border-red-500/40 bg-red-950/90 text-red-100"
          }`}
        >
          {toast.msg}
        </div>
      )}

      {/* Sidebar */}
      <aside className="w-full lg:w-64 shrink-0 border-b lg:border-b-0 lg:border-r border-gold-400/15 bg-obsidian-950 flex flex-col">
        <div className="p-6 border-b border-gold-400/10">
          <p className="font-serif text-2xl tracking-[0.16em] text-ivory leading-none">WHITEFIRE</p>
          <p className="mt-1 text-[9px] uppercase tracking-[0.34em] text-gold-400">Management Console</p>
        </div>

        <nav className="flex lg:flex-col overflow-x-auto p-3 gap-1">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-xs font-medium whitespace-nowrap transition ${
                tab === item.id
                  ? "bg-gold-gradient text-obsidian-950 shadow-gold-pill"
                  : "text-ivory-muted hover:bg-obsidian-850 hover:text-ivory"
              }`}
            >
              <item.icon className="h-4 w-4 shrink-0" />
              <span>{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="mt-auto p-4 border-t border-gold-400/10 space-y-3 hidden lg:block">
          <div className="rounded-xl bg-obsidian-900 border border-gold-400/15 p-3">
            <p className="text-xs font-medium text-ivory truncate">{admin.name}</p>
            <p className="text-[10px] uppercase tracking-wider text-gold-300 mt-0.5">{admin.role}</p>
          </div>
          <div className="flex gap-2">
            <Link href="/" className="wf-btn-outline flex-1 py-2 px-2 text-[11px]">
              <ExternalLink className="h-3 w-3" /> Site
            </Link>
            <button type="button" onClick={handleLogout} className="wf-btn-outline flex-1 py-2 px-2 text-[11px] text-red-300 border-red-500/30">
              <LogOut className="h-3 w-3" /> Exit
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-5 sm:p-8 overflow-y-auto">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div>
            <p className="wf-eyebrow text-[10px]">WhiteFire Enterprise Portal</p>
            <h1 className="font-serif text-3xl sm:text-4xl text-ivory capitalize">
              {navItems.find((n) => n.id === tab)?.label}
            </h1>
          </div>
          <div className="flex items-center gap-2 lg:hidden">
            <Link href="/" className="wf-btn-outline py-2 px-3 text-xs">View Site</Link>
            <button type="button" onClick={handleLogout} className="wf-btn-outline py-2 px-3 text-xs text-red-300">Logout</button>
          </div>
        </div>

        {/* ---------- OVERVIEW TAB ---------- */}
        {tab === "overview" && overview && (
          <div className="space-y-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { label: "Total Products", val: overview.metrics.totalProducts, sub: `${overview.metrics.publishedProducts} published • ${overview.metrics.draftProducts} draft` },
                { label: "Blog Articles", val: overview.metrics.totalBlogs, sub: `${overview.metrics.publishedBlogs} published live` },
                { label: "B2B Enquiries", val: overview.metrics.totalEnquiries, sub: `${overview.metrics.newEnquiries} new awaiting action` },
                { label: "Subscribers", val: overview.metrics.totalSubscribers, sub: "Active newsletter list" },
              ].map((kpi) => (
                <div key={kpi.label} className="wf-card p-5">
                  <p className="text-[11px] uppercase tracking-wider text-ivory-dim">{kpi.label}</p>
                  <p className="font-serif text-4xl text-gold-200 mt-1">{kpi.val}</p>
                  <p className="text-[11px] text-ivory-dim mt-1">{kpi.sub}</p>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-7 wf-card p-6">
                <h3 className="font-serif text-2xl text-ivory mb-4">Catalogue Distribution</h3>
                <div className="h-64 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={overview.categoryChart}>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(215,180,126,0.1)" />
                      <XAxis dataKey="name" tick={{ fill: "#b8aa98", fontSize: 10 }} />
                      <YAxis tick={{ fill: "#b8aa98", fontSize: 10 }} allowDecimals={false} />
                      <Tooltip
                        contentStyle={{ backgroundColor: "#14100c", border: "1px solid rgba(215,180,126,0.3)", borderRadius: 10, color: "#f6efe4" }}
                      />
                      <Bar dataKey="products" fill="#c9a063" radius={[6, 6, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="lg:col-span-5 wf-card p-6 space-y-4">
                <h3 className="font-serif text-2xl text-ivory">Most Viewed Products</h3>
                <div className="space-y-3">
                  {overview.popularProducts.map((p: any) => (
                    <div key={p.id} className="flex items-center gap-3 rounded-xl bg-obsidian-950/60 p-2.5 border border-white/5">
                      <img src={p.images?.[0]?.url || "/images/hero-necklace.jpg"} alt="" className="h-10 w-10 rounded-lg object-cover" />
                      <div className="min-w-0 flex-1">
                        <p className="text-xs font-medium text-ivory truncate">{p.name}</p>
                        <p className="text-[10px] text-ivory-dim">{p.sku} • {p.category.name}</p>
                      </div>
                      <span className="text-xs text-gold-300 font-mono">{p.viewsCount} views</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="wf-card p-6 space-y-3">
                <h3 className="font-serif text-2xl text-ivory">Recent Enquiries</h3>
                {overview.recentEnquiries.map((enq: any) => (
                  <div key={enq.id} className="flex items-center justify-between border-b border-white/5 pb-2.5 last:border-0 text-xs">
                    <div>
                      <p className="font-medium text-ivory">{enq.name} <span className="text-ivory-dim">({enq.enquiryType})</span></p>
                      <p className="text-[11px] text-ivory-dim">{enq.referenceNo} • {formatDateTime(enq.createdAt)}</p>
                    </div>
                    <span className="wf-badge">{getStatusLabel(enq.status)}</span>
                  </div>
                ))}
              </div>
              <div className="wf-card p-6 space-y-3">
                <h3 className="font-serif text-2xl text-ivory">Recent Price Changes</h3>
                {overview.recentPriceChanges.map((ph: any) => (
                  <div key={ph.id} className="flex items-center justify-between border-b border-white/5 pb-2.5 last:border-0 text-xs">
                    <div>
                      <p className="font-medium text-ivory">{ph.product?.sku} — {ph.product?.name}</p>
                      <p className="text-[11px] text-ivory-dim">{ph.changedByName} • {formatDateTime(ph.createdAt)}</p>
                    </div>
                    <span className="text-gold-200 font-mono text-[11px]">
                      {formatCurrency(ph.previousPrice)} → {formatCurrency(ph.newPrice)}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ---------- PRODUCTS & PRICING TAB ---------- */}
        {tab === "products" && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <input
                type="text"
                value={prodSearch}
                onChange={(e) => setProdSearch(e.target.value)}
                placeholder="Search SKU or product name..."
                className="wf-input max-w-xs py-2.5 text-xs"
              />
              <div className="flex gap-2.5">
                <a href="/api/catalogue/export" className="wf-btn-outline text-xs py-2.5">
                  <Download className="h-3.5 w-3.5" /> Export CSV
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setProdImageUrls(["/images/hero-necklace.jpg"]);
                    setProductModal({
                      sku: `WF-${Math.floor(100 + Math.random() * 899)}`,
                      name: "",
                      categoryId: prodCategories[0]?.id || "",
                      description: "",
                      goldType: "Yellow Gold",
                      goldPurity: "18K",
                      settingType: "Open Setting",
                      price: 150000,
                      stockStatus: "IN_STOCK",
                      stockQty: 1,
                      priceVisible: true,
                      isPublished: true,
                      isFeatured: false,
                      isNewArrival: true,
                    });
                  }}
                  className="wf-btn-gold text-xs py-2.5"
                >
                  <Plus className="h-4 w-4" /> Add Product
                </button>
              </div>
            </div>

            <div className="wf-card overflow-x-auto">
              <table className="w-full min-w-[820px] text-left text-xs">
                <thead>
                  <tr className="border-b border-gold-400/15 text-[11px] uppercase tracking-wider text-gold-300">
                    <th className="p-4">Product</th>
                    <th className="p-4">Category</th>
                    <th className="p-4">Metal / Purity</th>
                    <th className="p-4">Live Price</th>
                    <th className="p-4">Status</th>
                    <th className="p-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredProducts.map((p) => (
                    <tr key={p.id} className="border-b border-white/5 hover:bg-white/[0.02]">
                      <td className="p-4">
                        <div className="flex items-center gap-3">
                          <img src={p.images?.[0]?.url || "/images/hero-necklace.jpg"} alt="" className="h-11 w-11 rounded-lg object-cover" />
                          <div>
                            <p className="font-medium text-ivory">{p.name}</p>
                            <p className="text-[10px] font-mono text-ivory-dim">{p.sku} {p.isSampleData ? "• Sample" : ""}</p>
                          </div>
                        </div>
                      </td>
                      <td className="p-4 text-ivory-muted">{p.category?.name}</td>
                      <td className="p-4 text-ivory-muted">{p.goldPurity} {p.goldType}</td>
                      <td className="p-4">
                        <p className="font-medium text-gold-200">{formatCurrency(p.discountPrice ?? p.price, p.currency)}</p>
                        {p.discountPrice && <p className="text-[10px] text-ivory-dim line-through">{formatCurrency(p.price, p.currency)}</p>}
                        {!p.priceVisible && <span className="text-[10px] text-amber-300">Hidden (Quote)</span>}
                      </td>
                      <td className="p-4 space-y-1">
                        <span className={`inline-block rounded-full px-2.5 py-0.5 text-[10px] font-medium ${p.isPublished ? "bg-emerald-500/15 text-emerald-300 border border-emerald-500/30" : "bg-white/5 text-ivory-dim border border-white/10"}`}>
                          {p.isPublished ? "Published" : "Draft"}
                        </span>
                      </td>
                      <td className="p-4">
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            type="button"
                            onClick={() => {
                              setPriceModalProd(p);
                              setPriceForm({
                                newPrice: String(p.price),
                                newDiscountPrice: p.discountPrice ? String(p.discountPrice) : "",
                                reason: "",
                                confirmed: false,
                              });
                            }}
                            title="Update Price (Tracked Transaction)"
                            className="inline-flex items-center gap-1 rounded-lg border border-gold-400/35 bg-gold-400/10 px-2.5 py-1.5 text-[11px] text-gold-200 hover:bg-gold-400/20"
                          >
                            <IndianRupee className="h-3 w-3" /> Price
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setProdImageUrls(p.images?.map((i) => i.url) || []);
                              setProductModal(p);
                            }}
                            className="rounded-lg border border-white/10 p-1.5 text-ivory-muted hover:text-ivory"
                          >
                            <Pencil className="h-3.5 w-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => archiveProduct(p.id)}
                            className="rounded-lg border border-red-500/20 p-1.5 text-red-300 hover:bg-red-950/50"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ---------- PRICE AUDIT TRAIL TAB ---------- */}
        {tab === "prices" && (
          <div className="wf-card overflow-x-auto">
            <table className="w-full min-w-[720px] text-left text-xs">
              <thead>
                <tr className="border-b border-gold-400/15 text-[11px] uppercase tracking-wider text-gold-300">
                  <th className="p-4">Timestamp</th>
                  <th className="p-4">Product</th>
                  <th className="p-4">Previous</th>
                  <th className="p-4">Updated</th>
                  <th className="p-4">Admin</th>
                  <th className="p-4">Reason</th>
                </tr>
              </thead>
              <tbody>
                {priceHistory.map((h) => (
                  <tr key={h.id} className="border-b border-white/5">
                    <td className="p-4 text-ivory-dim">{formatDateTime(h.createdAt)}</td>
                    <td className="p-4 font-medium text-ivory">{h.product?.sku} — {h.product?.name}</td>
                    <td className="p-4 text-ivory-muted">{formatCurrency(h.previousPrice)}</td>
                    <td className="p-4 text-gold-200 font-medium">{formatCurrency(h.newPrice)}</td>
                    <td className="p-4 text-ivory-muted">{h.changedByName}</td>
                    <td className="p-4 text-ivory-dim">{h.reason || "—"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* ---------- EVENTS & FIXED COSTS TAB (ADMIN ONLY) ---------- */}
        {tab === "events" && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs text-ivory-dim">
                Only authenticated admins can add attended/conducted events, upload jewellery showcase photos, and fix showcase prices.
              </p>
              <button
                type="button"
                onClick={() => {
                  setEventGallery([]);
                  setEventModal({
                    title: "",
                    eventType: "ATTENDED",
                    location: "Chennai, India",
                    eventDate: "2026",
                    summary: "",
                    description: "",
                    coverImage: "/images/events/event-pavilion.jpg",
                    fixedCost: "",
                    costLabel: "Fixed Showcase Price",
                    isFeatured: false,
                    isPublished: true,
                  });
                }}
                className="wf-btn-gold text-xs py-2.5"
              >
                <Plus className="h-4 w-4" /> Add Event
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {eventsList.map((ev) => (
                <div key={ev.id} className="wf-card overflow-hidden flex flex-col">
                  <img src={ev.coverImage} alt="" className="h-44 w-full object-cover" />
                  <div className="p-5 flex-1 flex flex-col space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="wf-badge text-[9px]">{ev.eventType}</span>
                      <span className="text-[11px] text-ivory-dim">{ev.eventDate}</span>
                    </div>
                    <h3 className="font-serif text-2xl text-ivory leading-snug">{ev.title}</h3>
                    <p className="text-xs text-ivory-muted">{ev.location}</p>
                    <p className="text-xs text-gold-200 font-medium">
                      {ev.fixedCost ? `Fixed Cost: ${formatCurrency(ev.fixedCost, "INR")}` : "Cost: On Request / Trade"}
                    </p>
                    <div className="mt-auto pt-3 flex items-center justify-end gap-2 border-t border-white/5">
                      <button
                        type="button"
                        onClick={() => {
                          let parsedGallery: any[] = [];
                          try {
                            parsedGallery = JSON.parse(ev.galleryImages || "[]");
                          } catch {
                            parsedGallery = [];
                          }
                          setEventGallery(
                            parsedGallery.map((g) => ({
                              url: g.url || "",
                              caption: g.caption || "",
                              fixedPrice: g.fixedPrice ? String(g.fixedPrice) : "",
                            }))
                          );
                          setEventModal({
                            ...ev,
                            fixedCost: ev.fixedCost ?? "",
                          });
                        }}
                        className="rounded-lg border border-white/10 p-1.5 text-ivory-muted hover:text-ivory"
                      >
                        <Pencil className="h-3.5 w-3.5" />
                      </button>
                      <button type="button" onClick={() => deleteEvent(ev.id)} className="rounded-lg border border-red-500/20 p-1.5 text-red-300">
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ---------- BLOG CMS TAB ---------- */}
        {tab === "blog" && (
          <div className="space-y-6">
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => {
                  setBlogPreview(false);
                  setAiTopic("");
                  setBlogModal({
                    title: "",
                    slug: "",
                    excerpt: "",
                    content: "## Introduction\n\nWrite your editorial article here...",
                    coverImage: "/images/craftsmanship-bench.jpg",
                    categoryId: blogCategories[0]?.id || "",
                    seoTitle: "",
                    metaDescription: "",
                    status: "DRAFT",
                    isFeatured: false,
                    tagsText: "Craftsmanship, Diamond Education",
                  });
                }}
                className="wf-btn-gold text-xs py-2.5"
              >
                <Plus className="h-4 w-4" /> New Article
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {posts.map((post) => (
                <div key={post.id} className="wf-card overflow-hidden flex flex-col">
                  <img src={post.coverImage || "/images/craftsmanship-bench.jpg"} alt="" className="h-40 w-full object-cover" />
                  <div className="p-5 flex-1 flex flex-col space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="wf-badge text-[9px]">{post.category?.name}</span>
                      <span className="text-[10px] text-gold-300 uppercase">{post.status}</span>
                    </div>
                    <h3 className="font-serif text-xl text-ivory leading-snug">{post.title}</h3>
                    <p className="text-xs text-ivory-dim line-clamp-2">{post.excerpt}</p>
                    <div className="mt-auto pt-4 flex items-center justify-between border-t border-white/5">
                      <span className="text-[10px] text-ivory-dim">{post.viewsCount} views</span>
                      <div className="flex gap-1.5">
                        <Link href={`/blog/${post.slug}`} target="_blank" className="rounded-lg border border-white/10 p-1.5 text-ivory-muted hover:text-gold-200">
                          <Eye className="h-3.5 w-3.5" />
                        </Link>
                        <button
                          type="button"
                          onClick={() => {
                            setBlogPreview(false);
                            setBlogModal({
                              ...post,
                              tagsText: post.tags?.map((t: any) => t.tag.name).join(", ") || "",
                            });
                          }}
                          className="rounded-lg border border-white/10 p-1.5 text-ivory-muted hover:text-ivory"
                        >
                          <Pencil className="h-3.5 w-3.5" />
                        </button>
                        <button type="button" onClick={() => deleteBlogPost(post.id)} className="rounded-lg border border-red-500/20 p-1.5 text-red-300">
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ---------- ENQUIRIES TAB ---------- */}
        {tab === "enquiries" && (
          <div className="space-y-5">
            <div className="flex justify-end">
              <a href="/api/admin/enquiries?format=csv" className="wf-btn-outline text-xs py-2.5">
                <Download className="h-3.5 w-3.5" /> Export Enquiries Report (CSV)
              </a>
            </div>
            <div className="space-y-4">
              {enquiries.map((enq) => (
                <div key={enq.id} className="wf-card p-5 space-y-3">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-[11px] text-gold-300">{enq.referenceNo}</span>
                        <span className="wf-badge">{enq.enquiryType}</span>
                        <span className="text-[11px] text-ivory-dim">{formatDateTime(enq.createdAt)}</span>
                      </div>
                      <h4 className="font-serif text-2xl text-ivory mt-1">
                        {enq.name} {enq.companyName ? <span className="text-ivory-dim text-base">• {enq.companyName}</span> : null}
                      </h4>
                      <p className="text-xs text-ivory-muted mt-0.5">
                        {enq.email} &nbsp;|&nbsp; {enq.phone} &nbsp;|&nbsp; {enq.country}
                      </p>
                    </div>
                    <select
                      value={enq.status}
                      onChange={(e) => updateEnquiry(enq.id, e.target.value)}
                      className="wf-input w-44 py-2 text-xs"
                    >
                      {["NEW", "CONTACTED", "IN_PROGRESS", "QUOTATION_SENT", "COMPLETED", "CLOSED"].map((st) => (
                        <option key={st} value={st}>{getStatusLabel(st)}</option>
                      ))}
                    </select>
                  </div>
                  <p className="text-xs text-ivory-muted bg-obsidian-950/70 border border-white/5 rounded-xl p-3.5 leading-relaxed">
                    {enq.message}
                  </p>
                  <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                    <div className="flex gap-2">
                      <a href={`mailto:${enq.email}?subject=Re: ${enq.referenceNo} — WhiteFire Diamonds`} className="wf-btn-outline py-1.5 px-3 text-[11px]">
                        <Mail className="h-3 w-3" /> Email
                      </a>
                      <a href={buildWhatsAppLink(enq.phone, `Hello ${enq.name}, following up on your WhiteFire enquiry ${enq.referenceNo}.`)} target="_blank" rel="noopener noreferrer" className="wf-btn-outline py-1.5 px-3 text-[11px]">
                        <MessageCircle className="h-3 w-3 text-gold-300" /> WhatsApp
                      </a>
                      {enq.attachmentUrl && (
                        <a href={enq.attachmentUrl} target="_blank" rel="noopener noreferrer" className="wf-btn-outline py-1.5 px-3 text-[11px]">
                          Attachment
                        </a>
                      )}
                    </div>
                    {enq.product && <span className="text-[11px] text-gold-300">Ref SKU: {enq.product.sku}</span>}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ---------- NEWSLETTER TAB ---------- */}
        {tab === "newsletter" && (
          <div className="space-y-4">
            <div className="flex justify-end">
              <a href="/api/admin/newsletter?format=csv" className="wf-btn-outline text-xs py-2.5">
                <Download className="h-3.5 w-3.5" /> Export Subscribers CSV
              </a>
            </div>
            <div className="wf-card overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-gold-400/15 text-[11px] uppercase tracking-wider text-gold-300">
                    <th className="p-4">Email</th>
                    <th className="p-4">Source</th>
                    <th className="p-4">Status</th>
                    <th className="p-4">Subscribed</th>
                  </tr>
                </thead>
                <tbody>
                  {subscribers.map((s) => (
                    <tr key={s.id} className="border-b border-white/5">
                      <td className="p-4 font-medium text-ivory">{s.email}</td>
                      <td className="p-4 text-ivory-muted capitalize">{s.source}</td>
                      <td className="p-4 text-emerald-300">{s.isActive ? "Active" : "Unsubscribed"}</td>
                      <td className="p-4 text-ivory-dim">{formatDateTime(s.createdAt)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ---------- SETTINGS TAB ---------- */}
        {tab === "settings" && (
          <div className="wf-card p-6 space-y-6 max-w-4xl">
            <div className="flex items-center justify-between rounded-2xl border border-gold-400/30 bg-gold-400/5 p-5">
              <div>
                <h3 className="font-serif text-2xl text-ivory">Public Product Price Visibility</h3>
                <p className="text-xs text-ivory-muted mt-1">
                  Toggle OFF to hide all prices across the public storefront and require visitors to Request a Quotation.
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  setSettingsDraft({
                    ...settingsDraft,
                    show_public_prices: settingsDraft.show_public_prices === "false" ? "true" : "false",
                  })
                }
                className={`rounded-full px-5 py-2.5 text-xs font-semibold transition ${
                  settingsDraft.show_public_prices !== "false"
                    ? "bg-gold-gradient text-obsidian-950"
                    : "border border-gold-400/35 bg-obsidian-900 text-ivory"
                }`}
              >
                {settingsDraft.show_public_prices !== "false" ? "Prices VISIBLE" : "Quotation ONLY"}
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {settingsRows
                .filter((r) => r.key !== "show_public_prices" && r.key !== "hero_stats_json")
                .map((row) => (
                  <div key={row.key} className={row.key.includes("address") || row.key.includes("subheading") || row.key.includes("summary") ? "sm:col-span-2" : ""}>
                    <label className="block text-[11px] uppercase tracking-wider text-gold-300 mb-1">
                      {row.key.replace(/_/g, " ")}
                    </label>
                    {row.description && <p className="text-[10px] text-ivory-dim mb-1">{row.description}</p>}
                    <input
                      className="wf-input text-xs"
                      value={settingsDraft[row.key] ?? ""}
                      onChange={(e) => setSettingsDraft({ ...settingsDraft, [row.key]: e.target.value })}
                    />
                  </div>
                ))}
            </div>

            <div className="pt-2">
              <button type="button" onClick={saveSettings} className="wf-btn-gold text-xs py-3 px-7">
                <CheckCircle2 className="h-4 w-4" /> Save All Website Settings
              </button>
            </div>
          </div>
        )}

        {/* ---------- LOGS TAB ---------- */}
        {tab === "logs" && (
          <div className="wf-card overflow-x-auto">
            <table className="w-full min-w-[700px] text-left text-xs">
              <thead>
                <tr className="border-b border-gold-400/15 text-[11px] uppercase tracking-wider text-gold-300">
                  <th className="p-4">Timestamp</th>
                  <th className="p-4">Action</th>
                  <th className="p-4">Entity</th>
                  <th className="p-4">Administrator</th>
                  <th className="p-4">Summary</th>
                </tr>
              </thead>
              <tbody>
                {logs.map((l) => (
                  <tr key={l.id} className="border-b border-white/5">
                    <td className="p-4 text-ivory-dim whitespace-nowrap">{formatDateTime(l.createdAt)}</td>
                    <td className="p-4"><span className="wf-badge text-[9px]">{l.action}</span></td>
                    <td className="p-4 text-ivory-muted">{l.entityType}</td>
                    <td className="p-4 text-ivory">{l.adminName}</td>
                    <td className="p-4 text-ivory-muted">{l.summary}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </main>

      {/* ============ PRICE CHANGE TRANSACTION MODAL ============ */}
      {priceModalProd && (
        <div className="fixed inset-0 z-[95] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm">
          <form onSubmit={submitPriceUpdate} className="wf-card w-full max-w-md p-6 space-y-4 border-gold-400/35">
            <div className="flex items-start justify-between">
              <div>
                <p className="wf-eyebrow text-[10px]">Transactional Price Update</p>
                <h3 className="font-serif text-2xl text-ivory mt-0.5">{priceModalProd.name}</h3>
                <p className="text-[11px] font-mono text-gold-300">{priceModalProd.sku}</p>
              </div>
              <button type="button" onClick={() => setPriceModalProd(null)} className="text-ivory-dim hover:text-ivory">
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="rounded-xl bg-obsidian-950/70 border border-white/10 p-3.5 text-xs flex justify-between">
              <span className="text-ivory-dim">Current Price</span>
              <span className="font-medium text-ivory">{formatCurrency(priceModalProd.price)}</span>
            </div>

            <div>
              <label className="block text-[11px] uppercase tracking-wider text-ivory-dim mb-1">New Regular Price (INR) *</label>
              <input
                type="number"
                required
                min={1}
                value={priceForm.newPrice}
                onChange={(e) => setPriceForm({ ...priceForm, newPrice: e.target.value })}
                className="wf-input"
              />
            </div>
            <div>
              <label className="block text-[11px] uppercase tracking-wider text-ivory-dim mb-1">New Discount Price (optional)</label>
              <input
                type="number"
                min={0}
                value={priceForm.newDiscountPrice}
                onChange={(e) => setPriceForm({ ...priceForm, newDiscountPrice: e.target.value })}
                className="wf-input"
              />
            </div>
            <div>
              <label className="block text-[11px] uppercase tracking-wider text-ivory-dim mb-1">Reason for Audit Log *</label>
              <input
                required
                placeholder="e.g. Bullion rate revision / festive campaign"
                value={priceForm.reason}
                onChange={(e) => setPriceForm({ ...priceForm, reason: e.target.value })}
                className="wf-input"
              />
            </div>

            <label className="flex items-start gap-2.5 text-xs text-ivory-muted cursor-pointer">
              <input
                type="checkbox"
                checked={priceForm.confirmed}
                onChange={(e) => setPriceForm({ ...priceForm, confirmed: e.target.checked })}
                className="mt-0.5 accent-[#c9a063]"
              />
              <span>
                I confirm updating this price live across the public website and recording an immutable audit entry.
              </span>
            </label>

            <div className="flex justify-end gap-2 pt-2">
              <button type="button" onClick={() => setPriceModalProd(null)} className="wf-btn-outline text-xs py-2.5">Cancel</button>
              <button type="submit" disabled={!priceForm.confirmed} className="wf-btn-gold text-xs py-2.5">
                Confirm Price Update
              </button>
            </div>
          </form>
        </div>
      )}

      {/* ============ PRODUCT ADD/EDIT MODAL ============ */}
      {productModal && (
        <div className="fixed inset-0 z-[95] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm overflow-y-auto">
          <form onSubmit={saveProduct} className="wf-card w-full max-w-2xl p-6 space-y-4 my-8 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between">
              <h3 className="font-serif text-2xl text-ivory">{productModal.id ? "Edit Product" : "Add New Jewellery Product"}</h3>
              <button type="button" onClick={() => setProductModal(null)} className="text-ivory-dim hover:text-ivory"><X className="h-5 w-5" /></button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <input required placeholder="SKU *" className="wf-input text-xs" value={productModal.sku || ""} onChange={(e) => setProductModal({ ...productModal, sku: e.target.value })} />
              <input required placeholder="Product Name *" className="wf-input text-xs sm:col-span-2" value={productModal.name || ""} onChange={(e) => setProductModal({ ...productModal, name: e.target.value })} />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <select className="wf-input text-xs" value={productModal.categoryId || ""} onChange={(e) => setProductModal({ ...productModal, categoryId: e.target.value })}>
                {prodCategories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
              <select className="wf-input text-xs" value={productModal.goldType || "Yellow Gold"} onChange={(e) => setProductModal({ ...productModal, goldType: e.target.value })}>
                <option>Yellow Gold</option><option>White Gold</option><option>Rose Gold</option><option>Platinum</option>
              </select>
              <select className="wf-input text-xs" value={productModal.goldPurity || "18K"} onChange={(e) => setProductModal({ ...productModal, goldPurity: e.target.value })}>
                <option>22K</option><option>18K</option><option>14K</option><option>PT950</option>
              </select>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <input type="number" step="0.01" placeholder="Carat (ct)" className="wf-input text-xs" value={productModal.diamondCarat ?? ""} onChange={(e) => setProductModal({ ...productModal, diamondCarat: e.target.value ? Number(e.target.value) : null })} />
              <input placeholder="Colour (E-F)" className="wf-input text-xs" value={productModal.diamondColour || ""} onChange={(e) => setProductModal({ ...productModal, diamondColour: e.target.value })} />
              <input placeholder="Clarity (VVS1)" className="wf-input text-xs" value={productModal.diamondClarity || ""} onChange={(e) => setProductModal({ ...productModal, diamondClarity: e.target.value })} />
              <input type="number" step="0.1" placeholder="Weight (g)" className="wf-input text-xs" value={productModal.jewelleryWeight ?? ""} onChange={(e) => setProductModal({ ...productModal, jewelleryWeight: e.target.value ? Number(e.target.value) : null })} />
            </div>
            {!productModal.id && (
              <div className="grid grid-cols-2 gap-3">
                <input required type="number" placeholder="Price (INR) *" className="wf-input text-xs" value={productModal.price ?? ""} onChange={(e) => setProductModal({ ...productModal, price: Number(e.target.value) })} />
                <input type="number" placeholder="Discount Price (opt)" className="wf-input text-xs" value={productModal.discountPrice ?? ""} onChange={(e) => setProductModal({ ...productModal, discountPrice: e.target.value ? Number(e.target.value) : null })} />
              </div>
            )}
            <textarea required rows={3} placeholder="Description *" className="wf-input text-xs" value={productModal.description || ""} onChange={(e) => setProductModal({ ...productModal, description: e.target.value })} />
            <div className="flex flex-wrap gap-4 text-xs text-ivory-muted">
              <label className="flex items-center gap-2"><input type="checkbox" checked={productModal.isPublished ?? true} onChange={(e) => setProductModal({ ...productModal, isPublished: e.target.checked })} /> Published</label>
              <label className="flex items-center gap-2"><input type="checkbox" checked={productModal.isFeatured ?? false} onChange={(e) => setProductModal({ ...productModal, isFeatured: e.target.checked })} /> Featured</label>
              <label className="flex items-center gap-2"><input type="checkbox" checked={productModal.priceVisible ?? true} onChange={(e) => setProductModal({ ...productModal, priceVisible: e.target.checked })} /> Show Price Publicly</label>
            </div>
            <div className="space-y-2">
              <label className="flex items-center gap-2 rounded-xl border border-dashed border-gold-400/30 p-3 text-xs text-ivory-muted cursor-pointer">
                <Upload className="h-4 w-4 text-gold-300" />
                <span>{uploadingImgs ? "Uploading..." : "Upload Product Images (JPG, PNG, WebP)"}</span>
                <input type="file" multiple accept="image/*" className="hidden" onChange={(e) => handleUploadFiles(e.target.files, "product")} />
              </label>
              <div className="flex flex-wrap gap-2">
                {prodImageUrls.map((url, idx) => (
                  <div key={idx} className="relative h-14 w-14 rounded-lg overflow-hidden border border-gold-400/30">
                    <img src={url} alt="" className="h-full w-full object-cover" />
                    <button type="button" onClick={() => setProdImageUrls(prodImageUrls.filter((_, i) => i !== idx))} className="absolute right-0.5 top-0.5 rounded-full bg-black/80 p-0.5 text-ivory"><X className="h-2.5 w-2.5" /></button>
                  </div>
                ))}
              </div>
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button type="button" onClick={() => setProductModal(null)} className="wf-btn-outline text-xs py-2.5">Cancel</button>
              <button type="submit" className="wf-btn-gold text-xs py-2.5">Save Product</button>
            </div>
          </form>
        </div>
      )}

      {/* ============ EVENT ADD/EDIT MODAL (ADMIN ONLY) ============ */}
      {eventModal && (
        <div className="fixed inset-0 z-[95] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm overflow-y-auto">
          <form onSubmit={saveEvent} className="wf-card w-full max-w-2xl p-6 space-y-4 my-8 max-h-[92vh] overflow-y-auto">
            <div className="flex items-center justify-between">
              <h3 className="font-serif text-2xl text-ivory">{eventModal.id ? "Edit Event & Jewellery Costs" : "Add Event / Exhibition"}</h3>
              <button type="button" onClick={() => setEventModal(null)} className="text-ivory-dim hover:text-ivory"><X className="h-5 w-5" /></button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input required placeholder="Event Title *" className="wf-input text-xs" value={eventModal.title || ""} onChange={(e) => setEventModal({ ...eventModal, title: e.target.value })} />
              <select className="wf-input text-xs" value={eventModal.eventType || "ATTENDED"} onChange={(e) => setEventModal({ ...eventModal, eventType: e.target.value })}>
                <option value="ATTENDED">Event Attended</option>
                <option value="CONDUCTED">Event Conducted</option>
                <option value="UPCOMING">Upcoming Showcase</option>
              </select>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input required placeholder="Location (e.g. Singapore / Chennai) *" className="wf-input text-xs" value={eventModal.location || ""} onChange={(e) => setEventModal({ ...eventModal, location: e.target.value })} />
              <input required placeholder="Date / Edition (e.g. Aug 2026) *" className="wf-input text-xs" value={eventModal.eventDate || ""} onChange={(e) => setEventModal({ ...eventModal, eventDate: e.target.value })} />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input type="number" min={0} placeholder="Fixed Event / Showcase Cost (INR)" className="wf-input text-xs" value={eventModal.fixedCost ?? ""} onChange={(e) => setEventModal({ ...eventModal, fixedCost: e.target.value })} />
              <input placeholder="Cost Label (e.g. Featured Bridal Set)" className="wf-input text-xs" value={eventModal.costLabel || ""} onChange={(e) => setEventModal({ ...eventModal, costLabel: e.target.value })} />
            </div>
            <input required placeholder="Short Summary *" className="wf-input text-xs" value={eventModal.summary || ""} onChange={(e) => setEventModal({ ...eventModal, summary: e.target.value })} />
            <textarea required rows={3} placeholder="Full Event Description *" className="wf-input text-xs" value={eventModal.description || ""} onChange={(e) => setEventModal({ ...eventModal, description: e.target.value })} />
            <div className="flex flex-wrap items-center gap-3">
              <label className="inline-flex items-center gap-2 rounded-xl border border-dashed border-gold-400/30 px-3 py-2 text-xs text-ivory-muted cursor-pointer">
                <Upload className="h-4 w-4 text-gold-300" /> Upload Cover Photo
                <input type="file" accept="image/*" className="hidden" onChange={(e) => handleUploadFiles(e.target.files, "event")} />
              </label>
              <label className="inline-flex items-center gap-2 rounded-xl border border-dashed border-gold-400/30 px-3 py-2 text-xs text-gold-200 cursor-pointer">
                <Upload className="h-4 w-4" /> Add Jewellery Photos to Gallery
                <input type="file" multiple accept="image/*" className="hidden" onChange={(e) => handleUploadFiles(e.target.files, "eventGallery")} />
              </label>
            </div>
            {eventGallery.length > 0 && (
              <div className="space-y-2 border-t border-white/10 pt-3">
                <p className="text-[11px] uppercase tracking-wider text-gold-300">Event Jewellery Gallery &amp; Per-Item Fixed Cost</p>
                {eventGallery.map((g, idx) => (
                  <div key={idx} className="flex flex-wrap sm:flex-nowrap items-center gap-2">
                    <img src={g.url} alt="" className="h-10 w-10 rounded-lg object-cover shrink-0 border border-gold-400/20" />
                    <input
                      placeholder="Caption / Piece Name"
                      className="wf-input py-1.5 text-xs flex-1"
                      value={g.caption}
                      onChange={(e) => {
                        const next = [...eventGallery];
                        next[idx].caption = e.target.value;
                        setEventGallery(next);
                      }}
                    />
                    <input
                      type="number"
                      min={0}
                      placeholder="Fixed Cost (₹)"
                      className="wf-input py-1.5 text-xs w-32"
                      value={g.fixedPrice}
                      onChange={(e) => {
                        const next = [...eventGallery];
                        next[idx].fixedPrice = e.target.value;
                        setEventGallery(next);
                      }}
                    />
                    <button type="button" onClick={() => setEventGallery(eventGallery.filter((_, i) => i !== idx))} className="text-red-300 p-1">
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}
            <div className="flex items-center gap-4 text-xs text-ivory-muted">
              <label className="flex items-center gap-2"><input type="checkbox" checked={eventModal.isPublished ?? true} onChange={(e) => setEventModal({ ...eventModal, isPublished: e.target.checked })} /> Published</label>
              <label className="flex items-center gap-2"><input type="checkbox" checked={eventModal.isFeatured ?? false} onChange={(e) => setEventModal({ ...eventModal, isFeatured: e.target.checked })} /> Featured</label>
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button type="button" onClick={() => setEventModal(null)} className="wf-btn-outline text-xs py-2.5">Cancel</button>
              <button type="submit" className="wf-btn-gold text-xs py-2.5">Save Event</button>
            </div>
          </form>
        </div>
      )}

      {/* ============ BLOG EDITOR + AI ASSIST MODAL ============ */}
      {blogModal && (
        <div className="fixed inset-0 z-[95] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm overflow-y-auto">
          <form onSubmit={saveBlogPost} className="wf-card w-full max-w-3xl p-6 space-y-4 my-8 max-h-[92vh] overflow-y-auto">
            <div className="flex items-center justify-between">
              <h3 className="font-serif text-2xl text-ivory">{blogModal.id ? "Edit Article" : "Create Blog Article"}</h3>
              <button type="button" onClick={() => setBlogModal(null)} className="text-ivory-dim hover:text-ivory"><X className="h-5 w-5" /></button>
            </div>

            {/* AI Blog Writing Assistant */}
            <div className="rounded-xl border border-gold-400/25 bg-gold-400/5 p-3.5 flex flex-col sm:flex-row gap-2.5 items-stretch sm:items-center">
              <Sparkles className="h-4 w-4 text-gold-300 shrink-0 hidden sm:block" />
              <input
                value={aiTopic}
                onChange={(e) => setAiTopic(e.target.value)}
                placeholder="AI Writing Assistant topic (e.g. Caring for 22K Closed Setting Diamonds)..."
                className="wf-input py-2 text-xs flex-1"
              />
              <button type="button" onClick={runAiBlogAssist} disabled={aiLoading} className="wf-btn-gold py-2 px-4 text-xs shrink-0">
                {aiLoading ? "Drafting..." : "Generate Outline"}
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input required placeholder="Article Title *" className="wf-input text-xs" value={blogModal.title || ""} onChange={(e) => setBlogModal({ ...blogModal, title: e.target.value })} />
              <input placeholder="Custom URL Slug (optional)" className="wf-input text-xs" value={blogModal.slug || ""} onChange={(e) => setBlogModal({ ...blogModal, slug: e.target.value })} />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <select className="wf-input text-xs" value={blogModal.categoryId || ""} onChange={(e) => setBlogModal({ ...blogModal, categoryId: e.target.value })}>
                {blogCategories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
              <select className="wf-input text-xs" value={blogModal.status || "DRAFT"} onChange={(e) => setBlogModal({ ...blogModal, status: e.target.value })}>
                <option value="DRAFT">Draft</option>
                <option value="SCHEDULED">Scheduled</option>
                {admin.role !== "EDITOR" && <option value="PUBLISHED">Published</option>}
              </select>
              <input placeholder="Tags (comma separated)" className="wf-input text-xs" value={blogModal.tagsText || ""} onChange={(e) => setBlogModal({ ...blogModal, tagsText: e.target.value })} />
            </div>

            <input required placeholder="Excerpt / Summary *" className="wf-input text-xs" value={blogModal.excerpt || ""} onChange={(e) => setBlogModal({ ...blogModal, excerpt: e.target.value })} />

            <div className="flex items-center justify-between">
              <span className="text-[11px] uppercase tracking-wider text-gold-300">Content (Markdown Headings, Lists, Quotes)</span>
              <button type="button" onClick={() => setBlogPreview((v) => !v)} className="text-xs text-gold-200 underline">
                {blogPreview ? "Back to Editor" : "Preview Rendered"}
              </button>
            </div>

            {blogPreview ? (
              <div className="rounded-xl border border-gold-400/20 bg-obsidian-950 p-5 max-h-64 overflow-y-auto">
                <MarkdownRenderer content={blogModal.content || ""} />
              </div>
            ) : (
              <textarea required rows={8} className="wf-input font-mono text-xs" value={blogModal.content || ""} onChange={(e) => setBlogModal({ ...blogModal, content: e.target.value })} />
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input placeholder="SEO Title" className="wf-input text-xs" value={blogModal.seoTitle || ""} onChange={(e) => setBlogModal({ ...blogModal, seoTitle: e.target.value })} />
              <input placeholder="Meta Description" className="wf-input text-xs" value={blogModal.metaDescription || ""} onChange={(e) => setBlogModal({ ...blogModal, metaDescription: e.target.value })} />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <label className="inline-flex items-center gap-2 text-xs text-ivory-muted cursor-pointer">
                <Upload className="h-4 w-4 text-gold-300" /> Upload Cover Image
                <input type="file" accept="image/*" className="hidden" onChange={(e) => handleUploadFiles(e.target.files, "blog")} />
              </label>
              <div className="flex gap-2">
                <button type="button" onClick={() => setBlogModal(null)} className="wf-btn-outline text-xs py-2.5">Cancel</button>
                <button type="submit" className="wf-btn-gold text-xs py-2.5">Save Article</button>
              </div>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
