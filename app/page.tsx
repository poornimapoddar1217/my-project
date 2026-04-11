"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

export default function Home() {
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [contactError, setContactError] = useState<string | null>(null);
  const [contactForm, setContactForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const modalRef = useRef<HTMLDivElement | null>(null);
  const firstInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(
    () => {
    if (!isContactModalOpen) return;

    setContactError(null);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const t = window.setTimeout(() => {
      firstInputRef.current?.focus();
    }, 50);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsContactModalOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);

    return () => {
      window.clearTimeout(t);
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [isContactModalOpen]);

  useEffect(() => {
    const nodes = document.querySelectorAll<HTMLElement>("[data-reveal]");
    if (!nodes.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("reveal-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.16, rootMargin: "0px 0px -40px 0px" }
    );

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const savedTheme = window.localStorage.getItem("theme");
    if (savedTheme === "light" || savedTheme === "dark") {
      setTheme(savedTheme);
    }
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    window.localStorage.setItem("theme", theme);
  }, [theme]);

  const submitContact = () => {
    const name = contactForm.name.trim();
    const email = contactForm.email.trim();
    const phone = contactForm.phone.trim();
    const message = contactForm.message.trim();

    if (name.length < 2) {
      setContactError("Please enter your name.");
      return;
    }
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      setContactError("Please enter a valid email address.");
      return;
    }
    if (message.length < 10) {
      setContactError("Please enter your message (at least 10 characters).");
      return;
    }

    const to = "technical.aadityaengineering@gmail.com";
    const subject = encodeURIComponent(`Project Inquiry - ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nPhone: ${phone || "-"}\n\nMessage:\n${message}\n`
    );

    setIsContactModalOpen(false);
    // Open user's email client with pre-filled details.
    window.location.href = `mailto:${to}?subject=${subject}&body=${body}`;
  };

  const services = [
    {
      icon: "⚙️",
      title: "Mechanical",
      desc: "Precision engineering design and detailed technical drawings for mechanical systems and components.",
    },
    {
      icon: "🏗️",
      title: "Civil",
      desc: "Comprehensive civil engineering solutions from foundation design to complete structural layouts.",
    },
    {
      icon: "🔩",
      title: "Structural",
      desc: "Advanced structural analysis, detailing and design for safe and efficient construction projects.",
    },
    {
      icon: "⚡",
      title: "Electrical",
      desc: "Complete electrical system design, single-line diagrams, panel layouts and wiring schematics.",
    },
  ];

  const blogPosts = [
    {
      title: "2D vs 3D CAD: Which One to Use?",
      desc: "A quick guide to choosing 2D drafting or 3D modeling based on project scope and delivery speed.",
    },
    {
      title: "How Accurate Drawings Reduce Site Errors",
      desc: "Why technical detailing and cross-discipline coordination can save cost, time, and rework.",
    },
    {
      title: "AutoCAD Best Practices for Faster Revisions",
      desc: "Practical standards and layer discipline tips that make updates and approvals smoother.",
    },
  ];

  return (
    <main className="min-h-screen">
      {/* ── NAVBAR ── */}
      <nav
        className="site-nav"
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 50,
          background: "rgba(10,22,40,0.85)",
          backdropFilter: "blur(20px)",
          borderBottom: "1px solid rgba(201,168,76,0.15)",
          padding: "1rem 2rem",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "1rem",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
          <div
            className="logo-ring"
            style={{
              width: 40,
              height: 40,
              borderRadius: "50%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <span
              className="font-heading text-gold"
              style={{ fontSize: "0.85rem", fontWeight: 700, letterSpacing: "0.05em" }}
            >
              AEA
            </span>
          </div>
          <span
            className="font-heading"
            style={{ fontSize: "1rem", fontWeight: 600, color: "var(--white)", letterSpacing: "0.08em" }}
          >
            AADITYA ENGINEERING
          </span>
        </div>
        <button
          type="button"
          className="theme-toggle-btn"
          onClick={() => setTheme((prev) => (prev === "dark" ? "light" : "dark"))}
          aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
          title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
        >
          {theme === "dark" ? "☀️" : "🌙"}
        </button>
        <button
          type="button"
          className={`mobile-menu-btn ${isMobileMenuOpen ? "open" : ""}`}
          aria-label="Toggle menu"
          aria-expanded={isMobileMenuOpen}
          aria-controls="main-nav-links"
          onClick={() => setIsMobileMenuOpen((prev) => !prev)}
        >
          <span />
          <span />
          <span />
        </button>
        <button
          type="button"
          onClick={() => setIsContactModalOpen(true)}
          className="btn-animated nav-cta-btn header-cta-btn"
        >
          GET IN TOUCH
        </button>
        <div
          id="main-nav-links"
          className={`nav-links font-heading ${isMobileMenuOpen ? "open" : ""}`}
          style={{
            display: "flex",
            alignItems: "center",
            gap: "1.1rem",
            letterSpacing: "0.06em",
            fontSize: "0.85rem",
            flexWrap: "wrap",
            justifyContent: "center",
          }}
        >
          <a
            href="#about"
            className="contact-link"
            style={{ textDecoration: "none" }}
            onClick={() => setIsMobileMenuOpen(false)}
          >
            ABOUT
          </a>
          <a
            href="#contact"
            className="contact-link"
            style={{ textDecoration: "none" }}
            onClick={() => setIsMobileMenuOpen(false)}
          >
            CONTACT US
          </a>
          <a
            href="#blogs"
            className="contact-link"
            style={{ textDecoration: "none" }}
            onClick={() => setIsMobileMenuOpen(false)}
          >
            BLOGS
          </a>
        </div>
      </nav>
      <div className="header-cta-row">
        <button
          type="button"
          onClick={() => setIsContactModalOpen(true)}
          className="btn-animated nav-cta-btn"
        >
          GET IN TOUCH
        </button>
      </div>

      {/* ── HERO ── */}
      <section
        className="hero-bg grid-overlay hero-section"
        style={{ minHeight: "100vh", display: "flex", alignItems: "center", paddingTop: "80px" }}
      >
        {/* Decorative circle */}
        <div
          style={{
            position: "absolute",
            top: "10%",
            right: "-100px",
            width: "500px",
            height: "500px",
            borderRadius: "50%",
            border: "1px solid rgba(201,168,76,0.08)",
            pointerEvents: "none",
          }}
          className="float-slow"
        />
        <div
          style={{
            position: "absolute",
            top: "15%",
            right: "-60px",
            width: "400px",
            height: "400px",
            borderRadius: "50%",
            border: "1px solid rgba(201,168,76,0.12)",
            pointerEvents: "none",
          }}
          className="float-slower"
        />

        <div
          style={{
            maxWidth: "1200px",
            margin: "0 auto",
            padding: "4rem 2rem",
            width: "100%",
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "3rem 2.5rem",
            position: "relative",
            zIndex: 1,
          }}
        >
          <div style={{ flex: "1 1 320px", maxWidth: "640px", minWidth: "min(100%, 280px)" }}>
            {/* Badge */}
            <div
              className="animate-fade-up delay-1"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.5rem",
                background: "rgba(201,168,76,0.1)",
                border: "1px solid rgba(201,168,76,0.3)",
                borderRadius: "100px",
                padding: "0.35rem 1rem",
                marginBottom: "2rem",
              }}
            >
              <span style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--gold)", display: "inline-block" }} />
              <span
                className="font-heading text-gold"
                style={{ fontSize: "0.8rem", letterSpacing: "0.15em", fontWeight: 600 }}
              >
                ENGINEERING EXCELLENCE SINCE BHILAI
              </span>
            </div>

            {/* Main heading */}
            <h1
              className="font-display animate-fade-up delay-2"
              style={{ fontSize: "clamp(2.5rem, 6vw, 5rem)", fontWeight: 900, lineHeight: 1.05, marginBottom: "1.5rem" }}
            >
              Aaditya
              <br />
              <span style={{ color: "var(--gold)" }}>Engineering</span>
              <br />
              Associates
            </h1>

            <div className="divider-gold animate-fade-up delay-3" style={{ width: "200px", marginBottom: "1.5rem" }} />

            <p
              className="animate-fade-up delay-3"
              style={{ fontSize: "1.15rem", color: "var(--gray)", maxWidth: "520px", lineHeight: 1.7, marginBottom: "2.5rem" }}
            >
              Engineering, Design, Detailing &amp; Auto CAD Services for{" "}
              <strong style={{ color: "var(--white)" }}>Mechanical, Civil, Structural &amp; Electrical</strong> projects —
              delivered with precision and expertise.
            </p>

            {/* CTA buttons */}
            <div
              className="animate-fade-up delay-4"
              style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}
            >
              <a
                href="#services"
                className="btn-animated"
                style={{
                  background: "linear-gradient(135deg, var(--gold), var(--gold-light))",
                  color: "var(--navy)",
                  padding: "0.85rem 2rem",
                  borderRadius: "6px",
                  fontFamily: "'Rajdhani', sans-serif",
                  fontSize: "1rem",
                  fontWeight: 700,
                  letterSpacing: "0.08em",
                  textDecoration: "none",
                  display: "inline-block",
                }}
              >
                OUR SERVICES
              </a>
              <a
                href="#contact"
                className="btn-outline-animated"
                style={{
                  border: "1px solid rgba(201,168,76,0.4)",
                  color: "var(--gold-light)",
                  padding: "0.85rem 2rem",
                  borderRadius: "6px",
                  fontFamily: "'Rajdhani', sans-serif",
                  fontSize: "1rem",
                  fontWeight: 600,
                  letterSpacing: "0.08em",
                  textDecoration: "none",
                  display: "inline-block",
                }}
              >
                CONTACT US
              </a>
            </div>

            {/* Stats row */}
            <div
              className="animate-fade-up delay-5"
              style={{
                display: "flex",
                gap: "3rem",
                marginTop: "4rem",
                flexWrap: "wrap",
              }}
            >
              {[
                { val: "4+", label: "Disciplines" },
                { val: "CAD", label: "Expertise" },
                { val: "100%", label: "Precision" },
              ].map((s) => (
                <div key={s.label}>
                  <div
                    className="font-display"
                    style={{ fontSize: "2rem", fontWeight: 700, color: "var(--gold)" }}
                  >
                    {s.val}
                  </div>
                  <div className="font-heading" style={{ fontSize: "0.8rem", color: "var(--gray)", letterSpacing: "0.1em" }}>
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Hero visual — right column */}
          <div
            className="animate-fade-up delay-4"
            style={{
              flex: "1 1 280px",
              maxWidth: "480px",
              width: "100%",
            }}
          >
            <div
              style={{
                position: "relative",
                width: "100%",
                aspectRatio: "4 / 3",
                borderRadius: "16px",
                overflow: "hidden",
                border: "1px solid rgba(201,168,76,0.28)",
                boxShadow: "0 24px 60px rgba(0,0,0,0.35), 0 0 48px rgba(201,168,76,0.1)",
              }}
            >
              <Image
                src="/hero-engineering.jpg"
                alt="Engineering design, drafting and architectural planning"
                fill
                sizes="(max-width: 900px) 100vw, min(480px, 45vw)"
                style={{ objectFit: "cover" }}
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── 2D & 3D WORK (from /images) ── */}
      <section
        id="work-samples"
        data-reveal
        className="reveal-item"
        style={{
          padding: "4rem 2rem 5rem",
          borderTop: "1px solid rgba(201,168,76,0.08)",
          borderBottom: "1px solid rgba(201,168,76,0.08)",
        }}
      >
        <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "2.5rem" }}>
            <p
              className="font-heading text-gold"
              style={{ fontSize: "0.85rem", letterSpacing: "0.2em", marginBottom: "0.75rem" }}
            >
              CAD SAMPLES
            </p>
            <h2
              className="font-display"
              style={{ fontSize: "clamp(1.75rem, 3.5vw, 2.5rem)", fontWeight: 700 }}
            >
              2D &amp; <span style={{ color: "var(--gold)" }}>3D</span> Work
            </h2>
            <div className="divider-gold" style={{ width: "100px", margin: "1rem auto 0" }} />
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              gap: "1.5rem",
              alignItems: "stretch",
            }}
          >
            <Link
              href="/work/2d"
              style={{ textDecoration: "none", color: "inherit", display: "block" }}
            >
              <article
                className="service-card"
                style={{
                  borderRadius: "14px",
                  padding: "1rem",
                  display: "flex",
                  flexDirection: "column",
                  gap: "0.85rem",
                  cursor: "pointer",
                  height: "100%",
                }}
              >
                <span
                  className="font-heading"
                  style={{
                    fontSize: "0.8rem",
                    letterSpacing: "0.12em",
                    color: "var(--gold-light)",
                    fontWeight: 700,
                  }}
                >
                  2D DRAFTING
                </span>
                <div
                  style={{
                    position: "relative",
                    width: "100%",
                    aspectRatio: "4 / 3",
                    borderRadius: "10px",
                    overflow: "hidden",
                    border: "1px solid rgba(201,168,76,0.2)",
                  }}
                >
                  <Image
                    src="/images/2d/2d.jfif"
                    alt="2D CAD drafting sample"
                    fill
                    sizes="(max-width: 700px) 100vw, 480px"
                    style={{ objectFit: "cover" }}
                  />
                </div>
                <span
                  className="font-heading"
                  style={{
                    fontSize: "0.75rem",
                    letterSpacing: "0.1em",
                    color: "var(--gold)",
                    fontWeight: 600,
                  }}
                >
                  View all 2D samples →
                </span>
              </article>
            </Link>

            <Link
              href="/work/3d"
              style={{ textDecoration: "none", color: "inherit", display: "block" }}
            >
              <article
                className="service-card"
                style={{
                  borderRadius: "14px",
                  padding: "1rem",
                  display: "flex",
                  flexDirection: "column",
                  gap: "0.85rem",
                  cursor: "pointer",
                  height: "100%",
                }}
              >
                <span
                  className="font-heading"
                  style={{
                    fontSize: "0.8rem",
                    letterSpacing: "0.12em",
                    color: "var(--gold-light)",
                    fontWeight: 700,
                  }}
                >
                  3D MODELING
                </span>
                <div
                  style={{
                    position: "relative",
                    width: "100%",
                    aspectRatio: "4 / 3",
                    borderRadius: "10px",
                    overflow: "hidden",
                    border: "1px solid rgba(201,168,76,0.2)",
                  }}
                >
                  <Image
                    src="/images/3d/autocad-tutorial-3d-practice-drawing_ui3dfg.png"
                    alt="3D CAD modeling sample"
                    fill
                    sizes="(max-width: 700px) 100vw, 480px"
                    style={{ objectFit: "cover" }}
                  />
                </div>
                <span
                  className="font-heading"
                  style={{
                    fontSize: "0.75rem",
                    letterSpacing: "0.1em",
                    color: "var(--gold)",
                    fontWeight: 600,
                  }}
                >
                  View all 3D samples →
                </span>
              </article>
            </Link>
          </div>
        </div>
      </section>

      {/* ── SERVICES ── */}
      <section id="services" data-reveal className="reveal-item" style={{ padding: "6rem 2rem", background: "rgba(15,31,61,0.5)" }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "4rem" }}>
            <p
              className="font-heading text-gold"
              style={{ fontSize: "0.85rem", letterSpacing: "0.2em", marginBottom: "0.75rem" }}
            >
              WHAT WE OFFER
            </p>
            <h2
              className="font-display"
              style={{ fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 700 }}
            >
              Our <span style={{ color: "var(--gold)" }}>Services</span>
            </h2>
            <div className="divider-gold" style={{ width: "120px", margin: "1.25rem auto 0" }} />
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
              gap: "1.5rem",
            }}
          >
            {services.map((svc, i) => (
              <div
                key={svc.title}
                className="service-card reveal-item"
                data-reveal
                style={{ borderRadius: "12px", padding: "2rem" }}
              >
                <div style={{ fontSize: "2.5rem", marginBottom: "1rem" }}>{svc.icon}</div>
                <h3
                  className="font-heading"
                  style={{ fontSize: "1.4rem", fontWeight: 700, color: "var(--gold-light)", marginBottom: "0.75rem", letterSpacing: "0.05em" }}
                >
                  {svc.title}
                </h3>
                <p style={{ color: "var(--gray)", lineHeight: 1.7, fontSize: "0.95rem" }}>{svc.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CAD HIGHLIGHT ── */}
      <section id="about" data-reveal className="reveal-item" style={{ padding: "5rem 2rem" }}>
        <div
          style={{
            maxWidth: "1100px",
            margin: "0 auto",
            display: "flex",
            gap: "4rem",
            alignItems: "center",
            flexWrap: "wrap",
          }}
        >
          {/* Visual block */}
          <div
            style={{
              flex: "1 1 300px",
              minHeight: "280px",
              borderRadius: "16px",
              background: "rgba(26,47,78,0.4)",
              border: "1px solid rgba(201,168,76,0.2)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              position: "relative",
              overflow: "hidden",
            }}
          >
            {/* Decorative CAD grid lines */}
            <svg width="100%" height="100%" style={{ position: "absolute", inset: 0, opacity: 0.15 }}>
              {[...Array(8)].map((_, i) => (
                <line key={`h${i}`} x1="0" y1={`${i * 14}%`} x2="100%" y2={`${i * 14}%`} stroke="var(--gold)" strokeWidth="0.5" />
              ))}
              {[...Array(8)].map((_, i) => (
                <line key={`v${i}`} x1={`${i * 14}%`} y1="0" x2={`${i * 14}%`} y2="100%" stroke="var(--gold)" strokeWidth="0.5" />
              ))}
              <circle cx="50%" cy="50%" r="80" fill="none" stroke="var(--gold)" strokeWidth="1" />
              <circle cx="50%" cy="50%" r="50" fill="none" stroke="var(--gold)" strokeWidth="0.5" />
            </svg>
            <div style={{ textAlign: "center", position: "relative", zIndex: 1 }}>
              <div
                className="logo-ring"
                style={{
                  width: 90,
                  height: 90,
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  margin: "0 auto",
                }}
              >
                <span
                  className="font-heading text-gold"
                  style={{ fontSize: "1.5rem", fontWeight: 900, letterSpacing: "0.05em" }}
                >
                  AEA
                </span>
              </div>
            </div>
          </div>

          {/* Text */}
          <div style={{ flex: "1 1 300px" }}>
            <p
              className="font-heading text-gold"
              style={{ fontSize: "0.85rem", letterSpacing: "0.2em", marginBottom: "0.75rem" }}
            >
              AUTO CAD EXPERTISE
            </p>
            <h2
              className="font-display"
              style={{ fontSize: "clamp(1.8rem, 3.5vw, 2.75rem)", fontWeight: 700, marginBottom: "1.25rem" }}
            >
              Precision Drafting &amp; <span style={{ color: "var(--gold)" }}>Design Solutions</span>
            </h2>
            <p style={{ color: "var(--gray)", lineHeight: 1.8, marginBottom: "1.5rem" }}>
              We deliver high-accuracy Auto CAD services across multiple engineering disciplines. From
              initial concept sketches to detailed production-ready drawings, our team ensures every
              project meets the highest technical standards.
            </p>
            <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.6rem" }}>
              {["2D Drafting & 3D Modeling", "Structural Detailing", "Mechanical Components", "Electrical Layouts", "Civil Infrastructure Plans"].map((item) => (
                <li key={item} style={{ display: "flex", alignItems: "center", gap: "0.75rem", color: "var(--white)", fontSize: "0.95rem" }}>
                  <span style={{ color: "var(--gold)", fontSize: "1.1rem" }}>▸</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ── BLOGS ── */}
      <section
        id="blogs"
        data-reveal
        className="reveal-item"
        style={{
          padding: "5.5rem 2rem",
          borderTop: "1px solid rgba(201,168,76,0.08)",
          borderBottom: "1px solid rgba(201,168,76,0.08)",
        }}
      >
        <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "2.5rem" }}>
            <p
              className="font-heading text-gold"
              style={{ fontSize: "0.85rem", letterSpacing: "0.2em", marginBottom: "0.75rem" }}
            >
              INSIGHTS
            </p>
            <h2
              className="font-display"
              style={{ fontSize: "clamp(1.75rem, 3.5vw, 2.5rem)", fontWeight: 700 }}
            >
              Latest <span style={{ color: "var(--gold)" }}>Blogs</span>
            </h2>
            <div className="divider-gold" style={{ width: "110px", margin: "1rem auto 0" }} />
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
              gap: "1.25rem",
            }}
          >
            {blogPosts.map((post) => (
              <article key={post.title} className="service-card" style={{ borderRadius: "12px", padding: "1.5rem" }}>
                <h3
                  className="font-heading"
                  style={{
                    fontSize: "1.05rem",
                    fontWeight: 700,
                    color: "var(--gold-light)",
                    marginBottom: "0.7rem",
                    letterSpacing: "0.04em",
                  }}
                >
                  {post.title}
                </h3>
                <p style={{ color: "var(--gray)", lineHeight: 1.7, fontSize: "0.95rem" }}>{post.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── CONTACT ── */}
      <section
        id="contact"
        data-reveal
        className="reveal-item"
        style={{
          padding: "6rem 2rem",
          background: "rgba(15,31,61,0.6)",
          borderTop: "1px solid rgba(201,168,76,0.1)",
        }}
      >
        <div style={{ maxWidth: "900px", margin: "0 auto", textAlign: "center" }}>
          <p
            className="font-heading text-gold"
            style={{ fontSize: "0.85rem", letterSpacing: "0.2em", marginBottom: "0.75rem" }}
          >
            REACH US
          </p>
          <h2
            className="font-display"
            style={{ fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 700, marginBottom: "0.75rem" }}
          >
            Get In <span style={{ color: "var(--gold)" }}>Touch</span>
          </h2>
          <div className="divider-gold" style={{ width: "120px", margin: "0 auto 3rem" }} />

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
              gap: "2rem",
              textAlign: "left",
              marginBottom: "3rem",
            }}
          >
            {/* Office */}
            <div
              className="service-card"
              style={{ borderRadius: "12px", padding: "1.75rem" }}
            >
              <div style={{ color: "var(--gold)", fontSize: "1.5rem", marginBottom: "0.75rem" }}>📍</div>
              <h3
                className="font-heading"
                style={{ fontSize: "1.1rem", fontWeight: 700, letterSpacing: "0.06em", marginBottom: "0.5rem", color: "var(--gold-light)" }}
              >
                OFFICE ADDRESS
              </h3>
              <p style={{ color: "var(--gray)", lineHeight: 1.8, fontSize: "0.95rem" }}>
                Plot 369/128, Near Jio Tower,<br />
                North Vasundhra Nagar,<br />
                Bhilai-3, Dist. Durg<br />
                <span style={{ color: "var(--white)" }}>(C.G.) India — Pin: 490021</span>
              </p>
            </div>

            {/* Email */}
            <div
              className="service-card"
              style={{ borderRadius: "12px", padding: "1.75rem" }}
            >
              <div style={{ color: "var(--gold)", fontSize: "1.5rem", marginBottom: "0.75rem" }}>✉️</div>
              <h3
                className="font-heading"
                style={{ fontSize: "1.1rem", fontWeight: 700, letterSpacing: "0.06em", marginBottom: "0.75rem", color: "var(--gold-light)" }}
              >
                EMAIL US
              </h3>
              <a
                href="mailto:technical.aadityaengineering@gmail.com"
                className="contact-link"
                style={{ display: "block", fontSize: "0.9rem", marginBottom: "0.5rem", wordBreak: "break-all" }}
              >
                technical.aadityaengineering@gmail.com
              </a>
              <a
                href="mailto:rshivani@gmail.com"
                className="contact-link"
                style={{ display: "block", fontSize: "0.9rem" }}
              >
                rshivani@gmail.com
              </a>
            </div>
          </div>

          {/* CTA */}
          <div
            style={{
              background: "linear-gradient(135deg, rgba(201,168,76,0.1), rgba(232,201,122,0.05))",
              border: "1px solid rgba(201,168,76,0.25)",
              borderRadius: "16px",
              padding: "2.5rem",
            }}
          >
            <h3
              className="font-display"
              style={{ fontSize: "1.6rem", fontWeight: 700, marginBottom: "0.75rem" }}
            >
              Ready to Start Your Career and Upskilling
            </h3>
            <p style={{ color: "var(--gray)", marginBottom: "1.75rem", lineHeight: 1.7 }}>
              Send us your requirements and our engineering team will get back to you promptly.
            </p>
            <a
              href="mailto:technical.aadityaengineering@gmail.com?subject=Project Inquiry"
              className="btn-animated"
              style={{
                background: "linear-gradient(135deg, var(--gold), var(--gold-light))",
                color: "var(--navy)",
                padding: "0.9rem 2.5rem",
                borderRadius: "6px",
                fontFamily: "'Rajdhani', sans-serif",
                fontSize: "1rem",
                fontWeight: 700,
                letterSpacing: "0.08em",
                textDecoration: "none",
                display: "inline-block",
              }}
            >
              SEND US AN EMAIL
            </a>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer
        style={{
          padding: "2rem",
          borderTop: "1px solid rgba(201,168,76,0.1)",
          textAlign: "center",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "0.5rem", marginBottom: "0.5rem" }}>
          <div
            className="logo-ring"
            style={{
              width: 32,
              height: 32,
              borderRadius: "50%",
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <span className="font-heading text-gold" style={{ fontSize: "0.65rem", fontWeight: 700 }}>AEA</span>
          </div>
          <span className="font-heading" style={{ fontSize: "0.95rem", color: "var(--white)", letterSpacing: "0.06em" }}>
            Aaditya Engineering Associates
          </span>
        </div>
        <p style={{ color: "var(--gray)", fontSize: "0.8rem" }}>
          © {new Date().getFullYear()} Aaditya Engineering Associates. All rights reserved. · Bhilai, Chhattisgarh, India
        </p>
      </footer>

      {/* ── CONTACT MODAL ── */}
      {isContactModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          onMouseDown={(e) => {
            // Close when clicking on the dark overlay (not inside the modal).
            if (e.target === e.currentTarget) setIsContactModalOpen(false);
          }}
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.65)",
            zIndex: 1000,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "1.25rem",
          }}
        >
          <div
            ref={modalRef}
            style={{
              width: "100%",
              maxWidth: "560px",
              borderRadius: "16px",
              background: "rgba(10,22,40,0.95)",
              border: "1px solid rgba(201,168,76,0.25)",
              boxShadow: "0 24px 60px rgba(0,0,0,0.45)",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                padding: "1rem 1.25rem",
                borderBottom: "1px solid rgba(201,168,76,0.18)",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "1rem",
              }}
            >
              <div>
                <div className="font-heading" style={{ color: "var(--gold)", fontWeight: 700, letterSpacing: "0.08em" }}>
                  GET IN TOUCH
                </div>
                <div style={{ marginTop: 4, color: "var(--gray)", fontSize: "0.9rem" }}>
                  Send your requirements, we will respond soon.
                </div>
              </div>

              <button
                type="button"
                aria-label="Close"
                onClick={() => setIsContactModalOpen(false)}
                style={{
                  background: "transparent",
                  border: "1px solid rgba(201,168,76,0.28)",
                  color: "var(--white)",
                  width: 36,
                  height: 36,
                  borderRadius: 8,
                  cursor: "pointer",
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                ✕
              </button>
            </div>

            <div style={{ padding: "1.25rem" }}>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  submitContact();
                }}
              >
                <div style={{ display: "grid", gap: "0.95rem" }}>
                  <div>
                    <label className="font-heading" style={{ color: "var(--gray)", fontSize: "0.9rem" }}>
                      Name
                    </label>
                    <input
                      ref={firstInputRef}
                      value={contactForm.name}
                      onChange={(e) => setContactForm((p) => ({ ...p, name: e.target.value }))}
                      placeholder="Your name"
                      required
                      style={{
                        width: "100%",
                        marginTop: 6,
                        padding: "0.7rem 0.85rem",
                        borderRadius: 10,
                        border: "1px solid rgba(201,168,76,0.25)",
                        background: "rgba(15,31,61,0.45)",
                        color: "var(--white)",
                        outline: "none",
                      }}
                    />
                  </div>

                  <div>
                    <label className="font-heading" style={{ color: "var(--gray)", fontSize: "0.9rem" }}>
                      Email
                    </label>
                    <input
                      value={contactForm.email}
                      onChange={(e) => setContactForm((p) => ({ ...p, email: e.target.value }))}
                      placeholder="you@example.com"
                      required
                      type="email"
                      style={{
                        width: "100%",
                        marginTop: 6,
                        padding: "0.7rem 0.85rem",
                        borderRadius: 10,
                        border: "1px solid rgba(201,168,76,0.25)",
                        background: "rgba(15,31,61,0.45)",
                        color: "var(--white)",
                        outline: "none",
                      }}
                    />
                  </div>

                  <div>
                    <label className="font-heading" style={{ color: "var(--gray)", fontSize: "0.9rem" }}>
                      Phone (optional)
                    </label>
                    <input
                      value={contactForm.phone}
                      onChange={(e) => setContactForm((p) => ({ ...p, phone: e.target.value }))}
                      placeholder="+91 ..."
                      type="tel"
                      style={{
                        width: "100%",
                        marginTop: 6,
                        padding: "0.7rem 0.85rem",
                        borderRadius: 10,
                        border: "1px solid rgba(201,168,76,0.25)",
                        background: "rgba(15,31,61,0.45)",
                        color: "var(--white)",
                        outline: "none",
                      }}
                    />
                  </div>

                  <div>
                    <label className="font-heading" style={{ color: "var(--gray)", fontSize: "0.9rem" }}>
                      Message
                    </label>
                    <textarea
                      value={contactForm.message}
                      onChange={(e) => setContactForm((p) => ({ ...p, message: e.target.value }))}
                      placeholder="Tell us about your project..."
                      required
                      rows={5}
                      style={{
                        width: "100%",
                        marginTop: 6,
                        padding: "0.7rem 0.85rem",
                        borderRadius: 10,
                        border: "1px solid rgba(201,168,76,0.25)",
                        background: "rgba(15,31,61,0.45)",
                        color: "var(--white)",
                        outline: "none",
                        resize: "vertical",
                      }}
                    />
                  </div>

                  {contactError && (
                    <div
                      style={{
                        color: "var(--gold-light)",
                        fontSize: "0.9rem",
                        background: "rgba(201,168,76,0.1)",
                        border: "1px solid rgba(201,168,76,0.25)",
                        borderRadius: 10,
                        padding: "0.6rem 0.75rem",
                      }}
                      role="alert"
                    >
                      {contactError}
                    </div>
                  )}

                  <button
                    type="submit"
                    style={{
                      background: "linear-gradient(135deg, var(--gold), var(--gold-light))",
                      color: "var(--navy)",
                      padding: "0.9rem 1.35rem",
                      borderRadius: "10px",
                      fontFamily: "'Rajdhani', sans-serif",
                      fontSize: "1rem",
                      fontWeight: 800,
                      letterSpacing: "0.08em",
                      border: "none",
                      cursor: "pointer",
                    }}
                  >
                    SEND MESSAGE
                  </button>

                  <div style={{ color: "var(--gray)", fontSize: "0.85rem", lineHeight: 1.5 }}>
                    Or email directly:{" "}
                    <a
                      className="contact-link"
                      href="mailto:technical.aadityaengineering@gmail.com"
                      style={{ color: "var(--gold-light)", textDecoration: "none" }}
                    >
                      technical.aadityaengineering@gmail.com
                    </a>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
