"use client";

import React, { useState } from "react";
import { CheckCircle2, Paperclip, MessageCircle } from "lucide-react";
import { buildWhatsAppLink } from "@/lib/utils";
import { useStore } from "@/components/providers/StoreProvider";

export function ContactForm({ whatsappNumber }: { whatsappNumber: string }) {
  const { notify } = useStore();
  const [form, setForm] = useState({
    name: "",
    companyName: "",
    email: "",
    phone: "",
    country: "India",
    enquiryType: "B2B Wholesale",
    productCategory: "22K Closed Setting Jewellery",
    message: "",
  });
  const [file, setFile] = useState<File | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [refNo, setRefNo] = useState<string | null>(null);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const fd = new FormData();
      Object.entries(form).forEach(([k, v]) => fd.append(k, v));
      if (file) fd.append("attachment", file);

      const res = await fetch("/api/enquiries", { method: "POST", body: fd });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Unable to submit enquiry");
      setRefNo(data.referenceNo);
      notify(`Enquiry submitted (${data.referenceNo})`, "success");
    } catch (err) {
      notify(err instanceof Error ? err.message : "Failed to send enquiry", "error");
    } finally {
      setSubmitting(false);
    }
  };

  if (refNo) {
    return (
      <div className="wf-card p-10 text-center space-y-4">
        <CheckCircle2 className="h-12 w-12 text-gold-300 mx-auto" />
        <h3 className="font-serif text-3xl text-ivory">Enquiry Registered</h3>
        <p className="text-sm text-ivory-muted">
          Your reference number is <span className="font-mono text-gold-200">{refNo}</span>. Our T. Nagar, Chennai desk will follow up promptly.
        </p>
        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <a
            href={buildWhatsAppLink(whatsappNumber, `Hello WhiteFire Diamonds, my enquiry reference is ${refNo}.`)}
            target="_blank"
            rel="noopener noreferrer"
            className="wf-btn-outline text-xs py-2.5"
          >
            <MessageCircle className="h-4 w-4 text-gold-300" /> Message on WhatsApp
          </a>
          <button
            type="button"
            onClick={() => {
              setRefNo(null);
              setFile(null);
              setForm({ ...form, message: "" });
            }}
            className="wf-btn-gold text-xs py-2.5"
          >
            Send Another Enquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="wf-card p-6 sm:p-8 space-y-4">
      <div>
        <p className="wf-eyebrow">Direct Enquiry & B2B Desk</p>
        <h2 className="font-serif text-3xl text-ivory mt-1">Send Us Your Requirement</h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-[11px] uppercase tracking-wider text-ivory-dim mb-1.5">Full Name *</label>
          <input required className="wf-input" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        </div>
        <div>
          <label className="block text-[11px] uppercase tracking-wider text-ivory-dim mb-1.5">Company / Showroom Name</label>
          <input className="wf-input" value={form.companyName} onChange={(e) => setForm({ ...form, companyName: e.target.value })} />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-[11px] uppercase tracking-wider text-ivory-dim mb-1.5">Email Address *</label>
          <input required type="email" className="wf-input" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
        </div>
        <div>
          <label className="block text-[11px] uppercase tracking-wider text-ivory-dim mb-1.5">Phone / WhatsApp *</label>
          <input required className="wf-input" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label className="block text-[11px] uppercase tracking-wider text-ivory-dim mb-1.5">Country</label>
          <input className="wf-input" value={form.country} onChange={(e) => setForm({ ...form, country: e.target.value })} />
        </div>
        <div>
          <label className="block text-[11px] uppercase tracking-wider text-ivory-dim mb-1.5">Enquiry Type</label>
          <select className="wf-input" value={form.enquiryType} onChange={(e) => setForm({ ...form, enquiryType: e.target.value })}>
            <option>B2B Wholesale</option>
            <option>Custom Jewellery</option>
            <option>Quote Request</option>
            <option>Solitaire Stock Sheet</option>
            <option>General</option>
          </select>
        </div>
        <div>
          <label className="block text-[11px] uppercase tracking-wider text-ivory-dim mb-1.5">Product Category</label>
          <select className="wf-input" value={form.productCategory} onChange={(e) => setForm({ ...form, productCategory: e.target.value })}>
            <option>22K Closed Setting Jewellery</option>
            <option>18K Open Setting Jewellery</option>
            <option>Diamond Nose Pins</option>
            <option>Platinum Jewellery</option>
            <option>Solitaire Diamonds</option>
            <option>Custom Jewellery</option>
          </select>
        </div>
      </div>

      <div>
        <label className="block text-[11px] uppercase tracking-wider text-ivory-dim mb-1.5">Message / Specifications *</label>
        <textarea
          required
          rows={4}
          placeholder="Share preferred gold purity, carat weights, approximate quantities, or design notes..."
          className="wf-input"
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
        />
      </div>

      <div>
        <label className="flex items-center gap-2.5 rounded-xl border border-dashed border-gold-400/30 bg-obsidian-950/60 px-4 py-3 text-xs text-ivory-muted cursor-pointer hover:border-gold-400/60 transition">
          <Paperclip className="h-4 w-4 text-gold-300 shrink-0" />
          <span className="truncate">{file ? file.name : "Attach reference image or requirement sheet (PDF, JPG, PNG, Excel — max 5MB)"}</span>
          <input
            type="file"
            accept=".pdf,.png,.jpg,.jpeg,.webp,.doc,.docx,.xls,.xlsx"
            className="hidden"
            onChange={(e) => setFile(e.target.files?.[0] || null)}
          />
        </label>
      </div>

      <button type="submit" disabled={submitting} className="wf-btn-gold w-full py-3.5 text-sm">
        {submitting ? "Submitting Enquiry..." : "Submit B2B / Customer Enquiry"}
      </button>
    </form>
  );
}
