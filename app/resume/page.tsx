import React from "react";
import { Phone, Mail, Github, Gitlab } from "lucide-react";
import {
  Code,
  Layers,
  Database,
  Globe,
  Layout,
  PenTool,
  Palette,
  Figma,
  Search,
  Zap,
  Shield,
  Bug,
  CheckCircle,
  Briefcase,
  MessageSquare,
  Brain,
} from "lucide-react";
import { ReactNode } from "react";

import type { Metadata } from "next";

export const metadata: Metadata = {
  robots: {
    index: false,
    follow: false,
  },
};

type IconWrapProps = {
  children: ReactNode;
};

const IconWrap = ({ children }: IconWrapProps) => (
  <span className="w-4 h-4 flex items-center justify-center flex-shrink-0">
    {children}
  </span>
);

export default function Resume() {
  return (
    <div className="min-h-screen bg-white p-4 md:p-8 text-black">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:justify-between md:items-center mb-8 gap-6">
          {/* Name Card */}
          <div
            className="bg-black text-white p-6 md:w-130  md:mx-0 hover:shadow-xl transition-shadow"
            style={{ borderRadius: "6px" }}
          >
            <h1 className="text-4xl font-bold">Shahnawaz Khan</h1>
            <p className="text-sm mt-2 opacity-80">
              UI/UX Designer & Frontend Developer
            </p>
          </div>

          {/* Contact Section */}
          <div className="flex flex-row gap-4 items-start md:items-center justify-between w-full md:w-auto">
            <div className="text-left md:text-right text-sm space-y-2 w-full">
              {/* Phone */}
              <a
                href="tel:+918080262570"
                className="flex items-center justify-end gap-2 text-gray-700 transition-all duration-300 hover:text-black hover:translate-x-1"
              >
                <Phone size={16} />
                <span className="hover:underline">+91 8080262570</span>
              </a>

              {/* Email */}
              <a
                href="mailto:connectsk66@gmail.com"
                className="flex items-center justify-end gap-2 text-gray-700 transition-all duration-300 hover:text-black hover:translate-x-1"
              >
                <Mail size={16} />
                <span className="hover:underline">connectsk66@gmail.com</span>
              </a>

              {/* GitHub */}
              <a
                href="https://github.com/shahnawaz8080"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-end gap-2 text-gray-700 transition-all duration-300 hover:text-black hover:translate-x-1"
              >
                <Github size={16} />
                <span className="hover:underline">
                  github.com/shahnawaz8080
                </span>
              </a>

              {/* GitLab */}
              <a
                href="https://gitlab.com/connectsk66"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-end gap-2 text-gray-700 transition-all duration-300 hover:text-black hover:translate-x-1"
              >
                <Gitlab size={16} />
                <span className="hover:underline">gitlab.com/connectsk66</span>
              </a>
            </div>

            {/* Vertical Bar */}
            <div
              className="hidden md:block relative w-7 h-29 bg-black rounded-md"
              style={{ borderRadius: "6px" }}
            ></div>
          </div>
        </div>

        {/* Objective */}
        <section className="mb-8">
          <div className="flex items-center gap-3 mb-3">
            <h2 className="text-base font-bold tracking-wide">OBJECTIVE</h2>

            {/* Animated Line */}
            <div className="flex-1 h-[2px] bg-black relative overflow-hidden">
              <span className="absolute inset-0 bg-gray-400 animate-pulse opacity-40"></span>
            </div>
          </div>

          <p className="text-md leading-relaxed text-gray-800">
            UI/UX Designer & Frontend Developer with 5+ years of experience
            building high-performance, responsive, and SEO-optimized websites,
            dashboards & applications frontend. Strong expertise in HTML, CSS,
            JavaScript (ES6+), modern frameworks such as React and Next.js, and
            UI/UX best practices. Proficient in performance optimization,
            accessibility, and cross-browser compatibility, with hands-on
            experience in WordPress, Webflow, wix & all popular CMS. Seeking to
            leverage technical, design, and problem-solving skills to deliver
            scalable, user-centric web solutions.
          </p>
        </section>

        {/* Professional Experience */}
        <section className="mb-10">
          {/* Section Header */}
          <div className="flex items-center gap-3 mb-4">
            <h2 className="text-base font-bold tracking-wide whitespace-nowrap">
              PROFESSIONAL EXPERIENCE
            </h2>

            {/* Straight Line */}
            <div className="flex-1 h-[2px] bg-black opacity-80" />
          </div>

          {/* Experience */}
          <div className="mb-6">
            <h3 className="font-bold text-base">Draftss.com</h3>

            <p className="text-base text-gray-600 italic mb-3">
              UI/UX & Frontend Developer - (2020 - Present)
            </p>

            {/* Chevron List */}
            <section className="mb-14">
              <h2 className="text-base font-bold tracking-wide mb-8">
                EXPERTISE
              </h2>

              {/* ================= Technical Skills ================= */}
              <div className="mb-10">
                <h3 className="font-semibold text-black mb-4">
                  Technical Expertise
                </h3>

                <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-2 text-base text-gray-800">
                  <li className="flex gap-2 items-start hover:translate-x-1 transition-transform">
                    <span className="mt-[2px]">›</span>
                    <span>
                      Strong proficiency in HTML5, CSS3, JavaScript (ES6+)
                    </span>
                  </li>
                  <li className="flex gap-2 items-start hover:translate-x-1 transition-transform">
                    <span className="mt-[2px]">›</span>
                    <span>Responsive and mobile-first design expertise</span>
                  </li>
                  <li className="flex gap-2 items-start hover:translate-x-1 transition-transform">
                    <span className="mt-[2px]">›</span>
                    <span>React, Next.js, and Nuxt.js development</span>
                  </li>
                  <li className="flex gap-2 items-start hover:translate-x-1 transition-transform">
                    <span className="mt-[2px]">›</span>
                    <span>Sass, Tailwind CSS, and Bootstrap</span>
                  </li>
                  <li className="flex gap-2 items-start hover:translate-x-1 transition-transform">
                    <span className="mt-[2px]">›</span>
                    <span>Cross-browser & cross-device compatibility</span>
                  </li>
                  <li className="flex gap-2 items-start hover:translate-x-1 transition-transform">
                    <span className="mt-[2px]">›</span>
                    <span>Performance optimization & asset management</span>
                  </li>
                  <li className="flex gap-2 items-start hover:translate-x-1 transition-transform">
                    <span className="mt-[2px]">›</span>
                    <span>SEO-friendly front-end development</span>
                  </li>
                  <li className="flex gap-2 items-start hover:translate-x-1 transition-transform">
                    <span className="mt-[2px]">›</span>
                    <span>Git version control & GitHub collaboration</span>
                  </li>
                  <li className="flex gap-2 items-start hover:translate-x-1 transition-transform">
                    <span className="mt-[2px]">›</span>
                    <span>API integration & async data handling</span>
                  </li>
                  <li className="flex gap-2 items-start hover:translate-x-1 transition-transform">
                    <span className="mt-[2px]">›</span>
                    <span>WordPress, Webflow, custom themes & components</span>
                  </li>
                </ul>
              </div>

              {/* ================= UI / UX & Design ================= */}
              <div className="mb-10">
                <h3 className="font-semibold text-black mb-4">
                  UI / UX & Design Expertise
                </h3>

                <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-2 text-base text-gray-800">
                  <li className="flex gap-2 items-start hover:translate-x-1 transition-transform">
                    <span className="mt-[2px]">›</span>
                    <span>Strong understanding of UI/UX principles</span>
                  </li>
                  <li className="flex gap-2 items-start hover:translate-x-1 transition-transform">
                    <span className="mt-[2px]">›</span>
                    <span>Figma, Adobe XD & Sketch to pixel-perfect UI</span>
                  </li>
                  <li className="flex gap-2 items-start hover:translate-x-1 transition-transform">
                    <span className="mt-[2px]">›</span>
                    <span>Accessibility-focused development (WCAG)</span>
                  </li>
                  <li className="flex gap-2 items-start hover:translate-x-1 transition-transform">
                    <span className="mt-[2px]">›</span>
                    <span>Reusable components & design systems</span>
                  </li>
                  <li className="flex gap-2 items-start hover:translate-x-1 transition-transform">
                    <span className="mt-[2px]">›</span>
                    <span>User-centered design approach</span>
                  </li>
                </ul>
              </div>

              {/* ================= Quality, Collaboration & Additional Skills ================= */}
              <div>
                <h3 className="font-semibold text-black mb-4">
                  Quality, Collaboration & Additional Expertise
                </h3>

                <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-2 text-base text-gray-800">
                  <li className="flex gap-2 items-start hover:translate-x-1 transition-transform">
                    <span className="mt-[2px]">›</span>
                    <span>Debugging and troubleshooting complex issues</span>
                  </li>
                  <li className="flex gap-2 items-start hover:translate-x-1 transition-transform">
                    <span className="mt-[2px]">›</span>
                    <span>Performance & usability testing</span>
                  </li>
                  <li className="flex gap-2 items-start hover:translate-x-1 transition-transform">
                    <span className="mt-[2px]">›</span>
                    <span>Clean, scalable, and maintainable code</span>
                  </li>
                  <li className="flex gap-2 items-start hover:translate-x-1 transition-transform">
                    <span className="mt-[2px]">›</span>
                    <span>Attention to detail & visual accuracy</span>
                  </li>
                  <li className="flex gap-2 items-start hover:translate-x-1 transition-transform">
                    <span className="mt-[2px]">›</span>
                    <span>Collaboration with designers & backend teams</span>
                  </li>
                  <li className="flex gap-2 items-start hover:translate-x-1 transition-transform">
                    <span className="mt-[2px]">›</span>
                    <span>Client requirement analysis & UI translation</span>
                  </li>
                  <li className="flex gap-2 items-start hover:translate-x-1 transition-transform">
                    <span className="mt-[2px]">›</span>
                    <span>Client training & documentation</span>
                  </li>
                  <li className="flex gap-2 items-start hover:translate-x-1 transition-transform">
                    <span className="mt-[2px]">›</span>
                    <span>Time management & multitasking</span>
                  </li>
                  <li className="flex gap-2 items-start hover:translate-x-1 transition-transform">
                    <span className="mt-[2px]">›</span>
                    <span>Strong communication & client-focused mindset</span>
                  </li>
                  <li className="flex gap-2 items-start hover:translate-x-1 transition-transform">
                    <span className="mt-[2px]">›</span>
                    <span>
                      Adaptability, continuous learning & problem-solving
                    </span>
                  </li>
                  <li className="flex gap-2 items-start hover:translate-x-1 transition-transform">
                    <span className="mt-[2px]">›</span>
                    <span>Microsoft Office (Excel, Word, PowerPoint)</span>
                  </li>
                  <li className="flex gap-2 items-start hover:translate-x-1 transition-transform">
                    <span className="mt-[2px]">›</span>
                    <span>
                      Web & tech-savvy, requiring little to no onboarding
                    </span>
                  </li>
                  <li className="flex gap-2 items-start hover:translate-x-1 transition-transform">
                    <span className="mt-[2px]">›</span>
                    <span>AI skills & AI-assisted workflows</span>
                  </li>
                </ul>
              </div>
            </section>
          </div>
        </section>

        {/* Skills */}
        <section className="mb-12">
          <h2 className="text-base font-bold tracking-wide mb-6">
            SKILLS COMPETENCIES
          </h2>

          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-12 text-base text-black">
            {/* ===== Column-balanced ordering ===== */}
            <li className="flex items-start gap-2 leading-snug">
              <IconWrap>
                <Code size={14} strokeWidth={1.75} />
              </IconWrap>
              HTML / CSS / JS / TS / Tailwind
            </li>

            <li className="flex items-start gap-2 leading-snug">
              <IconWrap>
                <Layers size={14} strokeWidth={1.75} />
              </IconWrap>
              React / Next / Nuxt
            </li>

            <li className="flex items-start gap-2 leading-snug">
              <IconWrap>
                <Database size={14} strokeWidth={1.75} />
              </IconWrap>
              MySQL / MongoDB / MariaDB (Basic)
            </li>

            <li className="flex items-start gap-2 leading-snug">
              <IconWrap>
                <Globe size={14} strokeWidth={1.75} />
              </IconWrap>
              WordPress (All Top Page Builders & Plugins)
            </li>

            <li className="flex items-start gap-2 leading-snug">
              <IconWrap>
                <Globe size={14} strokeWidth={1.75} />
              </IconWrap>
              Webflow (Client-First, Certified)
            </li>

            <li className="flex items-start gap-2 leading-snug">
              <IconWrap>
                <Globe size={14} strokeWidth={1.75} />
              </IconWrap>
              Wix Classic & Wix Studio
            </li>

            <li className="flex items-start gap-2 leading-snug">
              <IconWrap>
                <Globe size={14} strokeWidth={1.75} />
              </IconWrap>
              Basic Shopify
            </li>

            <li className="flex items-start gap-2 leading-snug">
              <IconWrap>
                <Mail size={14} strokeWidth={1.75} />
              </IconWrap>
              Emailers & Email Signatures
            </li>

            <li className="flex items-start gap-2 leading-snug">
              <IconWrap>
                <Layout size={14} strokeWidth={1.75} />
              </IconWrap>
              UI / UX Design
            </li>

            <li className="flex items-start gap-2 leading-snug">
              <IconWrap>
                <Layout size={14} strokeWidth={1.75} />
              </IconWrap>
              Responsive & Adaptive UI Design
            </li>

            <li className="flex items-start gap-2 leading-snug">
              <IconWrap>
                <PenTool size={14} strokeWidth={1.75} />
              </IconWrap>
              Email Designing
            </li>

            <li className="flex items-start gap-2 leading-snug">
              <IconWrap>
                <Palette size={14} strokeWidth={1.75} />
              </IconWrap>
              Basic Logo Designing
            </li>

            <li className="flex items-start gap-2 leading-snug">
              <IconWrap>
                <Figma size={14} strokeWidth={1.75} />
              </IconWrap>
              Figma, Adobe XD, Basic CorelDRAW
            </li>

            <li className="flex items-start gap-2 leading-snug">
              <IconWrap>
                <Search size={14} strokeWidth={1.75} />
              </IconWrap>
              Advanced & Technical SEO
            </li>

            <li className="flex items-start gap-2 leading-snug">
              <IconWrap>
                <Search size={14} strokeWidth={1.75} />
              </IconWrap>
              Google Search Console & Analytics
            </li>

            <li className="flex items-start gap-2 leading-snug">
              <IconWrap>
                <Zap size={14} strokeWidth={1.75} />
              </IconWrap>
              Performance Optimization
            </li>

            <li className="flex items-start gap-2 leading-snug">
              <IconWrap>
                <Shield size={14} strokeWidth={1.75} />
              </IconWrap>
              Security Monitoring
            </li>

            <li className="flex items-start gap-2 leading-snug">
              <IconWrap>
                <Bug size={14} strokeWidth={1.75} />
              </IconWrap>
              Testing & Debugging
            </li>

            <li className="flex items-start gap-2 leading-snug">
              <IconWrap>
                <CheckCircle size={14} strokeWidth={1.75} />
              </IconWrap>
              Quality Assurance
            </li>

            <li className="flex items-start gap-2 leading-snug">
              <IconWrap>
                <Briefcase size={14} strokeWidth={1.75} />
              </IconWrap>
              Project Management
            </li>

            <li className="flex items-start gap-2 leading-snug">
              <IconWrap>
                <MessageSquare size={14} strokeWidth={1.75} />
              </IconWrap>
              Excellent Verbal & Written Communication
            </li>

            <li className="flex items-start gap-2 leading-snug">
              <IconWrap>
                <Brain size={14} strokeWidth={1.75} />
              </IconWrap>
              AI Tools & AI-Assisted Development
            </li>
          </ul>
        </section>

        {/* Education */}
        <div className="mb-10">
          {/* Header */}
          <div className="flex items-center gap-3 mb-4">
            <h2 className="text-base font-bold tracking-wide whitespace-nowrap">
              EDUCATION
            </h2>
            <div className="flex-1 h-[2px] bg-black opacity-80" />
          </div>

          {/* Education Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Bachelor */}
            <div className="space-y-1">
              <h3 className="font-bold text-base">University of Mumbai</h3>
              <p className="text-base italic">
                Bachelor of Science in Information Technology
              </p>
              <p className="text-base text-gray-600">May 2019</p>
            </div>

            {/* Master */}
            <div className="space-y-1">
              <h3 className="font-bold text-base">University of Mumbai</h3>
              <p className="text-base italic">
                Master of Science in Information Technology
              </p>
              <p className="text-base text-gray-600">May 2021</p>
            </div>
          </div>

          {/* Signature */}
          <div className="mt-8">
            <p className="text-base">Best regards,</p>
            <p className="font-semibold text-base">Shahnawaz Khan</p>
          </div>
        </div>

        {/* Footer */}
        <div className="h-3 md:h-4 bg-black"></div>
      </div>
    </div>
  );
}
