'use client';

import { memo, useCallback, useEffect, useRef, useState, useSyncExternalStore, type MutableRefObject, type ReactNode } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { withBasePath } from '@/lib/basePath';
import {
  LANDING_BG_CLIPS,
  LANDING_BG_START_INDEX,
  SHOW_LANDING_BG_PICKER,
  type BackgroundClip,
} from '@/lib/landing-background';
import {
  LANDING_COLUMNS,
  TYPEWRITER_BEATS,
  type ColumnSkin,
  type LandingCard,
  type ScriptBeat,
  type ScriptBeatKind,
} from '@/lib/landing-wall';

const NAME = 'DAVID YIYANG LIU';
const SCRAMBLE_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ!@#$%^&*';
const PORTAL_CYCLE: Array<{ focus: 'filmmaker' | 'researcher' | null; ms: number }> = [
  { focus: null, ms: 5000 },
  { focus: 'researcher', ms: 1000 },
  { focus: 'filmmaker', ms: 1000 },
];
const BACKGROUND_POSTER = '/david-liu-cinematography-stills/always-have-you-01.jpg';
const BG_STORAGE_KEY = 'landing-bg-clip';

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

type StreamLine = { id: number; kind: ScriptBeatKind; text: string };

function useTypewriterStream(beats: ScriptBeat[], reducedMotion: boolean) {
  const [completed, setCompleted] = useState<StreamLine[]>(() =>
    reducedMotion && beats[0] ? [{ id: 0, kind: beats[0].kind, text: beats[0].text }] : []
  );
  const [current, setCurrent] = useState('');
  const [currentKind, setCurrentKind] = useState<ScriptBeatKind>(() => beats[0]?.kind ?? 'action');

  useEffect(() => {
    if (beats.length === 0) return;

    if (reducedMotion) {
      let index = 0;
      const id = window.setInterval(() => {
        index = (index + 1) % beats.length;
        setCompleted((prev) =>
          [...prev, { id: index, kind: beats[index].kind, text: beats[index].text }].slice(-6)
        );
      }, 2400);
      return () => window.clearInterval(id);
    }

    let beatIndex = 0;
    let charIndex = 0;
    let nextId = 0;
    let timeoutId = 0;

    const tick = () => {
      const beat = beats[beatIndex];
      charIndex += 1;
      setCurrent(beat.text.slice(0, charIndex));
      setCurrentKind(beat.kind);

      if (charIndex >= beat.text.length) {
        const finished = beat;
        const finishedId = nextId;
        nextId += 1;
        const hold = finished.kind === 'dialogue' || finished.kind === 'action' ? 230 : 130;
        timeoutId = window.setTimeout(() => {
          setCompleted((prev) =>
            [...prev, { id: finishedId, kind: finished.kind, text: finished.text }].slice(-7)
          );
          charIndex = 0;
          beatIndex = (beatIndex + 1) % beats.length;
          setCurrentKind(beats[beatIndex].kind);
          setCurrent('');
          timeoutId = window.setTimeout(tick, 55);
        }, hold);
        return;
      }

      // ~230 wpm (5 chars/word) — just above the fastest recorded sustained human typing speed.
      timeoutId = window.setTimeout(tick, 43);
    };

    timeoutId = window.setTimeout(tick, 140);
    return () => window.clearTimeout(timeoutId);
  }, [beats, reducedMotion]);

  return { completed, current, currentKind };
}

function usePrefersReducedMotion() {
  return useSyncExternalStore(
    (callback) => {
      const media = window.matchMedia('(prefers-reduced-motion: reduce)');
      media.addEventListener('change', callback);
      return () => media.removeEventListener('change', callback);
    },
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    () => false,
  );
}

type WallEntry = { card: LandingCard; key: string; showCaption: boolean };

/** Stills are grouped consecutively by film, so only the first still of each run needs a caption. */
function withCaptionFlags(entries: { card: LandingCard; key: string }[]): WallEntry[] {
  return entries.map(({ card, key }, i) => {
    const prev = entries[i - 1]?.card;
    const showCaption =
      card.kind !== 'still' || i === 0 || prev?.kind !== 'still' || prev.title !== card.title;
    return { card, key, showCaption };
  });
}

function tileCards(cards: LandingCard[], copies: number): WallEntry[] {
  const flat = Array.from({ length: copies }, (_, copy) =>
    cards.map((card) => ({ card, key: `${card.id}-${copy}` })),
  ).flat();
  return withCaptionFlags(flat);
}

/**
 * The infinite-scroll marquee (see .landing-track-up/-down in globals.css) stacks two identical
 * copies of this tiled list and translates by -50%; it only loops without a visible gap once one
 * copy is taller than the viewport. Deriving the copy count from each column's own card count
 * (rather than a flat constant) keeps a short column — e.g. one with only 4 cards — from getting
 * under-tiled just because it shares a skin with a longer column.
 */
const TILE_TARGET_CARDS: Record<ColumnSkin, number> = { reel: 32, terminal: 18 };

function tileCopiesFor(skin: ColumnSkin, cardCount: number) {
  if (cardCount === 0) return 1;
  return Math.max(3, Math.ceil(TILE_TARGET_CARDS[skin] / cardCount));
}

function MarkdownWindow({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  return (
    <Link href={href} className="landing-md-window">
      <span className="landing-md-bar">
        <span className="flex gap-1" aria-hidden>
          <span className="landing-ide-dot bg-[#ff5f57]" />
          <span className="landing-ide-dot bg-[#febc2e]" />
          <span className="landing-ide-dot bg-[#28c840]" />
        </span>
      </span>
      <span className="landing-md-body">{children}</span>
    </Link>
  );
}

function MdH({ children }: { children: ReactNode }) {
  return <span className="landing-md-h">{children}</span>;
}

function MdP({ children }: { children: ReactNode }) {
  return <span className="landing-md-p">{children}</span>;
}

function MdLi({ children }: { children: ReactNode }) {
  return <span className="landing-md-li">{children}</span>;
}

function columnVisibilityClass(visibility: 'always' | 'md' | 'lg') {
  if (visibility === 'md') return 'hidden md:block';
  if (visibility === 'lg') return 'hidden lg:block';
  return 'block';
}

const TerminalCard = memo(function TerminalCard({ card }: { card: LandingCard }) {
  if (card.kind === 'publication') {
    return (
      <MarkdownWindow href={card.href}>
        <MdH>{card.title}</MdH>
        <MdP>{card.authors}</MdP>
        <MdLi>
          {card.type} · {card.year} · {card.theme}
        </MdLi>
        <MdP>{card.venue}</MdP>
        {card.abstract ? <MdP>{card.abstract}</MdP> : null}
      </MarkdownWindow>
    );
  }

  if (card.kind === 'thesis') {
    return (
      <MarkdownWindow href={card.href}>
        <MdH>{card.title}</MdH>
        <MdLi>MPhil thesis · UNSW NLP</MdLi>
        <MdP>{card.description}</MdP>
        <MdP>Supervisors</MdP>
        {card.supervisors.map((name) => (
          <MdLi key={name}>{name}</MdLi>
        ))}
      </MarkdownWindow>
    );
  }

  if (card.kind === 'ongoing') {
    return (
      <MarkdownWindow href={card.href}>
        <MdH>{card.title}</MdH>
        <MdLi>In progress · open-weight LLMs</MdLi>
        <MdP>{card.description}</MdP>
      </MarkdownWindow>
    );
  }

  if (card.kind === 'recognition') {
    return (
      <MarkdownWindow href={card.href}>
        <MdH>{card.title}</MdH>
        <MdP>{card.intro}</MdP>
        {card.items.map((item) => (
          <MdLi key={item.title}>
            {item.title} — {item.org}, {item.year}
          </MdLi>
        ))}
      </MarkdownWindow>
    );
  }

  if (card.kind === 'roles') {
    return (
      <MarkdownWindow href={card.href}>
        <MdH>{card.title}</MdH>
        <MdP>{card.intro}</MdP>
        {card.items.map((item) => (
          <span key={item.title} className="landing-md-block">
            <MdP>
              {item.title} · {item.org} · {item.year}
            </MdP>
            <MdP>{item.description}</MdP>
            {item.bullets?.map((bullet) => (
              <MdLi key={bullet}>{bullet}</MdLi>
            ))}
          </span>
        ))}
      </MarkdownWindow>
    );
  }

  if (card.kind === 'bio') {
    return (
      <MarkdownWindow href={card.href}>
        <MdH>{card.title}</MdH>
        {card.paragraphs.map((paragraph) => (
          <MdP key={paragraph.slice(0, 24)}>{paragraph}</MdP>
        ))}
      </MarkdownWindow>
    );
  }

  if (card.kind === 'quote') {
    return (
      <MarkdownWindow href={card.href}>
        <MdH>{card.label}</MdH>
        <MdP>{card.text}</MdP>
      </MarkdownWindow>
    );
  }

  return null;
});

const WallCard = memo(function WallCard({
  card,
  skin,
  priority,
  showCaption = true,
}: {
  card: LandingCard;
  skin: ColumnSkin;
  priority?: boolean;
  showCaption?: boolean;
}) {
  if (skin === 'terminal') {
    return <TerminalCard card={card} />;
  }

  if (card.kind !== 'still') return null;

  return (
    <Link
      href={card.href}
      className="relative block overflow-hidden landing-reel-frame"
      aria-label={`${card.title} — ${card.meta}`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element -- native <img> keeps each still's real aspect ratio; next/image fill would force a crop */}
      <img
        src={withBasePath(card.src)}
        alt=""
        width={card.width}
        height={card.height}
        loading={priority ? 'eager' : 'lazy'}
        className="landing-reel-photo landing-still-img block w-full h-auto"
      />
      {showCaption && (
        <span className="landing-reel-caption">
          <span className="text-[10px] font-bold tracking-[0.16em] text-white">{card.title}</span>
          <span className="mt-0.5 text-[9px] tracking-wider text-neutral-400">{card.meta}</span>
        </span>
      )}
    </Link>
  );
});

const FILM_FRAME_START = 19;
const FILM_FRAME_HEIGHT = 128;
/** Rendered before the real photo stack has been measured, so the rail isn't empty on first paint. */
const FILM_FRAME_COUNT_FALLBACK = 40;

const FilmRail = memo(function FilmRail({ edge, frameCount }: { edge: 'stock' | 'key'; frameCount: number }) {
  const frames = Array.from({ length: frameCount }, (_, i) => FILM_FRAME_START + i);
  return (
    <div className={`landing-reel-rail landing-reel-rail--${edge}`} aria-hidden>
      {frames.map((n) => (
        <div key={n} className="landing-reel-pitch">
          {edge === 'stock' ? (
            <>
              <span className="landing-reel-print landing-reel-print-stock">COLOR 160</span>
              <span className="landing-reel-print landing-reel-print-num">{n}</span>
            </>
          ) : (
            <>
              <span className="landing-reel-print landing-reel-print-key">
                {n - 1}A →
              </span>
              <span className="landing-reel-barcode" />
              <span className="landing-reel-print landing-reel-print-num">{n}</span>
              <span className="landing-reel-barcode landing-reel-barcode-b" />
            </>
          )}
        </div>
      ))}
    </div>
  );
});

function ColumnChrome({
  skin,
  dimmed,
  children,
  frameCount,
  stockRef,
}: {
  skin: ColumnSkin;
  dimmed?: boolean;
  children: ReactNode;
  frameCount?: number;
  stockRef?: (node: HTMLDivElement | null) => void;
}) {
  if (skin === 'reel') {
    return (
      <div className={`landing-reel flex${dimmed ? ' is-dimmed' : ''}`}>
        <div className="landing-reel-veil" aria-hidden />
        <FilmRail edge="stock" frameCount={frameCount ?? FILM_FRAME_COUNT_FALLBACK} />
        <div ref={stockRef} className="landing-reel-stock min-w-0 flex-1">
          {children}
        </div>
        <FilmRail edge="key" frameCount={frameCount ?? FILM_FRAME_COUNT_FALLBACK} />
      </div>
    );
  }

  if (skin === 'terminal') {
    return (
      <div className={`landing-terminal flex${dimmed ? ' is-dimmed' : ''}`}>
        <div className="min-w-0 flex-1 px-1 py-2">{children}</div>
      </div>
    );
  }

  return <>{children}</>;
}

function scriptClass(kind: ScriptBeatKind, live: boolean) {
  const tone = live ? 'text-neutral-100' : 'text-neutral-500';
  const size = 'text-[10px] leading-snug sm:text-[11px]';
  if (kind === 'scene') return `${size} ${tone} landing-script-scene`;
  if (kind === 'character') return `${size} ${tone} landing-script-character`;
  if (kind === 'dialogue') return `${size} ${tone} landing-script-dialogue`;
  if (kind === 'transition') return `${size} ${tone} landing-script-transition`;
  return `${size} ${tone} landing-script-action`;
}

function PortalLink({
  href,
  realm,
  label,
  description,
  active,
  dimmed,
  onHover,
}: {
  href: string;
  realm: 'filmmaker' | 'researcher';
  label: string;
  description: string;
  active: boolean;
  dimmed: boolean;
  onHover: (value: 'filmmaker' | 'researcher' | null) => void;
}) {
  return (
    <Link
      href={href}
      onMouseEnter={() => onHover(realm)}
      onMouseLeave={() => onHover(null)}
      onFocus={() => onHover(realm)}
      onBlur={() => onHover(null)}
      aria-label={description}
      className={`landing-portal ${active ? 'is-active' : ''} ${dimmed ? 'is-dimmed' : ''}`}
    >
      {label}
    </Link>
  );
}

function FilmPlate({
  clip,
  reducedMotion,
}: {
  clip: BackgroundClip;
  reducedMotion: boolean;
}) {
  const src = withBasePath(`/background/${clip.file}`);

  return (
    <div className={`landing-plate${reducedMotion ? ' is-static' : ''}`} aria-hidden>
      <div className="absolute inset-0">
        <Image
          src={withBasePath(BACKGROUND_POSTER)}
          alt=""
          fill
          priority
          sizes="100vw"
          className="landing-plate-poster object-cover"
        />
      </div>
      {!reducedMotion && (
        <video
          key={clip.file}
          className="landing-plate-video"
          src={src}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
        />
      )}
      <div className="landing-plate-grade" />
      <div className="landing-plate-gate" />
      <div className="landing-plate-flicker" />
    </div>
  );
}

function loadLabel(load: BackgroundClip['load']) {
  if (load === 'good') return 'GOOD';
  if (load === 'ok') return 'OK';
  if (load === 'heavy') return 'HEAVY';
  return 'TOO HEAVY';
}

function BackgroundPicker({
  clip,
  index,
  onStep,
}: {
  clip: BackgroundClip;
  index: number;
  onStep: (delta: number) => void;
}) {
  return (
    <div className="landing-bg-picker pointer-events-auto">
      <div className="landing-bg-picker-row">
        <button type="button" onClick={() => onStep(-1)} aria-label="Previous background">
          Prev
        </button>
        <p className="text-[10px] tracking-[0.22em] text-neutral-400">
          {index + 1} / {LANDING_BG_CLIPS.length}
        </p>
        <button type="button" onClick={() => onStep(1)} aria-label="Next background">
          Next
        </button>
      </div>
      <p className="mt-2 truncate text-[11px] tracking-wider text-white">{clip.file}</p>
      <p className="mt-1 text-[10px] tracking-wider text-neutral-400">
        {clip.sizeMb} MB · {clip.durationSec}s · {clip.width}×{clip.height} · {loadLabel(clip.load)}
      </p>
      <p className="mt-1 text-[10px] leading-snug text-neutral-500">{clip.note}</p>
      <p className="mt-2 text-[9px] tracking-[0.18em] text-neutral-600">← → OR LANDING_BG_START_FILE</p>
    </div>
  );
}

/**
 * Memoized so the typewriter's per-character re-renders (every ~40ms) don't also reconcile this
 * subtree — it's by far the heaviest part of the page (hundreds of decorative reel-rail frames
 * across four rail instances), and re-rendering it on every keystroke was throttling the
 * typewriter down to a fraction of its configured speed.
 */
const LandingWall = memo(function LandingWall({
  reducedMotion,
  hovered,
  reelFrameCounts,
  reelStockNodes,
  pinRealm,
}: {
  reducedMotion: boolean;
  hovered: 'filmmaker' | 'researcher' | null;
  reelFrameCounts: Record<string, number>;
  reelStockNodes: MutableRefObject<Record<string, HTMLDivElement | null>>;
  pinRealm: (value: 'filmmaker' | 'researcher' | null) => void;
}) {
  return (
    <div
      className="landing-wall pointer-events-auto absolute inset-0 z-[1] overflow-hidden"
      style={{
        maskImage:
          'linear-gradient(to bottom, transparent 0%, black 8%, black 92%, transparent 100%)',
        WebkitMaskImage:
          'linear-gradient(to bottom, transparent 0%, black 8%, black 92%, transparent 100%)',
      }}
    >
      <div className="flex h-full justify-center gap-3 px-3 pt-4 sm:gap-4 sm:px-8 lg:px-14">
        {LANDING_COLUMNS.map((column, columnIndex) => {
          const sourceCards = reducedMotion ? column.cards.slice(0, 8) : column.cards;
          const looped = reducedMotion
            ? withCaptionFlags(sourceCards.map((card) => ({ card, key: card.id })))
            : tileCards(sourceCards, tileCopiesFor(column.skin, sourceCards.length));
          const stackClass =
            column.skin === 'reel'
              ? 'flex flex-col gap-[2px] py-1'
              : 'landing-ide-stream';
          const dimmed =
            (column.skin === 'reel' && hovered === 'researcher') ||
            (column.skin === 'terminal' && hovered === 'filmmaker');
          const frameCount = reelFrameCounts[column.id];
          const setStockNode = (node: HTMLDivElement | null) => {
            reelStockNodes.current[column.id] = node;
          };
          return (
            <div
              key={column.id}
              className={`landing-col relative h-full min-w-0 flex-1 basis-0 overflow-hidden ${columnVisibilityClass(column.visibility)}`}
              onMouseEnter={() => pinRealm(column.skin === 'reel' ? 'filmmaker' : 'researcher')}
              onMouseLeave={() => pinRealm(null)}
            >
              {reducedMotion ? (
                <ColumnChrome skin={column.skin} dimmed={dimmed} frameCount={frameCount} stockRef={setStockNode}>
                  <div className={stackClass}>
                    {looped.map(({ card, key, showCaption }) => (
                      <WallCard key={key} card={card} skin={column.skin} showCaption={showCaption} />
                    ))}
                  </div>
                </ColumnChrome>
              ) : (
                <div
                  className={column.direction === 'up' ? 'landing-track-up' : 'landing-track-down'}
                  style={{ ['--wall-duration' as string]: `${column.duration}s` }}
                >
                  <ColumnChrome skin={column.skin} dimmed={dimmed} frameCount={frameCount} stockRef={setStockNode}>
                    <div className={stackClass}>
                      {looped.map(({ card, key, showCaption }, cardIndex) => (
                        <WallCard
                          key={key}
                          card={card}
                          skin={column.skin}
                          priority={columnIndex === 0 && cardIndex < 2}
                          showCaption={showCaption}
                        />
                      ))}
                    </div>
                  </ColumnChrome>
                  <ColumnChrome skin={column.skin} dimmed={dimmed} frameCount={frameCount}>
                    <div className={stackClass} aria-hidden>
                      {looped.map(({ card, key, showCaption }) => (
                        <WallCard key={`${key}-dup`} card={card} skin={column.skin} showCaption={showCaption} />
                      ))}
                    </div>
                  </ColumnChrome>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
});

export default function LandingPage() {
  const scrambledName = useScramble(NAME, 800);
  const reducedMotion = usePrefersReducedMotion();
  const { completed, current, currentKind } = useTypewriterStream(TYPEWRITER_BEATS, reducedMotion);
  const [autoFocus, setAutoFocus] = useState<'filmmaker' | 'researcher' | null>(null);
  const [pinned, setPinned] = useState<'filmmaker' | 'researcher' | null>(null);
  const [bgIndex, setBgIndex] = useState<number>(() => {
    if (typeof window === 'undefined') return LANDING_BG_START_INDEX;

    const stored = window.localStorage.getItem(BG_STORAGE_KEY);
    if (!stored) return LANDING_BG_START_INDEX;

    const found = LANDING_BG_CLIPS.findIndex((clip) => clip.file === stored);
    return found >= 0 ? found : LANDING_BG_START_INDEX;
  });
  const hoverLeaveTimer = useRef(0);
  const hovered = pinned ?? autoFocus;
  const portalsVisible = hovered !== null;
  const bgClip = LANDING_BG_CLIPS[bgIndex] ?? LANDING_BG_CLIPS[LANDING_BG_START_INDEX] ?? LANDING_BG_CLIPS[0];
  const [reelFrameCounts, setReelFrameCounts] = useState<Record<string, number>>({});
  const reelStockNodes = useRef<Record<string, HTMLDivElement | null>>({});

  if (!bgClip) {
    throw new Error('No landing background clips found in /public/background');
  }

  /**
   * Each film-reel rail is a stack of real DOM frames printed with sprocket numbers, not a
   * repeating background, so it has to be re-sized to actually cover the photo stack scrolling
   * beside it — otherwise the print runs out partway down and the rest of the reel goes blank.
   * Measure the real content height (which varies with viewport width and card count) and size
   * the rail to match, instead of guessing a fixed frame count.
   */
  useEffect(() => {
    const reelColumns = LANDING_COLUMNS.filter((column) => column.skin === 'reel');
    if (reelColumns.length === 0) return;

    const measure = () => {
      setReelFrameCounts((prev) => {
        let changed = false;
        const next = { ...prev };
        for (const column of reelColumns) {
          const node = reelStockNodes.current[column.id];
          const height = node?.getBoundingClientRect().height ?? 0;
          if (height <= 0) continue;
          const needed = Math.ceil(height / FILM_FRAME_HEIGHT) + 2;
          if (next[column.id] !== needed) {
            next[column.id] = needed;
            changed = true;
          }
        }
        return changed ? next : prev;
      });
    };

    measure();
    const observer = new ResizeObserver(measure);
    for (const column of reelColumns) {
      const node = reelStockNodes.current[column.id];
      if (node) observer.observe(node);
    }
    window.addEventListener('resize', measure);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, []);

  const pinRealm = useCallback((value: 'filmmaker' | 'researcher' | null) => {
    window.clearTimeout(hoverLeaveTimer.current);
    if (value === null) {
      hoverLeaveTimer.current = window.setTimeout(() => setPinned(null), 140);
      return;
    }
    setPinned(value);
  }, []);

  useEffect(() => {
    return () => window.clearTimeout(hoverLeaveTimer.current);
  }, []);

  const stepBackground = (delta: number) => {
    setBgIndex((current) => {
      const next = (current + delta + LANDING_BG_CLIPS.length) % LANDING_BG_CLIPS.length;
      window.localStorage.setItem(BG_STORAGE_KEY, LANDING_BG_CLIPS[next].file);
      return next;
    });
  };

  useEffect(() => {
    if (!SHOW_LANDING_BG_PICKER) return undefined;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        stepBackground(-1);
      }
      if (event.key === 'ArrowRight') {
        event.preventDefault();
        stepBackground(1);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    if (reducedMotion) return undefined;
    let step = 0;
    let timeoutId = 0;
    const tick = () => {
      const beat = PORTAL_CYCLE[step];
      if (!beat) return;
      setAutoFocus(beat.focus);
      timeoutId = window.setTimeout(() => {
        step = (step + 1) % PORTAL_CYCLE.length;
        tick();
      }, beat.ms);
    };
    tick();
    return () => window.clearTimeout(timeoutId);
  }, [reducedMotion]);

  return (
    <main className="relative min-h-screen overflow-hidden bg-black text-white selection:bg-neutral-800">
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <FilmPlate clip={bgClip} reducedMotion={reducedMotion} />
      </div>
      <div
        className="pointer-events-none fixed inset-0 z-30 landing-grain mix-blend-overlay"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
        }}
      />

      <LandingWall
        reducedMotion={reducedMotion}
        hovered={hovered}
        reelFrameCounts={reelFrameCounts}
        reelStockNodes={reelStockNodes}
        pinRealm={pinRealm}
      />

      <div className="pointer-events-none absolute inset-0 z-10 bg-[radial-gradient(ellipse_at_center,_transparent_40%,_rgba(0,0,0,0.12)_78%,_rgba(0,0,0,0.32)_100%)]" />

      <div className="pointer-events-none relative z-20 flex min-h-screen flex-col">
        <header className="pointer-events-none px-4 pt-7 sm:px-8 sm:pt-10">
          <div
            className="pointer-events-auto mx-auto w-fit"
            onMouseEnter={() => window.clearTimeout(hoverLeaveTimer.current)}
            onMouseLeave={() => pinRealm(null)}
          >
            <h1
              className={`landing-name text-center text-sm font-bold uppercase tracking-[0.3em] sm:text-lg ${portalsVisible ? 'is-highlighted' : ''}`}
            >
              {scrambledName}
            </h1>
            <p className={`landing-portals ${portalsVisible ? 'is-visible' : ''}`}>
              <span aria-hidden>(</span>
              <PortalLink
                href="/researcher"
                realm="researcher"
                label="researcher"
                description="Researcher — publications, NLP & narrative theory"
                active={hovered === 'researcher'}
                dimmed={hovered !== null && hovered !== 'researcher'}
                onHover={pinRealm}
              />
              <span aria-hidden>/</span>
              <PortalLink
                href="/filmmaker"
                realm="filmmaker"
                label="filmmaker"
                description="Filmmaker — directing, cinematography & selected work"
                active={hovered === 'filmmaker'}
                dimmed={hovered !== null && hovered !== 'filmmaker'}
                onHover={pinRealm}
              />
              <span aria-hidden>)</span>
            </p>
          </div>
          <div
            className="pointer-events-none mx-auto mt-4 h-[8.5rem] max-w-md overflow-hidden text-left sm:h-[10.5rem] sm:max-w-lg"
            aria-live="polite"
          >
            <div className="flex h-full flex-col justify-end gap-1.5">
              {completed.map((line, index) => (
                <p
                  key={line.id}
                  className={`landing-type-line ${scriptClass(line.kind, false)}`}
                  style={{ opacity: (index + 2) / (completed.length + 2) }}
                >
                  {line.text}
                </p>
              ))}
              <p className={scriptClass(currentKind, true)}>
                <span>{current}</span>
                <span className="landing-caret" aria-hidden>
                  |
                </span>
              </p>
            </div>
          </div>
        </header>

        <div className="flex-1" />

        <footer className="pointer-events-auto pb-5 text-center text-[11px] tracking-wider text-neutral-500">
          <span>© DAVID YIYANG LIU {new Date().getFullYear()}</span>
        </footer>
      </div>

      {SHOW_LANDING_BG_PICKER && (
        <BackgroundPicker clip={bgClip} index={bgIndex} onStep={stepBackground} />
      )}
    </main>
  );
}
