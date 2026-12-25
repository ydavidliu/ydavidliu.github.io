'use client';

import React from 'react';
import { Publication } from '@/lib/publications-data';
import { BookOpen, ExternalLink, FileText, GraduationCap, Presentation } from 'lucide-react';

interface PublicationCardProps {
  publication: Publication;
}

export const TYPE_META: Record<
  Publication['type'],
  { className: string; icon: typeof FileText }
> = {
  Preprint: {
    className:
      'border-amber-300/45 bg-[radial-gradient(circle_at_top,_rgba(251,191,36,0.25),rgba(251,191,36,0.08)_35%,rgba(9,9,11,0.78)_100%)] text-amber-100 shadow-[0_0_18px_rgba(251,191,36,0.12)]',
    icon: FileText,
  },
  Journal: {
    className:
      'border-emerald-300/45 bg-[radial-gradient(circle_at_top,_rgba(52,211,153,0.28),rgba(52,211,153,0.08)_35%,rgba(9,9,11,0.78)_100%)] text-emerald-100 shadow-[0_0_18px_rgba(52,211,153,0.12)]',
    icon: GraduationCap,
  },
  Conference: {
    className:
      'border-sky-300/45 bg-[radial-gradient(circle_at_top,_rgba(96,165,250,0.28),rgba(96,165,250,0.08)_35%,rgba(9,9,11,0.78)_100%)] text-sky-100 shadow-[0_0_18px_rgba(96,165,250,0.12)]',
    icon: Presentation,
  },
  'Book Chapter': {
    className:
      'border-violet-300/45 bg-[radial-gradient(circle_at_top,_rgba(167,139,250,0.30),rgba(167,139,250,0.10)_35%,rgba(9,9,11,0.78)_100%)] text-violet-100 shadow-[0_0_18px_rgba(167,139,250,0.12)]',
    icon: BookOpen,
  },
};

export function PublicationTypeBadge({ type }: { type: Publication['type'] }) {
  const { className, icon: Icon } = TYPE_META[type];

  return (
    <span
      className={`shrink-0 inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[8.5px] sm:text-[9px] uppercase tracking-[0.18em] whitespace-nowrap font-medium ${className}`}
    >
      <Icon className="h-3 w-3 drop-shadow-[0_0_8px_rgba(255,255,255,0.35)]" aria-hidden="true" />
      {type}
    </span>
  );
}

export default function PublicationCard({ publication }: PublicationCardProps) {
  const { className, icon: Icon } = TYPE_META[publication.type];
  return (
    <div
      id={`publication-card-${publication.id}`}
      className="border border-white/20 bg-neutral-950 p-4 sm:p-5 flex flex-col gap-3 hover:border-white/50 transition-colors duration-300"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-3 min-w-0">
          <span className="text-neutral-500 font-bold shrink-0">{publication.number}</span>
          <h3 className="text-sm sm:text-base text-white font-medium leading-snug">
            {publication.title}
          </h3>
        </div>
        <PublicationTypeBadge type={publication.type} />
      </div>

      <p className="text-xs text-neutral-400 pl-0 sm:pl-7">{publication.authors}</p>

      <p className="text-[11px] sm:text-xs text-neutral-300 pl-0 sm:pl-7 italic">
        {publication.venue}
        <span className="text-neutral-600 not-italic"> · </span>
        {publication.year}
      </p>

      {publication.abstract && (
        <p className="text-xs text-neutral-400 leading-relaxed pl-0 sm:pl-7 pt-1 border-t border-white/10">
          {publication.abstract}
        </p>
      )}

      {publication.link && (
        <div className="flex items-center justify-end gap-3 pl-0 sm:pl-7 pt-1 text-[11px]">
          <a
            href={publication.link}
            target="_blank"
            rel="noreferrer"
            className="text-neutral-300 hover:text-white border border-white/20 px-2 py-1 flex items-center gap-1.5 uppercase tracking-wider transition-colors hover:bg-white hover:text-black"
          >
            <span>VIEW PAPER</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      )}
    </div>
  );
}
