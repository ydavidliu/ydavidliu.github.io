'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  PUBLICATIONS,
  RESEARCHER_INFO,
  RESEARCH_TRAJECTORY,
  RESEARCH_LINKS,
  THESIS,
  ONGOING_WORK,
  RECOGNITION,
  EXPERIENCE,
} from '@/lib/publications-data';
import PublicationCard from '@/components/PublicationCard';
import {
  Mail,
  ExternalLink,
  Check,
  GraduationCap,
  BookOpen,
  Compass,
  Users,
  FlaskConical,
  Award,
  Briefcase,
  ArrowRight,
} from 'lucide-react';

// Publications grouped by research theme, in the order themes first appear
// (current focus — narrative theory & LLMs — leads; earlier filmmaking-education
// work follows), so the four papers read as two coherent threads rather than a flat list.
const PUBLICATIONS_BY_THEME = PUBLICATIONS.reduce<Record<string, typeof PUBLICATIONS>>(
  (groups, publication) => {
    (groups[publication.theme] ||= []).push(publication);
    return groups;
  },
  {}
);

export default function ResearcherPage() {
  const [activeTab, setActiveTab] = useState<'publications' | 'about' | 'contact'>('publications');
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(RESEARCH_LINKS.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  return (
    <main className="min-h-screen bg-black text-white selection:bg-neutral-800 flex flex-col justify-between p-4 sm:p-6 md:p-8 lg:p-10">
      {/* Top Header */}
      <header className="w-full flex items-center justify-between pb-6 sm:pb-8 border-b border-white/20">
        <Link
          href="/filmmaker"
          className="group inline-block"
          title="Switch to the filmmaker site"
        >
          <div className="relative h-[1.4em] sm:h-[1.5em] overflow-hidden">
            <h1 className="text-sm sm:text-base tracking-[0.25em] uppercase font-bold text-white transition-transform duration-300 ease-out group-hover:-translate-y-full">
              RESEARCHER
            </h1>
            <h1 className="absolute inset-0 flex items-center gap-1.5 text-sm sm:text-base tracking-[0.25em] uppercase font-bold text-white translate-y-full transition-transform duration-300 ease-out group-hover:translate-y-0">
              <span>FILMMAKER</span>
              <ArrowRight className="w-3.5 h-3.5 shrink-0" />
            </h1>
          </div>
          <p className="text-xs text-neutral-400 tracking-widest mt-1 italic transition-colors group-hover:text-neutral-300">
            DAVID YIYANG LIU
          </p>
        </Link>

        <nav className="flex items-center gap-6 sm:gap-10 text-xs sm:text-sm tracking-[0.2em]">
          <button
            id="nav-publications-btn"
            onClick={() => setActiveTab('publications')}
            className={`transition-colors uppercase pb-1 border-b ${
              activeTab === 'publications'
                ? 'text-white border-white font-bold'
                : 'text-neutral-500 border-transparent hover:text-neutral-300'
            }`}
          >
            PUBLICATIONS
          </button>
          <button
            id="nav-about-btn"
            onClick={() => setActiveTab('about')}
            className={`transition-colors uppercase pb-1 border-b ${
              activeTab === 'about'
                ? 'text-white border-white font-bold'
                : 'text-neutral-500 border-transparent hover:text-neutral-300'
            }`}
          >
            ABOUT
          </button>
          <button
            id="nav-contact-btn"
            onClick={() => setActiveTab('contact')}
            className={`transition-colors uppercase pb-1 border-b ${
              activeTab === 'contact'
                ? 'text-white border-white font-bold'
                : 'text-neutral-500 border-transparent hover:text-neutral-300'
            }`}
          >
            CONTACT
          </button>
        </nav>
      </header>

      {/* Main Content Area */}
      <div className="flex-1 w-full my-6 sm:my-8">
        {/* PUBLICATIONS TAB */}
        {activeTab === 'publications' && (
          <div className="flex flex-col lg:flex-row gap-4 lg:gap-6 items-stretch">
            {/* Sideways Vertical Label */}
            <div className="hidden lg:flex items-center justify-center border-r border-white/20 pr-4 pl-1">
              <span className="rotate-180 [writing-mode:vertical-rl] text-[11px] tracking-[0.35em] uppercase text-neutral-400 whitespace-nowrap">
                SELECTED PUBLICATIONS
              </span>
            </div>

            {/* Mobile Vertical Indicator */}
            <div className="lg:hidden flex items-center gap-2 pb-2 text-[11px] tracking-[0.25em] text-neutral-400 uppercase">
              <BookOpen className="w-3.5 h-3.5" />
              <span>SELECTED PUBLICATIONS</span>
            </div>

            <div className="flex-1 space-y-6">
              {/* Master's Thesis */}
              <div className="border border-white/20 bg-neutral-950 p-4 sm:p-5 space-y-2">
                <div className="flex items-center gap-2 text-neutral-500">
                  <FlaskConical className="w-3.5 h-3.5" />
                  <span className="text-[10px] uppercase tracking-wider">Current Thesis</span>
                </div>
                <h3 className="text-sm sm:text-base text-white font-medium leading-snug">
                  {THESIS.title}
                </h3>
                <p className="text-[11px] sm:text-xs text-neutral-400">
                  Supervised by {THESIS.supervisors.join(', ')}
                </p>
                <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed pt-1 border-t border-white/10">
                  {THESIS.description}
                </p>
              </div>

              {/* Research Trajectory Statement */}
              <div className="border border-white/20 bg-neutral-950 p-4 sm:p-5 flex items-start gap-3">
                <Compass className="w-4 h-4 text-neutral-500 mt-0.5 shrink-0" />
                <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed italic">
                  {RESEARCH_TRAJECTORY}
                </p>
              </div>

              {/* Publications Grouped by Research Theme */}
              {Object.entries(PUBLICATIONS_BY_THEME).map(([theme, publications]) => (
                <div key={theme} className="space-y-3">
                  <h3 className="text-xs sm:text-sm tracking-[0.2em] uppercase text-white font-bold border-b border-white/10 pb-2">
                    {theme}
                  </h3>
                  <div className="space-y-3">
                    {publications.map((publication) => (
                      <PublicationCard key={publication.id} publication={publication} />
                    ))}
                  </div>
                </div>
              ))}

              {/* Ongoing Work */}
              <div className="space-y-3">
                <h3 className="text-xs sm:text-sm tracking-[0.2em] uppercase text-white font-bold border-b border-white/10 pb-2">
                  Ongoing Work
                </h3>
                <div className="space-y-3">
                  {ONGOING_WORK.map((work) => (
                    <div
                      key={work.id}
                      className="border border-white/20 bg-neutral-950 p-4 sm:p-5 flex flex-col gap-2"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <h4 className="text-sm sm:text-base text-white font-medium leading-snug">
                          {work.title}
                        </h4>
                        <span className="shrink-0 text-[9px] uppercase tracking-wider border text-emerald-300 border-emerald-300/30 px-2 py-0.5 whitespace-nowrap">
                          Ongoing
                        </span>
                      </div>
                      <p className="text-xs text-neutral-400 leading-relaxed">{work.description}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Google Scholar Link */}
              <div className="pt-2 flex justify-end">
                <a
                  href={RESEARCH_LINKS.googleScholar}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 border border-white/20 px-3 py-2 text-xs hover:bg-white hover:text-black transition-colors"
                >
                  <GraduationCap className="w-3.5 h-3.5" />
                  <span>VIEW FULL PROFILE ON GOOGLE SCHOLAR</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          </div>
        )}

        {/* ABOUT TAB */}
        {activeTab === 'about' && (
          <div className="max-w-4xl mx-auto border border-white/20 bg-neutral-950 p-6 sm:p-10 space-y-8">
            <div className="border-b border-white/20 pb-4 flex items-start justify-between gap-6">
              <div>
                <h2 className="text-base sm:text-lg tracking-[0.2em] uppercase font-bold text-white">
                  {RESEARCHER_INFO.name.toUpperCase()} — RESEARCH PROFILE
                </h2>
                <p className="text-xs text-neutral-400 tracking-wider mt-1 italic">
                  {RESEARCHER_INFO.title.toUpperCase()} — {RESEARCHER_INFO.affiliation.toUpperCase()}
                </p>
                <a
                  href={RESEARCH_LINKS.unswNlpGroup}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-[11px] text-neutral-400 hover:text-white tracking-wider mt-2 transition-colors"
                >
                  <Users className="w-3 h-3" />
                  <span>MEMBER OF THE {RESEARCHER_INFO.group.toUpperCase()} RESEARCH GROUP</span>
                  <ExternalLink className="w-2.5 h-2.5" />
                </a>
              </div>

              <div className="shrink-0 border border-white/20">
                <Image
                  src="/researcher/david-liu-headshot-bw.jpg"
                  alt={RESEARCHER_INFO.name}
                  width={900}
                  height={1125}
                  className="grayscale w-20 sm:w-28 h-auto"
                  priority
                />
              </div>
            </div>

            <div className="space-y-4 text-xs sm:text-sm text-neutral-300 leading-relaxed">
              {RESEARCHER_INFO.bio.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            {/* Research Interests */}
            <div className="space-y-3 pt-4 border-t border-white/20">
              <h3 className="text-xs sm:text-sm tracking-[0.2em] uppercase text-white font-bold underline underline-offset-4 decoration-white/40">
                RESEARCH INTERESTS
              </h3>
              <div className="flex flex-wrap gap-2">
                {RESEARCHER_INFO.interests.map((interest) => (
                  <span
                    key={interest}
                    className="text-[10px] sm:text-xs text-neutral-300 bg-neutral-900 border border-white/10 px-2.5 py-1 uppercase tracking-wider"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </div>

            {/* Awards & Recognition */}
            <div className="space-y-3 pt-4 border-t border-white/20">
              <h3 className="text-xs sm:text-sm tracking-[0.2em] uppercase text-white font-bold">
                AWARDS & RECOGNITION
              </h3>
              <div className="border border-white/10 divide-y divide-white/10 text-xs">
                {RECOGNITION.map((item) => (
                  <div
                    key={item.id}
                    className="p-3 sm:p-4 flex items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <Award className="w-3.5 h-3.5 text-neutral-500 shrink-0" />
                      <div className="min-w-0">
                        <p className="text-white font-medium truncate">{item.title}</p>
                        <p className="text-neutral-400 text-[11px]">{item.org}</p>
                      </div>
                    </div>
                    <span className="text-neutral-400 text-[11px] shrink-0">{item.year}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Experience */}
            <div className="space-y-3 pt-4 border-t border-white/20">
              <h3 className="text-xs sm:text-sm tracking-[0.2em] uppercase text-white font-bold">
                EXPERIENCE
              </h3>
              <div className="border border-white/10 divide-y divide-white/10 text-xs">
                {EXPERIENCE.map((item) => (
                  <div key={item.id} className="p-3 sm:p-4 space-y-1.5">
                    <div className="flex items-center justify-between gap-3 flex-wrap">
                      <div className="flex items-center gap-2">
                        <Briefcase className="w-3.5 h-3.5 text-neutral-500 shrink-0" />
                        <span className="text-white font-medium">{item.role}</span>
                        <span className="text-neutral-500">—</span>
                        {item.link ? (
                          <a
                            href={item.link}
                            target="_blank"
                            rel="noreferrer"
                            className="text-neutral-300 hover:text-white underline inline-flex items-center gap-1"
                          >
                            <span>{item.org}</span>
                            <ExternalLink className="w-2.5 h-2.5" />
                          </a>
                        ) : (
                          <span className="text-neutral-300">{item.org}</span>
                        )}
                      </div>
                      <span className="text-neutral-400 text-[11px]">{item.period}</span>
                    </div>
                    <p className="text-neutral-400 pl-5">{item.description}</p>
                    {item.bullets && (
                      <ul className="pl-5 text-neutral-500 text-[11px] list-disc list-inside space-y-0.5">
                        {item.bullets.map((bullet) => (
                          <li key={bullet}>{bullet}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Publications Table */}
            <div className="space-y-3 pt-4 border-t border-white/20">
              <h3 className="text-xs sm:text-sm tracking-[0.2em] uppercase text-white font-bold">
                PUBLICATIONS
              </h3>

              <div className="border border-white/10 divide-y divide-white/10 text-xs">
                {PUBLICATIONS.map((item) => (
                  <div
                    key={item.id}
                    className="p-3 sm:p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 hover:bg-white/5 transition-colors"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="text-neutral-500 font-bold shrink-0">{item.number}</span>
                      <span className="text-white font-medium truncate">{item.title}</span>
                      <span className="text-[10px] text-neutral-400 bg-neutral-900 border border-white/10 px-2 py-0.5 whitespace-nowrap shrink-0">
                        {item.type}
                      </span>
                    </div>
                    <div className="flex items-center gap-3 text-neutral-400 text-[11px] sm:text-xs shrink-0">
                      <span>{item.year}</span>
                      {item.link && (
                        <a
                          href={item.link}
                          target="_blank"
                          rel="noreferrer"
                          className="text-neutral-300 hover:text-white border border-white/20 px-2 py-0.5 text-[10px] uppercase flex items-center gap-1"
                        >
                          <ExternalLink className="w-2.5 h-2.5" />
                          <span>VIEW</span>
                        </a>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Links */}
            <div className="pt-4 border-t border-white/20 flex flex-wrap items-center gap-3 text-xs">
              <a
                href={RESEARCH_LINKS.googleScholar}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 border border-white/20 px-3 py-2 hover:bg-white hover:text-black transition-colors"
              >
                <GraduationCap className="w-3.5 h-3.5" />
                <span>GOOGLE SCHOLAR</span>
              </a>
              <a
                href={RESEARCH_LINKS.unswNlpGroup}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 border border-white/20 px-3 py-2 hover:bg-white hover:text-black transition-colors"
              >
                <Users className="w-3.5 h-3.5" />
                <span>UNSW NLP GROUP</span>
              </a>
              <button
                onClick={() => setActiveTab('contact')}
                className="inline-flex items-center gap-2 border border-white/20 px-3 py-2 hover:bg-white hover:text-black transition-colors"
              >
                <span>CONTACT DIRECTLY</span>
                <Mail className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}

        {/* CONTACT TAB */}
        {activeTab === 'contact' && (
          <div className="max-w-2xl mx-auto border border-white/20 bg-neutral-950 p-6 sm:p-10 space-y-6">
            <div className="border-b border-white/20 pb-4">
              <h2 className="text-base tracking-[0.2em] uppercase font-bold text-white">
                CONTACT & PROFILES
              </h2>
              <p className="text-xs text-neutral-400 tracking-wider mt-1 italic">
                OPEN TO RESEARCH COLLABORATION & ACADEMIC INQUIRIES
              </p>
            </div>

            <div className="space-y-6 text-xs sm:text-sm">
              {/* EMAIL */}
              <div className="border border-white/10 p-4 space-y-2">
                <p className="text-neutral-400 text-[11px] uppercase tracking-wider italic">EMAIL DIRECT</p>
                <div className="flex items-center justify-between gap-4">
                  <a
                    href={`mailto:${RESEARCH_LINKS.email}`}
                    className="text-white hover:underline text-sm sm:text-base"
                  >
                    {RESEARCH_LINKS.email}
                  </a>
                  <button
                    onClick={handleCopyEmail}
                    className="border border-white/20 px-3 py-1 text-xs hover:bg-white hover:text-black transition-colors flex items-center gap-1.5"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="w-3 h-3 text-green-400" />
                        <span>COPIED</span>
                      </>
                    ) : (
                      <span>COPY</span>
                    )}
                  </button>
                </div>
              </div>

              {/* ACADEMIC PROFILES */}
              <div className="border border-white/10 p-4 space-y-3">
                <p className="text-neutral-400 text-[11px] uppercase tracking-wider italic">ACADEMIC PROFILES</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <a
                    href={RESEARCH_LINKS.googleScholar}
                    target="_blank"
                    rel="noreferrer"
                    className="border border-white/10 p-3 hover:border-white/40 hover:bg-white/5 transition-colors flex flex-col justify-between gap-2 group"
                  >
                    <div className="flex items-center justify-between">
                      <GraduationCap className="w-4 h-4 text-neutral-300 group-hover:text-white" />
                      <ExternalLink className="w-3 h-3 text-neutral-500 group-hover:text-white" />
                    </div>
                    <div>
                      <p className="text-[10px] text-neutral-500 uppercase tracking-wider">Google Scholar</p>
                      <p className="text-white font-medium">David Yiyang Liu</p>
                    </div>
                  </a>

                  <a
                    href={RESEARCH_LINKS.unswNlpGroup}
                    target="_blank"
                    rel="noreferrer"
                    className="border border-white/10 p-3 hover:border-white/40 hover:bg-white/5 transition-colors flex flex-col justify-between gap-2 group"
                  >
                    <div className="flex items-center justify-between">
                      <Users className="w-4 h-4 text-neutral-300 group-hover:text-white" />
                      <ExternalLink className="w-3 h-3 text-neutral-500 group-hover:text-white" />
                    </div>
                    <div>
                      <p className="text-[10px] text-neutral-500 uppercase tracking-wider">Research Group</p>
                      <p className="text-white font-medium">UNSW NLP</p>
                    </div>
                  </a>
                </div>
              </div>

              {/* AFFILIATION */}
              <div className="border border-white/10 p-4 text-xs text-neutral-400 space-y-1">
                <p className="text-white uppercase font-bold tracking-wider underline underline-offset-4 decoration-white/40">AFFILIATION</p>
                <p>{RESEARCHER_INFO.title}</p>
                <p>{RESEARCHER_INFO.affiliation}</p>
                <p>Sydney, NSW, Australia</p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <footer className="w-full flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-white/20 text-[11px] text-neutral-400 tracking-wider">
        <div className="flex items-center gap-2">
          <span className="font-bold text-white">DAVID YIYANG LIU</span>
          <span className="text-neutral-600">/</span>
          <span className="text-neutral-400">RESEARCHER</span>
        </div>

        <div className="flex items-center gap-4 sm:gap-6 uppercase text-[11px]">
          <a
            href={RESEARCH_LINKS.googleScholar}
            target="_blank"
            rel="noreferrer"
            className="hover:text-white transition-colors flex items-center gap-1.5"
            title="Google Scholar"
          >
            <GraduationCap className="w-3.5 h-3.5" />
            <span>GOOGLE SCHOLAR</span>
          </a>
          <span className="text-neutral-700">|</span>
          <a
            href={RESEARCH_LINKS.unswNlpGroup}
            target="_blank"
            rel="noreferrer"
            className="hover:text-white transition-colors flex items-center gap-1.5"
            title="UNSW NLP Group"
          >
            <Users className="w-3.5 h-3.5" />
            <span>UNSW NLP</span>
          </a>
        </div>

        <div>
          <span>© DAVID YIYANG LIU {new Date().getFullYear()}</span>
        </div>
      </footer>
    </main>
  );
}
