'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Film, GraduationCap } from 'lucide-react';
import { withBasePath } from '@/lib/basePath';

const NAME = 'DAVID YIYANG LIU';
const SCRAMBLE_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ!@#$%^&*';

// Resolves `text` from random characters, left to right, over `durationMs`.
function useScramble(text: string, durationMs: number) {
  const [display, setDisplay] = useState(text);

  useEffect(() => {
    const totalFrames = Math.round(durationMs / 35);
    let frame = 0;

    const interval = setInterval(() => {
      frame++;
      const revealCount = Math.floor((frame / totalFrames) * text.length);
      setDisplay(
        text
          .split('')
          .map((char, i) => {
            if (char === ' ') return ' ';
            if (i < revealCount) return char;
            return SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)];
          })
          .join('')
      );
      if (frame >= totalFrames) {
        setDisplay(text);
        clearInterval(interval);
      }
    }, 35);

    return () => clearInterval(interval);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return display;
}

export default function LandingPage() {
  const scrambledName = useScramble(NAME, 800);
  const [hovered, setHovered] = useState<'filmmaker' | 'researcher' | null>(null);

  return (
    <main className="relative min-h-screen bg-black text-white selection:bg-neutral-800 overflow-hidden flex flex-col">
      {/* Film-grain texture */}
      <div
        className="pointer-events-none fixed inset-0 z-30 opacity-[0.06] mix-blend-overlay"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
        }}
      />

      {/* Header */}
      <div className="relative z-20 text-center pt-8 sm:pt-10 pb-4 px-4">
        <h1 className="text-base sm:text-lg tracking-[0.3em] uppercase font-bold font-mono text-white">
          {scrambledName}
        </h1>
        <p className="text-xs text-neutral-400 tracking-widest mt-2 italic">
          CHOOSE HOW YOU&apos;D LIKE TO EXPLORE
        </p>
      </div>

      {/* Split Panels */}
      <div className="relative z-10 flex-1 flex flex-col sm:flex-row min-h-[65vh] sm:min-h-[70vh]">
        {/* FILMMAKER */}
        <Link
          href="/filmmaker"
          onMouseEnter={() => setHovered('filmmaker')}
          onMouseLeave={() => setHovered(null)}
          className="group relative flex-1 overflow-hidden border-b sm:border-b-0 sm:border-r border-white/20 flex items-center justify-center transition-[flex-grow] duration-500 ease-out"
          style={{ flexGrow: hovered === 'filmmaker' ? 1.6 : hovered === 'researcher' ? 0.55 : 1 }}
        >
          <Image
            src={withBasePath('/david-liu-cinematography-stills/short-film-2024-01.jpg')}
            alt=""
            fill
            priority
            className={`object-cover grayscale transition-all duration-700 ease-out ${
              hovered === 'filmmaker' ? 'opacity-45 scale-105' : 'opacity-20 scale-100'
            }`}
          />
          <div className="absolute inset-0 bg-black/50 group-hover:bg-black/25 transition-colors duration-500" />

          <div className="relative flex flex-col items-center gap-3 text-center px-6">
            <Film className="w-8 h-8 sm:w-10 sm:h-10 text-neutral-300 group-hover:text-white transition-colors duration-500" />
            <div>
              <h2 className="text-sm sm:text-base tracking-[0.25em] uppercase font-bold">
                FILMMAKER
              </h2>
              <p className="text-[11px] sm:text-xs text-neutral-400 group-hover:text-neutral-200 tracking-widest mt-2 transition-colors duration-500">
                DIRECTING, CINEMATOGRAPHY &amp; SELECTED WORK
              </p>
            </div>
          </div>
        </Link>

        {/* RESEARCHER */}
        <Link
          href="/researcher"
          onMouseEnter={() => setHovered('researcher')}
          onMouseLeave={() => setHovered(null)}
          className="group relative flex-1 overflow-hidden bg-neutral-950 flex items-center justify-center transition-[flex-grow] duration-500 ease-out"
          style={{ flexGrow: hovered === 'researcher' ? 1.6 : hovered === 'filmmaker' ? 0.55 : 1 }}
        >
          <div
            className={`absolute inset-0 transition-opacity duration-700 ease-out ${
              hovered === 'researcher' ? 'opacity-100' : 'opacity-40'
            }`}
            style={{
              backgroundImage:
                'radial-gradient(rgba(255,255,255,0.35) 1px, transparent 1px)',
              backgroundSize: '24px 24px',
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/40" />

          <div className="relative flex flex-col items-center gap-3 text-center px-6">
            <GraduationCap className="w-8 h-8 sm:w-10 sm:h-10 text-neutral-300 group-hover:text-white transition-colors duration-500" />
            <div>
              <h2 className="text-sm sm:text-base tracking-[0.25em] uppercase font-bold">
                RESEARCHER
              </h2>
              <p className="text-[11px] sm:text-xs text-neutral-400 group-hover:text-neutral-200 tracking-widest mt-2 transition-colors duration-500">
                PUBLICATIONS, NLP &amp; NARRATIVE THEORY
              </p>
            </div>
          </div>
        </Link>
      </div>

      <footer className="relative z-20 w-full text-center py-6 text-[11px] text-neutral-500 tracking-wider">
        <span>© DAVID YIYANG LIU {new Date().getFullYear()}</span>
      </footer>
    </main>
  );
}
