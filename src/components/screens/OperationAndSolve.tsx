import { useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Divide,
  Lock,
  Minus,
  Plus,
  Sparkles,
  Volume2,
  X,
} from 'lucide-react';
import { soundManager } from '../../utils/audio';
import {
  evaluateOperationChoice,
  H08_MINI_STORIES,
  H09_MISSIONS,
  type MissionInput,
  validateMissionSubmission,
} from '../../logic/detectiveLogic';
import type { MathOperation } from '../../types/mpi';
import { OperationConcreteVisual } from '../ConcreteVisuals';
import { StoryAnimationScene, type StorySceneId } from '../StoryAnimationScene';

interface OperationScreenProps {
  onSuccessSound: () => void;
  onErrorSound: () => void;
  onClickSound: () => void;
  onComplete: () => void;
}

const OP_CARDS: Array<{
  op: MathOperation;
  name: string;
  meaning: string;
  colorClass: string;
}> = [
  {
    op: '+',
    name: 'Penjumlahan',
    meaning: 'menggabungkan / bertambah',
    colorClass: 'bg-sky-50 border-sky-200 text-sky-900',
  },
  {
    op: '-',
    name: 'Pengurangan',
    meaning: 'diambil / berkurang / sisa',
    colorClass: 'bg-emerald-50 border-emerald-200 text-emerald-900',
  },
  {
    op: '×',
    name: 'Perkalian',
    meaning: 'kelompok sama banyak',
    colorClass: 'bg-amber-50 border-amber-200 text-amber-900',
  },
  {
    op: '÷',
    name: 'Pembagian',
    meaning: 'dibagi rata / berapa tiap kelompok',
    colorClass: 'bg-rose-50 border-rose-200 text-rose-900',
  },
];

// H08 - Memilih Operasi
export function ChooseOperationScreen({
  onSuccessSound,
  onErrorSound,
  onClickSound,
  onComplete,
}: OperationScreenProps) {
  const [storyIdx, setStoryIdx] = useState(0);
  const [solvedIds, setSolvedIds] = useState<string[]>([]);
  const [feedback, setFeedback] = useState<{ correct: boolean; message: string } | null>(null);

  const currentStory = H08_MINI_STORIES[storyIdx];

  const handlePickOp = (op: MathOperation) => {
    const result = evaluateOperationChoice(currentStory.id, op);
    setFeedback(result);
    if (result.correct) {
      onSuccessSound();
      if (!solvedIds.includes(currentStory.id)) {
        const nextSolved = [...solvedIds, currentStory.id];
        setSolvedIds(nextSolved);
        if (nextSolved.length === H08_MINI_STORIES.length) {
          onComplete();
        }
      }
    } else {
      onErrorSound();
    }
  };

  const handleSelectStory = (idx: number) => {
    onClickSound();
    setStoryIdx(idx);
    setFeedback(null);
  };

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
      <div className="bg-white border border-stone-200 rounded-3xl p-6 sm:p-8 shadow-sm">
        <p className="text-sm font-bold text-emerald-800 mb-1">
          H08 · Misi 4: Memilih Operasi Hitung
        </p>
        <h1 className="font-display text-3xl font-bold text-slate-900 mb-2">
          Papan 4 Operasi Detektif & Benda Konkret
        </h1>
        <p className="text-base text-slate-600 mb-6">
          Pahami arti keempat operasi lewat gambar kancing, lalu pilih simbol yang cocok untuk setiap cerita di bawah!
        </p>

        {/* 4 Operation Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {OP_CARDS.map((card) => (
            <div
              key={card.op}
              className={`rounded-2xl border p-4 flex flex-col justify-between gap-3 ${card.colorClass}`}
            >
              <div className="flex items-center justify-between">
                <span className="font-display font-bold text-lg">{card.name}</span>
                <span className="font-math text-2xl font-bold w-10 h-10 rounded-xl bg-white border border-current/20 flex items-center justify-center">
                  {card.op}
                </span>
              </div>
              <div className="bg-white rounded-xl p-2 border border-stone-200">
                <OperationConcreteVisual operation={card.op} />
              </div>
              <p className="text-sm font-bold leading-snug">{card.meaning}</p>
            </div>
          ))}
        </div>

        {/* Mini-Stories Quiz */}
        <div className="bg-stone-50 border border-stone-200 rounded-2xl p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <h2 className="font-display text-xl font-bold text-slate-900">
              Latihan Mini-Cerita ({solvedIds.length}/{H08_MINI_STORIES.length} Terpecahkan)
            </h2>
            <div className="flex items-center gap-1 p-1 bg-white border border-stone-200 rounded-xl">
              {H08_MINI_STORIES.map((story, idx) => {
                const isSolved = solvedIds.includes(story.id);
                return (
                  <button
                    key={story.id}
                    type="button"
                    onClick={() => handleSelectStory(idx)}
                    className={`px-3 py-1.5 min-h-[36px] rounded-lg text-xs font-bold transition-colors ${
                      storyIdx === idx
                        ? 'bg-amber-600 text-white'
                        : isSolved
                        ? 'bg-emerald-100 text-emerald-900'
                        : 'text-slate-700 hover:bg-stone-100'
                    }`}
                  >
                    Cerita {idx + 1} {isSolved ? '✓' : ''}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="bg-white border border-stone-200 rounded-2xl p-5 mb-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <p className="text-lg sm:text-xl font-bold text-slate-900 leading-relaxed">
              “{currentStory.story}”
            </p>
            <button
              type="button"
              onClick={() => soundManager.speak(currentStory.story)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] rounded-xl bg-amber-50 border border-amber-300 text-amber-950 hover:bg-amber-100 font-bold text-xs sm:text-sm whitespace-nowrap shrink-0 self-start sm:self-center"
            >
              <Volume2 className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Bacakan Cerita</span>
            </button>
          </div>

          <div className="mb-5">
            <StoryAnimationScene
              sceneId={
                ({
                  op_plus: 'H08_PLUS',
                  op_minus: 'H08_MINUS',
                  op_times: 'H08_TIMES',
                  op_divide: 'H08_DIVIDE',
                }[currentStory.id] ?? 'H08_PLUS') as StorySceneId
              }
              revealResult={solvedIds.includes(currentStory.id)}
              compact
            />
          </div>

          <p className="text-sm font-bold text-slate-700 mb-3">
            Pilih operasi hitung yang tepat untuk cerita ini:
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-5">
            {OP_CARDS.map((card) => (
              <button
                key={card.op}
                type="button"
                onClick={() => handlePickOp(card.op)}
                className="flex items-center justify-center gap-2.5 px-4 py-3.5 min-h-[52px] rounded-xl bg-white border-2 border-stone-300 hover:border-amber-500 hover:bg-amber-50 font-display font-bold text-base text-slate-900 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600"
              >
                <span className="font-math text-2xl font-bold text-amber-700">{card.op}</span>
                <span>{card.name}</span>
              </button>
            ))}
          </div>

          {feedback && (
            <div
              role="status"
              className={`rounded-2xl p-4 border flex items-start justify-between gap-3 ${
                feedback.correct
                  ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
                  : 'bg-amber-50 border-amber-300 text-amber-950'
              }`}
            >
              <div className="flex items-start gap-3">
                {feedback.correct ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
                ) : (
                  <AlertCircle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
                )}
                <p className="text-sm sm:text-base font-bold">{feedback.message}</p>
              </div>
              {feedback.correct && storyIdx < H08_MINI_STORIES.length - 1 && (
                <button
                  type="button"
                  onClick={() => handleSelectStory(storyIdx + 1)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 min-h-[40px] rounded-xl bg-emerald-600 text-white hover:bg-emerald-700 font-bold text-xs sm:text-sm whitespace-nowrap shrink-0"
                >
                  <span>Cerita Berikutnya</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

// H09 - Misi Pemecahan (4 Kartu Misi Kontekstual)
interface SolveMissionsScreenProps extends OperationScreenProps {
  onMissionsUpdate: (count: number) => void;
}

const EMPTY_INPUT: MissionInput = {
  diketahui: '',
  ditanya: '',
  operation: '',
  calcNum1: '',
  calcNum2: '',
  answer: '',
  reason: '',
};

export function SolveMissionsScreen({
  onSuccessSound,
  onErrorSound,
  onClickSound,
  onComplete,
  onMissionsUpdate,
}: SolveMissionsScreenProps) {
  const [missionIdx, setMissionIdx] = useState(0);
  const [inputsById, setInputsById] = useState<Record<string, MissionInput>>({
    A: { ...EMPTY_INPUT },
    B: { ...EMPTY_INPUT },
    C: { ...EMPTY_INPUT },
    D: { ...EMPTY_INPUT },
  });
  const [solvedMap, setSolvedMap] = useState<Record<string, boolean>>({});
  const [validationState, setValidationState] = useState<{
    isValid: boolean;
    stepErrors: Partial<Record<keyof MissionInput, string>>;
    feedback: string;
  } | null>(null);

  const mission = H09_MISSIONS[missionIdx];
  const currentInput = inputsById[mission.id];

  const updateField = <K extends keyof MissionInput>(field: K, value: MissionInput[K]) => {
    setValidationState(null);
    setInputsById((prev) => ({
      ...prev,
      [mission.id]: {
        ...prev[mission.id],
        [field]: value,
      },
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const res = validateMissionSubmission(mission, currentInput);
    setValidationState(res);

    if (res.isValid) {
      onSuccessSound();
      const nextSolved = { ...solvedMap, [mission.id]: true };
      setSolvedMap(nextSolved);
      const count = Object.values(nextSolved).filter(Boolean).length;
      onMissionsUpdate(count);
      if (count === H09_MISSIONS.length) {
        onComplete();
      }
    } else {
      onErrorSound();
    }
  };

  const [lockNotice, setLockNotice] = useState('');

  const switchMission = (idx: number) => {
    const canOpen = idx === 0 || Boolean(solvedMap[H09_MISSIONS[idx - 1].id]);
    if (!canOpen) {
      onErrorSound();
      setLockNotice(
        `Selesaikan ${H09_MISSIONS[idx - 1].title} terlebih dahulu secara berurutan!`
      );
      return;
    }
    onClickSound();
    setLockNotice('');
    setMissionIdx(idx);
    setValidationState(null);
  };

  const solvedCount = Object.values(solvedMap).filter(Boolean).length;

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
      <div className="bg-white border border-stone-200 rounded-3xl p-6 sm:p-8 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
          <div>
            <p className="text-sm font-bold text-sky-800 mb-1">
              H09 · Misi 5: Misi Pemecahan ({solvedCount}/4 Misi Selesai)
            </p>
            <h1 className="font-display text-3xl font-bold text-slate-900">
              Pecahkan 4 Kasus Sehari-hari
            </h1>
            <p className="text-base text-slate-600 mt-1">
              Selesaikan misi secara berurutan dari Misi A sampai Misi D dengan melengkapi semua langkah detektif.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 p-1 bg-stone-100 rounded-xl shrink-0">
            {H09_MISSIONS.map((m, idx) => {
              const isSolved = Boolean(solvedMap[m.id]);
              const isUnlocked = idx === 0 || Boolean(solvedMap[H09_MISSIONS[idx - 1].id]);
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => switchMission(idx)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] rounded-lg text-xs sm:text-sm font-bold transition-colors whitespace-nowrap ${
                    missionIdx === idx
                      ? 'bg-amber-600 text-white shadow-sm'
                      : isSolved
                      ? 'bg-emerald-100 text-emerald-900'
                      : isUnlocked
                      ? 'text-slate-700 hover:bg-white'
                      : 'text-slate-500 bg-stone-100 hover:bg-stone-200'
                  }`}
                >
                  {!isUnlocked && <Lock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />}
                  <span>
                    Misi {m.id} · {m.contextName} {isSolved ? '✓' : ''}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {lockNotice && (
          <div
            role="status"
            className="mb-4 rounded-xl p-3 bg-amber-50 border border-amber-300 text-amber-950 text-sm font-bold flex items-center gap-2"
          >
            <Lock className="w-4 h-4 text-amber-700 shrink-0" aria-hidden="true" />
            <span>{lockNotice}</span>
          </div>
        )}

        {/* Story Box */}
        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5 mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <p className="text-sm font-bold text-amber-900 mb-1">{mission.title}</p>
            <p className="text-lg sm:text-xl font-bold text-slate-900 leading-relaxed">
              “{mission.story}”
            </p>
          </div>
          <button
            type="button"
            onClick={() => soundManager.speak(mission.story)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] rounded-xl bg-white border border-amber-300 text-amber-950 hover:bg-amber-100 font-bold text-xs sm:text-sm whitespace-nowrap shrink-0 self-start sm:self-center"
          >
            <Volume2 className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Bacakan Cerita</span>
          </button>
        </div>

        <div className="mb-6">
          <StoryAnimationScene
            sceneId={`H09_${mission.id}` as StorySceneId}
            revealResult={Boolean(solvedMap[mission.id])}
            compact
          />
        </div>

        <form key={mission.id} onSubmit={handleSubmit} className="space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Step 1: Diketahui */}
            <fieldset className="bg-stone-50 border border-stone-200 rounded-2xl p-4">
              <legend className="font-display font-bold text-base text-slate-900 px-2">
                1. Diketahui
              </legend>
              <div className="space-y-2 mt-1">
                {mission.diketahuiOptions.map((opt) => (
                  <label
                    key={opt}
                    className={`flex items-center gap-3 p-3 rounded-xl border cursor-pointer text-sm font-bold transition-colors ${
                      currentInput.diketahui === opt
                        ? 'bg-sky-50 border-sky-500 text-sky-950'
                        : 'bg-white border-stone-200 text-slate-800 hover:border-stone-300'
                    }`}
                  >
                    <input
                      type="radio"
                      name={`diketahui-${mission.id}`}
                      value={opt}
                      checked={currentInput.diketahui === opt}
                      onChange={() => {
                        onClickSound();
                        updateField('diketahui', opt);
                      }}
                      className="w-4 h-4 accent-amber-600 shrink-0"
                    />
                    <span>{opt}</span>
                  </label>
                ))}
              </div>
              {validationState?.stepErrors.diketahui && (
                <p className="text-xs font-bold text-rose-700 mt-2">
                  {validationState.stepErrors.diketahui}
                </p>
              )}
            </fieldset>

            {/* Step 2: Ditanya */}
            <fieldset className="bg-stone-50 border border-stone-200 rounded-2xl p-4">
              <legend className="font-display font-bold text-base text-slate-900 px-2">
                2. Ditanya
              </legend>
              <div className="space-y-2 mt-1">
                {mission.ditanyaOptions.map((opt) => (
                  <label
                    key={opt}
                    className={`flex items-center gap-3 p-3 rounded-xl border cursor-pointer text-sm font-bold transition-colors ${
                      currentInput.ditanya === opt
                        ? 'bg-sky-50 border-sky-500 text-sky-950'
                        : 'bg-white border-stone-200 text-slate-800 hover:border-stone-300'
                    }`}
                  >
                    <input
                      type="radio"
                      name={`ditanya-${mission.id}`}
                      value={opt}
                      checked={currentInput.ditanya === opt}
                      onChange={() => {
                        onClickSound();
                        updateField('ditanya', opt);
                      }}
                      className="w-4 h-4 accent-amber-600 shrink-0"
                    />
                    <span>{opt}</span>
                  </label>
                ))}
              </div>
              {validationState?.stepErrors.ditanya && (
                <p className="text-xs font-bold text-rose-700 mt-2">
                  {validationState.stepErrors.ditanya}
                </p>
              )}
            </fieldset>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Step 3 & 4: Operasi & Perhitungan */}
            <div className="bg-stone-50 border border-stone-200 rounded-2xl p-4 space-y-4">
              <div>
                <p className="font-display font-bold text-base text-slate-900 mb-2">
                  3. Pilih Operasi Hitung
                </p>
                <div className="grid grid-cols-4 gap-2">
                  {(['+', '-', '×', '÷'] as MathOperation[]).map((op) => (
                    <button
                      key={op}
                      type="button"
                      onClick={() => {
                        onClickSound();
                        updateField('operation', op);
                      }}
                      aria-pressed={currentInput.operation === op}
                      aria-label={`Operasi ${op}`}
                      className={`min-h-[48px] rounded-xl font-math text-2xl font-bold border-2 transition-colors flex items-center justify-center ${
                        currentInput.operation === op
                          ? 'bg-amber-600 text-white border-amber-700'
                          : 'bg-white text-slate-900 border-stone-300 hover:border-amber-400'
                      }`}
                    >
                      {op === '+' && <Plus className="w-5 h-5" aria-hidden="true" />}
                      {op === '-' && <Minus className="w-5 h-5" aria-hidden="true" />}
                      {op === '×' && <X className="w-5 h-5" aria-hidden="true" />}
                      {op === '÷' && <Divide className="w-5 h-5" aria-hidden="true" />}
                    </button>
                  ))}
                </div>
                {validationState?.stepErrors.operation && (
                  <p className="text-xs font-bold text-rose-700 mt-2">
                    {validationState.stepErrors.operation}
                  </p>
                )}
              </div>

              <div>
                <p className="font-display font-bold text-base text-slate-900 mb-2">
                  4. Perhitungan &amp; Jawaban
                </p>
                <div className="flex flex-wrap items-center gap-2">
                  <label className="sr-only" htmlFor={`num1-${mission.id}`}>
                    Angka pertama
                  </label>
                  <input
                    id={`num1-${mission.id}`}
                    type="number"
                    inputMode="numeric"
                    placeholder="Angka 1"
                    value={currentInput.calcNum1}
                    onChange={(e) => updateField('calcNum1', e.target.value)}
                    className="w-24 px-3 py-2.5 min-h-[44px] rounded-xl border border-stone-300 bg-white font-math font-bold text-lg text-center text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-600"
                  />
                  <span className="font-math font-bold text-xl text-slate-700 px-1">
                    {currentInput.operation || '?'}
                  </span>
                  <label className="sr-only" htmlFor={`num2-${mission.id}`}>
                    Angka kedua
                  </label>
                  <input
                    id={`num2-${mission.id}`}
                    type="number"
                    inputMode="numeric"
                    placeholder="Angka 2"
                    value={currentInput.calcNum2}
                    onChange={(e) => updateField('calcNum2', e.target.value)}
                    className="w-24 px-3 py-2.5 min-h-[44px] rounded-xl border border-stone-300 bg-white font-math font-bold text-lg text-center text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-600"
                  />
                  <span className="font-math font-bold text-xl text-slate-700 px-1">=</span>
                  <label className="sr-only" htmlFor={`ans-${mission.id}`}>
                    Hasil jawaban
                  </label>
                  <input
                    id={`ans-${mission.id}`}
                    type="number"
                    inputMode="numeric"
                    placeholder="Hasil"
                    value={currentInput.answer}
                    onChange={(e) => updateField('answer', e.target.value)}
                    className="w-24 px-3 py-2.5 min-h-[44px] rounded-xl border-2 border-amber-400 bg-white font-math font-bold text-lg text-center text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-600"
                  />
                  <span className="font-bold text-sm text-slate-700">{mission.unit}</span>
                </div>
                {(validationState?.stepErrors.calcNum1 || validationState?.stepErrors.answer) && (
                  <p className="text-xs font-bold text-rose-700 mt-2">
                    {validationState.stepErrors.calcNum1 || validationState.stepErrors.answer}
                  </p>
                )}
              </div>
            </div>

            {/* Step 5: Alasan Singkat */}
            <fieldset className="bg-stone-50 border border-stone-200 rounded-2xl p-4">
              <legend className="font-display font-bold text-base text-slate-900 px-2">
                5. Pilih Alasan Singkat
              </legend>
              <div className="space-y-2 mt-1">
                {mission.reasonOptions.map((opt) => (
                  <label
                    key={opt}
                    className={`flex items-center gap-3 p-3 rounded-xl border cursor-pointer text-sm font-bold transition-colors ${
                      currentInput.reason === opt
                        ? 'bg-sky-50 border-sky-500 text-sky-950'
                        : 'bg-white border-stone-200 text-slate-800 hover:border-stone-300'
                    }`}
                  >
                    <input
                      type="radio"
                      name={`reason-${mission.id}`}
                      value={opt}
                      checked={currentInput.reason === opt}
                      onChange={() => {
                        onClickSound();
                        updateField('reason', opt);
                      }}
                      className="w-4 h-4 accent-amber-600 shrink-0"
                    />
                    <span>{opt}</span>
                  </label>
                ))}
              </div>
              {validationState?.stepErrors.reason && (
                <p className="text-xs font-bold text-rose-700 mt-2">
                  {validationState.stepErrors.reason}
                </p>
              )}
            </fieldset>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4">
            <button
              type="submit"
              className="inline-flex items-center gap-2 px-6 py-3 min-h-[48px] rounded-xl bg-amber-600 text-white hover:bg-amber-700 font-bold text-base transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600"
            >
              <Sparkles className="w-5 h-5 shrink-0" aria-hidden="true" />
              <span>Periksa Jawaban Misi {mission.id}</span>
            </button>

            {solvedMap[mission.id] && missionIdx < H09_MISSIONS.length - 1 && (
              <button
                type="button"
                onClick={() => switchMission(missionIdx + 1)}
                className="inline-flex items-center gap-2 px-5 py-3 min-h-[48px] rounded-xl bg-emerald-600 text-white hover:bg-emerald-700 font-bold text-sm sm:text-base transition-colors"
              >
                <span>Lanjut ke Misi {H09_MISSIONS[missionIdx + 1].id}</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>
            )}
          </div>
        </form>

        {validationState && (
          <div
            role="status"
            className={`mt-5 rounded-2xl p-4 border flex items-start gap-3 ${
              validationState.isValid
                ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
                : 'bg-rose-50 border-rose-300 text-rose-950'
            }`}
          >
            {validationState.isValid ? (
              <CheckCircle2 className="w-6 h-6 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
            ) : (
              <AlertCircle className="w-6 h-6 text-rose-700 shrink-0 mt-0.5" aria-hidden="true" />
            )}
            <p className="text-sm sm:text-base font-bold">{validationState.feedback}</p>
          </div>
        )}
      </div>
    </section>
  );
}
