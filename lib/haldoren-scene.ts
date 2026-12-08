export const CF =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/';

export const HX = (u: string): string =>
  'https://images.higgs.ai/?default=1&output=webp&url=' +
  encodeURIComponent(u) +
  '&w=2048&q=85';

export const ASSETS = {
  plate: '/assets/hero-bg.jpeg',
  casePlate: HX(
    CF + 'hf_20261111_001031_4a7c3fd9-2168-4219-9736-096a17bbb0e2.png',
  ),
  cut: '/assets/hero-bg.jpeg',
  badge:
    'https://images.higgs.ai/?default=1&output=webp&url=' +
    encodeURIComponent(
      CF + 'hf_20261111_001143_65c037e6-0768-4b12-9f17-17be132ce16b.png',
    ) +
    '&w=1200&q=85',
} as const;

export const R2 = 'https://pub-86dc5b5484314368ac5436a674b0d919.r2.dev/aaaf/';

export interface CaseItem {
  image: string;
  title: string;
  rows: [string, string];
  key: string;
  text: string;
}

export const PROFILE = {
  fullName: 'C1BENK',
  nickname: 'C1BENK',
  handle: '@C1BENK.DEV',
  email: 'benkkporever@gmail.com',
  scriptLabel: 'software-development',
  cardHeadingTop: 'ENGINEER',
  cardHeadingBottom: 'CARD',
  cardRole: 'SOFTWARE DEVELOPMENT',
  focus: 'SOFTWARE DEV',
} as const;

export const CASES: readonly CaseItem[] = [
  {
    image: '/assets/project-game-nisa.png',
    title: 'EVERYTHING WILL BE OKAY',
    rows: ['GODOT', 'GDSCRIPT'],
    key: '// everything will be okay',
    text: '— a 3D first-person narrative game built with Godot and GDScript, featuring interactive dialogue, phone HUD, and mouse-look controls.',
  },
  {
    image: '/assets/project-buih-biru.png',
    title: 'BUIH BIRU',
    rows: ['NEXT.JS', 'TAILWIND'],
    key: '// web laundry',
    text: '— a clean service website for Buih Biru Laundry in Kediri, featuring shoe, bag, and helmet care with instant booking flow.',
  },
  {
    image: '/assets/project-jelajah-jatim.png',
    title: 'JELAJAH JATIM',
    rows: ['NEXT.JS', 'TYPESCRIPT'],
    key: '// jelajah jatim',
    text: '— a curated East Java trip planner with multi-day Bromo–Ijen–Ketapang itineraries, transparent pricing, and instant tour booking.',
  },
  {
    image: '/assets/project-cozypaws.png',
    title: 'COZYPAWS',
    rows: ['NEXT.JS', 'REACT'],
    key: '// cozypaws shop',
    text: '— a playful pet supplies marketplace featuring category discovery, seller product listings, cart tracking, and customer ratings.',
  },
  {
    image: '/assets/project-wenty-2d.png',
    title: 'WENTY',
    rows: ['GODOT', 'GDSCRIPT'],
    key: '// wenty platformer',
    text: '— a pixel-art 2D platformer with an adventure mode, 2–4 player co-op, character selection, and game settings.',
  },
  {
    image: '/assets/project-kasir-umkm.png',
    title: 'KASIR UMKM',
    rows: ['KOTLIN', 'JETPACK COMPOSE'],
    key: '// kasir umkm',
    text: '— an Android point-of-sale app for small businesses with quick checkout, product and stock management, transaction history, and thermal receipt printing.',
  },
  {
    image: '/assets/project-where-are-you.png',
    title: 'WHERE ARE YOU',
    rows: ['KOTLIN', 'JETPACK COMPOSE'],
    key: '// where are you',
    text: '— a realtime location-tracking app for couples and families, combining login and home in one flow with a live map, active circle members, battery and motion status, and an SOS trigger.',
  },
] as const;

export type SceneMode = 'hero' | 'case';

export interface FramePose {
  x: number;
  y: number;
  s: number;
  isMobile: boolean;
}

export interface HeroFit {
  wmLeft: number;
  wmWidth: number;
  badgeLeft: number;
  badgeTop: number;
  scriptLeft: number;
}

export function isMobileViewport(width: number): boolean {
  return width <= 820;
}

export function computePose(
  mode: SceneMode,
  width: number,
  height: number,
  ticketHeight = 140,
  descHeight = 80,
): FramePose {
  const isMobile = isMobileViewport(width);

  if (!isMobile) {
    const u = Math.min(width / 1440, height / 900);
    const cover = Math.max(width / 1440, height / 810);

    if (mode === 'hero') {
      const s = cover;
      return {
        s,
        x: (width - 1440 * s) / 2,
        y: 0,
        isMobile: false,
      };
    }

    const top = 66 * u;
    const fit = (height - top - 28 * u) / (762 - 79);
    let s: number;
    let y: number;

    if (fit >= cover) {
      s = cover;
      y = Math.min(0, Math.max(height - 810 * s, top - 79 * s));
    } else {
      s = fit;
      y = top - 79 * fit;
    }

    return {
      s,
      x: (width - 1440 * s) / 2,
      y,
      isMobile: false,
    };
  }

  if (mode === 'hero') {
    const s = Math.min(width / 650, (0.62 * height) / 810);
    return {
      s,
      x: width / 2 - 805 * s,
      y: height - 790 * s,
      isMobile: true,
    };
  }

  const navH = 0.022 * height + 42 + 22;
  const uiBottom = 62 + ticketHeight + 18 + Math.max(60, descHeight) + 14;
  const s = Math.min(
    (width - 28) / 905,
    Math.max(0.2, (height - navH - uiBottom) / (762 - 95)),
  );
  return {
    s,
    x: width / 2 - 720 * s,
    y: height - navH - 762 * s,
    isMobile: true,
  };
}

export function computeHeroFit(
  pose: FramePose,
  width: number,
  height: number,
): HeroFit {
  const { x, y, s } = pose;
  const vl = Math.max(0, -x / s);
  const vr = Math.min(1440, (width - x) / s);
  const pad = 18 / s;

  const wmLeft = vl + 0.6 * pad;
  const wmWidth = vr - vl - 1.2 * pad;
  const badgeLeft = Math.min(986, vr - pad - 417);
  const vb = Math.min(810, (height - y) / s);
  const badgeTop = Math.min(-165, vb - 56 / s - 935);
  const scriptLeft = vl + pad + 70;

  return {
    wmLeft,
    wmWidth,
    badgeLeft,
    badgeTop,
    scriptLeft,
  };
}

export function computeTransPlaybackRate(
  currentTime: number,
  duration: number,
): number {
  const p = duration > 0 ? currentTime / duration : 0;
  return Math.max(1.2, 1.8 + 2.4 * Math.sin(Math.PI * Math.min(p * 1.08, 1)));
}

export function formatCaseCounter(index: number, total = CASES.length): string {
  const safeIndex = ((index % total) + total) % total;
  return `${String(safeIndex + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;
}

export function wrapCaseIndex(index: number, total = CASES.length): number {
  return ((index % total) + total) % total;
}
