import { useState } from 'react';
import { Search } from 'lucide-react';
import type { MathOperation } from '../types/mpi';

interface SafeIllustrationProps {
  src: string;
  alt: string;
  titleFallback: string;
  className?: string;
}

export function SafeIllustration({
  src,
  alt,
  titleFallback,
  className = '',
}: SafeIllustrationProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-amber-50 border border-amber-200 rounded-2xl p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Search className="w-12 h-12 text-amber-700 mb-3" aria-hidden="true" />
        <p className="font-display font-bold text-amber-950 text-base">{titleFallback}</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}

export function OperationConcreteVisual({ operation }: { operation: MathOperation }) {
  if (operation === '+') {
    return (
      <svg viewBox="0 0 180 64" className="w-full h-16" aria-label="Visualisasi tambah: 3 kancing digabung 2 kancing menjadi 5">
        <circle cx="24" cy="32" r="10" fill="#0284C7" />
        <circle cx="48" cy="32" r="10" fill="#0284C7" />
        <circle cx="72" cy="32" r="10" fill="#0284C7" />
        <text x="93" y="38" textAnchor="middle" className="font-bold fill-slate-700" fontSize="20">+</text>
        <circle cx="116" cy="32" r="10" fill="#D97706" />
        <circle cx="140" cy="32" r="10" fill="#D97706" />
      </svg>
    );
  }

  if (operation === '-') {
    return (
      <svg viewBox="0 0 180 64" className="w-full h-16" aria-label="Visualisasi kurang: 5 kancing diambil 2 kancing tersisa 3">
        <circle cx="26" cy="32" r="10" fill="#059669" />
        <circle cx="52" cy="32" r="10" fill="#059669" />
        <circle cx="78" cy="32" r="10" fill="#059669" />
        <circle cx="114" cy="32" r="10" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="2" strokeDasharray="3 2" />
        <line x1="104" y1="22" x2="124" y2="42" stroke="#DC2626" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="142" cy="32" r="10" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="2" strokeDasharray="3 2" />
        <line x1="132" y1="22" x2="152" y2="42" stroke="#DC2626" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
    );
  }

  if (operation === '×') {
    return (
      <svg viewBox="0 0 180 64" className="w-full h-16" aria-label="Visualisasi kali: 3 kelompok masing-masing berisi 2 kancing">
        {[20, 74, 128].map((x, idx) => (
          <g key={idx}>
            <rect x={x} y="12" width="38" height="40" rx="8" fill="#FEF3C7" stroke="#D97706" strokeWidth="2" />
            <circle cx={x + 12} cy="32" r="6" fill="#D97706" />
            <circle cx={x + 26} cy="32" r="6" fill="#D97706" />
          </g>
        ))}
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 180 64" className="w-full h-16" aria-label="Visualisasi bagi: 6 kancing dibagi rata ke 2 kelompok">
      <rect x="18" y="12" width="60" height="40" rx="8" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2" />
      <circle cx="34" cy="32" r="6" fill="#0284C7" />
      <circle cx="48" cy="32" r="6" fill="#0284C7" />
      <circle cx="62" cy="32" r="6" fill="#0284C7" />
      <rect x="102" y="12" width="60" height="40" rx="8" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2" />
      <circle cx="118" cy="32" r="6" fill="#0284C7" />
      <circle cx="132" cy="32" r="6" fill="#0284C7" />
      <circle cx="146" cy="32" r="6" fill="#0284C7" />
    </svg>
  );
}

export function CandyBagsVisual() {
  return (
    <div className="bg-amber-50 border border-amber-200 rounded-xl p-4" aria-label="Bantuan gambar: 3 kantong, setiap kantong berisi 5 permen">
      <p className="text-sm font-bold text-amber-950 mb-3">
        Bantuan Visual Detektif: Hitung semua permen di dalam 3 kantong ini!
      </p>
      <div className="grid grid-cols-3 gap-3">
        {[1, 2, 3].map((bag) => (
          <div key={bag} className="bg-white border border-amber-300 rounded-xl p-3 text-center">
            <p className="text-xs font-bold text-slate-600 mb-2">Kantong {bag}</p>
            <div className="flex flex-wrap justify-center gap-1.5">
              {[1, 2, 3, 4, 5].map((candy) => (
                <span
                  key={candy}
                  className="inline-block w-5 h-5 rounded-full bg-rose-500 border-2 border-rose-700"
                  title="Permen"
                />
              ))}
            </div>
            <p className="text-xs font-math font-bold text-slate-700 mt-2">5 permen</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function CardSharingVisual() {
  return (
    <div className="bg-sky-50 border border-sky-200 rounded-xl p-4" aria-label="Bantuan gambar: 24 kartu dibagikan sama rata ke 6 anak">
      <p className="text-sm font-bold text-sky-950 mb-3">
        Bantuan Visual Detektif: 24 kartu dibagi rata ke 6 anak. Hitung kartu di kotak 1 anak!
      </p>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
        {[1, 2, 3, 4, 5, 6].map((child) => (
          <div key={child} className="bg-white border border-sky-300 rounded-xl p-2.5 text-center">
            <p className="text-xs font-bold text-slate-700 mb-1.5">Anak {child}</p>
            <div className="flex justify-center gap-1">
              {[1, 2, 3, 4].map((card) => (
                <span
                  key={card}
                  className="inline-block w-4 h-6 rounded bg-amber-400 border border-amber-700"
                  title="Kartu"
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
