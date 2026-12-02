import { ArrowLeft, ArrowRight, Award, Home, RotateCcw } from 'lucide-react';
import { getNextScreen, getPrevScreen, SCREEN_META } from '../logic/detectiveLogic';
import type { AppViewId } from '../types/mpi';

interface BottomNavProps {
  currentScreen: AppViewId;
  onNavigate: (screen: AppViewId) => void;
  onRetry?: () => void;
}

export function BottomNav({ currentScreen, onNavigate, onRetry }: BottomNavProps) {
  if (currentScreen === 'H01') return null;

  const isCustom = currentScreen === 'CUSTOM';
  const prev: AppViewId | null = isCustom ? 'H02' : getPrevScreen(currentScreen);
  const next: AppViewId | null = isCustom ? null : getNextScreen(currentScreen);
  const meta = isCustom
    ? { id: 'Custom', shortTitle: 'Studio Animasi Custom' }
    : SCREEN_META[currentScreen];

  return (
    <footer className="w-full border-t border-stone-200 bg-white mt-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onNavigate('H02')}
            className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-xl border border-stone-300 bg-stone-50 text-slate-800 hover:bg-stone-100 font-bold text-sm transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600"
          >
            <Home className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Menu</span>
          </button>

          {prev && (
            <button
              type="button"
              onClick={() => onNavigate(prev)}
              className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-xl border border-stone-300 bg-white text-slate-800 hover:bg-stone-50 font-bold text-sm transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600"
            >
              <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Kembali</span>
            </button>
          )}
        </div>

        <div className="flex items-center gap-3 text-sm text-slate-600 font-semibold">
          <span>{meta.id}</span>
          <span aria-hidden="true">·</span>
          <span className="truncate max-w-[200px] sm:max-w-xs">{meta.shortTitle}</span>
        </div>

        <div className="flex items-center gap-2">
          {onRetry && (
            <button
              type="button"
              onClick={onRetry}
              className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-xl border border-amber-300 bg-amber-50 text-amber-900 hover:bg-amber-100 font-bold text-sm transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600"
            >
              <RotateCcw className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Coba Lagi</span>
            </button>
          )}

          {next && (
            <button
              type="button"
              onClick={() => onNavigate(next)}
              className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[44px] rounded-xl bg-amber-600 text-white hover:bg-amber-700 font-bold text-sm transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600"
            >
              <span>Lanjut</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </button>
          )}

          {currentScreen !== 'H16' && (
            <button
              type="button"
              onClick={() => onNavigate('H16')}
              className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-xl border border-emerald-300 bg-emerald-50 text-emerald-900 hover:bg-emerald-100 font-bold text-sm transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
            >
              <Award className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Selesai</span>
            </button>
          )}
        </div>
      </div>
    </footer>
  );
}
