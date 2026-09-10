"use client";

import { ArrowDownRight, ArrowUpRight, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

const capabilities = [
  ["01", "Positioning", "Find the sharpest expression of what only you can offer."],
  ["02", "Identity systems", "Build a visual language with range, character, and staying power."],
  ["03", "Digital experiences", "Turn attention into action with useful, memorable web products."],
];

const notes = [
  ["The brief became a point of view. Our new identity finally feels like the business we are becoming.", "Rina Patel", "Co-founder, Signals"],
  ["Gaffick gave our team a system we can actually use—not a beautiful PDF that sits on a drive.", "Owen Miles", "CEO, Manyfold"],
];

export default function Home() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add("is-visible")),
      { threshold: 0.12 },
    );
    document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  const closeMenu = () => setOpen(false);

  return (
    <main>
      <section className="hero" id="top">
        <div className="grid-glow" aria-hidden="true" />
        <div className="hero-shape shape-coral" aria-hidden="true" />
        <div className="hero-shape shape-sun" aria-hidden="true" />
        <nav className="nav shell" aria-label="Primary navigation">
          <a className="brand" href="#top" onClick={closeMenu}>gaffick<span>®</span></a>
          <div className="nav-links"><a href="#practice">What we do</a><a href="#work">Our work</a><a href="#notes">Notes</a></div>
          <a className="nav-cta" href="#contact">Start a project <ArrowUpRight size={15} /></a>
          <button className="menu" onClick={() => setOpen(!open)} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open}>{open ? <X size={24} /> : <Menu size={24} />}</button>
        </nav>
        <div className={`mobile-panel ${open ? "open" : ""}`}>
          <a href="#practice" onClick={closeMenu}>What we do</a><a href="#work" onClick={closeMenu}>Our work</a><a href="#notes" onClick={closeMenu}>Notes</a><a href="#contact" onClick={closeMenu}>Start a project <ArrowUpRight size={20} /></a>
        </div>

        <div className="hero-copy shell">
          <p className="eyebrow"><span /> Independent design partner</p>
          <h1>Give your<br /><em>good idea</em><br />a gravity.</h1>
          <div className="hero-bottom">
            <p>Gaffick is a small, senior studio for teams making a meaningful change in the world.</p>
            <a className="round-link" href="#practice" aria-label="Explore how we work"><ArrowDownRight size={25} /></a>
          </div>
        </div>
        <div className="hero-index">EST. 2019 <span>—</span> LONDON / EVERYWHERE</div>
        <div className="scroll-note">SCROLL TO EXPLORE <span>↓</span></div>
      </section>

      <section className="intro shell" id="practice">
        <p className="eyebrow reveal"><span /> Less theatre, more traction</p>
        <div className="intro-grid">
          <h2 className="reveal">The work should<br />feel <em>inevitable.</em></h2>
          <div className="intro-text reveal"><p>We join ambitious teams at moments of change—when a new category, product or chapter needs a clearer shape. We bring strategy and craft together, so every decision makes the next one easier.</p><a className="text-link" href="#contact">Meet the studio <ArrowUpRight size={16} /></a></div>
        </div>
        <div className="ticker" aria-hidden="true"><div>STRATEGY <b>✦</b> BRAND <b>✦</b> DIGITAL <b>✦</b> STRATEGY <b>✦</b> BRAND <b>✦</b> DIGITAL <b>✦</b></div></div>
      </section>

      <section className="capabilities shell" aria-labelledby="capability-title">
        <div className="capability-heading reveal"><p className="eyebrow"><span /> A considered toolkit</p><h2 id="capability-title">Useful by<br /><em>design.</em></h2></div>
        <div className="capability-list">
          {capabilities.map(([number, title, text]) => <article className="capability reveal" key={number}><p>{number}</p><div><h3>{title}</h3><p>{text}</p></div><ArrowUpRight aria-hidden="true" size={20} /></article>)}
        </div>
      </section>

      <section className="work-section" id="work">
        <div className="shell section-head reveal"><p className="eyebrow"><span /> Selected partnerships</p><p>Designed to be picked up,<br />lived with, and grown into.</p></div>
        <div className="work-list shell">
          <article className="project field reveal"><div className="project-art"><span className="project-number">01 / 03</span><div className="field-disc" /><div className="field-mark">f</div><span className="project-label">A field guide to better work</span></div><div className="project-meta"><div><h3>Fieldwork</h3><p>STRATEGY · IDENTITY · WEB</p></div><a href="#contact" aria-label="Discuss a project like Fieldwork"><ArrowUpRight size={21} /></a></div></article>
          <article className="project loom reveal"><div className="project-art"><span className="project-number">02 / 03</span><div className="loom-lines" /><div className="loom-word">Loom</div><span className="project-label">A new kind of shared office</span></div><div className="project-meta"><div><h3>Loom House</h3><p>POSITIONING · EXPERIENCE</p></div><a href="#contact" aria-label="Discuss a project like Loom House"><ArrowUpRight size={21} /></a></div></article>
          <article className="project kindred reveal"><div className="project-art"><span className="project-number">03 / 03</span><div className="kindred-orbit" /><div className="kindred-word">K</div><span className="project-label">Care that meets you where you are</span></div><div className="project-meta"><div><h3>Kindred</h3><p>IDENTITY · DIGITAL PRODUCT</p></div><a href="#contact" aria-label="Discuss a project like Kindred"><ArrowUpRight size={21} /></a></div></article>
        </div>
      </section>

      <section className="proof" id="notes"><div className="shell proof-grid"><div className="proof-lead reveal"><p className="eyebrow"><span /> In good company</p><h2>Trusted for the<br /><em>important</em> bits.</h2><div className="client-list"><span>Signals</span><span>MONO</span><span>northstar</span><span>Kindred</span></div></div><div className="quote-stack">{notes.map(([quote, name, role], index) => <figure className={`quote reveal quote-${index}`} key={name}><div className="quote-mark">“</div><blockquote>{quote}</blockquote><figcaption><strong>{name}</strong><span>{role}</span></figcaption></figure>)}</div></div></section>

      <section className="contact shell" id="contact"><p className="eyebrow reveal"><span /> Have something in motion?</p><h2 className="reveal">Let&apos;s make it<br /><em>matter more.</em></h2><p className="contact-note reveal">Tell us where you&apos;re headed. We&apos;ll bring the questions, the curiosity, and a clear way forward.</p><a className="contact-button reveal" href="mailto:hello@gaffick.studio">Say hello <ArrowUpRight size={24} /></a></section>
      <footer className="footer shell"><a className="brand" href="#top">gaffick<span>®</span></a><p>© 2026 Gaffick Studio</p><div><a href="mailto:hello@gaffick.studio">hello@gaffick.studio</a><a href="#top">Back to top ↑</a></div></footer>
    </main>
  );
}
