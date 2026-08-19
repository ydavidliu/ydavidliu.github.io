import Link from 'next/link';
import { Film, GraduationCap } from 'lucide-react';

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-black text-white selection:bg-neutral-800 flex flex-col p-4 sm:p-6 md:p-8 lg:p-10">
      <div className="flex-1 flex flex-col items-center justify-center gap-10 sm:gap-14">
        <div className="text-center">
          <h1 className="text-base sm:text-lg tracking-[0.3em] uppercase font-bold text-white">
            DAVID YIYANG LIU
          </h1>
          <p className="text-xs text-neutral-400 tracking-widest mt-2 italic">
            CHOOSE HOW YOU&apos;D LIKE TO EXPLORE
          </p>
        </div>

        <div className="w-full max-w-3xl grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
          <Link
            href="/filmmaker"
            className="group border border-white/20 bg-neutral-950 p-8 sm:p-12 flex flex-col items-center gap-4 text-center hover:bg-white hover:text-black transition-colors"
          >
            <Film className="w-8 h-8 sm:w-10 sm:h-10 text-neutral-400 group-hover:text-black transition-colors" />
            <div>
              <h2 className="text-sm sm:text-base tracking-[0.25em] uppercase font-bold">
                FILMMAKER
              </h2>
              <p className="text-[11px] sm:text-xs text-neutral-400 group-hover:text-neutral-700 tracking-widest mt-2 transition-colors">
                DIRECTING, CINEMATOGRAPHY &amp; SELECTED WORK
              </p>
            </div>
          </Link>

          <Link
            href="/researcher"
            className="group border border-white/20 bg-neutral-950 p-8 sm:p-12 flex flex-col items-center gap-4 text-center hover:bg-white hover:text-black transition-colors"
          >
            <GraduationCap className="w-8 h-8 sm:w-10 sm:h-10 text-neutral-400 group-hover:text-black transition-colors" />
            <div>
              <h2 className="text-sm sm:text-base tracking-[0.25em] uppercase font-bold">
                RESEARCHER
              </h2>
              <p className="text-[11px] sm:text-xs text-neutral-400 group-hover:text-neutral-700 tracking-widest mt-2 transition-colors">
                PUBLICATIONS, NLP &amp; NARRATIVE THEORY
              </p>
            </div>
          </Link>
        </div>
      </div>

      <footer className="w-full text-center pt-6 text-[11px] text-neutral-500 tracking-wider">
        <span>© DAVID YIYANG LIU {new Date().getFullYear()}</span>
      </footer>
    </main>
  );
}
