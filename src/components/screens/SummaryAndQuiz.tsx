import { useState } from 'react';
import {
  AlertCircle,
  ArrowDown,
  ArrowUp,
  CheckCircle2,
  GripVertical,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import {
  gradeQuiz1,
  gradeQuiz2,
  gradeQuiz3Part,
  INITIAL_SHUFFLED_STRATEGY_IDS,
  isStrategyOrderCorrect,
  moveStrategyCard,
  STRATEGY_CORRECT_ORDER,
} from '../../logic/detectiveLogic';
import { CandyBagsVisual, CardSharingVisual } from '../ConcreteVisuals';
import { StoryAnimationScene } from '../StoryAnimationScene';

interface AudioHookProps {
  onSuccessSound: () => void;
  onErrorSound: () => void;
  onClickSound: () => void;
}

// H10 - Rangkuman
interface SummaryScreenProps extends AudioHookProps {
  onComplete: () => void;
}

export function SummaryOrderScreen({
  onSuccessSound,
  onErrorSound,
  onClickSound,
  onComplete,
}: SummaryScreenProps) {
  const [orderedIds, setOrderedIds] = useState<string[]>(INITIAL_SHUFFLED_STRATEGY_IDS);
  const [dragIndex, setDragIndex] = useState<number | null>(null);
  const [selectedSwapIdx, setSelectedSwapIdx] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);

  const isCorrect = isStrategyOrderCorrect(orderedIds);

  const handleMove = (from: number, to: number) => {
    onClickSound();
    setChecked(false);
    setOrderedIds((prev) => moveStrategyCard(prev, from, to));
  };

  const handleCardClickSwap = (idx: number) => {
    onClickSound();
    setChecked(false);
    if (selectedSwapIdx === null) {
      setSelectedSwapIdx(idx);
    } else if (selectedSwapIdx === idx) {
      setSelectedSwapIdx(null);
    } else {
      setOrderedIds((prev) => {
        const next = [...prev];
        const temp = next[selectedSwapIdx];
        next[selectedSwapIdx] = next[idx];
        next[idx] = temp;
        return next;
      });
      setSelectedSwapIdx(null);
    }
  };

  const handleVerify = () => {
    setChecked(true);
    if (isCorrect) {
      onSuccessSound();
      onComplete();
    } else {
      onErrorSound();
    }
  };

  const handleReset = () => {
    onClickSound();
    setOrderedIds(INITIAL_SHUFFLED_STRATEGY_IDS);
    setSelectedSwapIdx(null);
    setChecked(false);
  };

  return (
    <section className="max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
      <div className="bg-white border border-stone-200 rounded-3xl p-6 sm:p-8 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
          <div>
            <p className="text-sm font-bold text-amber-800 mb-1">
              H10 · Rangkuman Strategi Detektif
            </p>
            <h1 className="font-display text-3xl font-bold text-slate-900">
              Susun 6 Kartu Langkah Berurutan
            </h1>
            <p className="text-base text-slate-600 mt-1">
              Geser kartu, klik dua kartu untuk menukar posisi, atau tekan tombol panah Naik/Turun agar urut dari langkah 1 sampai 6.
            </p>
          </div>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-xl border border-stone-300 bg-stone-50 text-slate-700 hover:bg-stone-100 font-bold text-sm"
          >
            <RotateCcw className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Acak Ulang</span>
          </button>
        </div>

        <div className="space-y-3 mb-6">
          {orderedIds.map((id, idx) => {
            const card = STRATEGY_CORRECT_ORDER.find((c) => c.id === id)!;
            const isSelected = selectedSwapIdx === idx;
            return (
              <div
                key={card.id}
                draggable
                onDragStart={() => setDragIndex(idx)}
                onDragOver={(e) => e.preventDefault()}
                onDrop={() => {
                  if (dragIndex !== null && dragIndex !== idx) {
                    handleMove(dragIndex, idx);
                  }
                  setDragIndex(null);
                }}
                className={`flex flex-wrap sm:flex-nowrap items-center justify-between gap-3 p-4 rounded-2xl border-2 transition-all ${
                  isSelected
                    ? 'bg-amber-50 border-amber-500 shadow-sm'
                    : 'bg-stone-50 border-stone-200 hover:border-stone-300'
                }`}
              >
                <button
                  type="button"
                  onClick={() => handleCardClickSwap(idx)}
                  className="flex items-center gap-3 text-left flex-1 min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600 rounded-lg"
                >
                  <GripVertical className="w-5 h-5 text-slate-400 shrink-0" aria-hidden="true" />
                  <span className="font-math text-sm font-bold w-8 h-8 rounded-lg bg-white border border-stone-300 flex items-center justify-center shrink-0 text-slate-700">
                    {idx + 1}
                  </span>
                  <div>
                    <p className="font-display font-bold text-lg text-slate-900">
                      {card.keyword}
                    </p>
                    <p className="text-sm text-slate-600">{card.description}</p>
                  </div>
                </button>

                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => handleMove(idx, idx - 1)}
                    disabled={idx === 0}
                    aria-label={`Naikkan kartu ${card.keyword}`}
                    className="inline-flex items-center gap-1 px-3 py-2 min-h-[40px] rounded-xl border border-stone-300 bg-white text-slate-800 hover:bg-stone-100 disabled:opacity-40 text-xs font-bold"
                  >
                    <ArrowUp className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Naik</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleMove(idx, idx + 1)}
                    disabled={idx === orderedIds.length - 1}
                    aria-label={`Turunkan kartu ${card.keyword}`}
                    className="inline-flex items-center gap-1 px-3 py-2 min-h-[40px] rounded-xl border border-stone-300 bg-white text-slate-800 hover:bg-stone-100 disabled:opacity-40 text-xs font-bold"
                  >
                    <ArrowDown className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Turun</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        <button
          type="button"
          onClick={handleVerify}
          className="inline-flex items-center gap-2 px-6 py-3 min-h-[48px] rounded-xl bg-amber-600 text-white hover:bg-amber-700 font-bold text-base transition-colors"
        >
          <Sparkles className="w-5 h-5 shrink-0" aria-hidden="true" />
          <span>Periksa Urutan Strategi</span>
        </button>

        {checked && (
          <div
            role="status"
            className={`mt-5 rounded-2xl p-4 border flex items-start gap-3 ${
              isCorrect
                ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
                : 'bg-amber-50 border-amber-300 text-amber-950'
            }`}
          >
            {isCorrect ? (
              <CheckCircle2 className="w-6 h-6 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
            ) : (
              <AlertCircle className="w-6 h-6 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
            )}
            <p className="text-base font-bold">
              {isCorrect
                ? 'Detektif hebat selalu membaca teliti dan memeriksa jawabannya.'
                : 'Urutan belum tepat. Ingat alurnya: mulai dari BACA, TANDAI, TENTUKAN, PILIH, HITUNG, sampai PERIKSA.'}
            </p>
          </div>
        )}
      </div>
    </section>
  );
}

// H11 - Kuis 1 (Pilihan Tunggal)
interface Quiz1Props extends AudioHookProps {
  onPass: () => void;
}

export function Quiz1Screen({ onSuccessSound, onErrorSound, onClickSound, onPass }: Quiz1Props) {
  const [selected, setSelected] = useState<'A' | 'B' | 'C' | null>(null);
  const [result, setResult] = useState<{ correct: boolean; message: string } | null>(null);

  const options: Array<{ key: 'A' | 'B' | 'C'; label: string }> = [
    { key: 'A', label: 'A. 12' },
    { key: 'B', label: 'B. 30' },
    { key: 'C', label: 'C. 40' },
  ];

  const handleSelect = (key: 'A' | 'B' | 'C') => {
    onClickSound();
    setSelected(key);
    const res = gradeQuiz1(key);
    setResult(res);
    if (res.correct) {
      onSuccessSound();
      onPass();
    } else {
      onErrorSound();
    }
  };

  return (
    <section className="max-w-4xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
      <div className="bg-white border border-stone-200 rounded-3xl p-6 sm:p-8 shadow-sm">
        <p className="text-sm font-bold text-rose-800 mb-1">
          H11 · Kuis 1 (Pilihan Tunggal)
        </p>
        <h1 className="font-display text-3xl font-bold text-slate-900 mb-5">
          Tantangan Buku di Meja Guru
        </h1>

        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-6 mb-5">
          <p className="text-xl font-bold text-slate-900 leading-relaxed">
            “Di meja ada 26 buku. Guru meletakkan 14 buku lagi. Berapa jumlah buku sekarang?”
          </p>
        </div>

        <div className="mb-6">
          <StoryAnimationScene
            sceneId="H11_QUIZ1"
            revealResult={Boolean(result?.correct)}
            compact
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
          {options.map((opt) => (
            <button
              key={opt.key}
              type="button"
              onClick={() => handleSelect(opt.key)}
              aria-pressed={selected === opt.key}
              className={`min-h-[56px] rounded-2xl p-4 font-display font-bold text-xl border-2 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600 ${
                selected === opt.key
                  ? result?.correct
                    ? 'bg-emerald-100 border-emerald-600 text-emerald-950'
                    : 'bg-rose-50 border-rose-500 text-rose-950'
                  : 'bg-stone-50 border-stone-300 text-slate-900 hover:border-amber-500 hover:bg-amber-50'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>

        {result && (
          <div
            role="status"
            className={`rounded-2xl p-4 border flex items-start gap-3 ${
              result.correct
                ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
                : 'bg-amber-50 border-amber-300 text-amber-950'
            }`}
          >
            {result.correct ? (
              <CheckCircle2 className="w-6 h-6 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
            ) : (
              <AlertCircle className="w-6 h-6 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
            )}
            <div>
              <p className="font-bold text-base">{result.correct ? 'Benar!' : 'Coba Lagi!'}</p>
              <p className="text-sm sm:text-base mt-0.5">{result.message}</p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

// H12 - Kuis 2 (Benar atau Salah)
export function Quiz2Screen({ onSuccessSound, onErrorSound, onClickSound, onPass }: Quiz1Props) {
  const [selected, setSelected] = useState<'benar' | 'salah' | null>(null);
  const [result, setResult] = useState<{ correct: boolean; message: string } | null>(null);

  const handleSelect = (choice: 'benar' | 'salah') => {
    onClickSound();
    setSelected(choice);
    const res = gradeQuiz2(choice);
    setResult(res);
    if (res.correct) {
      onSuccessSound();
      onPass();
    } else {
      onErrorSound();
    }
  };

  return (
    <section className="max-w-4xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
      <div className="bg-white border border-stone-200 rounded-3xl p-6 sm:p-8 shadow-sm">
        <p className="text-sm font-bold text-rose-800 mb-1">
          H12 · Kuis 2 (Benar atau Salah)
        </p>
        <h1 className="font-display text-3xl font-bold text-slate-900 mb-5">
          Periksa Pernyataan Detektif
        </h1>

        <div className="bg-sky-50 border border-sky-200 rounded-2xl p-6 mb-5">
          <p className="text-xl font-bold text-slate-900 leading-relaxed">
            “Dina memiliki 32 kelereng. Ia memberikan 9 kepada temannya. Untuk mengetahui sisa kelereng, kita menghitung{' '}
            <span className="font-math bg-white px-2 py-0.5 rounded border border-sky-200">
              32 − 9 = 23
            </span>
            .”
          </p>
        </div>

        <div className="mb-6">
          <StoryAnimationScene sceneId="H12_QUIZ2" revealResult={true} compact />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
          <button
            type="button"
            onClick={() => handleSelect('benar')}
            aria-pressed={selected === 'benar'}
            className={`min-h-[60px] rounded-2xl p-4 font-display font-bold text-xl border-2 flex items-center justify-center gap-2.5 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600 ${
              selected === 'benar'
                ? 'bg-emerald-100 border-emerald-600 text-emerald-950'
                : 'bg-stone-50 border-stone-300 text-slate-900 hover:border-emerald-500 hover:bg-emerald-50'
            }`}
          >
            <CheckCircle2 className="w-6 h-6 text-emerald-700 shrink-0" aria-hidden="true" />
            <span>Benar</span>
          </button>

          <button
            type="button"
            onClick={() => handleSelect('salah')}
            aria-pressed={selected === 'salah'}
            className={`min-h-[60px] rounded-2xl p-4 font-display font-bold text-xl border-2 flex items-center justify-center gap-2.5 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600 ${
              selected === 'salah'
                ? 'bg-rose-100 border-rose-600 text-rose-950'
                : 'bg-stone-50 border-stone-300 text-slate-900 hover:border-rose-500 hover:bg-rose-50'
            }`}
          >
            <AlertCircle className="w-6 h-6 text-rose-700 shrink-0" aria-hidden="true" />
            <span>Salah</span>
          </button>
        </div>

        {result && (
          <div
            role="status"
            className={`rounded-2xl p-4 border flex items-start gap-3 ${
              result.correct
                ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
                : 'bg-amber-50 border-amber-300 text-amber-950'
            }`}
          >
            {result.correct ? (
              <CheckCircle2 className="w-6 h-6 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
            ) : (
              <AlertCircle className="w-6 h-6 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
            )}
            <p className="text-sm sm:text-base font-bold">{result.message}</p>
          </div>
        )}
      </div>
    </section>
  );
}

// H13 - Kuis 3 (Isian Singkat dengan Bantuan Visual)
interface Quiz3Props extends AudioHookProps {
  onPartPass: (part: 1 | 2) => void;
}

export function Quiz3Screen({ onSuccessSound, onErrorSound, onPartPass }: Quiz3Props) {
  const [ans1, setAns1] = useState('');
  const [res1, setRes1] = useState<{
    correct: boolean;
    showVisualHint: boolean;
    message: string;
  } | null>(null);

  const [ans2, setAns2] = useState('');
  const [res2, setRes2] = useState<{
    correct: boolean;
    showVisualHint: boolean;
    message: string;
  } | null>(null);

  const checkPart1 = (e: React.FormEvent) => {
    e.preventDefault();
    const res = gradeQuiz3Part(1, ans1);
    setRes1(res);
    if (res.correct) {
      onSuccessSound();
      onPartPass(1);
    } else {
      onErrorSound();
    }
  };

  const checkPart2 = (e: React.FormEvent) => {
    e.preventDefault();
    const res = gradeQuiz3Part(2, ans2);
    setRes2(res);
    if (res.correct) {
      onSuccessSound();
      onPartPass(2);
    } else {
      onErrorSound();
    }
  };

  return (
    <section className="max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
      <div className="bg-white border border-stone-200 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
        <div>
          <p className="text-sm font-bold text-rose-800 mb-1">
            H13 · Kuis 3 (Isian Singkat)
          </p>
          <h1 className="font-display text-3xl font-bold text-slate-900">
            Dua Kasus Isian Detektif
          </h1>
          <p className="text-base text-slate-600 mt-1">
            Isikan angka jawaban yang tepat. Jika belum tepat, bantuan gambar benda konkret akan muncul membantumu!
          </p>
        </div>

        {/* Soal 1 */}
        <form onSubmit={checkPart1} className="bg-stone-50 border border-stone-200 rounded-2xl p-5 space-y-4">
          <p className="text-lg font-bold text-slate-900">
            1. Ada 3 kantong, setiap kantong berisi 5 permen. Jumlah permen =
          </p>
          <StoryAnimationScene
            sceneId="H13_CANDY"
            revealResult={Boolean(res1?.correct)}
            compact
          />
          <div className="flex flex-wrap items-center gap-3">
            <label htmlFor="quiz3-part1" className="sr-only">
              Jawaban Soal 1 jumlah permen
            </label>
            <input
              id="quiz3-part1"
              type="number"
              inputMode="numeric"
              placeholder="Angka..."
              value={ans1}
              onChange={(e) => setAns1(e.target.value)}
              className="w-44 px-4 py-2.5 min-h-[48px] rounded-xl border-2 border-stone-300 bg-white font-math font-bold text-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-600"
            />
            <span className="font-bold text-slate-700">permen</span>
            <button
              type="submit"
              className="px-5 py-2.5 min-h-[48px] rounded-xl bg-amber-600 text-white hover:bg-amber-700 font-bold text-sm sm:text-base transition-colors"
            >
              Periksa Soal 1
            </button>
          </div>

          {res1 && (
            <div className="space-y-3">
              <div
                role="status"
                className={`rounded-xl p-3.5 border flex items-start gap-2.5 ${
                  res1.correct
                    ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
                    : 'bg-amber-50 border-amber-300 text-amber-950'
                }`}
              >
                {res1.correct ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
                ) : (
                  <AlertCircle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
                )}
                <p className="text-sm sm:text-base font-bold">{res1.message}</p>
              </div>
              {res1.showVisualHint && <CandyBagsVisual />}
            </div>
          )}
        </form>

        {/* Soal 2 */}
        <form onSubmit={checkPart2} className="bg-stone-50 border border-stone-200 rounded-2xl p-5 space-y-4">
          <p className="text-lg font-bold text-slate-900">
            2. Sebanyak 24 kartu dibagikan sama rata kepada 6 anak. Setiap anak mendapat ... kartu.
          </p>
          <StoryAnimationScene
            sceneId="H13_CARDS"
            revealResult={Boolean(res2?.correct)}
            compact
          />
          <div className="flex flex-wrap items-center gap-3">
            <label htmlFor="quiz3-part2" className="sr-only">
              Jawaban Soal 2 kartu tiap anak
            </label>
            <input
              id="quiz3-part2"
              type="number"
              inputMode="numeric"
              placeholder="Angka..."
              value={ans2}
              onChange={(e) => setAns2(e.target.value)}
              className="w-44 px-4 py-2.5 min-h-[48px] rounded-xl border-2 border-stone-300 bg-white font-math font-bold text-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-600"
            />
            <span className="font-bold text-slate-700">kartu</span>
            <button
              type="submit"
              className="px-5 py-2.5 min-h-[48px] rounded-xl bg-amber-600 text-white hover:bg-amber-700 font-bold text-sm sm:text-base transition-colors"
            >
              Periksa Soal 2
            </button>
          </div>

          {res2 && (
            <div className="space-y-3">
              <div
                role="status"
                className={`rounded-xl p-3.5 border flex items-start gap-2.5 ${
                  res2.correct
                    ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
                    : 'bg-amber-50 border-amber-300 text-amber-950'
                }`}
              >
                {res2.correct ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
                ) : (
                  <AlertCircle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
                )}
                <p className="text-sm sm:text-base font-bold">{res2.message}</p>
              </div>
              {res2.showVisualHint && <CardSharingVisual />}
            </div>
          )}
        </form>
      </div>
    </section>
  );
}
