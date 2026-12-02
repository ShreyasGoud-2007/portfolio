"use client";

import { useRef, useState, useCallback } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { Mail, Copy, Check, ExternalLink, Send } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "../hero/SocialIcons";
import { HERO_CONTENT } from "../hero/types";

/* ─────────────────────────────────────────────────────────────────────────
   ANIMATION VARIANTS — exact portfolio pattern
───────────────────────────────────────────────────────────────────────── */

const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  show:   { opacity: 1, y: 0  },
};

const stagger = {
  hidden: {},
  show:   { transition: { staggerChildren: 0.1 } },
};

/* ─────────────────────────────────────────────────────────────────────────
   CONTACT CARD  — single channel (email / GitHub / LinkedIn)
───────────────────────────────────────────────────────────────────────── */

interface ContactCardProps {
  label: string;
  value: string;
  href: string;
  icon: React.ReactNode;
  accent: "cyan" | "purple";
  external?: boolean;
  /** If true, renders a copy-to-clipboard button alongside the link */
  copyable?: boolean;
}

function ContactCard({ label, value, href, icon, accent, external, copyable }: ContactCardProps) {
  const shouldReduce = useReducedMotion();
  const [copied, setCopied] = useState(false);
  const [hovered, setHovered] = useState(false);

  const border        = accent === "cyan" ? "rgba(0,255,255,0.18)"   : "rgba(140,80,255,0.18)";
  const borderHover   = accent === "cyan" ? "rgba(0,255,255,0.38)"   : "rgba(140,80,255,0.38)";
  const glow          = accent === "cyan" ? "rgba(0,255,255,0.055)"  : "rgba(140,80,255,0.05)";
  const dot           = accent === "cyan" ? "rgba(0,255,255,0.8)"    : "rgba(160,100,255,0.8)";
  const labelColor    = accent === "cyan" ? "rgba(0,255,255,0.4)"    : "rgba(160,100,255,0.45)";
  const valueColor    = accent === "cyan" ? "rgba(0,255,255,0.75)"   : "rgba(190,140,255,0.75)";
  const shadowHover   = accent === "cyan"
    ? "0 0 28px rgba(0,255,255,0.09), 0 0 1px rgba(0,255,255,0.28)"
    : "0 0 28px rgba(140,80,255,0.09), 0 0 1px rgba(160,100,255,0.28)";

  const handleCopy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* Clipboard API unavailable — silently ignore */
    }
  }, [value]);

  return (
    <motion.div
      variants={fadeUp}
      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
      className="relative"
      style={{
        border: `1px solid ${hovered ? borderHover : border}`,
        background: "rgba(255,255,255,0.016)",
        transition: "border-color 0.25s ease, box-shadow 0.25s ease",
        boxShadow: hovered ? shadowHover : "none",
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Top-edge glow wash */}
      <div
        aria-hidden
        className="absolute top-0 left-0 right-0 h-12 pointer-events-none"
        style={{ background: `linear-gradient(to bottom, ${glow}, transparent)` }}
      />

      {/* Animated corner tick */}
      {!shouldReduce && (
        <motion.div
          aria-hidden
          className="absolute top-0 right-0 w-3 h-3 pointer-events-none"
          style={{ borderTop: `1px solid ${dot}`, borderRight: `1px solid ${dot}` }}
          animate={{ opacity: [0.3, 0.9, 0.3] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
        />
      )}

      <div className="relative z-10 p-5 flex items-start gap-4">
        {/* Icon */}
        <div
          className="shrink-0 mt-0.5 w-9 h-9 flex items-center justify-center border"
          style={{
            borderColor: border,
            background: glow,
            color: dot,
          }}
        >
          {icon}
        </div>

        {/* Text */}
        <div className="flex-1 min-w-0">
          <p
            className="text-[9px] tracking-[0.3em] font-mono uppercase mb-1"
            style={{ color: labelColor }}
          >
            {label}
          </p>
          <a
            href={href}
            target={external ? "_blank" : undefined}
            rel={external ? "noopener noreferrer" : undefined}
            className="text-[13px] font-mono break-all leading-snug transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-400"
            style={{ color: valueColor }}
            onMouseEnter={(e) =>
              ((e.currentTarget as HTMLElement).style.color = accent === "cyan" ? "rgba(0,255,255,1)" : "rgba(200,160,255,1)")
            }
            onMouseLeave={(e) =>
              ((e.currentTarget as HTMLElement).style.color = valueColor)
            }
          >
            {value}
          </a>
        </div>

        {/* Action buttons */}
        <div className="shrink-0 flex items-center gap-2 mt-0.5">
          {copyable && (
            <button
              onClick={handleCopy}
              aria-label={copied ? "Copied!" : "Copy to clipboard"}
              className="p-1.5 transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-400"
              style={{ color: copied ? dot : labelColor }}
            >
              {copied ? <Check size={13} /> : <Copy size={13} />}
            </button>
          )}
          <a
            href={href}
            target={external ? "_blank" : undefined}
            rel={external ? "noopener noreferrer" : undefined}
            aria-label={`Open ${label}`}
            className="p-1.5 transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-400"
            style={{ color: labelColor }}
            onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = dot)}
            onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = labelColor)}
          >
            <ExternalLink size={13} />
          </a>
        </div>
      </div>
    </motion.div>
  );
}

/* ─────────────────────────────────────────────────────────────────────────
   CONTACT FORM — EmailJS integration
   Sends via the EmailJS browser SDK using env-configured public credentials.
───────────────────────────────────────────────────────────────────────── */

interface FormState {
  name: string;
  email: string;
  message: string;
}

type FormStatus = "idle" | "sending" | "success" | "error";

/* Public configuration — read from environment, never hardcoded */
const EMAILJS_SERVICE_ID = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
const EMAILJS_TEMPLATE_ID = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
const EMAILJS_PUBLIC_KEY = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

function ContactForm() {
  const shouldReduce = useReducedMotion();
  const [form, setForm] = useState<FormState>({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<FormStatus>("idle");
  const [sentName, setSentName] = useState("");
  const [focused, setFocused] = useState<string | null>(null);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    /* Guard against duplicate submissions */
    if (status === "sending") return;

    /* Configuration missing — surface an honest error, keep the message */
    if (!EMAILJS_SERVICE_ID || !EMAILJS_TEMPLATE_ID || !EMAILJS_PUBLIC_KEY) {
      setStatus("error");
      return;
    }

    setStatus("sending");
    setSentName(form.name);

    try {
      const { send } = await import("@emailjs/browser");
      await send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          from_name: form.name,
          from_email: form.email,
          message: form.message,
        },
        { publicKey: EMAILJS_PUBLIC_KEY }
      );
      /* Success confirmed by EmailJS — clear the form */
      setForm({ name: "", email: "", message: "" });
      setStatus("success");
    } catch {
      /* Sending failed — keep the visitor's input so they can retry */
      setStatus("error");
    }
  };

  const handleReset = () => {
    setForm({ name: "", email: "", message: "" });
    setStatus("idle");
    setSentName("");
  };

  /* Shared field styles — longhand border properties so the focused state
     can override borderColor alone without mixing with the border shorthand. */
  const fieldBase: React.CSSProperties = {
    background: "rgba(255,255,255,0.02)",
    borderWidth: "1px",
    borderStyle: "solid",
    borderColor: "rgba(0,255,255,0.12)",
    color: "rgba(220,230,255,0.85)",
    fontFamily: "var(--font-geist-mono)",
    fontSize: 12,
    outline: "none",
    width: "100%",
    transition: "border-color 0.2s ease, box-shadow 0.2s ease",
  };

  const fieldFocused: React.CSSProperties = {
    borderColor: "rgba(0,255,255,0.4)",
    boxShadow: "0 0 0 1px rgba(0,255,255,0.1), inset 0 0 12px rgba(0,255,255,0.03)",
  };

  const labelStyle: React.CSSProperties = {
    display: "block",
    fontSize: 9,
    letterSpacing: "0.3em",
    textTransform: "uppercase",
    fontFamily: "var(--font-geist-mono)",
    color: "rgba(0,255,255,0.4)",
    marginBottom: 6,
  };

  if (status === "success") {
    return (
      <motion.div
        initial={shouldReduce ? {} : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative overflow-hidden"
        style={{
          border: "1px solid rgba(0,255,255,0.18)",
          background: "rgba(255,255,255,0.016)",
        }}
      >
        {/* Top glow */}
        <div
          aria-hidden
          className="absolute top-0 left-0 right-0 h-16 pointer-events-none"
          style={{ background: "linear-gradient(to bottom, rgba(0,255,255,0.055), transparent)" }}
        />

        <div className="relative z-10 px-6 py-10 flex flex-col items-start gap-4">
          {/* Status row */}
          <div className="flex items-center gap-2.5">
            <div
              className="w-2 h-2 rounded-full"
              style={{ background: "rgba(0,255,255,0.8)", boxShadow: "0 0 8px rgba(0,255,255,0.6)" }}
            />
            <span
              className="text-[9px] tracking-[0.3em] font-mono uppercase"
              style={{ color: "rgba(0,255,255,0.5)" }}
            >
              MESSAGE SENT
            </span>
          </div>

          <p className="text-sm leading-relaxed" style={{ color: "rgba(161,161,170,0.85)" }}>
            Thanks for reaching out, <span style={{ color: "rgba(220,230,255,0.9)" }}>{sentName || "there"}</span>.
            Your message has been delivered to my inbox.
          </p>

          <p
            className="text-[11px] font-mono leading-relaxed"
            style={{ color: "rgba(0,255,255,0.35)" }}
          >
            <span style={{ color: "rgba(0,255,255,0.3)" }}>{"// "}</span>
            I&apos;ll get back to you as soon as I can.
          </p>

          <button
            onClick={handleReset}
            className="text-[10px] tracking-[0.2em] font-mono uppercase transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-400"
            style={{ color: "rgba(0,255,255,0.45)" }}
            onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = "rgba(0,255,255,0.8)")}
            onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = "rgba(0,255,255,0.45)")}
          >
            ← Send another
          </button>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.form
      variants={fadeUp}
      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
      onSubmit={handleSubmit}
      className="relative overflow-hidden"
      style={{
        border: "1px solid rgba(0,255,255,0.14)",
        background: "rgba(255,255,255,0.016)",
      }}
      noValidate
    >
      {/* Top glow */}
      <div
        aria-hidden
        className="absolute top-0 left-0 right-0 h-16 pointer-events-none"
        style={{ background: "linear-gradient(to bottom, rgba(0,255,255,0.045), transparent)" }}
      />

      {/* Form title bar */}
      <div
        className="relative flex items-center justify-between px-4 py-2.5 border-b"
        style={{ borderColor: "rgba(0,255,255,0.08)", background: "rgba(0,255,255,0.02)" }}
      >
        <span
          className="text-[9px] tracking-[0.25em] uppercase font-mono"
          style={{ color: "rgba(0,255,255,0.35)" }}
        >
          message.compose
        </span>
        <div className="flex items-center gap-1.5">
          <div className="w-1.5 h-1.5 rounded-full" style={{ background: "rgba(0,255,255,0.3)" }} />
          <span className="text-[8px] tracking-widest font-mono" style={{ color: "rgba(0,255,255,0.25)" }}>
            {status === "sending" ? "SENDING" : "READY"}
          </span>
        </div>
      </div>

      {/* Error banner — shown when a send fails; form values are preserved */}
      {status === "error" && (
        <motion.div
          initial={shouldReduce ? {} : { opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          role="alert"
          className="relative z-10 mx-5 mt-4 px-4 py-3 border"
          style={{ borderColor: "rgba(255,100,100,0.3)", background: "rgba(255,100,100,0.04)" }}
        >
          <p className="text-[11px] font-mono leading-relaxed" style={{ color: "rgba(255,150,150,0.8)" }}>
            <span style={{ color: "rgba(255,120,120,0.6)" }}>{"! "}</span>
            Something went wrong and the message was not sent. Your input is preserved —
            please try again, or email me directly using the address on the left.
          </p>
        </motion.div>
      )}

      {/* Fields */}
      <div className="relative z-10 px-5 py-5 space-y-5">
        {/* Name + Email row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label htmlFor="contact-name" style={labelStyle}>Name</label>
            <input
              id="contact-name"
              name="name"
              type="text"
              required
              autoComplete="name"
              placeholder="Your name"
              value={form.name}
              onChange={handleChange}
              onFocus={() => setFocused("name")}
              onBlur={() => setFocused(null)}
              className="px-3 py-2.5 tracking-wide placeholder:opacity-20"
              style={{
                ...fieldBase,
                ...(focused === "name" ? fieldFocused : {}),
              }}
            />
          </div>
          <div>
            <label htmlFor="contact-email" style={labelStyle}>Email</label>
            <input
              id="contact-email"
              name="email"
              type="email"
              required
              autoComplete="email"
              placeholder="your@email.com"
              value={form.email}
              onChange={handleChange}
              onFocus={() => setFocused("email")}
              onBlur={() => setFocused(null)}
              className="px-3 py-2.5 tracking-wide placeholder:opacity-20"
              style={{
                ...fieldBase,
                ...(focused === "email" ? fieldFocused : {}),
              }}
            />
          </div>
        </div>

        {/* Message */}
        <div>
          <label htmlFor="contact-message" style={labelStyle}>Message</label>
          <textarea
            id="contact-message"
            name="message"
            required
            rows={5}
            placeholder="What's on your mind?"
            value={form.message}
            onChange={handleChange}
            onFocus={() => setFocused("message")}
            onBlur={() => setFocused(null)}
            className="px-3 py-2.5 tracking-wide resize-none placeholder:opacity-20"
            style={{
              ...fieldBase,
              ...(focused === "message" ? fieldFocused : {}),
            }}
          />
        </div>

        {/* Submit */}
        <div className="flex items-center justify-between pt-1">
          <span
            className="text-[9px] tracking-[0.2em] font-mono"
            style={{ color: "rgba(255,255,255,0.1)" }}
          >
            SYS::COMPOSE_v1
          </span>
          <button
            type="submit"
            disabled={status === "sending"}
            aria-busy={status === "sending"}
            className="group relative flex items-center gap-2 px-5 py-2.5 text-[10px] tracking-[0.2em] font-mono uppercase overflow-hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-400 disabled:cursor-wait disabled:opacity-60"
            style={{
              border: "1px solid rgba(0,255,255,0.45)",
              color: "rgba(0,255,255,0.9)",
            }}
            onMouseEnter={(e) => {
              if (status === "sending") return;
              const el = e.currentTarget as HTMLElement;
              el.style.background = "rgba(0,255,255,0.08)";
              el.style.boxShadow = "0 0 14px rgba(0,255,255,0.1)";
            }}
            onMouseLeave={(e) => {
              const el = e.currentTarget as HTMLElement;
              el.style.background = "";
              el.style.boxShadow = "";
            }}
          >
            {status === "sending" ? (
              <>
                <motion.span
                  aria-hidden
                  className="inline-block w-3 h-3 rounded-full border"
                  style={{
                    borderWidth: "1.5px",
                    borderStyle: "solid",
                    borderColor: "rgba(0,255,255,0.25)",
                    borderTopColor: "rgba(0,255,255,0.9)",
                  }}
                  animate={shouldReduce ? {} : { rotate: 360 }}
                  transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }}
                />
                <span>Sending…</span>
              </>
            ) : (
              <>
                <Send size={11} />
                <span>Send Message</span>
              </>
            )}
          </button>
        </div>
      </div>
    </motion.form>
  );
}

/* ─────────────────────────────────────────────────────────────────────────
   MAIN CONTACT SECTION
───────────────────────────────────────────────────────────────────────── */

export default function ContactSection() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const shouldReduce = useReducedMotion();

  const animateState = shouldReduce || isInView ? "show" : "hidden";

  return (
    <section
      id="contact"
      ref={ref}
      className="relative w-full overflow-hidden bg-black"
      style={{ fontFamily: "var(--font-geist-sans)" }}
    >
      {/* ── Ambient glows ── */}
      <div
        aria-hidden
        className="absolute top-0 left-0 w-[600px] h-[500px] pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at 10% 15%, rgba(0,80,200,0.1) 0%, transparent 60%)",
        }}
      />
      <div
        aria-hidden
        className="absolute bottom-0 right-0 w-[600px] h-[600px] pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at 85% 85%, rgba(100,0,220,0.1) 0%, transparent 60%)",
        }}
      />

      {/* ── Top separator ── */}
      <div
        className="w-full h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent 0%, rgba(0,255,255,0.1) 30%, rgba(0,255,255,0.22) 50%, rgba(0,255,255,0.1) 70%, transparent 100%)",
        }}
      />

      {/* ── Content ── */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 sm:px-10 lg:px-16 py-24 lg:py-32 pb-28 lg:pb-36">

        {/* Section label */}
        <motion.div
          className="flex items-center gap-3 mb-12"
          initial="hidden"
          animate={animateState}
          variants={fadeUp}
          transition={{ duration: 0.6 }}
        >
          <div
            className="h-px w-8"
            style={{ background: "linear-gradient(90deg, rgba(0,255,255,0.7), transparent)" }}
          />
          <span
            className="text-[10px] tracking-[0.35em] font-mono uppercase"
            style={{ color: "rgba(0,255,255,0.55)" }}
          >
            06 / CONTACT
          </span>
        </motion.div>

        {/* Heading block */}
        <motion.div
          initial="hidden"
          animate={animateState}
          variants={stagger}
          className="mb-16"
        >
          <motion.h2
            variants={fadeUp}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="text-4xl sm:text-5xl lg:text-[3.25rem] font-black tracking-tight leading-[1.08] text-white"
            style={{ textShadow: "0 0 60px rgba(0,255,255,0.08)" }}
          >
            {"Let's"}
            <br />
            <span
              style={{
                background:
                  "linear-gradient(90deg, rgba(255,255,255,1) 0%, rgba(140,180,255,0.75) 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              connect.
            </span>
          </motion.h2>

          {/* Accent rule */}
          <motion.div
            variants={fadeUp}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-3 mt-6"
          >
            <div
              className="h-px max-w-[200px] w-full"
              style={{
                background:
                  "linear-gradient(90deg, rgba(0,255,255,0.5) 0%, rgba(60,80,255,0.2) 60%, transparent 100%)",
              }}
            />
            <div className="flex gap-1.5">
              {[0, 1, 2].map((i) => (
                <div
                  key={i}
                  className="w-1 h-1"
                  style={{
                    background: "rgba(0,255,255,0.4)",
                    boxShadow: "0 0 4px rgba(0,255,255,0.4)",
                  }}
                />
              ))}
            </div>
          </motion.div>

          {/* Description */}
          <motion.p
            variants={fadeUp}
            transition={{ duration: 0.5 }}
            className="mt-5 text-sm sm:text-[15px] leading-relaxed max-w-xl"
            style={{ color: "rgba(161,161,170,0.75)" }}
          >
            Open to conversations about projects, technology, and collaboration.
            Whether you have an idea to explore or just want to say hello — feel free to reach out.
          </motion.p>
        </motion.div>

        {/* ── Two-column layout ── */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-start">

          {/* LEFT — contact channels */}
          <motion.div
            className="flex flex-col gap-4"
            initial="hidden"
            animate={animateState}
            variants={stagger}
          >
            <ContactCard
              label="Email"
              value={HERO_CONTENT.email}
              href={`mailto:${HERO_CONTENT.email}`}
              icon={<Mail size={16} />}
              accent="cyan"
              copyable
            />
            <ContactCard
              label="GitHub"
              value="ShreyasGoud-2007"
              href="https://github.com/ShreyasGoud-2007"
              icon={<GitHubIcon size={16} />}
              accent="cyan"
              external
            />
            <ContactCard
              label="LinkedIn"
              value="Chetty Shreyas Goud"
              href={HERO_CONTENT.linkedinUrl}
              icon={<LinkedInIcon size={16} />}
              accent="purple"
              external
            />

            {/* Availability note */}
            <motion.div
              variants={fadeUp}
              transition={{ duration: 0.45 }}
              className="flex items-start gap-3 pt-2"
            >
              <div
                className="mt-1 w-1.5 h-1.5 rounded-full shrink-0"
                style={{ background: "rgba(0,255,255,0.7)", boxShadow: "0 0 5px rgba(0,255,255,0.5)" }}
              />
              <p
                className="text-[11px] font-mono leading-relaxed"
                style={{ color: "rgba(161,161,170,0.55)" }}
              >
                <span style={{ color: "rgba(0,255,255,0.35)" }}>{"// "}</span>
                Response time varies. Email is the most reliable channel.
              </p>
            </motion.div>
          </motion.div>

          {/* RIGHT — contact form */}
          <motion.div
            initial="hidden"
            animate={animateState}
            variants={stagger}
          >
            <ContactForm />
          </motion.div>

        </div>

        {/* ── Bottom status strip ── */}
        <motion.div
          className="mt-14 flex items-center justify-between"
          initial="hidden"
          animate={animateState}
          variants={fadeUp}
          transition={{ duration: 0.5, delay: shouldReduce ? 0 : 0.5 }}
        >
          <div className="flex items-center gap-3">
            <div className="h-px w-8" style={{ background: "rgba(0,255,255,0.3)" }} />
            <span
              className="text-[9px] tracking-[0.3em] font-mono uppercase"
              style={{ color: "rgba(0,255,255,0.3)" }}
            >
              3 CHANNELS AVAILABLE
            </span>
          </div>
          <span
            className="text-[9px] tracking-[0.25em] font-mono hidden sm:block"
            style={{ color: "rgba(255,255,255,0.1)" }}
          >
            SYS::CONTACT_v1
          </span>
        </motion.div>

      </div>

      {/* ── Bottom separator ── */}
      <div
        className="w-full h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent 0%, rgba(0,255,255,0.08) 40%, rgba(0,255,255,0.15) 50%, rgba(0,255,255,0.08) 70%, transparent 100%)",
        }}
      />
    </section>
  );
}
