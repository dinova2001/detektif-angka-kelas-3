import { useState } from 'react';
import {
  Award,
  BookOpen,
  CheckCircle2,
  FileCheck2,
  Home,
  Meh,
  RotateCcw,
  Save,
  Smile,
  HelpCircle,
  Star,
  UserCheck,
} from 'lucide-react';
import { calculateDetectiveSummary } from '../../logic/detectiveLogic';
import type { AppProgress, ReflectionData, ScreenId } from '../../types/mpi';
import { SafeIllustration } from '../ConcreteVisuals';

// H14 - Refleksi
interface ReflectionScreenProps {
  reflection: ReflectionData;
  onSaveReflection: (data: ReflectionData) => void;
  onSuccessSound: () => void;
  onClickSound: () => void;
}

export function ReflectionScreen({
  reflection,
  onSaveReflection,
  onSuccessSound,
  onClickSound,
}: ReflectionScreenProps) {
  const [form, setForm] = useState<ReflectionData>(reflection);
  const [errorMsg, setErrorMsg] = useState('');
  const [savedBanner, setSavedBanner] = useState(Boolean(reflection.savedAt));

  const feelings: Array<{
    key: 'senang' | 'biasa' | 'bingung';
    label: string;
    icon: typeof Smile;
    style: string;
  }> = [
    {
      key: 'senang',
      label: 'Senang / Paham',
      icon: Smile,
      style: 'border-emerald-500 bg-emerald-50 text-emerald-950',
    },
    {
      key: 'biasa',
      label: 'Biasa saja',
      icon: Meh,
      style: 'border-amber-500 bg-amber-50 text-amber-950',
    },
    {
      key: 'bingung',
      label: 'Masih bingung',
      icon: HelpCircle,
      style: 'border-rose-500 bg-rose-50 text-rose-950',
    },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.feeling || !form.learnedToday.trim()) {
      setErrorMsg('Pilih perasaanmu dan lengkapi kalimat "Hari ini saya belajar ..." terlebih dahulu.');
      return;
    }
    setErrorMsg('');
    const saved: ReflectionData = {
      ...form,
      savedAt: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }),
    };
    setForm(saved);
    onSaveReflection(saved);
    onSuccessSound();
    setSavedBanner(true);
  };

  return (
    <section className="max-w-4xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
      <div className="bg-white border border-stone-200 rounded-3xl p-6 sm:p-8 shadow-sm">
        <p className="text-sm font-bold text-emerald-800 mb-1">
          H14 · Refleksi Detektif Cilik
        </p>
        <h1 className="font-display text-3xl font-bold text-slate-900 mb-2">
          Bagaimana Pengalaman Belajarmu Hari Ini?
        </h1>
        <p className="text-base text-slate-600 mb-6">
          Ceritakan perasaan dan hal baru yang sudah kamu pelajari selama memecahkan misi matematika.
        </p>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Feeling Picker */}
          <fieldset>
            <legend className="font-display font-bold text-lg text-slate-900 mb-3">
              1. Perasaanmu setelah belajar:
            </legend>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {feelings.map((item) => {
                const Icon = item.icon;
                const active = form.feeling === item.key;
                return (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => {
                      onClickSound();
                      setSavedBanner(false);
                      setForm((prev) => ({ ...prev, feeling: item.key }));
                    }}
                    aria-pressed={active}
                    className={`min-h-[56px] rounded-2xl p-4 border-2 flex items-center justify-center gap-2.5 font-bold text-base transition-all ${
                      active
                        ? item.style
                        : 'bg-stone-50 border-stone-200 text-slate-800 hover:bg-white hover:border-stone-300'
                    }`}
                  >
                    <Icon className="w-6 h-6 shrink-0" aria-hidden="true" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>
          </fieldset>

          {/* Reflective Questions */}
          <div className="space-y-4">
            <div>
              <label htmlFor="ref-easiest" className="block font-bold text-sm text-slate-800 mb-1.5">
                2. Langkah detektif mana yang paling mudah?
              </label>
              <input
                id="ref-easiest"
                type="text"
                placeholder="Contoh: Menandai angka penting atau memilih operasi..."
                value={form.easiestStep}
                onChange={(e) => {
                  setSavedBanner(false);
                  setForm((prev) => ({ ...prev, easiestStep: e.target.value }));
                }}
                className="w-full px-4 py-3 min-h-[44px] rounded-xl border border-stone-300 bg-stone-50 focus:bg-white text-slate-900 font-semibold focus:outline-none focus:ring-2 focus:ring-amber-600"
              />
            </div>

            <div>
              <label htmlFor="ref-confusing" className="block font-bold text-sm text-slate-800 mb-1.5">
                3. Bagian mana yang masih membingungkan?
              </label>
              <input
                id="ref-confusing"
                type="text"
                placeholder="Contoh: Membedakan kata pengecoh atau soal pembagian..."
                value={form.confusingPart}
                onChange={(e) => {
                  setSavedBanner(false);
                  setForm((prev) => ({ ...prev, confusingPart: e.target.value }));
                }}
                className="w-full px-4 py-3 min-h-[44px] rounded-xl border border-stone-300 bg-stone-50 focus:bg-white text-slate-900 font-semibold focus:outline-none focus:ring-2 focus:ring-amber-600"
              />
            </div>

            <div>
              <label htmlFor="ref-operation" className="block font-bold text-sm text-slate-800 mb-1.5">
                4. Bagaimana kamu tahu harus memakai +, −, ×, atau ÷?
              </label>
              <input
                id="ref-operation"
                type="text"
                placeholder="Contoh: Melihat kejadian ceritanya, bertambah, berkurang, berkelompok, atau dibagi rata..."
                value={form.operationReasoning}
                onChange={(e) => {
                  setSavedBanner(false);
                  setForm((prev) => ({ ...prev, operationReasoning: e.target.value }));
                }}
                className="w-full px-4 py-3 min-h-[44px] rounded-xl border border-stone-300 bg-stone-50 focus:bg-white text-slate-900 font-semibold focus:outline-none focus:ring-2 focus:ring-amber-600"
              />
            </div>

            <div>
              <label htmlFor="ref-learned" className="block font-bold text-base text-slate-900 mb-1.5">
                5. Hari ini saya belajar ...
              </label>
              <textarea
                id="ref-learned"
                rows={3}
                placeholder="Tuliskan kesimpulan belajarmu hari ini..."
                value={form.learnedToday}
                onChange={(e) => {
                  setSavedBanner(false);
                  setForm((prev) => ({ ...prev, learnedToday: e.target.value }));
                }}
                className="w-full px-4 py-3 rounded-xl border-2 border-amber-300 bg-amber-50/40 focus:bg-white text-slate-900 font-semibold focus:outline-none focus:ring-2 focus:ring-amber-600"
              />
            </div>
          </div>

          {errorMsg && (
            <p role="alert" className="text-sm font-bold text-rose-700 bg-rose-50 border border-rose-200 rounded-xl p-3">
              {errorMsg}
            </p>
          )}

          <button
            type="submit"
            className="inline-flex items-center gap-2 px-6 py-3 min-h-[48px] rounded-xl bg-amber-600 text-white hover:bg-amber-700 font-bold text-base transition-colors"
          >
            <Save className="w-5 h-5 shrink-0" aria-hidden="true" />
            <span>Simpan &amp; Tampilkan Ringkasan Refleksi</span>
          </button>
        </form>

        {savedBanner && (
          <div
            role="status"
            className="mt-6 bg-emerald-50 border border-emerald-300 rounded-2xl p-5 text-emerald-950"
          >
            <div className="flex items-center gap-2 font-display font-bold text-lg mb-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0" aria-hidden="true" />
              <span>Ringkasan Refleksi Detektif Tersimpan</span>
            </div>
            <dl className="space-y-1.5 text-sm sm:text-base">
              <div>
                <dt className="inline font-bold">Perasaan: </dt>
                <dd className="inline">
                  {form.feeling === 'senang'
                    ? 'Senang / Paham'
                    : form.feeling === 'biasa'
                    ? 'Biasa saja'
                    : 'Masih bingung'}
                </dd>
              </div>
              {form.easiestStep && (
                <div>
                  <dt className="inline font-bold">Langkah termudah: </dt>
                  <dd className="inline">{form.easiestStep}</dd>
                </div>
              )}
              {form.confusingPart && (
                <div>
                  <dt className="inline font-bold">Masih membingungkan: </dt>
                  <dd className="inline">{form.confusingPart}</dd>
                </div>
              )}
              {form.operationReasoning && (
                <div>
                  <dt className="inline font-bold">Cara memilih operasi: </dt>
                  <dd className="inline">{form.operationReasoning}</dd>
                </div>
              )}
              <div>
                <dt className="inline font-bold">Hari ini saya belajar: </dt>
                <dd className="inline">{form.learnedToday}</dd>
              </div>
            </dl>
          </div>
        )}
      </div>
    </section>
  );
}

// H15 - Referensi
export function ReferencesScreen() {
  return (
    <section className="max-w-4xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
      <div className="bg-white border border-stone-200 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
        <div>
          <p className="text-sm font-bold text-sky-800 mb-1">
            H15 · Referensi &amp; Identitas Media
          </p>
          <h1 className="font-display text-3xl font-bold text-slate-900">
            Informasi Penyusun &amp; Acuan Kurikulum
          </h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-stone-50 border border-stone-200 rounded-2xl p-5 space-y-2">
            <div className="flex items-center gap-2 font-display font-bold text-lg text-slate-900">
              <UserCheck className="w-5 h-5 text-amber-700 shrink-0" aria-hidden="true" />
              <span>Profil Penyusun</span>
            </div>
            <p className="text-base font-bold text-slate-900">Syahrul Dinova, S.Pd.</p>
            <p className="text-sm text-slate-700">Unit Kerja: SDN GUNTING II</p>
            <p className="text-sm text-slate-700">
              Judul Media: Misi Detektif Matematika (Media Pembelajaran Interaktif Kelas 3 SD)
            </p>
          </div>

          <div className="bg-stone-50 border border-stone-200 rounded-2xl p-5 space-y-2">
            <div className="flex items-center gap-2 font-display font-bold text-lg text-slate-900">
              <BookOpen className="w-5 h-5 text-sky-700 shrink-0" aria-hidden="true" />
              <span>Acuan Kurikulum</span>
            </div>
            <p className="text-sm font-bold text-slate-900">
              Capaian Pembelajaran Matematika Fase B (Kelas 3 SD)
            </p>
            <p className="text-sm text-slate-700 leading-relaxed">
              Peserta didik mampu memahami dan menyelesaikan masalah sehari-hari yang berkaitan dengan operasi penjumlahan, pengurangan, perkalian, dan pembagian bilangan cacah secara bermakna.
            </p>
          </div>
        </div>

        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5 space-y-2">
          <div className="flex items-center gap-2 font-display font-bold text-lg text-slate-900">
            <FileCheck2 className="w-5 h-5 text-amber-800 shrink-0" aria-hidden="true" />
            <span>Keterangan Aset Ilustrasi &amp; Audio</span>
          </div>
          <ul className="list-disc list-inside text-sm text-slate-800 space-y-1">
            <li>Ilustrasi detektif, rak buku, stiker, dan lencana emas merupakan aset ilustrasi kustom khusus untuk keperluan pembelajaran kelas.</li>
            <li>Ikon antarmuka menggunakan pustaka ikon terbuka Lucide Icons (Lisensi ISC).</li>
            <li>Efek suara interaktif disintesis langsung oleh peramban (Web Audio API) dan narasi suara menggunakan Web Speech API Bahasa Indonesia sehingga dapat berjalan ringan tanpa ketergantungan berkas audio eksternal.</li>
          </ul>
        </div>
      </div>
    </section>
  );
}

// H16 - Selesai (Sertifikat / Lencana Detektif)
interface CompletionScreenProps {
  progress: AppProgress;
  onNavigate: (screen: ScreenId) => void;
  onCelebrateSound: () => void;
}

export function CompletionScreen({
  progress,
  onNavigate,
  onCelebrateSound,
}: CompletionScreenProps) {
  const [finishedConfirmed, setFinishedConfirmed] = useState(false);
  const summary = calculateDetectiveSummary(progress);

  const handleFinishClick = () => {
    onCelebrateSound();
    setFinishedConfirmed(true);
  };

  return (
    <section className="max-w-4xl mx-auto px-4 sm:px-6 py-6 sm:py-10">
      <div className="bg-white border border-amber-300 rounded-3xl p-6 sm:p-10 shadow-sm text-center">
        <p className="text-sm font-bold text-amber-800 mb-1">
          H16 · Sertifikat &amp; Lencana Detektif
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 mb-6">
          Selamat, Detektif Matematika!
        </h1>

        <div className="w-44 h-44 mx-auto mb-5 rounded-3xl overflow-hidden border-2 border-amber-300 bg-amber-50 animate-float-slow">
          <SafeIllustration
            src="/src/assets/images/detective_badge_1796192380980.jpg"
            alt="Lencana Emas Detektif Matematika dengan simbol kaca pembesar"
            titleFallback="Lencana Detektif Matematika"
            className="w-full h-full object-cover"
          />
        </div>

        <p className="font-display text-2xl font-bold text-amber-800 mb-2">
          {summary.rankTitle}
        </p>

        {/* Stars Row */}
        <div
          className="flex items-center justify-center gap-2 mb-6"
          aria-label={`Perolehan ${summary.stars} dari ${summary.maxStars} bintang`}
        >
          {Array.from({ length: summary.maxStars }).map((_, idx) => {
            const filled = idx < summary.stars;
            return (
              <Star
                key={idx}
                className={`w-9 h-9 ${
                  filled ? 'text-amber-500 fill-amber-400' : 'text-stone-300'
                }`}
                aria-hidden="true"
              />
            );
          })}
        </div>

        {/* Summary Metrics */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-2xl mx-auto mb-6 text-left">
          <div className="bg-stone-50 border border-stone-200 rounded-2xl p-4">
            <p className="text-xs font-bold text-slate-500">Misi Belajar Selesai</p>
            <p className="font-math text-2xl font-bold text-slate-900 mt-1">
              {summary.completedLearningCount} / 6
            </p>
          </div>
          <div className="bg-stone-50 border border-stone-200 rounded-2xl p-4">
            <p className="text-xs font-bold text-slate-500">Skor Kuis (1–3)</p>
            <p className="font-math text-2xl font-bold text-slate-900 mt-1">
              {summary.quizScore} / {summary.quizTotal}
            </p>
          </div>
          <div className="bg-stone-50 border border-stone-200 rounded-2xl p-4">
            <p className="text-xs font-bold text-slate-500">Bintang Detektif</p>
            <p className="font-math text-2xl font-bold text-amber-700 mt-1">
              {summary.stars} / {summary.maxStars}
            </p>
          </div>
        </div>

        <p className="text-base sm:text-lg font-semibold text-slate-700 max-w-xl mx-auto mb-8">
          Kamu sudah berlatih membaca cerita dengan cermat, memilah petunjuk penting, memilih operasi hitung yang tepat, dan memeriksa jawabanmu. Terus semangat menjadi detektif hebat!
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => onNavigate('H05')}
            className="inline-flex items-center gap-2 px-5 py-3 min-h-[48px] rounded-xl border border-stone-300 bg-stone-50 text-slate-800 hover:bg-stone-100 font-bold text-sm sm:text-base transition-colors"
          >
            <RotateCcw className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Ulangi Misi</span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('H02')}
            className="inline-flex items-center gap-2 px-5 py-3 min-h-[48px] rounded-xl border border-stone-300 bg-white text-slate-800 hover:bg-stone-50 font-bold text-sm sm:text-base transition-colors"
          >
            <Home className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Menu</span>
          </button>

          <button
            type="button"
            onClick={handleFinishClick}
            className="inline-flex items-center gap-2 px-6 py-3 min-h-[48px] rounded-xl bg-emerald-600 text-white hover:bg-emerald-700 font-bold text-sm sm:text-base transition-colors"
          >
            <Award className="w-5 h-5 shrink-0" aria-hidden="true" />
            <span>Selesai</span>
          </button>
        </div>

        {finishedConfirmed && (
          <div
            role="status"
            className="mt-6 max-w-xl mx-auto bg-emerald-50 border border-emerald-300 rounded-2xl p-4 text-emerald-950 font-bold flex items-center justify-center gap-2.5"
          >
            <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0" aria-hidden="true" />
            <span>
              Misi hari ini resmi tuntas! Terima kasih telah belajar bersama Misi Detektif Matematika.
            </span>
          </div>
        )}
      </div>
    </section>
  );
}
