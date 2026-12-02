import {
  Award,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Compass,
  Footprints,
  HelpCircle,
  Layers,
  ListChecks,
  MessageSquareHeart,
  Music,
  Play,
  Puzzle,
  Search,
  SkipForward,
  SlidersHorizontal,
  Target,
  VolumeX,
} from 'lucide-react';
import type { AppProgress, ScreenId } from '../../types/mpi';
import { SafeIllustration } from '../ConcreteVisuals';

interface CoverScreenProps {
  onStart: () => void;
  onSkipMusic: () => void;
  isMusicPlaying: boolean;
  onToggleMusic: () => void;
}

export function CoverScreen({
  onStart,
  onSkipMusic,
  isMusicPlaying,
  onToggleMusic,
}: CoverScreenProps) {
  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      <div className="bg-white border border-stone-200 rounded-3xl p-6 sm:p-10 shadow-sm">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-center">
            <p className="text-sm font-bold text-amber-800 tracking-wide mb-3">
              Matematika · Fase B · Kelas 3 SD
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-bold text-slate-900 leading-tight mb-4">
              Misi Detektif Matematika
            </h1>
            <p className="text-lg sm:text-xl font-semibold text-slate-700 leading-relaxed mb-6 max-w-2xl">
              Baca Ceritanya, Temukan Petunjuknya, Pecahkan Masalahnya!
            </p>

            <div className="bg-stone-50 border border-stone-200 rounded-2xl p-4 mb-8">
              <p className="text-sm text-slate-700 font-semibold">
                Penyusun: <span className="text-slate-900 font-bold">Syahrul Dinova, S.Pd.</span>{' '}
                <span aria-hidden="true">·</span> SDN GUNTING II
              </p>
              <p className="text-sm text-slate-600 mt-1">
                Materi: Pemecahan masalah sehari-hari menggunakan operasi hitung tambah (+), kurang (−), kali (×), dan bagi (÷).
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onStart}
                className="inline-flex items-center gap-2.5 px-7 py-3.5 min-h-[48px] rounded-2xl bg-amber-600 text-white hover:bg-amber-700 font-display font-bold text-lg shadow-sm transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600"
              >
                <Play className="w-5 h-5 fill-current shrink-0" aria-hidden="true" />
                <span>Mulai</span>
              </button>

              <button
                type="button"
                onClick={onToggleMusic}
                aria-pressed={isMusicPlaying}
                className={`inline-flex items-center gap-2 px-5 py-3.5 min-h-[48px] rounded-2xl border font-bold text-sm transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600 ${
                  isMusicPlaying
                    ? 'bg-sky-50 text-sky-900 border-sky-300 hover:bg-sky-100'
                    : 'bg-white text-slate-800 border-stone-300 hover:bg-stone-50'
                }`}
              >
                {isMusicPlaying ? (
                  <>
                    <VolumeX className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Hentikan Musik Pembuka</span>
                  </>
                ) : (
                  <>
                    <Music className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Putar Musik Pembuka</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={onSkipMusic}
                className="inline-flex items-center gap-2 px-5 py-3.5 min-h-[48px] rounded-2xl border border-stone-300 bg-stone-50 text-slate-700 hover:bg-stone-100 font-bold text-sm transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600"
              >
                <SkipForward className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Lewati</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 flex items-stretch">
            <div className="w-full rounded-2xl overflow-hidden border border-stone-200 bg-amber-50">
              <SafeIllustration
                src="/src/assets/images/detective_hero_1796192381761.jpg"
                alt="Ilustrasi detektif cilik memegang kaca pembesar di depan buku catatan matematika"
                titleFallback="Detektif Cilik Matematika"
                className="w-full h-full min-h-[260px] object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

interface MenuScreenProps {
  progress: AppProgress;
  onNavigate: (screen: ScreenId) => void;
  onOpenCustom: () => void;
}

interface BoardNode {
  id: ScreenId;
  orderLabel: string;
  title: string;
  subtitle: string;
  icon: typeof Compass;
  accentClass: string;
}

const BOARD_NODES: BoardNode[] = [
  {
    id: 'H03',
    orderLabel: '01',
    title: 'Panduan Detektif',
    subtitle: '5 langkah mudah memecahkan soal cerita',
    icon: Compass,
    accentClass: 'text-sky-700 bg-sky-50 border-sky-200',
  },
  {
    id: 'H04',
    orderLabel: '02',
    title: 'Tujuan Belajar',
    subtitle: 'Lencana keterampilan yang akan kamu kuasai',
    icon: Target,
    accentClass: 'text-amber-700 bg-amber-50 border-amber-200',
  },
  {
    id: 'H05',
    orderLabel: '03',
    title: 'Misi 1: Pemantik',
    subtitle: 'Cerita rak buku di perpustakaan sekolah',
    icon: BookOpen,
    accentClass: 'text-emerald-700 bg-emerald-50 border-emerald-200',
  },
  {
    id: 'H06',
    orderLabel: '04',
    title: 'Misi 2: Membaca Cerita',
    subtitle: 'Catat Diketahui & Ditanya pada kotak bukti',
    icon: Search,
    accentClass: 'text-sky-700 bg-sky-50 border-sky-200',
  },
  {
    id: 'H07',
    orderLabel: '05',
    title: 'Misi 3: Menemukan Petunjuk',
    subtitle: 'Pilah informasi penting dan pengecoh',
    icon: Footprints,
    accentClass: 'text-amber-700 bg-amber-50 border-amber-200',
  },
  {
    id: 'H08',
    orderLabel: '06',
    title: 'Misi 4: Memilih Operasi',
    subtitle: 'Kenali +, −, ×, dan ÷ dengan benda nyata',
    icon: Layers,
    accentClass: 'text-emerald-700 bg-emerald-50 border-emerald-200',
  },
  {
    id: 'H09',
    orderLabel: '07',
    title: 'Misi 5: Misi Pemecahan',
    subtitle: 'Selesaikan 4 kasus nyata langkah demi langkah',
    icon: Puzzle,
    accentClass: 'text-sky-700 bg-sky-50 border-sky-200',
  },
  {
    id: 'H10',
    orderLabel: '08',
    title: 'Rangkuman Strategi',
    subtitle: 'Urutkan 6 kartu langkah detektif hebat',
    icon: ListChecks,
    accentClass: 'text-amber-700 bg-amber-50 border-amber-200',
  },
  {
    id: 'H11',
    orderLabel: '09',
    title: 'Kuis Evaluasi (1–3)',
    subtitle: 'Uji kemampuanmu lewat 3 tantangan kuis',
    icon: HelpCircle,
    accentClass: 'text-rose-700 bg-rose-50 border-rose-200',
  },
  {
    id: 'H14',
    orderLabel: '10',
    title: 'Refleksi Diri',
    subtitle: 'Ceritakan perasaan dan hasil belajarmu',
    icon: MessageSquareHeart,
    accentClass: 'text-emerald-700 bg-emerald-50 border-emerald-200',
  },
];

export function MenuBoardScreen({ progress, onNavigate, onOpenCustom }: MenuScreenProps) {
  const isQuizGroupCompleted =
    progress.quiz1Correct &&
    progress.quiz2Correct &&
    progress.quiz3Part1Correct &&
    progress.quiz3Part2Correct;

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
      <div className="corkboard-surface border border-stone-300 rounded-3xl p-5 sm:p-8 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6 pb-5 border-b border-stone-300/80">
          <div>
            <p className="text-sm font-bold text-amber-900 mb-1">
              H02 · Papan Investigasi Detektif
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-slate-900">
              Peta Misi Detektif Matematika
            </h1>
            <p className="text-base text-slate-700 mt-1">
              Pilih kartu misi di papan ini secara berurutan atau langsung menuju bagian yang ingin dipelajari.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onOpenCustom}
              className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-xl bg-sky-600 text-white hover:bg-sky-700 font-bold text-sm transition-colors whitespace-nowrap"
            >
              <SlidersHorizontal className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Animasi Custom</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('H15')}
              className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-xl bg-white border border-stone-300 text-slate-800 hover:bg-stone-50 font-bold text-sm transition-colors whitespace-nowrap"
            >
              <BookOpen className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Referensi</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('H16')}
              className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-xl bg-amber-600 text-white hover:bg-amber-700 font-bold text-sm transition-colors whitespace-nowrap"
            >
              <Award className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Lencana Detektif</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {BOARD_NODES.map((node) => {
            const Icon = node.icon;
            const visited = progress.visitedScreens.includes(node.id);
            const completed =
              node.id === 'H11'
                ? isQuizGroupCompleted
                : progress.completedScreens.includes(node.id);

            return (
              <button
                key={node.id}
                type="button"
                onClick={() => onNavigate(node.id)}
                className="group text-left bg-white border border-stone-200 hover:border-amber-400 rounded-2xl p-5 shadow-sm hover:shadow transition-all flex flex-col justify-between gap-4 min-h-[140px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className={`w-11 h-11 rounded-xl border flex items-center justify-center shrink-0 ${node.accentClass}`}>
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <span className="font-math text-sm font-bold text-slate-500">
                    {node.orderLabel}
                  </span>
                </div>

                <div>
                  <h2 className="font-display text-lg font-bold text-slate-900 group-hover:text-amber-800 transition-colors">
                    {node.title}
                  </h2>
                  <p className="text-sm text-slate-600 mt-1 leading-snug">
                    {node.subtitle}
                  </p>
                </div>

                <div className="pt-2 border-t border-stone-100 flex items-center justify-between text-xs font-bold">
                  {completed ? (
                    <span className="inline-flex items-center gap-1.5 text-emerald-700">
                      <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>Misi Selesai</span>
                    </span>
                  ) : visited ? (
                    <span className="inline-flex items-center gap-1.5 text-sky-700">
                      <ClipboardCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>Sudah Dikunjungi</span>
                    </span>
                  ) : (
                    <span className="text-slate-500">Belum Dibuka</span>
                  )}
                  <span className="text-amber-700 group-hover:translate-x-0.5 transition-transform">
                    Buka &rarr;
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
