import { Volume2, VolumeX, BookOpenCheck, Square } from 'lucide-react';
import type { AppViewId } from '../types/mpi';

interface TopBarProps {
  currentScreen: AppViewId;
  onNavigate: (screen: AppViewId) => void;
  isMuted: boolean;
  onToggleMute: () => void;
  isSpeaking: boolean;
  onToggleSpeak: () => void;
  autoSpeak: boolean;
  onToggleAutoSpeak: () => void;
}

export function TopBar({
  currentScreen,
  onNavigate,
  isMuted,
  onToggleMute,
  isSpeaking,
  onToggleSpeak,
  autoSpeak,
  onToggleAutoSpeak,
}: TopBarProps) {
  const navItems: Array<{ id: AppViewId; label: string; activeFor: AppViewId[] }> = [
    { id: 'H02', label: 'Menu', activeFor: ['H02'] },
    { id: 'H05', label: 'Misi', activeFor: ['H03', 'H04', 'H05', 'H06', 'H07', 'H08', 'H09', 'H10'] },
    { id: 'H11', label: 'Kuis', activeFor: ['H11', 'H12', 'H13'] },
    { id: 'CUSTOM', label: 'Custom', activeFor: ['CUSTOM'] },
    { id: 'H14', label: 'Refleksi', activeFor: ['H14', 'H15', 'H16'] },
  ];

  return (
    <header className="w-full bg-white border-b border-stone-200">
      <div className="max-w-6xl mx-auto px-3 sm:px-6 py-2.5 sm:py-3 flex items-center justify-between gap-2 sm:gap-4 md:gap-8">
        {/* Zone 1: Brand Wordmark */}
        <button
          type="button"
          onClick={() => onNavigate('H01')}
          className="font-display text-base sm:text-xl font-bold tracking-tight text-slate-900 hover:text-amber-700 transition-colors whitespace-nowrap shrink-0 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600 rounded-md px-1 truncate max-w-[190px] sm:max-w-none"
        >
          Misi Detektif Matematika
        </button>

        {/* Zone 2: Concise single-line navigation links */}
        <nav aria-label="Navigasi utama" className="hidden md:flex items-center gap-6">
          {navItems.map((item) => {
            const isActive = item.activeFor.includes(currentScreen);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`text-sm font-bold transition-colors whitespace-nowrap shrink-0 py-1 border-b-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600 rounded-t ${
                  isActive
                    ? 'text-amber-700 border-amber-600'
                    : 'text-slate-600 border-transparent hover:text-slate-900 hover:border-stone-300'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Audio & TTS controls */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onToggleAutoSpeak}
            aria-pressed={autoSpeak}
            title="Otomatis membacakan teks saat berganti halaman"
            className={`hidden sm:inline-flex items-center gap-1.5 px-3 py-2 min-h-[40px] rounded-lg text-xs font-bold border transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600 ${
              autoSpeak
                ? 'bg-sky-50 text-sky-900 border-sky-300'
                : 'bg-stone-50 text-slate-700 border-stone-200 hover:bg-stone-100'
            }`}
          >
            <BookOpenCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Auto Baca: {autoSpeak ? 'Aktif' : 'Mati'}</span>
          </button>

          <button
            type="button"
            onClick={onToggleSpeak}
            disabled={isMuted}
            aria-label={isSpeaking ? 'Hentikan bacaan teks' : 'Bacakan teks halaman ini'}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] rounded-lg text-xs sm:text-sm font-bold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600 ${
              isMuted
                ? 'bg-stone-100 text-slate-400 cursor-not-allowed border border-stone-200'
                : isSpeaking
                ? 'bg-rose-600 text-white hover:bg-rose-700'
                : 'bg-amber-600 text-white hover:bg-amber-700'
            }`}
          >
            {isSpeaking ? (
              <>
                <Square className="w-4 h-4 shrink-0 fill-current" aria-hidden="true" />
                <span>Hentikan</span>
              </>
            ) : (
              <>
                <Volume2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Bacakan Teks</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={onToggleMute}
            aria-pressed={isMuted}
            aria-label={isMuted ? 'Nyalakan suara dan efek' : 'Matikan suara dan efek'}
            className={`inline-flex items-center gap-1.5 px-3 py-2 min-h-[40px] rounded-lg text-xs sm:text-sm font-bold border transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600 ${
              isMuted
                ? 'bg-rose-50 text-rose-800 border-rose-300 hover:bg-rose-100'
                : 'bg-stone-50 text-slate-800 border-stone-200 hover:bg-stone-100'
            }`}
          >
            {isMuted ? (
              <>
                <VolumeX className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span className="hidden sm:inline">Senyap</span>
              </>
            ) : (
              <>
                <Volume2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span className="hidden sm:inline">Suara</span>
              </>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
