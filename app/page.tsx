"use client";

import { ArrowDownRight, ArrowUpRight, Menu, Sparkles } from "lucide-react";
import { useEffect } from "react";

const work = [
  { name: "Horizon", type: "STRATEGY / DIGITAL", className: "horizon" },
  { name: "Arc Studio", type: "IDENTITY / CULTURE", className: "arc" },
  { name: "Morrow", type: "E-COMMERCE / EXPERIENCE", className: "morrow" },
];

export default function Home() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add("is-visible")),
      { threshold: 0.15 },
    );
    document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return (
    <main>
      <section className="hero" id="top">
        <div className="hero-orb orb-one" />
        <div className="hero-orb orb-two" />
        <nav className="nav shell">
          <a className="brand" href="#top">gaffick<span>®</span></a>
          <div className="nav-links"><a href="#work">Selected work</a><a href="#approach">Approach</a></div>
          <a className="nav-cta" href="#contact">Start a project <ArrowUpRight size={15} /></a>
          <button className="menu" aria-label="Open menu"><Menu size={23} /></button>
        </nav>

        <div className="hero-copy shell">
          <p className="eyebrow"><span /> Independent creative practice</p>
          <h1>Make your<br /><em>next move</em><br />matter.</h1>
          <div className="hero-bottom">
            <p>We turn the feeling behind ambitious brands into digital experiences people want to stay inside.</p>
            <a className="round-link" href="#work" aria-label="Explore our work"><ArrowDownRight size={25} /></a>
          </div>
        </div>
        <div className="hero-index">01 <span>—</span> 04</div>
        <div className="scroll-note">SCROLL TO DISCOVER <span>↓</span></div>
      </section>

      <section className="intro shell" id="approach">
        <p className="eyebrow reveal"><span /> The right kind of different</p>
        <div className="intro-grid">
          <h2 className="reveal">Brands don&apos;t need<br />more <em>noise.</em></h2>
          <div className="intro-text reveal"><p>They need a point of view. Gaffick partners with people building what&apos;s next—creating identities, sites, and campaigns with enough clarity to cut through.</p><a className="text-link" href="#contact">How we work <ArrowUpRight size={16} /></a></div>
        </div>
        <div className="marquee" aria-hidden="true"><div>STRATEGY <b>✦</b> IDENTITY <b>✦</b> DIGITAL <b>✦</b> STRATEGY <b>✦</b> IDENTITY <b>✦</b> DIGITAL <b>✦</b></div></div>
      </section>

      <section className="work-section" id="work">
        <div className="shell section-head reveal"><p className="eyebrow"><span /> Selected work</p><p>Three ways forward<br />for three ambitious teams.</p></div>
        <div className="work-list shell">
          {work.map((item, index) => <article className={`project ${item.className} reveal`} key={item.name}>
            <div className="project-art"><div className="project-number">0{index + 1}</div><div className="art-word">{item.name === "Horizon" ? "H" : item.name === "Arc Studio" ? "A" : "M"}</div><div className="art-detail" /></div>
            <div className="project-meta"><div><h3>{item.name}</h3><p>{item.type}</p></div><a href="#contact" aria-label={`View ${item.name}`}><ArrowUpRight size={21} /></a></div>
          </article>)}
        </div>
      </section>

      <section className="statement">
        <div className="statement-sun" />
        <div className="shell statement-content reveal"><Sparkles size={22} /><h2>Built for the<br /><em>beautifully</em> restless.</h2><p>Strategy, identity, and digital craft for brands that would rather lead than blend in.</p></div>
      </section>

      <section className="contact shell" id="contact">
        <p className="eyebrow reveal"><span /> Have a good thing going?</p>
        <h2 className="reveal">Let&apos;s give it<br /><em>momentum.</em></h2>
        <a className="contact-button reveal" href="mailto:hello@gaffick.studio">Start a conversation <ArrowUpRight size={24} /></a>
      </section>
      <footer className="footer shell"><a className="brand" href="#top">gaffick<span>®</span></a><p>© 2026 Gaffick Studio</p><a href="#top">Back to top ↑</a></footer>
    </main>
  );
}
