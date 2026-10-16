'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { FilmProject, SOCIAL_LINKS, LAUREL_STATUS_LABEL } from '@/lib/data';
import { withBasePath } from '@/lib/basePath';
import FilmCard from '@/components/FilmCard';
import {
  Play,
  X,
  ExternalLink,
  Mail,
  ArrowUpRight,
  ArrowRight,
  Film,
  Check,
  ImageIcon,
  ChevronLeft,
  ChevronRight,
  Instagram,
  Youtube,
  Linkedin,
} from 'lucide-react';

export default function PortfolioClient({ initialFilms }: { initialFilms: FilmProject[] }) {
  const films = initialFilms;
  const [activeTab, setActiveTab] = useState<'work' | 'info' | 'contact'>('work');
  const [selectedFilm, setSelectedFilm] = useState<FilmProject | null>(null);
  const [modalMode, setModalMode] = useState<'video' | 'still'>('still');
  const [activeStillIdx, setActiveStillIdx] = useState<number>(0);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleOpenFilm = (film: FilmProject, mode: 'video' | 'still' = 'still', initialStillIdx = 0) => {
    setSelectedFilm(film);
    setModalMode(mode);
    setActiveStillIdx(initialStillIdx);
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('daavidliu@gmail.com');
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleNextModalStill = () => {
    if (!selectedFilm) return;
    setActiveStillIdx((prev) => (prev + 1) % selectedFilm.stills.length);
  };

  const handlePrevModalStill = () => {
    if (!selectedFilm) return;
    setActiveStillIdx((prev) => (prev - 1 + selectedFilm.stills.length) % selectedFilm.stills.length);
  };

  return (
    <main className="min-h-screen bg-black text-white selection:bg-neutral-800 flex flex-col justify-between p-4 sm:p-6 md:p-8 lg:p-10">
      {/* Top Header */}
      <header className="w-full flex items-center justify-between pb-6 sm:pb-8 border-b border-white/20">
        <Link
          href="/researcher"
          className="group inline-block"
          title="Switch to the researcher site"
        >
          <div className="relative h-[1.4em] sm:h-[1.5em] overflow-hidden">
            <h1 className="text-sm sm:text-base tracking-[0.25em] uppercase font-bold text-white transition-transform duration-300 ease-out group-hover:-translate-y-full">
              FILMMAKER
            </h1>
            <h1 className="absolute inset-0 flex items-center gap-1.5 text-sm sm:text-base tracking-[0.25em] uppercase font-bold text-white translate-y-full transition-transform duration-300 ease-out group-hover:translate-y-0">
              <span>RESEARCHER</span>
              <ArrowRight className="w-3.5 h-3.5 shrink-0" />
            </h1>
          </div>
          <p className="text-xs text-neutral-400 tracking-widest mt-1 italic transition-colors group-hover:text-neutral-300">
            DAVID YIYANG LIU
          </p>
        </Link>

        <nav className="flex items-center gap-6 sm:gap-10 text-xs sm:text-sm tracking-[0.2em]">
          <button
            id="nav-work-btn"
            onClick={() => setActiveTab('work')}
            className={`transition-colors uppercase pb-1 border-b ${
              activeTab === 'work'
                ? 'text-white border-white font-bold'
                : 'text-neutral-500 border-transparent hover:text-neutral-300'
            }`}
          >
            WORK
          </button>
          <button
            id="nav-info-btn"
            onClick={() => setActiveTab('info')}
            className={`transition-colors uppercase pb-1 border-b ${
              activeTab === 'info'
                ? 'text-white border-white font-bold'
                : 'text-neutral-500 border-transparent hover:text-neutral-300'
            }`}
          >
            INFORMATION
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
        {/* WORK TAB */}
        {activeTab === 'work' && (
          <div className="flex flex-col lg:flex-row gap-4 lg:gap-6 items-stretch">
            {/* Sideways Vertical Label */}
            <div className="hidden lg:flex items-center justify-center border-r border-white/20 pr-4 pl-1">
              <span className="rotate-180 [writing-mode:vertical-rl] text-[11px] tracking-[0.35em] uppercase text-neutral-400 whitespace-nowrap">
                SELECTED WORK
              </span>
            </div>

            {/* Mobile Vertical Indicator */}
            <div className="lg:hidden flex items-center gap-2 pb-2 text-[11px] tracking-[0.25em] text-neutral-400 uppercase">
              <Film className="w-3.5 h-3.5" />
              <span>SELECTED WORK</span>
            </div>

            {/* Clean Gapless Grid */}
            <div className="flex-1 space-y-4">
              {/* Row 1: 2 Prominent Featured Films */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {films.slice(0, 2).map((film, idx) => (
                  <FilmCard
                    key={film.id}
                    film={film}
                    index={idx}
                    onOpen={handleOpenFilm}
                    isLarge
                  />
                ))}
              </div>

              {/* Row 2: Remaining Films Grid */}
              {films.length > 2 && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {films.slice(2).map((film, idx) => (
                    <FilmCard
                      key={film.id}
                      film={film}
                      index={idx + 2}
                      onOpen={handleOpenFilm}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* INFORMATION TAB */}
        {activeTab === 'info' && (
          <div className="max-w-4xl mx-auto border border-white/20 bg-neutral-950 p-6 sm:p-10 space-y-8">
            <div className="border-b border-white/20 pb-4 flex items-start justify-between gap-6">
              <div>
                <h2 className="text-base sm:text-lg tracking-[0.2em] uppercase font-bold text-white">
                  DAVID YIYANG LIU — BIOGRAPHY & CREDITS
                </h2>
                <p className="text-xs text-neutral-400 tracking-wider mt-1 italic">
                  FILMMAKER — SYDNEY, AUSTRALIA
                </p>
              </div>

              <div className="shrink-0 border border-white/20">
                <Image
                  src={withBasePath('/researcher/david-liu-headshot-bw.jpg')}
                  alt="David Yiyang Liu"
                  width={900}
                  height={1125}
                  className="grayscale w-20 sm:w-28 h-auto"
                  priority
                />
              </div>
            </div>

            <div className="space-y-4 text-xs sm:text-sm text-neutral-300 leading-relaxed">
              <p>
                I&apos;m a filmmaker based in Sydney.
              </p>
              <p>
                I write, direct, and edit my own films. I also collaborate as a cinematographer with others. I work with a variety of genres, including drama, comedy, and horror. I&apos;m interested in telling stories about personal experiences that are also universal.
              </p>
            </div>

            {/* Selected Screenings & Filmography Table */}
            <div className="space-y-3 pt-4 border-t border-white/20">
              <h3 className="text-xs sm:text-sm tracking-[0.2em] uppercase text-white font-bold underline underline-offset-4 decoration-white/40">
                SELECTED FILMOGRAPHY & CREDITS
              </h3>

              <div className="border border-white/10 divide-y divide-white/10 text-xs">
                {films.map((item) => (
                  <div
                    key={item.id}
                    className="p-3 sm:p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 hover:bg-white/5 transition-colors cursor-pointer"
                    onClick={() => handleOpenFilm(item, 'still', 0)}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-neutral-500 font-bold">{item.number}</span>
                      <span className="text-white font-medium">{item.title}</span>
                      <span className="text-[10px] text-neutral-400 bg-neutral-900 border border-white/10 px-2 py-0.5 whitespace-nowrap shrink-0">
                        {item.category}
                      </span>
                    </div>
                    <div className="flex items-center gap-3 text-neutral-400 text-[11px] sm:text-xs">
                      <span>{item.role}</span>
                      <span className="text-neutral-600 hidden sm:inline">|</span>
                      <span className="hidden sm:inline">{item.stills.length} stills</span>
                      <span className="text-neutral-600">|</span>
                      <span>{item.year}</span>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleOpenFilm(item, 'still', 0);
                          }}
                          className="text-neutral-300 hover:text-white border border-white/20 px-2 py-0.5 text-[10px] uppercase flex items-center gap-1"
                        >
                          <ImageIcon className="w-2.5 h-2.5" />
                          <span>STILLS</span>
                        </button>
                        {item.youtubeId && (
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleOpenFilm(item, 'video', 0);
                            }}
                            className="bg-white text-black hover:bg-neutral-200 px-2 py-0.5 text-[10px] uppercase font-bold flex items-center gap-1"
                          >
                            <Play className="w-2.5 h-2.5 fill-black" />
                            <span>WATCH</span>
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Links & Additional Portfolio */}
            <div className="pt-4 border-t border-white/20 flex flex-wrap items-center gap-3 text-xs">
              <a
                href={SOCIAL_LINKS.instagram}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 border border-white/20 px-3 py-2 hover:bg-white hover:text-black transition-colors"
              >
                <Instagram className="w-3.5 h-3.5" />
                <span>INSTAGRAM</span>
              </a>
              <a
                href={SOCIAL_LINKS.youtube}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 border border-white/20 px-3 py-2 hover:bg-white hover:text-black transition-colors"
              >
                <Youtube className="w-3.5 h-3.5" />
                <span>YOUTUBE</span>
              </a>
              <a
                href={SOCIAL_LINKS.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 border border-white/20 px-3 py-2 hover:bg-white hover:text-black transition-colors"
              >
                <Linkedin className="w-3.5 h-3.5" />
                <span>LINKEDIN</span>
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
                CONTACT & SOCIALS
              </h2>
              <p className="text-xs text-neutral-400 tracking-wider mt-1 italic">
                AVAILABLE FOR DIRECTING, CINEMATOGRAPHY & LIGHTING
              </p>
            </div>

            <div className="space-y-6 text-xs sm:text-sm">
              {/* EMAIL */}
              <div className="border border-white/10 p-4 space-y-2">
                <p className="text-neutral-400 text-[11px] uppercase tracking-wider italic">EMAIL DIRECT</p>
                <div className="flex items-center justify-between gap-4">
                  <a
                    href={`mailto:${SOCIAL_LINKS.email}`}
                    className="text-white hover:underline text-sm sm:text-base"
                  >
                    {SOCIAL_LINKS.email}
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

              {/* SOCIAL PROFILES */}
              <div className="border border-white/10 p-4 space-y-3">
                <p className="text-neutral-400 text-[11px] uppercase tracking-wider italic">SOCIAL & PROFILES</p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <a
                    href={SOCIAL_LINKS.instagram}
                    target="_blank"
                    rel="noreferrer"
                    className="border border-white/10 p-3 hover:border-white/40 hover:bg-white/5 transition-colors flex flex-col justify-between gap-2 group"
                  >
                    <div className="flex items-center justify-between">
                      <Instagram className="w-4 h-4 text-neutral-300 group-hover:text-white" />
                      <ExternalLink className="w-3 h-3 text-neutral-500 group-hover:text-white" />
                    </div>
                    <div>
                      <p className="text-[10px] text-neutral-500 uppercase tracking-wider">Instagram</p>
                      <p className="text-white font-medium">@daavidliu</p>
                    </div>
                  </a>

                  <a
                    href={SOCIAL_LINKS.youtube}
                    target="_blank"
                    rel="noreferrer"
                    className="border border-white/10 p-3 hover:border-white/40 hover:bg-white/5 transition-colors flex flex-col justify-between gap-2 group"
                  >
                    <div className="flex items-center justify-between">
                      <Youtube className="w-4 h-4 text-neutral-300 group-hover:text-white" />
                      <ExternalLink className="w-3 h-3 text-neutral-500 group-hover:text-white" />
                    </div>
                    <div>
                      <p className="text-[10px] text-neutral-500 uppercase tracking-wider">YouTube</p>
                      <p className="text-white font-medium">@davidliu821</p>
                    </div>
                  </a>

                  <a
                    href={SOCIAL_LINKS.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="border border-white/10 p-3 hover:border-white/40 hover:bg-white/5 transition-colors flex flex-col justify-between gap-2 group"
                  >
                    <div className="flex items-center justify-between">
                      <Linkedin className="w-4 h-4 text-neutral-300 group-hover:text-white" />
                      <ExternalLink className="w-3 h-3 text-neutral-500 group-hover:text-white" />
                    </div>
                    <div>
                      <p className="text-[10px] text-neutral-500 uppercase tracking-wider">LinkedIn</p>
                      <p className="text-white font-medium">David Yiyang Liu</p>
                    </div>
                  </a>
                </div>
              </div>

              {/* LOCATION */}
              <div className="border border-white/10 p-4 text-xs text-neutral-400 space-y-1">
                <p className="text-white uppercase font-bold tracking-wider underline underline-offset-4 decoration-white/40">LOCATION</p>
                <p>Sydney, NSW, Australia</p>
                <p>UNSW Sydney</p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* FILM EMBED / STILL LIGHTBOX MODAL */}
      {selectedFilm && (
        <div
          id="film-video-modal"
          className="fixed inset-0 z-50 bg-black/95 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
          onClick={() => setSelectedFilm(null)}
        >
          <div
            className="w-full max-w-4xl bg-black border border-white/30 flex flex-col max-h-[92vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-white/20">
              <div className="flex items-center gap-3">
                <span className="text-white font-bold">{selectedFilm.number}</span>
                <span className="text-white uppercase tracking-wider text-xs sm:text-sm font-medium">
                  {selectedFilm.title}
                </span>
                <span className="text-[10px] text-neutral-400 border border-white/10 px-2 py-0.5 hidden sm:inline-block">
                  {selectedFilm.year}
                </span>
              </div>

              <div className="flex items-center gap-3">
                {/* Mode Selector */}
                <div className="flex items-center border border-white/20 text-[10px] uppercase">
                  <button
                    onClick={() => setModalMode('still')}
                    className={`px-2.5 py-1 flex items-center gap-1 transition-colors ${
                      modalMode === 'still'
                        ? 'bg-white text-black font-bold'
                        : 'text-neutral-400 hover:text-white'
                    }`}
                  >
                    <ImageIcon className="w-3 h-3" />
                    <span>STILLS ({selectedFilm.stills.length})</span>
                  </button>
                  <button
                    onClick={() => setModalMode('video')}
                    disabled={!selectedFilm.youtubeId}
                    className={`px-2.5 py-1 flex items-center gap-1 transition-colors ${
                      modalMode === 'video'
                        ? 'bg-white text-black font-bold'
                        : selectedFilm.youtubeId
                        ? 'text-neutral-400 hover:text-white'
                        : 'text-neutral-600 cursor-not-allowed'
                    }`}
                  >
                    <Play className="w-3 h-3" />
                    <span>VIDEO</span>
                  </button>
                </div>

                <button
                  id="close-modal-btn"
                  onClick={() => setSelectedFilm(null)}
                  className="text-neutral-400 hover:text-white p-1 transition-colors"
                  aria-label="Close modal"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Media Display (Still or Video) */}
            <div className="relative aspect-video w-full bg-black flex items-center justify-center overflow-hidden">
              {modalMode === 'still' ? (
                <div className="relative w-full h-full flex items-center justify-center bg-black">
                  <Image
                    src={withBasePath(selectedFilm.stills[activeStillIdx] || selectedFilm.stills[0])}
                    alt={`${selectedFilm.title} still ${activeStillIdx + 1}`}
                    fill
                    className="object-contain"
                    referrerPolicy="no-referrer"
                    priority
                  />

                  {/* Previous / Next Still Navigation Controls */}
                  {selectedFilm.stills.length > 1 && (
                    <>
                      <button
                        onClick={handlePrevModalStill}
                        aria-label="Previous image"
                        className="absolute left-3 top-1/2 -translate-y-1/2 bg-black/70 hover:bg-white hover:text-black text-white border border-white/30 p-2 transition-colors z-20"
                      >
                        <ChevronLeft className="w-5 h-5" />
                      </button>
                      <button
                        onClick={handleNextModalStill}
                        aria-label="Next image"
                        className="absolute right-3 top-1/2 -translate-y-1/2 bg-black/70 hover:bg-white hover:text-black text-white border border-white/30 p-2 transition-colors z-20"
                      >
                        <ChevronRight className="w-5 h-5" />
                      </button>

                      <div className="absolute top-3 right-3 bg-black/80 border border-white/20 px-2 py-0.5 text-[10px] text-neutral-300 z-20">
                        STILL {activeStillIdx + 1} / {selectedFilm.stills.length}
                      </div>
                    </>
                  )}
                </div>
              ) : selectedFilm.youtubeId ? (
                <iframe
                  className="w-full h-full"
                  src={`https://www.youtube-nocookie.com/embed/${selectedFilm.youtubeId}?autoplay=1&rel=0`}
                  title={selectedFilm.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              ) : (
                <div className="flex flex-col items-center gap-2 text-neutral-500 text-xs uppercase tracking-wider">
                  <Play className="w-6 h-6 text-neutral-700" />
                  <span>No video link available</span>
                </div>
              )}
            </div>

            {/* Multiple Stills Carousel Thumbnails if available */}
            {selectedFilm.stills.length > 1 && modalMode === 'still' && (
              <div className="px-4 py-2.5 bg-neutral-950 border-t border-white/10 flex items-center gap-2 overflow-x-auto">
                <span className="text-[10px] text-neutral-400 uppercase tracking-wider mr-2 shrink-0">
                  ALL STILLS:
                </span>
                {selectedFilm.stills.map((stillPath, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveStillIdx(idx)}
                    className={`relative w-16 h-10 shrink-0 border transition-all ${
                      activeStillIdx === idx
                        ? 'border-white scale-105 ring-1 ring-white'
                        : 'border-white/20 opacity-50 hover:opacity-100'
                    }`}
                  >
                    <Image
                      src={withBasePath(stillPath)}
                      alt={`${selectedFilm.title} thumbnail ${idx + 1}`}
                      fill
                      className="object-cover"
                    />
                  </button>
                ))}
              </div>
            )}

            {/* Film Meta / Description */}
            <div className="p-4 sm:p-6 space-y-3 border-t border-white/20 text-xs bg-neutral-950">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-neutral-400">
                <div>
                  <span className="text-[10px] uppercase block text-neutral-500">ROLE</span>
                  <span className="text-white">{selectedFilm.role}</span>
                </div>
                <div>
                  <span className="text-[10px] uppercase block text-neutral-500">CATEGORY</span>
                  <span className="text-white">{selectedFilm.category}</span>
                </div>
                <div>
                  <span className="text-[10px] uppercase block text-neutral-500">YEAR</span>
                  <span className="text-white">{selectedFilm.year}</span>
                </div>
                <div>
                  <span className="text-[10px] uppercase block text-neutral-500">SELECTION / STATUS</span>
                  <span className="text-white">
                    {selectedFilm.laurels && selectedFilm.laurels.length > 0
                      ? selectedFilm.laurels
                          .map((l) => `${LAUREL_STATUS_LABEL[l.status]} — ${l.label}`)
                          .join(' / ')
                      : 'SCREENED'}
                  </span>
                </div>
              </div>

              {selectedFilm.description && (
                <p className="text-neutral-300 pt-2 border-t border-white/10 leading-relaxed italic">
                  {selectedFilm.description}
                </p>
              )}

              <div className="pt-2 flex flex-wrap justify-between items-center gap-3 text-[11px]">
                <div className="flex items-center gap-4">
                  {(selectedFilm.youtubeId || selectedFilm.youtubeUrl) && (
                    <a
                      href={selectedFilm.youtubeUrl || `https://www.youtube.com/watch?v=${selectedFilm.youtubeId}`}
                      target="_blank"
                      rel="noreferrer"
                      className="text-red-400 hover:text-red-300 flex items-center gap-1.5 underline font-semibold"
                    >
                      <Youtube className="w-3.5 h-3.5" />
                      <span>Watch on YouTube</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>
                <button
                  onClick={() => setSelectedFilm(null)}
                  className="text-neutral-400 hover:text-white"
                >
                  [CLOSE]
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="w-full flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-white/20 text-[11px] text-neutral-400 tracking-wider">
        <div className="flex items-center gap-2">
          <span className="font-bold text-white">DAVID YIYANG LIU</span>
          <span className="text-neutral-600">/</span>
          <span className="text-neutral-400">FILMMAKER</span>
        </div>

        {/* Social Links */}
        <div className="flex items-center gap-4 sm:gap-6 uppercase text-[11px]">
          <a
            href={SOCIAL_LINKS.instagram}
            target="_blank"
            rel="noreferrer"
            className="hover:text-white transition-colors flex items-center gap-1.5"
            title="Instagram: @daavidliu"
          >
            <Instagram className="w-3.5 h-3.5" />
            <span>INSTAGRAM</span>
          </a>
          <span className="text-neutral-700">|</span>
          <a
            href={SOCIAL_LINKS.youtube}
            target="_blank"
            rel="noreferrer"
            className="hover:text-white transition-colors flex items-center gap-1.5"
            title="YouTube: @davidliu821"
          >
            <Youtube className="w-3.5 h-3.5" />
            <span>YOUTUBE</span>
          </a>
          <span className="text-neutral-700">|</span>
          <a
            href={SOCIAL_LINKS.linkedin}
            target="_blank"
            rel="noreferrer"
            className="hover:text-white transition-colors flex items-center gap-1.5"
            title="LinkedIn: David Yiyang Liu"
          >
            <Linkedin className="w-3.5 h-3.5" />
            <span>LINKEDIN</span>
          </a>
        </div>

        <div>
          <span>© DAVID YIYANG LIU {new Date().getFullYear()}</span>
        </div>
      </footer>
    </main>
  );
}
