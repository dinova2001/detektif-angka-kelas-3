import { useState } from 'react';
import {
  Award,
  BookOpen,
  Calculator,
  CheckCircle2,
  HelpCircle,
  Home,
  Highlighter,
  Play,
  ShieldCheck,
} from 'lucide-react';
import type { ScreenId } from '../../types/mpi';

interface GuideScreenProps {
  onNavigate: (screen: ScreenId) => void;
  onComplete: () => void;
}

const GUIDE_STEPS = [
  {
    step: 1,
    title: 'Baca Cerita',
    shortDesc: 'Pahami kejadian dalam cerita dari awal hingga akhir.',
    detail:
      'Bayangkan cerita seperti adegan film pendek. Siapa tokohnya dan kejadian apa yang berlangsung?',
    example: 'Contoh: "Di perpustakaan ada 24 buku. Petugas menambah 13 buku."',
    icon: BookOpen,
  },
  {
    step: 2,
    title: 'Tandai Angka dan Informasi Penting',
    shortDesc: 'Temukan jumlah dan kata kejadian yang memengaruhi hitungan.',
    detail:
      'Catat angka-angka penting dan abaikan informasi pengecoh seperti warna baju atau nama hari.',
    example: 'Contoh penting: 24 buku awal dan 13 buku tambahan.',
    icon: Highlighter,
  },
  {
    step: 3,
    title: 'Cari Apa yang Ditanyakan',
    shortDesc: 'Temukan kalimat tanya di akhir atau tengah cerita.',
    detail:
      'Kalimat tanya memberi tahu hasil akhir apa yang harus kamu temukan sebagai detektif.',
    example: 'Contoh: "Berapa banyak buku di perpustakaan sekarang?"',
    icon: HelpCircle,
  },
  {
    step: 4,
    title: 'Pilih Operasi dan Hitung',
    shortDesc: 'Cocokkan kejadian cerita dengan +, −, ×, atau ÷.',
    detail:
      'Bertambah/digabung (+), berkurang/sisa (−), kelompok sama banyak (×), atau dibagi rata (÷).',
    example: 'Contoh: Karena buku ditambah, maka 24 + 13 = 37.',
    icon: Calculator,
  },
  {
    step: 5,
    title: 'Periksa Jawaban',
    shortDesc: 'Cek ulang hitungan dan satuan bendanya.',
    detail:
      'Pastikan angka yang dihitung benar dan jawabannya masuk akal sesuai pertanyaan cerita.',
    example: 'Contoh: 37 buku lebih banyak dari 24 buku. Masuk akal!',
    icon: ShieldCheck,
  },
];

export function GuideScreen({ onNavigate, onComplete }: GuideScreenProps) {
  const [activeStep, setActiveStep] = useState<number>(1);
  const [openedSteps, setOpenedSteps] = useState<number[]>([1]);

  const handleSelectStep = (stepNumber: number) => {
    setActiveStep(stepNumber);
    if (!openedSteps.includes(stepNumber)) {
      const updated = [...openedSteps, stepNumber];
      setOpenedSteps(updated);
      if (updated.length >= 3) {
        onComplete();
      }
    }
  };

  const currentDetail = GUIDE_STEPS.find((s) => s.step === activeStep) ?? GUIDE_STEPS[0];

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
      <div className="bg-white border border-stone-200 rounded-3xl p-6 sm:p-8 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <p className="text-sm font-bold text-sky-800 mb-1">
              H03 · Panduan Detektif
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-slate-900">
              5 Langkah Kerja Detektif Matematika
            </h1>
            <p className="text-base text-slate-600 mt-1">
              Klik setiap kartu langkah di bawah ini untuk melihat penjelasan singkatnya.
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('H05')}
              className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-xl bg-amber-600 text-white hover:bg-amber-700 font-bold text-sm transition-colors whitespace-nowrap"
            >
              <Play className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Contoh</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('H02')}
              className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-xl border border-stone-300 bg-stone-50 text-slate-800 hover:bg-stone-100 font-bold text-sm transition-colors whitespace-nowrap"
            >
              <Home className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Menu</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 mb-6">
          {GUIDE_STEPS.map((item) => {
            const Icon = item.icon;
            const isSelected = activeStep === item.step;
            const isOpened = openedSteps.includes(item.step);
            return (
              <button
                key={item.step}
                type="button"
                onClick={() => handleSelectStep(item.step)}
                aria-pressed={isSelected}
                className={`text-left rounded-2xl p-4 border transition-all flex flex-col justify-between gap-3 min-h-[132px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600 ${
                  isSelected
                    ? 'bg-amber-50 border-amber-500 text-slate-900 shadow-sm'
                    : 'bg-stone-50 border-stone-200 text-slate-800 hover:bg-white hover:border-stone-300'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-math text-sm font-bold text-amber-800">
                    Langkah {item.step}
                  </span>
                  {isOpened && (
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" aria-hidden="true" />
                  )}
                </div>
                <div className="flex items-start gap-2.5">
                  <Icon className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
                  <span className="font-display font-bold text-base leading-snug">
                    {item.title}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        <div className="bg-sky-50 border border-sky-200 rounded-2xl p-6">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-white border border-sky-200 flex items-center justify-center shrink-0 text-sky-700 font-display font-bold text-xl">
              {currentDetail.step}
            </div>
            <div>
              <h2 className="font-display text-2xl font-bold text-slate-900 mb-2">
                {currentDetail.title}
              </h2>
              <p className="text-base text-slate-800 font-semibold mb-2">
                {currentDetail.shortDesc}
              </p>
              <p className="text-base text-slate-700 leading-relaxed mb-3">
                {currentDetail.detail}
              </p>
              <p className="text-sm font-bold text-sky-950 bg-white border border-sky-200 rounded-xl px-4 py-2.5 inline-block">
                {currentDetail.example}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

interface ObjectiveScreenProps {
  onReady: () => void;
}

export function ObjectiveScreen({ onReady }: ObjectiveScreenProps) {
  return (
    <section className="max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      <div className="bg-white border border-stone-200 rounded-3xl p-6 sm:p-10 shadow-sm text-center">
        <p className="text-sm font-bold text-amber-800 mb-2">
          H04 · Tujuan Pembelajaran
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 mb-6">
          Lencana Keterampilan Detektif
        </h1>

        <div className="max-w-md mx-auto bg-amber-50 border border-amber-200 rounded-3xl p-6 mb-6">
          <div className="w-24 h-24 rounded-2xl bg-white border border-amber-300 mx-auto flex items-center justify-center mb-4">
            <Award className="w-14 h-14 text-amber-600" aria-hidden="true" />
          </div>
          <p className="font-display text-xl sm:text-2xl font-bold text-slate-900 leading-relaxed">
            “Setelah menyelesaikan misi, aku dapat memahami soal cerita, menemukan informasi penting, memilih operasi hitung, dan menyelesaikan masalah sehari-hari.”
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-left mb-8">
          {[
            'Pahami Cerita',
            'Temukan Petunjuk',
            'Pilih Operasi +, −, ×, ÷',
            'Selesaikan Masalah',
          ].map((skill, index) => (
            <div
              key={skill}
              className="bg-stone-50 border border-stone-200 rounded-xl p-3.5"
            >
              <p className="font-math text-xs font-bold text-amber-800 mb-1">
                Target 0{index + 1}
              </p>
              <p className="font-bold text-sm text-slate-800">{skill}</p>
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={onReady}
          className="inline-flex items-center gap-2.5 px-8 py-4 min-h-[52px] rounded-2xl bg-amber-600 text-white hover:bg-amber-700 font-display font-bold text-lg shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600"
        >
          <CheckCircle2 className="w-5 h-5 shrink-0" aria-hidden="true" />
          <span>Siap bertugas!</span>
        </button>
      </div>
    </section>
  );
}
