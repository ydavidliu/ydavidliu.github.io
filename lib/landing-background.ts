export type LoadHint = 'good' | 'ok' | 'heavy' | 'too-heavy';

export type BackgroundClip = {
  file: string;
  durationSec: number;
  width: number;
  height: number;
  sizeMb: number;
  load: LoadHint;
  note: string;
};

/**
 * Flip this while testing, or use the on-page Prev/Next control.
 * Files live in /public/background.
 */
export const LANDING_BG_START_FILE = '332993.mp4';

/**
 * Dev-only tester UI (Prev/Next picker + arrow-key switching). Keep this false in production —
 * flip it true locally to compare clips, then flip it back before committing.
 */
export const SHOW_LANDING_BG_PICKER = false;

function mb(bytes: number) {
  return Math.round((bytes / (1024 * 1024)) * 10) / 10;
}

function loadFor(sizeMb: number, height: number, ext: string): { load: LoadHint; note: string } {
  const notes: string[] = [];
  if (height >= 2160) notes.push('4K decode is heavy even when the file is small');
  if (ext === 'mov') notes.push('.mov is less reliable in Chrome than .mp4');
  if (sizeMb <= 6) {
    return { load: 'good', note: notes.join('. ') || 'Light enough for a looping hero' };
  }
  if (sizeMb <= 12) {
    return { load: 'ok', note: notes.join('. ') || 'Fine on desktop; may stall on slow mobile' };
  }
  if (sizeMb <= 25) {
    return { load: 'heavy', note: notes.join('. ') || 'Will delay first paint; compress or shorten' };
  }
  return { load: 'too-heavy', note: notes.join('. ') || 'Skip unless you re-encode much smaller' };
}

const RAW: Array<{ file: string; durationSec: number; width: number; height: number; bytes: number }> = [
  { file: '332993.mp4', durationSec: 17.2, width: 1920, height: 1080, bytes: 7696481 },
];

export const LANDING_BG_CLIPS: BackgroundClip[] = RAW.map((clip) => {
  const sizeMb = mb(clip.bytes);
  const ext = clip.file.split('.').pop() ?? 'mp4';
  const { load, note } = loadFor(sizeMb, clip.height, ext);
  return {
    file: clip.file,
    durationSec: clip.durationSec,
    width: clip.width,
    height: clip.height,
    sizeMb,
    load,
    note,
  };
});

export const LANDING_BG_START_INDEX = Math.max(
  0,
  LANDING_BG_CLIPS.findIndex((clip) => clip.file === LANDING_BG_START_FILE),
);
