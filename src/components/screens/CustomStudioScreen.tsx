import { useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Dice5,
  Divide,
  Eye,
  EyeOff,
  ImagePlus,
  Minus,
  Play,
  Plus,
  RotateCcw,
  Sparkles,
  Trash2,
  Volume2,
  X,
} from 'lucide-react';
import {
  computeCustomStoryResult,
  CUSTOM_THEMES,
  type CustomSceneStage,
  type CustomStoryConfig,
  type CustomThemeKey,
  DEFAULT_CUSTOM_CONFIG,
  moveCustomStage,
  sanitizeCustomImageUrl,
  sanitizeFreeNumber,
} from '../../logic/customAnimationLogic';
import type { MathOperation } from '../../types/mpi';
import { CustomAnimationCanvas } from '../CustomAnimationCanvas';
import { CustomObjectThumbnail } from '../CustomObjectGraphic';

interface CustomStudioScreenProps {
  onClickSound: () => void;
  onSuccessSound: () => void;
  onSpeakText: (text: string) => void;
}

const STAGE_TITLES: Record<CustomSceneStage, string> = {
  awal: 'Keadaan Awal',
  kejadian: 'Kejadian Cerita',
  hasil: 'Hasil & Pertanyaan',
};

export function CustomStudioScreen({
  onClickSound,
  onSuccessSound,
  onSpeakText,
}: CustomStudioScreenProps) {
  const [config, setConfig] = useState<CustomStoryConfig>(DEFAULT_CUSTOM_CONFIG);
  const [replayKey, setReplayKey] = useState(0);
  const [activeStage, setActiveStage] = useState<CustomSceneStage | 'all'>('all');

  const evaluation = computeCustomStoryResult(config);

  const updateConfig = (patch: Partial<CustomStoryConfig>) => {
    setConfig((prev) => ({ ...prev, ...patch }));
    setReplayKey((k) => k + 1);
  };

  const handleRandomize = () => {
    onSuccessSound();
    const ops: MathOperation[] = ['+', '-', '×', '÷'];
    const themes = Object.keys(CUSTOM_THEMES) as CustomThemeKey[];
    const actors = ['Siti', 'Budi', 'Rani', 'Edo', 'Dina', 'Lani'];
    const op = ops[Math.floor(Math.random() * ops.length)];
    const theme = themes[Math.floor(Math.random() * themes.length)];
    const actor = actors[Math.floor(Math.random() * actors.length)];

    let n1 = 12;
    let n2 = 5;
    if (op === '+') {
      n1 = Math.floor(Math.random() * 40) + 10;
      n2 = Math.floor(Math.random() * 25) + 5;
    } else if (op === '-') {
      n1 = Math.floor(Math.random() * 40) + 20;
      n2 = Math.floor(Math.random() * 18) + 3;
    } else if (op === '×') {
      n1 = Math.floor(Math.random() * 5) + 2;
      n2 = Math.floor(Math.random() * 7) + 3;
    } else {
      n2 = Math.floor(Math.random() * 5) + 2;
      n1 = n2 * (Math.floor(Math.random() * 6) + 2);
    }

    setActiveStage('all');
    updateConfig({
      operation: op,
      num1: n1,
      num2: n2,
      theme,
      unitName: CUSTOM_THEMES[theme].defaultUnit,
      actorName: actor,
    });
  };

  const handleMoveStage = (fromIdx: number, toIdx: number) => {
    onClickSound();
    setConfig((prev) => ({
      ...prev,
      stageOrder: moveCustomStage(prev.stageOrder, fromIdx, toIdx),
    }));
  };

  const handleImageUpload = (file?: File) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        const safe = sanitizeCustomImageUrl(reader.result);
        if (safe) {
          onSuccessSound();
          updateConfig({ customImageUrl: safe });
        }
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
      <div className="bg-white border border-stone-200 rounded-3xl p-6 sm:p-8 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <p className="text-sm font-bold text-amber-800 mb-1">
              Studio Animasi Custom · Angka Bebas
            </p>
            <h1 className="font-display text-3xl font-bold text-slate-900">
              Susun Soal Cerita &amp; Animasi Sendiri
            </h1>
            <p className="text-base text-slate-600 mt-1">
              Pilih operasi hitung, masukkan angka bebas, tentukan benda cerita, lalu susun urutan tahapan animasinya.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleRandomize}
              className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-xl bg-sky-600 text-white hover:bg-sky-700 font-bold text-sm transition-colors"
            >
              <Dice5 className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Acak Soal Bebas</span>
            </button>

            <button
              type="button"
              onClick={() => {
                onClickSound();
                setActiveStage('all');
                updateConfig({ ...DEFAULT_CUSTOM_CONFIG, customImageUrl: undefined });
              }}
              className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-xl border border-stone-300 bg-stone-50 text-slate-800 hover:bg-stone-100 font-bold text-sm"
            >
              <RotateCcw className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Reset</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Panel: Free Number & Theme Controls */}
          <div className="lg:col-span-5 bg-stone-50 border border-stone-200 rounded-2xl p-5 space-y-5">
            {/* Operation Picker */}
            <div>
              <p className="font-display font-bold text-base text-slate-900 mb-2">
                1. Pilih Operasi Hitung
              </p>
              <div className="grid grid-cols-4 gap-2">
                {(['+', '-', '×', '÷'] as MathOperation[]).map((op) => (
                  <button
                    key={op}
                    type="button"
                    onClick={() => {
                      onClickSound();
                      updateConfig({ operation: op });
                    }}
                    aria-pressed={config.operation === op}
                    aria-label={`Operasi ${op}`}
                    className={`min-h-[48px] rounded-xl font-math text-xl font-bold border-2 flex items-center justify-center transition-colors ${
                      config.operation === op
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
            </div>

            {/* Free Numbers Input */}
            <div>
              <p className="font-display font-bold text-base text-slate-900 mb-2">
                2. Masukkan Angka Bebas (0–999)
              </p>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="custom-num1" className="block text-xs font-bold text-slate-600 mb-1">
                    {config.operation === '×' ? 'Jumlah Wadah (Angka 1)' : 'Angka 1'}
                  </label>
                  <input
                    id="custom-num1"
                    type="number"
                    min={0}
                    max={999}
                    value={config.num1}
                    onChange={(e) =>
                      updateConfig({ num1: sanitizeFreeNumber(Number(e.target.value), 0, 999) })
                    }
                    className="w-full px-3 py-2.5 min-h-[44px] rounded-xl border border-stone-300 bg-white font-math font-bold text-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-600"
                  />
                </div>

                <div>
                  <label htmlFor="custom-num2" className="block text-xs font-bold text-slate-600 mb-1">
                    {config.operation === '×'
                      ? 'Isi Tiap Wadah (Angka 2)'
                      : config.operation === '÷'
                      ? 'Dibagi ke Anak (Angka 2)'
                      : 'Angka 2'}
                  </label>
                  <input
                    id="custom-num2"
                    type="number"
                    min={0}
                    max={999}
                    value={config.num2}
                    onChange={(e) =>
                      updateConfig({ num2: sanitizeFreeNumber(Number(e.target.value), 0, 999) })
                    }
                    className="w-full px-3 py-2.5 min-h-[44px] rounded-xl border border-stone-300 bg-white font-math font-bold text-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-600"
                  />
                </div>
              </div>
            </div>

            {/* Theme / Object Picture Picker */}
            <div>
              <p className="font-display font-bold text-base text-slate-900 mb-2">
                3. Gambar Benda &amp; Tokoh Cerita
              </p>
              <div className="grid grid-cols-2 gap-1.5 mb-3">
                {(Object.keys(CUSTOM_THEMES) as CustomThemeKey[]).map((key) => {
                  const t = CUSTOM_THEMES[key];
                  const active = config.theme === key && !config.customImageUrl;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => {
                        onClickSound();
                        updateConfig({
                          theme: key,
                          unitName: t.defaultUnit,
                          customImageUrl: undefined,
                        });
                      }}
                      aria-pressed={active}
                      className={`inline-flex items-center gap-2 px-2.5 py-2 min-h-[40px] rounded-xl text-xs font-bold border text-left transition-colors ${
                        active
                          ? 'bg-sky-50 border-sky-500 text-sky-950'
                          : 'bg-white border-stone-200 text-slate-700 hover:border-stone-300'
                      }`}
                    >
                      <CustomObjectThumbnail theme={key} size={20} />
                      <span className="truncate">{t.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Custom Image Upload */}
              <div className="bg-white border border-stone-200 rounded-xl p-3 mb-3 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <CustomObjectThumbnail
                    theme={config.theme}
                    customImageUrl={config.customImageUrl}
                    size={28}
                  />
                  <div>
                    <p className="text-xs font-bold text-slate-800">
                      {config.customImageUrl ? 'Foto / Gambar Sendiri Aktif' : 'Atau Upload Gambar Sendiri'}
                    </p>
                    <p className="text-[11px] text-slate-500">
                      PNG, JPG, atau SVG untuk benda cerita
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-1.5">
                  <label
                    htmlFor="custom-studio-image-upload"
                    className="cursor-pointer inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[36px] rounded-lg border border-sky-300 bg-sky-50 text-sky-900 hover:bg-sky-100 text-xs font-bold whitespace-nowrap"
                  >
                    <ImagePlus className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>Pilih Gambar</span>
                    <input
                      id="custom-studio-image-upload"
                      type="file"
                      accept="image/*"
                      onChange={(e) => {
                        handleImageUpload(e.target.files?.[0]);
                        e.target.value = '';
                      }}
                      className="sr-only"
                    />
                  </label>

                  {config.customImageUrl && (
                    <button
                      type="button"
                      onClick={() => {
                        onClickSound();
                        updateConfig({ customImageUrl: undefined });
                      }}
                      aria-label="Hapus gambar sendiri"
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 min-h-[36px] rounded-lg border border-rose-200 bg-rose-50 text-rose-800 hover:bg-rose-100 text-xs font-bold"
                    >
                      <Trash2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>Hapus</span>
                    </button>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="custom-actor" className="block text-xs font-bold text-slate-600 mb-1">
                    Nama Tokoh
                  </label>
                  <input
                    id="custom-actor"
                    type="text"
                    maxLength={24}
                    value={config.actorName}
                    onChange={(e) => updateConfig({ actorName: e.target.value })}
                    className="w-full px-3 py-2 min-h-[42px] rounded-xl border border-stone-300 bg-white text-sm font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-600"
                  />
                </div>
                <div>
                  <label htmlFor="custom-unit" className="block text-xs font-bold text-slate-600 mb-1">
                    Nama Benda (Satuan)
                  </label>
                  <input
                    id="custom-unit"
                    type="text"
                    maxLength={24}
                    value={config.unitName}
                    onChange={(e) => updateConfig({ unitName: e.target.value })}
                    className="w-full px-3 py-2 min-h-[42px] rounded-xl border border-stone-300 bg-white text-sm font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-600"
                  />
                </div>
              </div>
            </div>

            {/* Challenge Mode Toggle */}
            <div className="pt-2 border-t border-stone-200">
              <button
                type="button"
                onClick={() => {
                  onClickSound();
                  updateConfig({ hideResult: !config.hideResult });
                }}
                aria-pressed={config.hideResult}
                className={`w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] rounded-xl border font-bold text-sm transition-colors ${
                  config.hideResult
                    ? 'bg-amber-100 border-amber-500 text-amber-950'
                    : 'bg-white border-stone-300 text-slate-800 hover:bg-stone-100'
                }`}
              >
                {config.hideResult ? (
                  <>
                    <EyeOff className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Mode Tantangan: Hasil Disembunyikan (?)</span>
                  </>
                ) : (
                  <>
                    <Eye className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Tampilkan Hasil Hitungan</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Right Panel: Story Preview, Custom Animation Stage, and Stage Arranger */}
          <div className="lg:col-span-7 space-y-5">
            {/* Generated Indonesian Story Card */}
            <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <p className="text-xs font-bold text-amber-900 mb-1">
                  Cerita Soal Custom Otomatis
                </p>
                <p className="text-lg sm:text-xl font-bold text-slate-900 leading-relaxed">
                  “{evaluation.generatedStory}”
                </p>
              </div>
              <button
                type="button"
                onClick={() => onSpeakText(evaluation.generatedStory)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] rounded-xl bg-white border border-amber-300 text-amber-950 hover:bg-amber-100 font-bold text-xs sm:text-sm whitespace-nowrap shrink-0 self-start sm:self-center"
              >
                <Volume2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Bacakan Cerita</span>
              </button>
            </div>

            {/* Animated Canvas Card */}
            <div className="rounded-2xl border border-amber-200 bg-amber-50/60 p-4 sm:p-5">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-amber-700 shrink-0" aria-hidden="true" />
                  <span className="font-display font-bold text-base text-amber-950">
                    Panggung Animasi Penjelas
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      onClickSound();
                      setActiveStage('all');
                      setReplayKey((k) => k + 1);
                    }}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 min-h-[38px] rounded-xl bg-amber-600 text-white hover:bg-amber-700 font-bold text-xs transition-colors"
                  >
                    <Play className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>Putar Semua Adegan</span>
                  </button>
                </div>
              </div>

              <div className="bg-white rounded-xl border border-stone-200 p-3 flex justify-center">
                <div className="w-full max-w-xl">
                  <CustomAnimationCanvas
                    config={config}
                    replayKey={replayKey}
                    activeStage={activeStage}
                  />
                </div>
              </div>
            </div>

            {/* Susun Urutan Adegan Penjelas */}
            <div className="bg-stone-50 border border-stone-200 rounded-2xl p-5">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <div>
                  <h2 className="font-display text-lg font-bold text-slate-900">
                    4. Susun Urutan Tahap Penjelasan
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-600">
                    Klik kartu tahap untuk menampilkan adegan tersebut, atau atur urutannya dengan tombol Naik/Turun.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    onClickSound();
                    setActiveStage('all');
                    setReplayKey((k) => k + 1);
                  }}
                  className={`px-3 py-1.5 min-h-[36px] rounded-lg text-xs font-bold border ${
                    activeStage === 'all'
                      ? 'bg-sky-600 text-white border-sky-700'
                      : 'bg-white text-slate-700 border-stone-300'
                  }`}
                >
                  Tampilkan Semua
                </button>
              </div>

              <div className="space-y-2.5">
                {config.stageOrder.map((stageKey, idx) => {
                  const isFocused = activeStage === stageKey;
                  return (
                    <div
                      key={stageKey}
                      className={`flex flex-wrap sm:flex-nowrap items-center justify-between gap-3 p-3.5 rounded-xl border transition-colors ${
                        isFocused
                          ? 'bg-amber-50 border-amber-500'
                          : 'bg-white border-stone-200'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => {
                          onClickSound();
                          setActiveStage(stageKey);
                          setReplayKey((k) => k + 1);
                        }}
                        className="flex items-center gap-3 text-left flex-1 min-h-[40px]"
                      >
                        <span className="font-math text-xs font-bold w-7 h-7 rounded-lg bg-stone-100 border border-stone-300 flex items-center justify-center text-slate-700 shrink-0">
                          {idx + 1}
                        </span>
                        <div>
                          <p className="font-display font-bold text-sm text-slate-900">
                            {STAGE_TITLES[stageKey]}
                          </p>
                          <p className="text-xs font-semibold text-slate-600">
                            {evaluation.stageLabels[stageKey]}
                          </p>
                        </div>
                      </button>

                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => handleMoveStage(idx, idx - 1)}
                          disabled={idx === 0}
                          aria-label={`Naikkan tahap ${STAGE_TITLES[stageKey]}`}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 min-h-[36px] rounded-lg border border-stone-300 bg-stone-50 text-slate-800 hover:bg-stone-100 disabled:opacity-40 text-xs font-bold"
                        >
                          <ArrowUp className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>Naik</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => handleMoveStage(idx, idx + 1)}
                          disabled={idx === config.stageOrder.length - 1}
                          aria-label={`Turunkan tahap ${STAGE_TITLES[stageKey]}`}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 min-h-[36px] rounded-lg border border-stone-300 bg-stone-50 text-slate-800 hover:bg-stone-100 disabled:opacity-40 text-xs font-bold"
                        >
                          <ArrowDown className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>Turun</span>
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
