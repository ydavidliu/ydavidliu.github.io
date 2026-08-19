'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { FilmProject, Laurel, LAUREL_STATUS_LABEL } from '@/lib/data';
import { withBasePath } from '@/lib/basePath';
import { Play } from 'lucide-react';

interface FilmCardProps {
  film: FilmProject;
  index: number;
  onOpen: (film: FilmProject, mode: 'still' | 'video', initialStillIdx?: number) => void;
  className?: string;
  isLarge?: boolean;
}

// A single laurel branch — mirrored via CSS to form the two halves of the wreath.
function LaurelBranch({ mirrored = false }: { mirrored?: boolean }) {
  const leaves: [number, number, number][] = [
    [8, 52, 30],
    [11.5, 45, 48],
    [7, 39, 18],
    [11, 32, 52],
    [6.5, 26, 15],
    [10.5, 19, 55],
    [6, 13, 12],
    [9.5, 7, 58],
  ];
  return (
    <svg
      viewBox="0 0 20 58"
      className="w-2 h-5 shrink-0"
      style={mirrored ? { transform: 'scaleX(-1)' } : undefined}
      fill="none"
    >
      <path
        d="M10.5 57C10.5 57 3 45 3 33C3 21 10.5 2 10.5 2"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
      {leaves.map(([cx, cy, rot], i) => (
        <ellipse
          key={i}
          cx={cx}
          cy={cy}
          rx="3.8"
          ry="1.7"
          transform={`rotate(${rot} ${cx} ${cy})`}
          fill="currentColor"
        />
      ))}
    </svg>
  );
}

function LaurelBadge({ laurel }: { laurel: Laurel }) {
  return (
    <div className="flex items-center gap-1 bg-black/85 border border-white/25 px-1 py-1 text-white">
      <LaurelBranch />
      <div className="flex flex-col items-center leading-tight px-0.5 min-w-0">
        <span className="text-[7px] font-semibold tracking-wider uppercase whitespace-nowrap">
          {LAUREL_STATUS_LABEL[laurel.status]}
        </span>
        <span className="text-[7px] tracking-wide text-neutral-300 whitespace-nowrap">
          {laurel.label}
        </span>
      </div>
      <LaurelBranch mirrored />
    </div>
  );
}

export default function FilmCard({
  film,
  index,
  onOpen,
  className = '',
  isLarge = false,
}: FilmCardProps) {
  const [currentStillIdx, setCurrentStillIdx] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isTabVisible, setIsTabVisible] = useState(true);
  const stillsCount = film.stills.length;

  // Track tab visibility so the carousel pauses while backgrounded instead of
  // silently queuing state changes that all land at once (looks like a flash
  // of images) when the tab regains focus.
  useEffect(() => {
    const handleVisibilityChange = () => setIsTabVisible(!document.hidden);
    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => document.removeEventListener('visibilitychange', handleVisibilityChange);
  }, []);

  // Auto-cycle through stills if film has multiple stills.
  // Paused while hovered or while the tab is hidden.
  useEffect(() => {
    if (stillsCount <= 1 || isHovered || !isTabVisible) return;

    // Staggered interval (1.6s + offset based on index so they don't flip simultaneously)
    const intervalTime = 1600 + (index % 3) * 300;

    const interval = setInterval(() => {
      setCurrentStillIdx((prev) => (prev + 1) % stillsCount);
    }, intervalTime);

    return () => clearInterval(interval);
  }, [stillsCount, index, isHovered, isTabVisible]);

  const handleNextStill = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (stillsCount > 1) {
      setCurrentStillIdx((prev) => (prev + 1) % stillsCount);
    }
  };

  const handlePrevStill = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (stillsCount > 1) {
      setCurrentStillIdx((prev) => (prev - 1 + stillsCount) % stillsCount);
    }
  };

  return (
    <div
      id={`film-card-${film.id}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => onOpen(film, 'still', currentStillIdx)}
      className={`border border-white/20 bg-neutral-950 flex flex-col group cursor-pointer hover:border-white/70 transition-all duration-300 overflow-hidden ${className}`}
    >
      {/* Top Title Bar */}
      <div className="flex items-center justify-between px-3 py-2 border-b border-white/20 text-xs tracking-wider bg-black/60 shrink-0">
        <div className="flex items-center gap-2 text-white truncate pr-2">
          <span className="font-bold">{film.number}</span>
          <span className="truncate">{film.title}</span>
        </div>

        <div className="flex items-center gap-2 shrink-0 text-neutral-400 text-[10px]">
          {stillsCount > 1 ? (
            <span className="text-white/90 font-medium">
              [{currentStillIdx + 1}/{stillsCount}]
            </span>
          ) : (
            <span className="text-neutral-500">[1/1]</span>
          )}
        </div>
      </div>

      {/* Screen Frame */}
      <div className="relative aspect-video w-full bg-black overflow-hidden flex items-center justify-center">
        {/* Render only this film's stills */}
        {film.stills.map((stillPath, idx) => (
          <div
            key={stillPath}
            className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
              idx === currentStillIdx ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
            }`}
          >
            <Image
              src={withBasePath(stillPath)}
              alt={`${film.title} still ${idx + 1}`}
              fill
              sizes={isLarge ? '(max-width: 1024px) 100vw, 60vw' : '(max-width: 768px) 100vw, 33vw'}
              className="object-cover group-hover:scale-105 transition-transform duration-500"
              referrerPolicy="no-referrer"
              priority={index < 2}
            />
          </div>
        ))}

        {/* Subtle dark tint on idle, fades out on hover */}
        <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors z-20 pointer-events-none" />

        {/* Laurels: award / official selection badges */}
        {film.laurels && film.laurels.length > 0 && (
          <div className="absolute top-2 right-2 z-[25] flex flex-col items-end gap-1 pointer-events-none">
            {film.laurels.map((laurel, idx) => (
              <LaurelBadge key={idx} laurel={laurel} />
            ))}
          </div>
        )}

        {/* Manual Still Switching Arrows (on hover, if multiple stills) */}
        {stillsCount > 1 && (
          <div
            className={`absolute inset-x-2 top-1/2 -translate-y-1/2 flex items-center justify-between z-30 transition-opacity duration-200 ${
              isHovered ? 'opacity-100' : 'opacity-0 pointer-events-none'
            }`}
          >
            <button
              onClick={handlePrevStill}
              aria-label="Previous Still"
              className="bg-black/80 hover:bg-white hover:text-black text-white border border-white/30 w-6 h-6 flex items-center justify-center text-xs transition-colors"
            >
              &lt;
            </button>
            <button
              onClick={handleNextStill}
              aria-label="Next Still"
              className="bg-black/80 hover:bg-white hover:text-black text-white border border-white/30 w-6 h-6 flex items-center justify-center text-xs transition-colors"
            >
              &gt;
            </button>
          </div>
        )}

        {/* Bottom indicators and Action Buttons */}
        <div className="absolute bottom-2.5 inset-x-2.5 z-20 flex items-center justify-between pointer-events-none">
          {stillsCount > 1 ? (
            <div className="flex gap-1 items-center bg-black/80 px-1.5 py-0.5 border border-white/20 pointer-events-auto">
              {film.stills.map((_, dotIdx) => (
                <span
                  key={dotIdx}
                  className={`inline-block w-1.5 h-1.5 rounded-full transition-all ${
                    dotIdx === currentStillIdx ? 'bg-white scale-110' : 'bg-neutral-600'
                  }`}
                />
              ))}
            </div>
          ) : (
            <div />
          )}

          <div className="flex items-center gap-1.5 pointer-events-auto">
            {film.youtubeId && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onOpen(film, 'video');
                }}
                className="bg-black/90 hover:bg-white hover:text-black text-white border border-white/40 px-2 py-0.5 flex items-center gap-1 text-[9px] tracking-wider uppercase transition-colors"
                title="Watch Video"
              >
                <Play className="w-2.5 h-2.5 fill-current" />
                <span>PLAY</span>
              </button>
            )}

            <div className="bg-black/80 border border-white/30 px-2 py-0.5 hidden sm:flex items-center gap-1 text-[9px] tracking-wider uppercase text-neutral-300">
              <span>STILLS</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
