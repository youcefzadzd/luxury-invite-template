"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function RsvpForm({ data }) {
  const [form, setForm] = useState({
    name: "",
    attending: "yes",
    guests: "1",
    message: "",
  });
  const [status, setStatus] = useState("idle"); // idle | submitting | success | error

  function update(field, value) {
    setForm((f) => ({ ...f, [field]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!form.name.trim()) return;
    setStatus("submitting");
    try {
      if (data.submitEndpoint) {
        await fetch(data.submitEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form),
        });
      } else {
        const stored = JSON.parse(localStorage.getItem("rsvps") || "[]");
        stored.push({ ...form, submittedAt: new Date().toISOString() });
        localStorage.setItem("rsvps", JSON.stringify(stored));
      }
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  return (
    <section className="px-6 py-20 bg-ivory">
      <div className="invite-card">
        <Reveal>
          <SectionHeading eyebrow={data.deadline} title={data.heading} />
          <p className="text-center font-body text-charcoal/80 mb-8">{data.subheading}</p>

          <AnimatePresence mode="wait">
            {status === "success" ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-8"
              >
                <p className="font-serif text-2xl text-burgundy mb-2">✦</p>
                <p className="font-body text-lg text-charcoal/90">
                  {data.confirmationMessage}
                </p>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                onSubmit={handleSubmit}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-5"
              >
                <div>
                  <label className="block text-xs uppercase tracking-widest text-gold-dark mb-2">
                    Full Name
                  </label>
                  <input
                    required
                    value={form.name}
                    onChange={(e) => update("name", e.target.value)}
                    className="w-full bg-transparent border-b border-charcoal/30 focus:border-burgundy outline-none py-2 font-body text-lg"
                    placeholder="Your name"
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-widest text-gold-dark mb-2">
                    Will you attend?
                  </label>
                  <div className="flex gap-3">
                    {["yes", "no"].map((val) => (
                      <button
                        type="button"
                        key={val}
                        onClick={() => update("attending", val)}
                        className={`flex-1 py-2 rounded-full border text-sm uppercase tracking-wide transition-colors ${
                          form.attending === val
                            ? "bg-burgundy text-ivory border-burgundy"
                            : "border-charcoal/20 text-charcoal/70"
                        }`}
                      >
                        {val === "yes" ? "Joyfully Accept" : "Regretfully Decline"}
                      </button>
                    ))}
                  </div>
                </div>

                {form.attending === "yes" && (
                  <div>
                    <label className="block text-xs uppercase tracking-widest text-gold-dark mb-2">
                      Number of Guests
                    </label>
                    <select
                      value={form.guests}
                      onChange={(e) => update("guests", e.target.value)}
                      className="w-full bg-transparent border-b border-charcoal/30 focus:border-burgundy outline-none py-2 font-body text-lg"
                    >
                      {[1, 2, 3, 4].map((n) => (
                        <option key={n} value={n}>
                          {n}
                        </option>
                      ))}
                    </select>
                  </div>
                )}

                <div>
                  <label className="block text-xs uppercase tracking-widest text-gold-dark mb-2">
                    Message (optional)
                  </label>
                  <textarea
                    value={form.message}
                    onChange={(e) => update("message", e.target.value)}
                    rows={3}
                    className="w-full bg-transparent border-b border-charcoal/30 focus:border-burgundy outline-none py-2 font-body text-lg resize-none"
                    placeholder="A note for the couple"
                  />
                </div>

                <motion.button
                  whileTap={{ scale: 0.97 }}
                  type="submit"
                  disabled={status === "submitting"}
                  className="w-full py-3 rounded-full bg-burgundy text-ivory uppercase tracking-[0.2em] text-sm shadow-card hover:bg-burgundy-dark transition-colors disabled:opacity-60"
                >
                  {status === "submitting" ? "Sending..." : "Send RSVP"}
                </motion.button>

                {status === "error" && (
                  <p className="text-center text-sm text-burgundy">
                    Something went wrong. Please try again.
                  </p>
                )}
              </motion.form>
            )}
          </AnimatePresence>
        </Reveal>
      </div>
    </section>
  );
}
