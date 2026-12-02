import { useState } from 'react';
import {
  AlertCircle,
  BookMarked,
  CheckCircle2,
  ClipboardList,
  HelpCircle,
  Search,
  Sparkles,
  Trash2,
  Volume2,
} from 'lucide-react';
import { soundManager } from '../../utils/audio';
import {
  evaluateClueSorting,
  H06_TOKENS,
  H07_CASES,
  PEMANTIK_TOKENS,
  validatePemantikSelection,
  validateStoryNoteSlot,
} from '../../logic/detectiveLogic';
import { SafeIllustration } from '../ConcreteVisuals';
import { StoryAnimationScene } from '../StoryAnimationScene';

interface MissionFeedbackProps {
  onSuccessSound: () => void;
  onErrorSound: () => void;
  onClickSound: () => void;
  onComplete: () => void;
}

// H05 - Pemantik
export function PemantikScreen({
  onSuccessSound,
  onErrorSound,
  onClickSound,
  onComplete,
}: MissionFeedbackProps) {
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [checked, setChecked] = useState(false);

  const validation = validatePemantikSelection(selectedIds);

  const toggleToken = (id: string) => {
    onClickSound();
    setChecked(false);
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleCheck = () => {
    setChecked(true);
    if (validation.isComplete) {
      onSuccessSound();
      onComplete();
    } else {
      onErrorSound();
    }
  };

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
      <div className="bg-white border border-stone-200 rounded-3xl p-6 sm:p-8 shadow-sm">
        <p className="text-sm font-bold text-emerald-800 mb-1">
          H05 · Misi 1: Pemantik Masalah
        </p>
        <h1 className="font-display text-3xl font-bold text-slate-900 mb-2">
          Misteri Rak Buku Perpustakaan
        </h1>
        <p className="text-base text-slate-600 mb-6">
          Klik potongan kalimat pada cerita di bawah yang merupakan <strong>petunjuk penting</strong> (jumlah awal, jumlah tambahan, dan apa yang ditanyakan).
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-5 rounded-2xl overflow-hidden border border-stone-200 bg-amber-50">
            <SafeIllustration
              src="/src/assets/images/library_bookshelf_1796192380425.jpg"
              alt="Rak buku kayu di perpustakaan sekolah yang berisi buku cerita berwarna-warni"
              titleFallback="Rak Buku Perpustakaan"
              className="w-full h-full min-h-[240px] object-cover"
            />
          </div>

          <div className="lg:col-span-7 flex flex-col justify-between gap-5">
            <div className="bg-stone-50 border border-stone-200 rounded-2xl p-5 sm:p-6">
              <div className="flex items-center gap-2 text-sm font-bold text-amber-800 mb-3">
                <BookMarked className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Ketuk 3 Petunjuk Penting di Dalam Cerita:</span>
              </div>

              <div className="flex flex-wrap gap-2.5 leading-relaxed">
                {PEMANTIK_TOKENS.map((token) => {
                  const isSelected = selectedIds.includes(token.id);
                  return (
                    <button
                      key={token.id}
                      type="button"
                      onClick={() => toggleToken(token.id)}
                      aria-pressed={isSelected}
                      className={`px-4 py-2.5 min-h-[44px] rounded-xl text-base sm:text-lg font-bold border transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600 ${
                        isSelected
                          ? 'bg-amber-100 border-amber-600 text-amber-950 shadow-sm'
                          : 'bg-white border-stone-300 text-slate-800 hover:border-amber-400'
                      }`}
                    >
                      {token.label}
                    </button>
                  );
                })}
              </div>

              <div className="mt-5 pt-4 border-t border-stone-200 flex flex-wrap items-center justify-between gap-3">
                <p className="text-sm font-semibold text-slate-600">
                  Terpilih: <span className="font-math font-bold text-slate-900">{selectedIds.length}</span> potongan
                </p>
                <button
                  type="button"
                  onClick={handleCheck}
                  className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[44px] rounded-xl bg-amber-600 text-white hover:bg-amber-700 font-bold text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600"
                >
                  <Search className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Periksa Petunjuk</span>
                </button>
              </div>
            </div>

            {checked && (
              <div
                role="status"
                className={`rounded-2xl p-4 border flex items-start gap-3 ${
                  validation.isComplete
                    ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
                    : 'bg-amber-50 border-amber-300 text-amber-950'
                }`}
              >
                {validation.isComplete ? (
                  <CheckCircle2 className="w-6 h-6 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
                ) : (
                  <AlertCircle className="w-6 h-6 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
                )}
                <div>
                  <p className="font-bold text-base">
                    {validation.isComplete ? 'Berhasil!' : 'Periksa Kembali'}
                  </p>
                  <p className="text-sm sm:text-base mt-0.5">{validation.message}</p>
                  {validation.isComplete && (
                    <p className="font-math text-sm font-bold text-emerald-800 mt-2">
                      Jadi, kita dapat menghitung: 24 + 13 = 37 buku cerita.
                    </p>
                  )}
                </div>
              </div>
            )}

            <StoryAnimationScene
              sceneId="H05_LIBRARY"
              revealResult={validation.isComplete}
              compact
            />
          </div>
        </div>
      </div>
    </section>
  );
}

// H06 - Membaca Cerita
export function ReadingStoryScreen({
  onSuccessSound,
  onErrorSound,
  onClickSound,
  onComplete,
}: MissionFeedbackProps) {
  const [activeSlot, setActiveSlot] = useState<'diketahui' | 'ditanya'>('diketahui');
  const [diketahuiIds, setDiketahuiIds] = useState<string[]>([]);
  const [ditanyaIds, setDitanyaIds] = useState<string[]>([]);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const handleTokenClick = (tokenId: string) => {
    const result = validateStoryNoteSlot(tokenId, activeSlot);
    if (!result.valid) {
      onErrorSound();
      setFeedback({ type: 'error', text: result.message });
      return;
    }

    onSuccessSound();
    setFeedback({ type: 'success', text: result.message });

    if (activeSlot === 'diketahui') {
      setDiketahuiIds((prev) => {
        const next = prev.includes(tokenId) ? prev : [...prev, tokenId];
        if (next.length === 2 && ditanyaIds.length === 1) {
          onComplete();
        }
        return next;
      });
    } else {
      setDitanyaIds((prev) => {
        const next = prev.includes(tokenId) ? prev : [...prev, tokenId];
        if (diketahuiIds.length === 2 && next.length === 1) {
          onComplete();
        }
        return next;
      });
    }
  };

  const isAllComplete = diketahuiIds.length === 2 && ditanyaIds.length === 1;

  const handleReset = () => {
    onClickSound();
    setDiketahuiIds([]);
    setDitanyaIds([]);
    setFeedback(null);
    setActiveSlot('diketahui');
  };

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
      <div className="bg-white border border-stone-200 rounded-3xl p-6 sm:p-8 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
          <div>
            <p className="text-sm font-bold text-sky-800 mb-1">
              H06 · Misi 2: Membaca Cerita
            </p>
            <h1 className="font-display text-3xl font-bold text-slate-900">
              Kotak Catatan Detektif: Cerita Stiker Rani
            </h1>
            <p className="text-base text-slate-600 mt-1">
              Pilih kotak catatan tujuan di bawah, lalu ketuk potongan cerita yang sesuai untuk memasukkannya.
            </p>
          </div>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-2 px-4 py-2 min-h-[44px] rounded-xl border border-stone-300 bg-stone-50 text-slate-700 hover:bg-stone-100 font-bold text-sm"
          >
            <Trash2 className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Kosongkan Catatan</span>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-5 rounded-2xl overflow-hidden border border-stone-200 bg-amber-50">
            <SafeIllustration
              src="/src/assets/images/sticker_collection_1796192382071.jpg"
              alt="Koleksi stiker bintang, roket, bunga, dan kucing lucu di atas meja belajar"
              titleFallback="Koleksi Stiker Rani"
              className="w-full h-full min-h-[230px] object-cover"
            />
          </div>

          <div className="lg:col-span-7 flex flex-col gap-5">
            <div className="bg-stone-50 border border-stone-200 rounded-2xl p-5">
              <p className="text-sm font-bold text-slate-700 mb-3">
                Cerita (ketuk potongan teks untuk mencatat):
              </p>
              <div className="flex flex-wrap gap-2">
                {H06_TOKENS.map((token) => {
                  const placed =
                    diketahuiIds.includes(token.id) || ditanyaIds.includes(token.id);
                  return (
                    <button
                      key={token.id}
                      type="button"
                      onClick={() => handleTokenClick(token.id)}
                      className={`px-3.5 py-2.5 min-h-[44px] rounded-xl text-base sm:text-lg font-bold border transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600 ${
                        placed
                          ? 'bg-emerald-100 border-emerald-500 text-emerald-950'
                          : 'bg-white border-stone-300 text-slate-900 hover:border-sky-500'
                      }`}
                    >
                      {token.text}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <button
                type="button"
                onClick={() => {
                  onClickSound();
                  setActiveSlot('diketahui');
                }}
                aria-pressed={activeSlot === 'diketahui'}
                className={`text-left rounded-2xl p-4 border-2 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600 ${
                  activeSlot === 'diketahui'
                    ? 'bg-sky-50 border-sky-600'
                    : 'bg-white border-stone-200 hover:border-stone-300'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="inline-flex items-center gap-1.5 font-display font-bold text-base text-slate-900">
                    <ClipboardList className="w-4 h-4 text-sky-700 shrink-0" aria-hidden="true" />
                    Apa yang diketahui?
                  </span>
                  <span className="text-xs font-bold text-sky-800">
                    {activeSlot === 'diketahui' ? 'Sedang Dipilih' : 'Klik untuk isi'}
                  </span>
                </div>
                {diketahuiIds.length === 0 ? (
                  <p className="text-sm text-slate-500 italic">Belum ada catatan (butuh 2)</p>
                ) : (
                  <ul className="space-y-1 text-sm font-bold text-slate-800">
                    {diketahuiIds.map((id) => (
                      <li key={id} className="flex items-center gap-1.5">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" aria-hidden="true" />
                        <span>{H06_TOKENS.find((t) => t.id === id)?.text}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </button>

              <button
                type="button"
                onClick={() => {
                  onClickSound();
                  setActiveSlot('ditanya');
                }}
                aria-pressed={activeSlot === 'ditanya'}
                className={`text-left rounded-2xl p-4 border-2 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600 ${
                  activeSlot === 'ditanya'
                    ? 'bg-amber-50 border-amber-600'
                    : 'bg-white border-stone-200 hover:border-stone-300'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="inline-flex items-center gap-1.5 font-display font-bold text-base text-slate-900">
                    <HelpCircle className="w-4 h-4 text-amber-700 shrink-0" aria-hidden="true" />
                    Apa yang ditanyakan?
                  </span>
                  <span className="text-xs font-bold text-amber-800">
                    {activeSlot === 'ditanya' ? 'Sedang Dipilih' : 'Klik untuk isi'}
                  </span>
                </div>
                {ditanyaIds.length === 0 ? (
                  <p className="text-sm text-slate-500 italic">Belum ada catatan (butuh 1)</p>
                ) : (
                  <ul className="space-y-1 text-sm font-bold text-slate-800">
                    {ditanyaIds.map((id) => (
                      <li key={id} className="flex items-center gap-1.5">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" aria-hidden="true" />
                        <span>{H06_TOKENS.find((t) => t.id === id)?.text}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </button>
            </div>

            {feedback && (
              <div
                role="status"
                className={`rounded-2xl p-4 border flex items-start gap-3 ${
                  feedback.type === 'success'
                    ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
                    : 'bg-rose-50 border-rose-300 text-rose-950'
                }`}
              >
                {feedback.type === 'success' ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
                ) : (
                  <AlertCircle className="w-5 h-5 text-rose-700 shrink-0 mt-0.5" aria-hidden="true" />
                )}
                <div>
                  <p className="font-bold text-sm sm:text-base">{feedback.text}</p>
                  {isAllComplete && (
                    <p className="text-sm font-bold text-emerald-800 mt-1">
                      Semua catatan lengkap! Sisa stiker Rani adalah 35 − 12 = 23 stiker.
                    </p>
                  )}
                </div>
              </div>
            )}

            <StoryAnimationScene
              sceneId="H06_STICKERS"
              revealResult={isAllComplete}
              compact
            />
          </div>
        </div>
      </div>
    </section>
  );
}

// H07 - Menemukan Petunjuk (Penting vs Pengecoh)
export function FindCluesScreen({
  onSuccessSound,
  onErrorSound,
  onClickSound,
  onComplete,
}: MissionFeedbackProps) {
  const [caseIndex, setCaseIndex] = useState(0);
  const [selections, setSelections] = useState<Record<string, 'penting' | 'pengecoh'>>({});
  const [evaluated, setEvaluated] = useState(false);

  const activeCase = H07_CASES[caseIndex];
  const evaluation = evaluateClueSorting(activeCase, selections);

  const handleChoose = (phraseId: string, category: 'penting' | 'pengecoh') => {
    onClickSound();
    setEvaluated(false);
    setSelections((prev) => ({ ...prev, [phraseId]: category }));
  };

  const handleCheck = () => {
    setEvaluated(true);
    if (evaluation.allCorrect) {
      onSuccessSound();
      if (caseIndex === H07_CASES.length - 1) {
        onComplete();
      }
    } else {
      onErrorSound();
    }
  };

  const switchCase = (idx: number) => {
    onClickSound();
    setCaseIndex(idx);
    setSelections({});
    setEvaluated(false);
  };

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
      <div className="bg-white border border-stone-200 rounded-3xl p-6 sm:p-8 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <p className="text-sm font-bold text-amber-800 mb-1">
              H07 · Misi 3: Menemukan Petunjuk
            </p>
            <h1 className="font-display text-3xl font-bold text-slate-900">
              Pilah Informasi Penting dan Pengecoh
            </h1>
            <p className="text-base text-slate-600 mt-1">
              Lingkari atau tandai mana kata kunci yang diperlukan untuk menghitung, dan mana yang hanya pengecoh cerita.
            </p>
          </div>

          <div className="flex items-center gap-1 p-1 bg-stone-100 rounded-xl shrink-0">
            {H07_CASES.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => switchCase(idx)}
                className={`px-3.5 py-2 min-h-[40px] rounded-lg text-xs sm:text-sm font-bold transition-colors whitespace-nowrap ${
                  caseIndex === idx
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {item.title.split(':')[0]}
              </button>
            ))}
          </div>
        </div>

        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5 mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <p className="text-xs font-bold text-amber-900 mb-1">{activeCase.title}</p>
            <p className="text-lg sm:text-xl font-bold text-slate-900 leading-relaxed">
              “{activeCase.storyFull}”
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              onClickSound();
              soundManager.speak(activeCase.storyFull);
            }}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] rounded-xl bg-white border border-amber-300 text-amber-950 hover:bg-amber-100 font-bold text-xs sm:text-sm whitespace-nowrap shrink-0 self-start sm:self-center"
          >
            <Volume2 className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Bacakan Cerita</span>
          </button>
        </div>

        <div className="mb-6">
          <StoryAnimationScene
            sceneId={caseIndex === 0 ? 'H07_MILK' : 'H07_PENCILS'}
            revealResult={evaluation.allCorrect}
            compact
          />
        </div>

        <div className="space-y-3 mb-6">
          {activeCase.phrases.map((phrase) => {
            const chosen = selections[phrase.id];
            return (
              <div
                key={phrase.id}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-2xl border border-stone-200 bg-stone-50"
              >
                <span
                  className={`text-base sm:text-lg font-bold ${
                    chosen === 'penting'
                      ? 'underline decoration-emerald-600 decoration-2 underline-offset-4 text-emerald-950'
                      : chosen === 'pengecoh'
                      ? 'line-through text-slate-500'
                      : 'text-slate-900'
                  }`}
                >
                  {phrase.text}
                </span>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => handleChoose(phrase.id, 'penting')}
                    aria-pressed={chosen === 'penting'}
                    className={`inline-flex items-center gap-1.5 px-4 py-2 min-h-[44px] rounded-xl text-sm font-bold border transition-colors ${
                      chosen === 'penting'
                        ? 'bg-emerald-600 text-white border-emerald-700'
                        : 'bg-white text-slate-800 border-stone-300 hover:bg-emerald-50'
                    }`}
                  >
                    <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Petunjuk Penting</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleChoose(phrase.id, 'pengecoh')}
                    aria-pressed={chosen === 'pengecoh'}
                    className={`inline-flex items-center gap-1.5 px-4 py-2 min-h-[44px] rounded-xl text-sm font-bold border transition-colors ${
                      chosen === 'pengecoh'
                        ? 'bg-slate-700 text-white border-slate-800'
                        : 'bg-white text-slate-800 border-stone-300 hover:bg-stone-100'
                    }`}
                  >
                    <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Pengecoh</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={handleCheck}
            className="inline-flex items-center gap-2 px-6 py-3 min-h-[44px] rounded-xl bg-amber-600 text-white hover:bg-amber-700 font-bold text-sm sm:text-base transition-colors"
          >
            <Sparkles className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Periksa Pemilahan</span>
          </button>

          {evaluation.allCorrect && caseIndex < H07_CASES.length - 1 && (
            <button
              type="button"
              onClick={() => switchCase(caseIndex + 1)}
              className="inline-flex items-center gap-2 px-5 py-3 min-h-[44px] rounded-xl bg-emerald-600 text-white hover:bg-emerald-700 font-bold text-sm transition-colors"
            >
              <span>Lanjut ke Kasus B &rarr;</span>
            </button>
          )}
        </div>

        {evaluated && (
          <div
            role="status"
            className={`mt-5 rounded-2xl p-4 border flex items-start gap-3 ${
              evaluation.allCorrect
                ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
                : 'bg-amber-50 border-amber-300 text-amber-950'
            }`}
          >
            {evaluation.allCorrect ? (
              <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
            ) : (
              <HelpCircle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
            )}
            <p className="text-sm sm:text-base font-bold">{evaluation.message}</p>
          </div>
        )}
      </div>
    </section>
  );
}
