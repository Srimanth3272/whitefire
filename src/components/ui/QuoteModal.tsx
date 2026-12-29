"use client";

import React, { useState } from "react";
import { X, MessageCircle, CheckCircle2 } from "lucide-react";
import { buildWhatsAppLink } from "@/lib/utils";
import { useStore } from "@/components/providers/StoreProvider";

export function QuoteModal({
  open,
  onClose,
  productName,
  productId,
  categoryName,
}: {
  open: boolean;
  onClose: () => void;
  productName?: string;
  productId?: string;
  categoryName?: string;
}) {
  const { whatsappNumber, notify } = useStore();
  const [form, setForm] = useState({
    name: "",
    companyName: "",
    email: "",
    phone: "",
    country: "India",
    enquiryType: productName ? "Quote Request" : "B2B Wholesale",
    message: productName ? `I would like a quotation for ${productName}.` : "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [refNo, setRefNo] = useState<string | null>(null);

  if (!open) return null;

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          productId,
          productCategory: categoryName,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to send quote request");
      setRefNo(data.referenceNo);
      notify(`Quotation request submitted (${data.referenceNo})`, "success");
    } catch (err) {
      notify(err instanceof Error ? err.message : "Request failed", "error");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[95] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm" onClick={onClose}>
      <div className="wf-card w-full max-w-lg p-6 sm:p-7 max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-start justify-between gap-4 mb-5">
          <div>
            <p className="wf-eyebrow">Direct Chennai Desk</p>
            <h3 className="font-serif text-2xl text-ivory mt-1">Request a Quotation</h3>
            {productName && <p className="text-xs text-gold-200 mt-1">{productName}</p>}
          </div>
          <button type="button" onClick={onClose} className="text-ivory-dim hover:text-ivory">
            <X className="h-5 w-5" />
          </button>
        </div>

        {refNo ? (
          <div className="space-y-4 py-4 text-center">
            <CheckCircle2 className="h-12 w-12 text-gold-300 mx-auto" />
            <h4 className="font-serif text-2xl text-ivory">Enquiry Received</h4>
            <p className="text-sm text-ivory-muted">
              Reference <span className="font-mono text-gold-200">{refNo}</span> has been recorded for our sales team in T. Nagar, Chennai.
            </p>
            <div className="flex flex-wrap justify-center gap-3 pt-2">
              <a
                href={buildWhatsAppLink(whatsappNumber, `Hello WhiteFire, my quote reference is ${refNo} (${productName || "General Enquiry"}).`)}
                target="_blank"
                rel="noopener noreferrer"
                className="wf-btn-outline text-xs py-2.5"
              >
                <MessageCircle className="h-4 w-4 text-gold-300" /> Continue on WhatsApp
              </a>
              <button type="button" onClick={() => { setRefNo(null); onClose(); }} className="wf-btn-gold text-xs py-2.5">
                Close
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={submit} className="space-y-3.5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label className="text-[11px] uppercase tracking-wider text-ivory-dim mb-1 block">Full Name *</label>
                <input required className="wf-input" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
              </div>
              <div>
                <label className="text-[11px] uppercase tracking-wider text-ivory-dim mb-1 block">Company / Showroom</label>
                <input className="wf-input" value={form.companyName} onChange={(e) => setForm({ ...form, companyName: e.target.value })} />
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label className="text-[11px] uppercase tracking-wider text-ivory-dim mb-1 block">Email *</label>
                <input required type="email" className="wf-input" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
              </div>
              <div>
                <label className="text-[11px] uppercase tracking-wider text-ivory-dim mb-1 block">Phone / WhatsApp *</label>
                <input required className="wf-input" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label className="text-[11px] uppercase tracking-wider text-ivory-dim mb-1 block">Country</label>
                <input className="wf-input" value={form.country} onChange={(e) => setForm({ ...form, country: e.target.value })} />
              </div>
              <div>
                <label className="text-[11px] uppercase tracking-wider text-ivory-dim mb-1 block">Enquiry Type</label>
                <select className="wf-input" value={form.enquiryType} onChange={(e) => setForm({ ...form, enquiryType: e.target.value })}>
                  <option value="Quote Request">Quote Request</option>
                  <option value="B2B Wholesale">B2B Wholesale</option>
                  <option value="Custom Jewellery">Custom Jewellery</option>
                  <option value="Retail Purchase">Retail Purchase</option>
                </select>
              </div>
            </div>
            <div>
              <label className="text-[11px] uppercase tracking-wider text-ivory-dim mb-1 block">Requirements *</label>
              <textarea required rows={3} className="wf-input" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
            </div>
            <div className="flex items-center justify-end gap-3 pt-2">
              <button type="button" onClick={onClose} className="wf-btn-outline text-xs py-2.5">
                Cancel
              </button>
              <button type="submit" disabled={submitting} className="wf-btn-gold text-xs py-2.5">
                {submitting ? "Sending..." : "Submit Request"}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
