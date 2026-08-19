'use client';

import React from 'react';
import { Publication } from '@/lib/publications-data';
import { ExternalLink } from 'lucide-react';

interface PublicationCardProps {
  publication: Publication;
}

const TYPE_LABEL_CLASS: Record<Publication['type'], string> = {
  Preprint: 'text-amber-300 border-amber-300/30',
  Conference: 'text-sky-300 border-sky-300/30',
  'Book Chapter': 'text-violet-300 border-violet-300/30',
};

export default function PublicationCard({ publication }: PublicationCardProps) {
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
        <span
          className={`shrink-0 text-[9px] uppercase tracking-wider border px-2 py-0.5 whitespace-nowrap ${TYPE_LABEL_CLASS[publication.type]}`}
        >
          {publication.type}
        </span>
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
