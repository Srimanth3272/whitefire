"use client";

import React, { useState } from "react";
import { CheckCircle2, UserPlus } from "lucide-react";
import { useStore } from "@/components/providers/StoreProvider";

export function RegistrationForm() {
  const { notify } = useStore();
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    birthday: "",
    address: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await fetch("/api/registrations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Registration failed");
      setDone(true);
      notify(data.message || "Registration completed!", "success");
    } catch (err) {
      notify(err instanceof Error ? err.message : "Unable to register", "error");
    } finally {
      setSubmitting(false);
    }
  };

  if (done) {
    return (
      <div className="wf-card p-8 text-center space-y-3 border-gold-400/25">
        <CheckCircle2 className="h-10 w-10 text-gold-300 mx-auto" />
        <h3 className="font-serif text-3xl text-ivory">Registration Confirmed</h3>
        <p className="text-xs text-ivory-muted">
          Thank you for registering with WhiteFire Diamonds India Pvt Ltd, Chennai.
        </p>
        <button
          type="button"
          onClick={() => {
            setDone(false);
            setForm({ firstName: "", lastName: "", email: "", phone: "", birthday: "", address: "" });
          }}
          className="wf-btn-outline text-xs py-2"
        >
          Register Another Contact
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="wf-card p-6 sm:p-7 space-y-4 border-gold-400/25">
      <div>
        <div className="flex items-center gap-2 text-gold-300 mb-1">
          <UserPlus className="h-4 w-4" />
          <span className="wf-eyebrow text-[10px]">Client &amp; Trade Member</span>
        </div>
        <h3 className="font-serif text-3xl text-ivory">Registration</h3>
        <p className="text-xs text-ivory-dim mt-1">
          To register, please take the time to fill out the information below.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        <div>
          <label className="block text-[11px] uppercase tracking-wider text-ivory-dim mb-1">First Name *</label>
          <input required className="wf-input text-xs" value={form.firstName} onChange={(e) => setForm({ ...form, firstName: e.target.value })} />
        </div>
        <div>
          <label className="block text-[11px] uppercase tracking-wider text-ivory-dim mb-1">Last Name</label>
          <input className="wf-input text-xs" value={form.lastName} onChange={(e) => setForm({ ...form, lastName: e.target.value })} />
        </div>
      </div>

      <div>
        <label className="block text-[11px] uppercase tracking-wider text-ivory-dim mb-1">Email *</label>
        <input required type="email" className="wf-input text-xs" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        <div>
          <label className="block text-[11px] uppercase tracking-wider text-ivory-dim mb-1">Phone</label>
          <input className="wf-input text-xs" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
        </div>
        <div>
          <label className="block text-[11px] uppercase tracking-wider text-ivory-dim mb-1">Birthday</label>
          <input type="date" className="wf-input text-xs" value={form.birthday} onChange={(e) => setForm({ ...form, birthday: e.target.value })} />
        </div>
      </div>

      <div>
        <label className="block text-[11px] uppercase tracking-wider text-ivory-dim mb-1">Address</label>
        <textarea rows={2} className="wf-input text-xs" value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} />
      </div>

      <button type="submit" disabled={submitting} className="wf-btn-gold w-full py-3 text-xs">
        {submitting ? "Registering..." : "Continue"}
      </button>
    </form>
  );
}
