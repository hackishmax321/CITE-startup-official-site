"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Mail,
  User,
  Phone,
  MessageSquare,
  Type,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import CenteredGlowSparks from "../designs/hero_design/CenterGlowSpark";
import CiteLogo from "../designs/logo_design/CiteLogo";
import "./forms.css";
import BrainAnimateCanvas from "../designs/login_design/BrainAnimateCanvas";

const EASE = [0.22, 1, 0.36, 1];

export default function ContactForm({ open, onClose }) {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("");
  const [mouseX, setMouseX] = useState(0);
  const [mouseY, setMouseY] = useState(0);
  const panelRef = useRef(null);
  const firstFocusRef = useRef(null);
  const leftSideRef = useRef(null);

  // Reset state + focus on open
  useEffect(() => {
    if (!open) return;
    setStatus("");
    setMessage("");
    setLoading(false);
    setMouseX(0);
    setMouseY(0);
    const t = setTimeout(() => firstFocusRef.current?.focus(), 60);
    return () => clearTimeout(t);
  }, [open]);

  // Mouse tracking for future canvas (relative to left panel)
  useEffect(() => {
    if (!open) return;
    const handleMouseMove = (e) => {
      if (!leftSideRef.current) return;
      const rect = leftSideRef.current.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const y = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      setMouseX(Math.max(-1, Math.min(1, x)));
      setMouseY(Math.max(-1, Math.min(1, y)));
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [open]);

  // Esc + scroll lock + focus trap
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") onClose?.();
      if (e.key === "Tab" && panelRef.current) {
        const focusables = panelRef.current.querySelectorAll(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        } else if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open, onClose]);

  async function handleSubmit(event) {
    event.preventDefault();

    setLoading(true);
    setMessage("");
    setStatus("");

    const formData = new FormData(event.currentTarget);

    const payload = {
      name: formData.get("name"),
      email: formData.get("email"),
      phone: formData.get("phone"),
      subject: formData.get("subject"),
      message: formData.get("message"),
      website: formData.get("website"),
    };

    try {
      const response = await fetch("/api/contacts", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Submission failed.");
      }

      setStatus("success");
      setMessage(result.message);
    } catch (error) {
      setStatus("error");
      setMessage(error.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          {/* Backdrop with blur — click to close */}
          <motion.button
            aria-label="Close modal"
            onClick={onClose}
            className="absolute inset-0 bg-[#030B18]/70 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />

          {/* Panel */}
          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="contact-title"
            initial={{ opacity: 0, y: 30, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.97 }}
            transition={{ duration: 0.45, ease: EASE }}
            className="relative z-10 grid max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-3xl border border-white/10 shadow-2xl md:grid-cols-2 md:overflow-hidden"
            style={{ background: "var(--surface)" }}
          >
            {/* Close */}
            <button
              onClick={onClose}
              aria-label="Close"
              className="
                group absolute right-3 top-3 z-30
                flex h-9 w-9 items-center justify-center rounded-full
                border border-white/20 bg-black/30 text-white
                transition-colors duration-500 ease-in-out
                hover:text-white
                before:pointer-events-none before:absolute before:inset-0 before:rounded-full
                before:opacity-90 before:transition-opacity before:duration-700 before:ease-in-out
                before:bg-[radial-gradient(circle,rgba(120,180,255,0.95),rgba(60,220,240,0.55)_45%,transparent_72%)]
                before:blur-md
                after:pointer-events-none after:absolute after:-inset-1.5 after:rounded-full
                after:opacity-70 after:transition-opacity after:duration-700 after:ease-in-out
                after:bg-[radial-gradient(circle,rgba(180,130,255,0.85),rgba(140,200,255,0.45)_50%,transparent_75%)]
                after:blur-xl
                hover:before:opacity-100 hover:after:opacity-100
              "
            >
              <X className="relative z-10 h-4 w-4 drop-shadow-[0_0_10px_rgba(120,180,255,1)] drop-shadow-[0_0_18px_rgba(60,220,240,0.8)]" />
            </button>

            {/* ---------- LEFT: Visual / Canvas side ---------- */}
            <div
              ref={leftSideRef}
              className="relative hidden flex-col overflow-hidden rounded-l-3xl md:flex"
              style={{
                background:
                  "linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%)",
              }}
            >
              {/* Decorative blobs */}
              <div
                aria-hidden
                className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-white/20 blur-3xl"
              />
              <div
                aria-hidden
                className="pointer-events-none absolute -bottom-20 -left-10 h-64 w-64 rounded-full bg-[var(--accent)]/30 blur-3xl"
              />

              {/* Canvas area — empty placeholder for future use */}
              <div className="absolute inset-0 z-10">
                <BrainAnimateCanvas src="/3d/neon-ai-brain-signal-contact.gif" mouseX={mouseX} mouseY={mouseY} />
              </div>

              {/* Content overlay */}
              <div className="relative z-20 flex h-full flex-col justify-between p-8 pointer-events-none">
                <div>
                  <div className="flex items-center gap-2">
                    <div className="grid h-9 w-9 place-items-center rounded-lg bg-white/20 text-white font-black">
                      ◆
                    </div>
                    <CiteLogo size="ts" />
                  </div>

                  <h2 className="mt-10 text-3xl font-bold leading-tight text-white">
                    Let&apos;s Build Something Brilliant Together.
                  </h2>
                  <p className="mt-3 text-sm text-white/90">
                    Have a question, project idea, or just want to say hi?
                    We&apos;d love to hear from you.
                  </p>
                </div>

                {/* Contact perks */}
                <div className="mt-10 pb-10 space-y-3">
                  {[
                    "Response within 24 hours",
                    "Free project consultation",
                  ].map((perk) => (
                    <div
                      key={perk}
                      className="flex items-center gap-2 text-white/90"
                    >
                      <CheckCircle2 className="h-4 w-4 text-white" />
                      <span className="text-sm">{perk}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* ---------- RIGHT: Form side ---------- */}
            <div
              className="relative flex flex-col rounded-r-3xl p-6 sm:p-8"
              style={{ background: "var(--surface)" }}
            >
              <div className="mb-6">
                <h3 id="contact-title" className="text-2xl font-bold text-white">
                  Get in touch
                </h3>
                <p className="mt-1 text-sm text-white/60">
                  Fill in the form and we&apos;ll get back to you shortly.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <Field icon={<User className="h-4 w-4" />} label="Your Name">
                  <input
                    ref={firstFocusRef}
                    name="name"
                    required
                    maxLength={80}
                    placeholder="Jane Doe"
                    className="auth-input"
                    style={{paddingLeft: 40}}
                    autoComplete="name"
                  />
                </Field>

                <Field icon={<Mail className="h-4 w-4" />} label="Email Address">
                  <input
                    name="email"
                    type="email"
                    required
                    maxLength={150}
                    placeholder="you@example.com"
                    className="auth-input"
                    style={{paddingLeft: 40}}
                    autoComplete="email"
                  />
                </Field>

                <Field icon={<Phone className="h-4 w-4" />} label="Phone Number">
                  <input
                    name="phone"
                    maxLength={30}
                    placeholder="Optional"
                    className="auth-input"
                    style={{paddingLeft: 40}}
                    autoComplete="tel"
                  />
                </Field>

                <Field icon={<Type className="h-4 w-4" />} label="Subject">
                  <input
                    name="subject"
                    required
                    maxLength={120}
                    placeholder="What do you need?"
                    className="auth-input"
                    style={{paddingLeft: 40}}
                  />
                </Field>

                <Field icon={<MessageSquare className="h-4 w-4" />} label="Message">
                  <textarea
                    name="message"
                    required
                    minLength={10}
                    maxLength={3000}
                    rows={5}
                    placeholder="Tell us about your project..."
                    className="auth-input auth-textarea"
                    style={{paddingLeft: 40}}
                  />
                </Field>

                {/* Honeypot field */}
                <div className="hidden" aria-hidden="true">
                  <label>
                    Website
                    <input
                      name="website"
                      tabIndex={-1}
                      autoComplete="off"
                    />
                  </label>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="group flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-bold text-[var(--on-primary)] transition disabled:opacity-60"
                  style={{ background: "var(--primary)" }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.background = "var(--primary-hover)")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.background = "var(--primary)")
                  }
                >
                  {loading ? "Submitting..." : "Send Enquiry"}
                  {!loading && (
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  )}
                </button>

                <AnimatePresence>
                  {message && (
                    <motion.p
                      key="message"
                      initial={{ opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.25 }}
                      role="status"
                      aria-live="polite"
                      className={`flex items-center justify-center gap-1.5 text-center text-sm ${
                        status === "success"
                          ? "text-[var(--primary)]"
                          : "text-red-400"
                      }`}
                    >
                      {status === "success" ? (
                        <CheckCircle2 className="h-4 w-4" />
                      ) : (
                        <AlertCircle className="h-4 w-4" />
                      )}
                      {message}
                    </motion.p>
                  )}
                </AnimatePresence>
              </form>

              {/* Decorative neuron image */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-12 -right-16 z-20 w-64 rotate-280 select-none sm:w-72 md:-top-7 md:-right-34 md:w-80"
              >
                <img
                  src="/images/neuron-2.png"
                  alt=""
                  className="h-auto w-full drop-shadow-[0_10px_30px_rgba(56,232,210,0.35)]"
                />
                <CenteredGlowSparks />
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* Small wrapper for labeled icon fields */
function Field({ icon, label, children }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-medium text-white/70">
        {label}
      </span>
      <div className="relative">
        <span className="pointer-events-none absolute left-3 top-1/2 z-10 -translate-y-1/2 text-white/40">
          {icon}
        </span>
        <div className="[&_input]:pl-10 [&_textarea]:pl-10">{children}</div>
      </div>
    </label>
  );
}