import { useState, type ReactElement } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ImagePlus, Play, RotateCcw, SlidersHorizontal, Sparkles, Trash2 } from 'lucide-react';
import {
  computeCustomStoryResult,
  CUSTOM_THEMES,
  type CustomStoryConfig,
  type CustomThemeKey,
  sanitizeCustomImageUrl,
  sanitizeFreeNumber,
} from '../logic/customAnimationLogic';
import type { MathOperation } from '../types/mpi';
import { CustomAnimationCanvas } from './CustomAnimationCanvas';
import { CustomObjectThumbnail } from './CustomObjectGraphic';

export type StorySceneId =
  | 'H05_LIBRARY'
  | 'H06_STICKERS'
  | 'H07_MILK'
  | 'H07_PENCILS'
  | 'H08_PLUS'
  | 'H08_MINUS'
  | 'H08_TIMES'
  | 'H08_DIVIDE'
  | 'H09_A'
  | 'H09_B'
  | 'H09_C'
  | 'H09_D'
  | 'H11_QUIZ1'
  | 'H12_QUIZ2'
  | 'H13_CANDY'
  | 'H13_CARDS';

interface StoryAnimationSceneProps {
  sceneId: StorySceneId;
  revealResult?: boolean;
  compact?: boolean;
}

interface SceneConfig {
  badgeLabel: string;
  caption: string;
  ariaLabel: string;
  opType: '+' | '-' | '×' | '÷';
}

const SCENE_CONFIGS: Record<StorySceneId, SceneConfig> = {
  H05_LIBRARY: {
    badgeLabel: 'Animasi Cerita Perpustakaan',
    caption: '24 buku cerita sudah di rak, lalu 13 buku tambahan masuk bergabung.',
    ariaLabel: 'Animasi 24 buku di rak ditambah 13 buku baru masuk ke rak',
    opType: '+',
  },
  H06_STICKERS: {
    badgeLabel: 'Animasi Cerita Stiker Rani',
    caption: 'Dari 35 stiker milik Rani, sebanyak 12 stiker berpindah diberikan kepada adiknya.',
    ariaLabel: 'Animasi 35 stiker Rani berkurang 12 stiker yang diberikan kepada adiknya',
    opType: '-',
  },
  H07_MILK: {
    badgeLabel: 'Animasi Kotak Susu Kantin',
    caption: '18 kotak susu di nampan ditambah 12 kotak dari gudang. Hari Selasa & rasa stroberi hanya pengecoh.',
    ariaLabel: 'Animasi 18 kotak susu ditambah 12 kotak susu dari gudang',
    opType: '+',
  },
  H07_PENCILS: {
    badgeLabel: 'Animasi Pensil Warna Edo',
    caption: 'Dari 24 pensil warna Edo, 8 pensil dipinjamkan ke tempat teman. Baju biru hanya pengecoh.',
    ariaLabel: 'Animasi 24 pensil warna Edo dan 8 pensil berpindah dipinjam teman',
    opType: '-',
  },
  H08_PLUS: {
    badgeLabel: 'Animasi Menggabungkan Jambu',
    caption: '14 jambu Beni dan 9 jambu Kakak digabungkan masuk ke satu keranjang besar.',
    ariaLabel: 'Animasi 14 jambu Beni digabungkan dengan 9 jambu Kakak ke satu keranjang',
    opType: '+',
  },
  H08_MINUS: {
    badgeLabel: 'Animasi Bola Pingpong di Rak',
    caption: 'Dari 30 bola pingpong di rak, sebanyak 11 bola diambil dibawa ke lapangan.',
    ariaLabel: 'Animasi 30 bola pingpong di rak dan 11 bola bergerak menuju lapangan',
    opType: '-',
  },
  H08_TIMES: {
    badgeLabel: 'Animasi 5 Piring Kue Bolu',
    caption: 'Ada 5 piring yang muncul berurutan, setiap piring berisi 4 kue bolu sama banyak.',
    ariaLabel: 'Animasi 5 piring masing-masing terisi 4 kue bolu',
    opType: '×',
  },
  H08_DIVIDE: {
    badgeLabel: 'Animasi Berbagi Buku Gambar',
    caption: '24 buku gambar dibagikan sama rata satu per satu ke dalam 6 kelompok belajar.',
    ariaLabel: 'Animasi 24 buku gambar dibagikan rata ke 6 kelompok belajar',
    opType: '÷',
  },
  H09_A: {
    badgeLabel: 'Animasi Kasus Kantin (Misi A)',
    caption: '18 roti cokelat di etalase ditambah 7 roti hangat baru dari dapur.',
    ariaLabel: 'Animasi 18 roti cokelat ditambah 7 roti baru ke etalase',
    opType: '+',
  },
  H09_B: {
    badgeLabel: 'Animasi Kasus Alat Tulis (Misi B)',
    caption: 'Dari 42 pensil koperasi, sebanyak 15 pensil dibeli dan masuk ke tas siswa.',
    ariaLabel: 'Animasi 42 pensil berkurang 15 pensil yang dibeli siswa',
    opType: '-',
  },
  H09_C: {
    badgeLabel: 'Animasi Kasus Kotak Krayon (Misi C)',
    caption: '4 kotak krayon terbuka satu per satu, masing-masing berisi 6 batang krayon.',
    ariaLabel: 'Animasi 4 kotak krayon masing-masing berisi 6 krayon',
    opType: '×',
  },
  H09_D: {
    badgeLabel: 'Animasi Kasus Buah Jeruk (Misi D)',
    caption: '20 buah jeruk segar dibagikan sama rata ke keranjang milik 5 anak.',
    ariaLabel: 'Animasi 20 buah jeruk dibagi rata ke 5 keranjang anak',
    opType: '÷',
  },
  H11_QUIZ1: {
    badgeLabel: 'Animasi Cerita Meja Guru',
    caption: 'Di meja guru ada 26 buku, lalu guru meletakkan 14 buku lagi ke atas meja.',
    ariaLabel: 'Animasi 26 buku di meja ditambah 14 buku yang diletakkan guru',
    opType: '+',
  },
  H12_QUIZ2: {
    badgeLabel: 'Animasi Kelereng Dina',
    caption: 'Dina memiliki 32 kelereng, lalu 9 kelereng diberikan kepada temannya.',
    ariaLabel: 'Animasi 32 kelereng Dina dan 9 kelereng berpindah ke teman',
    opType: '-',
  },
  H13_CANDY: {
    badgeLabel: 'Animasi 3 Kantong Permen',
    caption: 'Ada 3 kantong permen yang masing-masing terisi 5 buah permen.',
    ariaLabel: 'Animasi 3 kantong berisi 5 permen setiap kantong',
    opType: '×',
  },
  H13_CARDS: {
    badgeLabel: 'Animasi Membagi 24 Kartu',
    caption: '24 kartu dibagikan satu per satu sama rata kepada 6 anak.',
    ariaLabel: 'Animasi 24 kartu dibagikan rata kepada 6 anak',
    opType: '÷',
  },
};

function renderTenBundlesAndOnes(
  total: number,
  colorMain: string,
  colorStroke: string,
  startX: number,
  startY: number,
  delayOffset = 0,
  animateDrop = false
) {
  const tens = Math.floor(total / 10);
  const ones = total % 10;
  const items: ReactElement[] = [];

  for (let t = 0; t < tens; t++) {
    const x = startX + t * 34;
    items.push(
      <motion.g
        key={`ten-${t}`}
        initial={animateDrop ? { opacity: 0, y: -24, scale: 0.9 } : { opacity: 0.4, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.45, delay: delayOffset + t * 0.14 }}
      >
        <rect x={x} y={startY} width="26" height="46" rx="5" fill={colorMain} stroke={colorStroke} strokeWidth="2" />
        <line x1={x + 5} y1={startY + 12} x2={x + 21} y2={startY + 12} stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
        <text x={x + 13} y={startY + 33} textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="800">
          10
        </text>
      </motion.g>
    );
  }

  const onesStartX = startX + tens * 34 + (tens > 0 ? 6 : 0);
  for (let o = 0; o < ones; o++) {
    const col = o % 5;
    const row = Math.floor(o / 5);
    const x = onesStartX + col * 14;
    const y = startY + row * 22;
    items.push(
      <motion.rect
        key={`one-${o}`}
        x={x}
        y={y}
        width="10"
        height="18"
        rx="3"
        fill={colorMain}
        stroke={colorStroke}
        strokeWidth="1.5"
        initial={animateDrop ? { opacity: 0, y: -18 } : { opacity: 0 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, delay: delayOffset + tens * 0.14 + o * 0.05 }}
      />
    );
  }

  return items;
}

const SCENE_CUSTOM_DEFAULTS: Record<
  StorySceneId,
  { operation: MathOperation; num1: number; num2: number; unitName: string; theme: CustomThemeKey; actorName: string }
> = {
  H05_LIBRARY: { operation: '+', num1: 24, num2: 13, unitName: 'buku', theme: 'buku', actorName: 'Perpustakaan' },
  H06_STICKERS: { operation: '-', num1: 35, num2: 12, unitName: 'stiker', theme: 'stiker', actorName: 'Rani' },
  H07_MILK: { operation: '+', num1: 18, num2: 12, unitName: 'kotak susu', theme: 'roti', actorName: 'Ibu Kantin' },
  H07_PENCILS: { operation: '-', num1: 24, num2: 8, unitName: 'pensil', theme: 'pensil', actorName: 'Edo' },
  H08_PLUS: { operation: '+', num1: 14, num2: 9, unitName: 'jambu', theme: 'jeruk', actorName: 'Beni' },
  H08_MINUS: { operation: '-', num1: 30, num2: 11, unitName: 'bola', theme: 'kelereng', actorName: 'Sekolah' },
  H08_TIMES: { operation: '×', num1: 5, num2: 4, unitName: 'kue bolu', theme: 'roti', actorName: 'Ibu Guru' },
  H08_DIVIDE: { operation: '÷', num1: 24, num2: 6, unitName: 'buku gambar', theme: 'buku', actorName: 'Kelas' },
  H09_A: { operation: '+', num1: 18, num2: 7, unitName: 'roti', theme: 'roti', actorName: 'Kantin' },
  H09_B: { operation: '-', num1: 42, num2: 15, unitName: 'pensil', theme: 'pensil', actorName: 'Koperasi' },
  H09_C: { operation: '×', num1: 4, num2: 6, unitName: 'krayon', theme: 'krayon', actorName: 'Siti' },
  H09_D: { operation: '÷', num1: 20, num2: 5, unitName: 'jeruk', theme: 'jeruk', actorName: 'Panitia' },
  H11_QUIZ1: { operation: '+', num1: 26, num2: 14, unitName: 'buku', theme: 'buku', actorName: 'Guru' },
  H12_QUIZ2: { operation: '-', num1: 32, num2: 9, unitName: 'kelereng', theme: 'kelereng', actorName: 'Dina' },
  H13_CANDY: { operation: '×', num1: 3, num2: 5, unitName: 'permen', theme: 'permen', actorName: 'Detektif' },
  H13_CARDS: { operation: '÷', num1: 24, num2: 6, unitName: 'kartu', theme: 'stiker', actorName: 'Panitia' },
};

export function StoryAnimationScene({
  sceneId,
  revealResult = true,
  compact = false,
}: StoryAnimationSceneProps) {
  const [replayKey, setReplayKey] = useState(0);
  const [customMode, setCustomMode] = useState(false);
  const preset = SCENE_CUSTOM_DEFAULTS[sceneId];
  const [customConfig, setCustomConfig] = useState<CustomStoryConfig>({
    ...preset,
    hideResult: !revealResult,
    stageOrder: ['awal', 'kejadian', 'hasil'],
  });
  const reducedMotion = useReducedMotion();
  const cfg = SCENE_CONFIGS[sceneId];

  const handleReplay = () => {
    setReplayKey((k) => k + 1);
  };

  const toggleCustomMode = () => {
    if (!customMode) {
      setCustomConfig({
        ...SCENE_CUSTOM_DEFAULTS[sceneId],
        hideResult: !revealResult,
        stageOrder: ['awal', 'kejadian', 'hasil'],
        customImageUrl: undefined,
      });
    }
    setCustomMode((v) => !v);
    setReplayKey((k) => k + 1);
  };

  const handleInlineImageUpload = (file?: File) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        const safe = sanitizeCustomImageUrl(reader.result);
        if (safe) {
          setCustomConfig((prev) => ({ ...prev, customImageUrl: safe }));
          setReplayKey((k) => k + 1);
        }
      }
    };
    reader.readAsDataURL(file);
  };

  const effectiveCustomConfig: CustomStoryConfig = {
    ...customConfig,
    hideResult: !revealResult && !customMode ? true : customConfig.hideResult,
  };
  const customEval = computeCustomStoryResult(effectiveCustomConfig);

  const renderCanvas = () => {
    switch (sceneId) {
      case 'H05_LIBRARY':
      case 'H07_MILK':
      case 'H08_PLUS':
      case 'H09_A':
      case 'H11_QUIZ1': {
        const mapAdd: Record<
          'H05_LIBRARY' | 'H07_MILK' | 'H08_PLUS' | 'H09_A' | 'H11_QUIZ1',
          { a: number; b: number; unit: string; aColor: string; aStroke: string; bColor: string; bStroke: string; distractor?: string }
        > = {
          H05_LIBRARY: { a: 24, b: 13, unit: 'buku', aColor: '#0284C7', aStroke: '#0369A1', bColor: '#D97706', bStroke: '#B45309' },
          H07_MILK: { a: 18, b: 12, unit: 'susu', aColor: '#0284C7', aStroke: '#0369A1', bColor: '#059669', bStroke: '#047857', distractor: 'Selasa · Stroberi' },
          H08_PLUS: { a: 14, b: 9, unit: 'jambu', aColor: '#E11D48', aStroke: '#9F1239', bColor: '#D97706', bStroke: '#B45309' },
          H09_A: { a: 18, b: 7, unit: 'roti', aColor: '#B45309', aStroke: '#78350F', bColor: '#D97706', bStroke: '#92400E' },
          H11_QUIZ1: { a: 26, b: 14, unit: 'buku', aColor: '#0284C7', aStroke: '#0369A1', bColor: '#D97706', bStroke: '#B45309' },
        };
        const d = mapAdd[sceneId];
        const sum = d.a + d.b;

        return (
          <svg viewBox="0 0 460 160" className="w-full h-auto" role="img" aria-label={cfg.ariaLabel}>
            {/* Left Group: Initial */}
            <rect x="12" y="16" width="175" height="104" rx="14" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
            <text x="24" y="36" fill="#334155" fontSize="12" fontWeight="800">
              Awal: {d.a} {d.unit}
            </text>
            <g>{renderTenBundlesAndOnes(d.a, d.aColor, d.aStroke, 24, 48, 0.05, false)}</g>

            {/* Plus / Merge Arrow */}
            <motion.g
              initial={{ scale: 0.6, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.4, delay: 0.55 }}
            >
              <circle cx="212" cy="68" r="16" fill="#FEF3C7" stroke="#D97706" strokeWidth="2" />
              <text x="212" y="75" textAnchor="middle" fill="#92400E" fontSize="22" fontWeight="800">
                +
              </text>
            </motion.g>

            {/* Right Group: Incoming */}
            <motion.g
              initial={reducedMotion ? undefined : { x: 40, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.7 }}
            >
              <rect x="238" y="16" width="210" height="104" rx="14" fill="#FFFBEB" stroke="#F59E0B" strokeWidth="2" />
              <text x="250" y="36" fill="#92400E" fontSize="12" fontWeight="800">
                Ditambah: {d.b} {d.unit} masuk
              </text>
              <g>{renderTenBundlesAndOnes(d.b, d.bColor, d.bStroke, 250, 48, 0.75, true)}</g>
            </motion.g>

            {/* Distractor fade-out badge for H07 */}
            {d.distractor && (
              <motion.g
                initial={{ opacity: 1 }}
                animate={{ opacity: 0.35 }}
                transition={{ duration: 0.8, delay: 1.2 }}
              >
                <rect x="12" y="128" width="185" height="24" rx="8" fill="#F1F5F9" stroke="#CBD5E1" />
                <text x="104" y="144" textAnchor="middle" fill="#64748B" fontSize="11" fontWeight="700" textDecoration="line-through">
                  Pengecoh: {d.distractor}
                </text>
              </motion.g>
            )}

            {/* Result bar */}
            <motion.g
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 1.25 }}
            >
              <rect x={d.distractor ? 206 : 12} y="126" width={d.distractor ? 242 : 436} height="28" rx="10" fill="#ECFDF5" stroke="#10B981" strokeWidth="1.5" />
              <text
                x={d.distractor ? 327 : 230}
                y="144"
                textAnchor="middle"
                fill="#065F46"
                fontSize="13"
                fontWeight="800"
              >
                {revealResult
                  ? `Digabung bertambah: ${d.a} + ${d.b} = ${sum} ${d.unit}`
                  : `Digabung bertambah: ${d.a} + ${d.b} = ? ${d.unit}`}
              </text>
            </motion.g>
          </svg>
        );
      }

      case 'H06_STICKERS':
      case 'H07_PENCILS':
      case 'H08_MINUS':
      case 'H09_B':
      case 'H12_QUIZ2': {
        const mapSub: Record<
          'H06_STICKERS' | 'H07_PENCILS' | 'H08_MINUS' | 'H09_B' | 'H12_QUIZ2',
          { a: number; b: number; unit: string; actionText: string; distractor?: string }
        > = {
          H06_STICKERS: { a: 35, b: 12, unit: 'stiker', actionText: 'Diberikan ke adik' },
          H07_PENCILS: { a: 24, b: 8, unit: 'pensil', actionText: 'Dipinjam teman', distractor: 'Baju biru' },
          H08_MINUS: { a: 30, b: 11, unit: 'bola', actionText: 'Dibawa ke lapangan' },
          H09_B: { a: 42, b: 15, unit: 'pensil', actionText: 'Dibeli siswa' },
          H12_QUIZ2: { a: 32, b: 9, unit: 'kelereng', actionText: 'Diberikan ke teman' },
        };
        const d = mapSub[sceneId];
        const rem = d.a - d.b;

        return (
          <svg viewBox="0 0 460 160" className="w-full h-auto" role="img" aria-label={cfg.ariaLabel}>
            {/* Initial / Remaining container */}
            <rect x="12" y="16" width="215" height="104" rx="14" fill="#FFFFFF" stroke="#059669" strokeWidth="2" />
            <text x="24" y="36" fill="#065F46" fontSize="12" fontWeight="800">
              Mulai {d.a} {d.unit} → Sisa {revealResult ? rem : '?'}
            </text>
            <g>{renderTenBundlesAndOnes(rem, '#059669', '#047857', 24, 48, 0.05, false)}</g>

            {/* Minus sign & moving arrow */}
            <motion.g
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.45, delay: 0.55 }}
            >
              <circle cx="248" cy="68" r="16" fill="#FFE4E6" stroke="#E11D48" strokeWidth="2" />
              <text x="248" y="74" textAnchor="middle" fill="#9F1239" fontSize="22" fontWeight="800">
                −
              </text>
            </motion.g>

            {/* Taken away group gliding out */}
            <motion.g
              initial={reducedMotion ? undefined : { x: -42, opacity: 0.3 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.7 }}
            >
              <rect x="274" y="16" width="174" height="104" rx="14" fill="#FFF1F2" stroke="#F43F5E" strokeWidth="2" strokeDasharray="5 3" />
              <text x="286" y="36" fill="#9F1239" fontSize="12" fontWeight="800">
                {d.actionText}: {d.b}
              </text>
              <g>{renderTenBundlesAndOnes(d.b, '#E11D48', '#BE123C', 286, 48, 0.75, false)}</g>
            </motion.g>

            {d.distractor && (
              <motion.g
                initial={{ opacity: 1 }}
                animate={{ opacity: 0.35 }}
                transition={{ duration: 0.8, delay: 1.1 }}
              >
                <rect x="12" y="128" width="165" height="24" rx="8" fill="#F1F5F9" stroke="#CBD5E1" />
                <text x="94" y="144" textAnchor="middle" fill="#64748B" fontSize="11" fontWeight="700" textDecoration="line-through">
                  Pengecoh: {d.distractor}
                </text>
              </motion.g>
            )}

            <motion.g
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 1.25 }}
            >
              <rect x={d.distractor ? 186 : 12} y="126" width={d.distractor ? 262 : 436} height="28" rx="10" fill="#ECFDF5" stroke="#10B981" strokeWidth="1.5" />
              <text
                x={d.distractor ? 317 : 230}
                y="144"
                textAnchor="middle"
                fill="#065F46"
                fontSize="13"
                fontWeight="800"
              >
                {revealResult
                  ? `Berkurang karena diambil: ${d.a} − ${d.b} = ${rem} ${d.unit}`
                  : `Berkurang karena diambil: ${d.a} − ${d.b} = ? ${d.unit}`}
              </text>
            </motion.g>
          </svg>
        );
      }

      case 'H08_TIMES':
      case 'H09_C':
      case 'H13_CANDY': {
        const mapMul: Record<
          'H08_TIMES' | 'H09_C' | 'H13_CANDY',
          { groups: number; perGroup: number; groupLabel: string; itemColor: string; itemStroke: string; unit: string }
        > = {
          H08_TIMES: { groups: 5, perGroup: 4, groupLabel: 'Piring', itemColor: '#F59E0B', itemStroke: '#B45309', unit: 'kue' },
          H09_C: { groups: 4, perGroup: 6, groupLabel: 'Kotak', itemColor: '#0284C7', itemStroke: '#0369A1', unit: 'krayon' },
          H13_CANDY: { groups: 3, perGroup: 5, groupLabel: 'Kantong', itemColor: '#E11D48', itemStroke: '#9F1239', unit: 'permen' },
        };
        const d = mapMul[sceneId];
        const total = d.groups * d.perGroup;
        const boxWidth = Math.floor((436 - (d.groups - 1) * 10) / d.groups);

        return (
          <svg viewBox="0 0 460 160" className="w-full h-auto" role="img" aria-label={cfg.ariaLabel}>
            {Array.from({ length: d.groups }).map((_, gIdx) => {
              const bx = 12 + gIdx * (boxWidth + 10);
              return (
                <motion.g
                  key={gIdx}
                  initial={reducedMotion ? undefined : { opacity: 0, scale: 0.8, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: gIdx * 0.22 }}
                >
                  <rect x={bx} y="16" width={boxWidth} height="102" rx="14" fill="#FFFBEB" stroke="#D97706" strokeWidth="2" />
                  <text x={bx + boxWidth / 2} y="36" textAnchor="middle" fill="#92400E" fontSize="12" fontWeight="800">
                    {d.groupLabel} {gIdx + 1}
                  </text>
                  {Array.from({ length: d.perGroup }).map((__, iIdx) => {
                    const cols = d.perGroup > 4 ? 3 : 2;
                    const col = iIdx % cols;
                    const row = Math.floor(iIdx / cols);
                    const spacingX = (boxWidth - 20) / cols;
                    const cx = bx + 16 + col * spacingX;
                    const cy = 58 + row * 24;
                    return (
                      <motion.circle
                        key={iIdx}
                        cx={cx}
                        cy={cy}
                        r="8"
                        fill={d.itemColor}
                        stroke={d.itemStroke}
                        strokeWidth="1.5"
                        initial={reducedMotion ? undefined : { scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ duration: 0.25, delay: gIdx * 0.22 + 0.12 + iIdx * 0.05 }}
                      />
                    );
                  })}
                  <text x={bx + boxWidth / 2} y="108" textAnchor="middle" fill="#475569" fontSize="11" fontWeight="700">
                    isi {d.perGroup}
                  </text>
                </motion.g>
              );
            })}

            <motion.g
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: d.groups * 0.22 + 0.15 }}
            >
              <rect x="12" y="126" width="436" height="28" rx="10" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.5" />
              <text x="230" y="144" textAnchor="middle" fill="#78350F" fontSize="13" fontWeight="800">
                {revealResult
                  ? `${d.groups} kelompok sama banyak × ${d.perGroup} = ${total} ${d.unit}`
                  : `${d.groups} kelompok sama banyak × ${d.perGroup} = ? ${d.unit}`}
              </text>
            </motion.g>
          </svg>
        );
      }

      case 'H08_DIVIDE':
      case 'H09_D':
      case 'H13_CARDS': {
        const mapDiv: Record<
          'H08_DIVIDE' | 'H09_D' | 'H13_CARDS',
          { total: number; groups: number; groupLabel: string; poolGroupWord: string; itemColor: string; itemStroke: string; unit: string }
        > = {
          H08_DIVIDE: { total: 24, groups: 6, groupLabel: 'Kel', poolGroupWord: 'kelompok', itemColor: '#0284C7', itemStroke: '#0369A1', unit: 'buku' },
          H09_D: { total: 20, groups: 5, groupLabel: 'Anak', poolGroupWord: 'anak', itemColor: '#F97316', itemStroke: '#C2410C', unit: 'jeruk' },
          H13_CARDS: { total: 24, groups: 6, groupLabel: 'Anak', poolGroupWord: 'anak', itemColor: '#F59E0B', itemStroke: '#B45309', unit: 'kartu' },
        };
        const d = mapDiv[sceneId];
        const perGroup = d.total / d.groups;
        const boxWidth = Math.floor((436 - (d.groups - 1) * 8) / d.groups);

        return (
          <svg viewBox="0 0 460 160" className="w-full h-auto max-h-[210px]" role="img" aria-label={cfg.ariaLabel}>
            {/* Top Source Pool */}
            <rect x="12" y="10" width="436" height="34" rx="10" fill="#E0F2FE" stroke="#0284C7" strokeWidth="1.5" />
            <text x="230" y="31" textAnchor="middle" fill="#0C4A6E" fontSize="13" fontWeight="800">
              {d.total} {d.unit} dibagikan sama rata ke {d.groups} {d.poolGroupWord}
            </text>

            {/* Target Buckets */}
            {Array.from({ length: d.groups }).map((_, gIdx) => {
              const bx = 12 + gIdx * (boxWidth + 8);
              return (
                <g key={gIdx}>
                  <rect x={bx} y="54" width={boxWidth} height="64" rx="12" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="2" />
                  <text x={bx + boxWidth / 2} y="72" textAnchor="middle" fill="#334155" fontSize="11" fontWeight="800">
                    {d.groupLabel} {gIdx + 1}
                  </text>
                  {Array.from({ length: perGroup }).map((__, iIdx) => {
                    const col = iIdx % 2;
                    const row = Math.floor(iIdx / 2);
                    const cx = bx + boxWidth / 2 - 8 + col * 16;
                    const cy = 86 + row * 16;
                    return (
                      <motion.circle
                        key={iIdx}
                        cx={cx}
                        cy={cy}
                        r="6"
                        fill={d.itemColor}
                        stroke={d.itemStroke}
                        strokeWidth="1.5"
                        initial={reducedMotion ? undefined : { opacity: 0, y: -36, scale: 0.4 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        transition={{
                          duration: 0.35,
                          delay: 0.15 + (iIdx * d.groups + gIdx) * 0.06,
                        }}
                      />
                    );
                  })}
                </g>
              );
            })}

            <motion.g
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 1.5 }}
            >
              <rect x="12" y="126" width="436" height="28" rx="10" fill="#E0F2FE" stroke="#0284C7" strokeWidth="1.5" />
              <text x="230" y="144" textAnchor="middle" fill="#0C4A6E" fontSize="13" fontWeight="800">
                {revealResult
                  ? `Dibagi rata: ${d.total} ÷ ${d.groups} = ${perGroup} ${d.unit} tiap ${d.poolGroupWord}`
                  : `Dibagi rata: ${d.total} ÷ ${d.groups} = ? ${d.unit} tiap ${d.poolGroupWord}`}
              </text>
            </motion.g>
          </svg>
        );
      }
    }
  };

  return (
    <div
      className={`rounded-2xl border border-amber-200 bg-amber-50/60 ${
        compact ? 'p-3.5' : 'p-4 sm:p-5'
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-amber-700 shrink-0" aria-hidden="true" />
          <span className="font-display font-bold text-sm sm:text-base text-amber-950">
            {customMode ? 'Animasi Custom (Angka & Gambar)' : cfg.badgeLabel}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={toggleCustomMode}
            aria-pressed={customMode}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[36px] rounded-xl border font-bold text-xs transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600 ${
              customMode
                ? 'bg-sky-600 text-white border-sky-700 hover:bg-sky-700'
                : 'bg-white border-stone-300 text-slate-800 hover:bg-stone-100'
            }`}
          >
            <SlidersHorizontal className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>{customMode ? 'Kembali ke Soal Asli' : 'Custom Angka & Gambar'}</span>
          </button>

          <button
            type="button"
            onClick={handleReplay}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[36px] rounded-xl bg-white border border-amber-300 text-amber-950 hover:bg-amber-100 font-bold text-xs transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600"
          >
            {replayKey === 0 ? (
              <Play className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            ) : (
              <RotateCcw className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            )}
            <span>Putar Ulang Animasi</span>
          </button>
        </div>
      </div>

      {customMode && (
        <div className="bg-white border border-sky-200 rounded-xl p-3 mb-3 flex flex-wrap items-end gap-2.5">
          <div>
            <label htmlFor={`inline-op-${sceneId}`} className="block text-[11px] font-bold text-slate-600 mb-1">
              Operasi
            </label>
            <select
              id={`inline-op-${sceneId}`}
              value={customConfig.operation}
              onChange={(e) => {
                setCustomConfig((prev) => ({
                  ...prev,
                  operation: e.target.value as MathOperation,
                }));
                setReplayKey((k) => k + 1);
              }}
              className="px-2.5 py-1.5 min-h-[36px] rounded-lg border border-stone-300 bg-stone-50 font-math font-bold text-sm text-slate-900"
            >
              <option value="+">+ (Tambah)</option>
              <option value="-">− (Kurang)</option>
              <option value="×">× (Kali)</option>
              <option value="÷">÷ (Bagi)</option>
            </select>
          </div>

          <div>
            <label htmlFor={`inline-n1-${sceneId}`} className="block text-[11px] font-bold text-slate-600 mb-1">
              Angka 1
            </label>
            <input
              id={`inline-n1-${sceneId}`}
              type="number"
              min={0}
              max={999}
              value={customConfig.num1}
              onChange={(e) => {
                setCustomConfig((prev) => ({
                  ...prev,
                  num1: sanitizeFreeNumber(Number(e.target.value), 0, 999),
                }));
                setReplayKey((k) => k + 1);
              }}
              className="w-20 px-2.5 py-1.5 min-h-[36px] rounded-lg border border-stone-300 bg-white font-math font-bold text-sm text-slate-900"
            />
          </div>

          <div>
            <label htmlFor={`inline-n2-${sceneId}`} className="block text-[11px] font-bold text-slate-600 mb-1">
              Angka 2
            </label>
            <input
              id={`inline-n2-${sceneId}`}
              type="number"
              min={0}
              max={999}
              value={customConfig.num2}
              onChange={(e) => {
                setCustomConfig((prev) => ({
                  ...prev,
                  num2: sanitizeFreeNumber(Number(e.target.value), 0, 999),
                }));
                setReplayKey((k) => k + 1);
              }}
              className="w-20 px-2.5 py-1.5 min-h-[36px] rounded-lg border border-stone-300 bg-white font-math font-bold text-sm text-slate-900"
            />
          </div>

          <div className="w-28">
            <label htmlFor={`inline-unit-${sceneId}`} className="block text-[11px] font-bold text-slate-600 mb-1">
              Nama Benda
            </label>
            <input
              id={`inline-unit-${sceneId}`}
              type="text"
              maxLength={20}
              value={customConfig.unitName}
              onChange={(e) =>
                setCustomConfig((prev) => ({ ...prev, unitName: e.target.value }))
              }
              className="w-full px-2.5 py-1.5 min-h-[36px] rounded-lg border border-stone-300 bg-white text-sm font-bold text-slate-900"
            />
          </div>

          <div>
            <label htmlFor={`inline-theme-${sceneId}`} className="block text-[11px] font-bold text-slate-600 mb-1">
              Gambar Benda
            </label>
            <div className="flex items-center gap-1.5">
              <CustomObjectThumbnail
                theme={customConfig.theme}
                customImageUrl={customConfig.customImageUrl}
                size={24}
              />
              <select
                id={`inline-theme-${sceneId}`}
                value={customConfig.theme}
                onChange={(e) => {
                  const key = e.target.value as CustomThemeKey;
                  setCustomConfig((prev) => ({
                    ...prev,
                    theme: key,
                    unitName: CUSTOM_THEMES[key].defaultUnit,
                    customImageUrl: undefined,
                  }));
                  setReplayKey((k) => k + 1);
                }}
                className="px-2.5 py-1.5 min-h-[36px] rounded-lg border border-stone-300 bg-stone-50 font-bold text-xs sm:text-sm text-slate-900"
              >
                {(Object.keys(CUSTOM_THEMES) as CustomThemeKey[]).map((key) => (
                  <option key={key} value={key}>
                    {CUSTOM_THEMES[key].label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            <label
              htmlFor={`inline-upload-${sceneId}`}
              className="cursor-pointer inline-flex items-center gap-1.5 px-2.5 py-1.5 min-h-[36px] rounded-lg border border-sky-300 bg-sky-50 text-sky-900 hover:bg-sky-100 text-xs font-bold whitespace-nowrap"
            >
              <ImagePlus className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>Upload Gambar</span>
              <input
                id={`inline-upload-${sceneId}`}
                type="file"
                accept="image/*"
                onChange={(e) => {
                  handleInlineImageUpload(e.target.files?.[0]);
                  e.target.value = '';
                }}
                className="sr-only"
              />
            </label>

            {customConfig.customImageUrl && (
              <button
                type="button"
                onClick={() => {
                  setCustomConfig((prev) => ({ ...prev, customImageUrl: undefined }));
                  setReplayKey((k) => k + 1);
                }}
                aria-label="Hapus gambar custom"
                className="inline-flex items-center gap-1 px-2 py-1.5 min-h-[36px] rounded-lg border border-rose-200 bg-rose-50 text-rose-800 hover:bg-rose-100 text-xs font-bold whitespace-nowrap"
              >
                <Trash2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>Reset</span>
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={() =>
              setCustomConfig((prev) => ({ ...prev, hideResult: !prev.hideResult }))
            }
            className="px-3 py-1.5 min-h-[36px] rounded-lg border border-amber-300 bg-amber-50 text-amber-950 text-xs font-bold whitespace-nowrap"
          >
            {customConfig.hideResult ? 'Tampilkan Hasil' : 'Sembunyikan Hasil'}
          </button>
        </div>
      )}

      <div key={replayKey} className="bg-white rounded-xl border border-stone-200 p-2 sm:p-3 flex justify-center">
        <div className="w-full max-w-xl">
          {customMode ? (
            <CustomAnimationCanvas config={customConfig} replayKey={replayKey} />
          ) : (
            renderCanvas()
          )}
        </div>
      </div>

      <p className="text-xs sm:text-sm font-semibold text-slate-700 mt-2.5 leading-snug">
        {customMode ? customEval.generatedStory : cfg.caption}
      </p>
    </div>
  );
}
