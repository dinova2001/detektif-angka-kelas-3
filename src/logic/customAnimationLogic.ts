import type { MathOperation } from '../types/mpi';

export type CustomThemeKey =
  | 'buku'
  | 'permen'
  | 'jeruk'
  | 'apel'
  | 'kelereng'
  | 'roti'
  | 'pensil'
  | 'stiker'
  | 'krayon'
  | 'balon';

export type CustomSceneStage = 'awal' | 'kejadian' | 'hasil';

export interface CustomThemeMeta {
  key: CustomThemeKey;
  label: string;
  defaultUnit: string;
  primaryColor: string;
  strokeColor: string;
  secondaryColor: string;
  secondaryStroke: string;
}

export const CUSTOM_THEMES: Record<CustomThemeKey, CustomThemeMeta> = {
  buku: {
    key: 'buku',
    label: 'Buku Cerita',
    defaultUnit: 'buku',
    primaryColor: '#0284C7',
    strokeColor: '#0369A1',
    secondaryColor: '#D97706',
    secondaryStroke: '#B45309',
  },
  permen: {
    key: 'permen',
    label: 'Permen',
    defaultUnit: 'permen',
    primaryColor: '#E11D48',
    strokeColor: '#9F1239',
    secondaryColor: '#F59E0B',
    secondaryStroke: '#B45309',
  },
  jeruk: {
    key: 'jeruk',
    label: 'Buah Jeruk',
    defaultUnit: 'jeruk',
    primaryColor: '#EA580C',
    strokeColor: '#9A3412',
    secondaryColor: '#16A34A',
    secondaryStroke: '#166534',
  },
  apel: {
    key: 'apel',
    label: 'Apel Merah',
    defaultUnit: 'apel',
    primaryColor: '#DC2626',
    strokeColor: '#991B1B',
    secondaryColor: '#16A34A',
    secondaryStroke: '#166534',
  },
  kelereng: {
    key: 'kelereng',
    label: 'Kelereng',
    defaultUnit: 'kelereng',
    primaryColor: '#0D9488',
    strokeColor: '#115E59',
    secondaryColor: '#2563EB',
    secondaryStroke: '#1E40AF',
  },
  roti: {
    key: 'roti',
    label: 'Roti Cokelat',
    defaultUnit: 'roti',
    primaryColor: '#B45309',
    strokeColor: '#78350F',
    secondaryColor: '#D97706',
    secondaryStroke: '#92400E',
  },
  pensil: {
    key: 'pensil',
    label: 'Pensil Warna',
    defaultUnit: 'pensil',
    primaryColor: '#059669',
    strokeColor: '#047857',
    secondaryColor: '#E11D48',
    secondaryStroke: '#9F1239',
  },
  stiker: {
    key: 'stiker',
    label: 'Stiker Bintang',
    defaultUnit: 'stiker',
    primaryColor: '#D97706',
    strokeColor: '#92400E',
    secondaryColor: '#0284C7',
    secondaryStroke: '#0369A1',
  },
  krayon: {
    key: 'krayon',
    label: 'Krayon',
    defaultUnit: 'krayon',
    primaryColor: '#0284C7',
    strokeColor: '#0369A1',
    secondaryColor: '#E11D48',
    secondaryStroke: '#9F1239',
  },
  balon: {
    key: 'balon',
    label: 'Balon Warna',
    defaultUnit: 'balon',
    primaryColor: '#7C3AED',
    strokeColor: '#5B21B6',
    secondaryColor: '#EC4899',
    secondaryStroke: '#9D174D',
  },
};

export interface CustomStoryConfig {
  operation: MathOperation;
  num1: number;
  num2: number;
  unitName: string;
  theme: CustomThemeKey;
  actorName: string;
  hideResult: boolean;
  stageOrder: CustomSceneStage[];
  customImageUrl?: string;
}

export const DEFAULT_CUSTOM_CONFIG: CustomStoryConfig = {
  operation: '+',
  num1: 15,
  num2: 8,
  unitName: 'buku',
  theme: 'buku',
  actorName: 'Siti',
  hideResult: false,
  stageOrder: ['awal', 'kejadian', 'hasil'],
};

export interface CustomStoryEvaluation {
  valid: boolean;
  result: number;
  remainder: number;
  equationText: string;
  generatedStory: string;
  stageLabels: Record<CustomSceneStage, string>;
  warning?: string;
}

export function sanitizeFreeNumber(raw: number, min = 1, max = 999): number {
  if (!Number.isFinite(raw)) return min;
  const rounded = Math.round(raw);
  return Math.max(min, Math.min(max, rounded));
}

export function sanitizeCustomImageUrl(raw?: string): string | undefined {
  if (!raw) return undefined;
  const trimmed = raw.trim();
  if (!trimmed) return undefined;
  if (/^data:image\/(png|jpeg|jpg|webp|gif|svg\+xml);base64,[a-zA-Z0-9+/=]+$/i.test(trimmed)) {
    return trimmed;
  }
  if (/^blob:https?:\/\//i.test(trimmed) || /^https:\/\//i.test(trimmed) || /^\/src\/assets\//i.test(trimmed)) {
    return trimmed;
  }
  return undefined;
}

export function moveCustomStage(
  order: CustomSceneStage[],
  fromIdx: number,
  toIdx: number
): CustomSceneStage[] {
  if (
    fromIdx < 0 ||
    fromIdx >= order.length ||
    toIdx < 0 ||
    toIdx >= order.length
  ) {
    return order;
  }
  const copy = [...order];
  const [item] = copy.splice(fromIdx, 1);
  copy.splice(toIdx, 0, item);
  return copy;
}

export function computeCustomStoryResult(
  config: CustomStoryConfig
): CustomStoryEvaluation {
  const actor = config.actorName.trim() || 'Detektif';
  const unit = config.unitName.trim() || CUSTOM_THEMES[config.theme].defaultUnit;
  const n1 = sanitizeFreeNumber(config.num1, 0, 999);
  const n2 = sanitizeFreeNumber(config.num2, 0, 999);

  if (config.operation === '-') {
    if (n1 < n2) {
      return {
        valid: false,
        result: 0,
        remainder: 0,
        equationText: `${n1} − ${n2} = ?`,
        generatedStory: `${actor} memiliki ${n1} ${unit}, namun ingin mengambil ${n2} ${unit}.`,
        stageLabels: {
          awal: `Keadaan Awal: ${n1} ${unit}`,
          kejadian: `Kejadian: Ingin diambil ${n2} ${unit}`,
          hasil: 'Hasil: Angka awal kurang dari pengurang',
        },
        warning: `Untuk pengurangan kelas 3 SD, Angka 1 (${n1}) sebaiknya lebih besar atau sama dengan Angka 2 (${n2}).`,
      };
    }

    const res = n1 - n2;
    const eq = config.hideResult ? `${n1} − ${n2} = ?` : `${n1} − ${n2} = ${res}`;
    return {
      valid: true,
      result: res,
      remainder: 0,
      equationText: eq,
      generatedStory: `${actor} memiliki ${n1} ${unit}. Sebanyak ${n2} ${unit} diberikan kepada temannya. Berapa sisa ${unit} milik ${actor}?`,
      stageLabels: {
        awal: `Awal: ${actor} punya ${n1} ${unit}`,
        kejadian: `Kejadian: Berkurang ${n2} ${unit}`,
        hasil: config.hideResult ? 'Hasil: ? sisa' : `Sisa: ${res} ${unit}`,
      },
    };
  }

  if (config.operation === '×') {
    const groups = Math.max(1, n1);
    const perGroup = n2;
    const res = groups * perGroup;
    const eq = config.hideResult
      ? `${groups} × ${perGroup} = ?`
      : `${groups} × ${perGroup} = ${res}`;
    return {
      valid: true,
      result: res,
      remainder: 0,
      equationText: eq,
      generatedStory: `${actor} menyiapkan ${groups} wadah. Setiap wadah berisi ${perGroup} ${unit} yang sama banyak. Berapa jumlah semua ${unit}?`,
      stageLabels: {
        awal: `Awal: Ada ${groups} wadah kelompok`,
        kejadian: `Kejadian: Tiap wadah isi ${perGroup} ${unit}`,
        hasil: config.hideResult ? 'Hasil: ? seluruhnya' : `Jumlah: ${res} ${unit}`,
      },
    };
  }

  if (config.operation === '÷') {
    if (n2 <= 0) {
      return {
        valid: false,
        result: 0,
        remainder: 0,
        equationText: `${n1} ÷ 0`,
        generatedStory: `${actor} memiliki ${n1} ${unit}.`,
        stageLabels: {
          awal: `Awal: ${n1} ${unit}`,
          kejadian: 'Kejadian: Jumlah pembagi belum diisi',
          hasil: 'Hasil: Tidak bisa membagi dengan 0',
        },
        warning: 'Jumlah kelompok pembagi (Angka 2) harus minimal 1.',
      };
    }

    const res = Math.floor(n1 / n2);
    const remainder = n1 % n2;
    const eq = config.hideResult
      ? `${n1} ÷ ${n2} = ?`
      : remainder > 0
      ? `${n1} ÷ ${n2} = ${res} (sisa ${remainder})`
      : `${n1} ÷ ${n2} = ${res}`;

    return {
      valid: true,
      result: res,
      remainder,
      equationText: eq,
      generatedStory: `${actor} memiliki ${n1} ${unit} yang dibagikan sama rata kepada ${n2} anak. Berapa ${unit} yang diterima setiap anak?`,
      stageLabels: {
        awal: `Awal: Total ada ${n1} ${unit}`,
        kejadian: `Kejadian: Dibagi rata ke ${n2} anak`,
        hasil: config.hideResult
          ? 'Hasil: ? tiap anak'
          : remainder > 0
          ? `Tiap anak ${res} ${unit}, sisa ${remainder}`
          : `Tiap anak mendapat ${res} ${unit}`,
      },
    };
  }

  // '+'
  const res = n1 + n2;
  const eq = config.hideResult ? `${n1} + ${n2} = ?` : `${n1} + ${n2} = ${res}`;
  return {
    valid: true,
    result: res,
    remainder: 0,
    equationText: eq,
    generatedStory: `${actor} memiliki ${n1} ${unit}. Lalu ditambahkan ${n2} ${unit} lagi. Berapa jumlah ${unit} seluruhnya sekarang?`,
    stageLabels: {
      awal: `Awal: ${actor} punya ${n1} ${unit}`,
      kejadian: `Kejadian: Bertambah ${n2} ${unit} lagi`,
      hasil: config.hideResult ? 'Hasil: ? seluruhnya' : `Total: ${res} ${unit}`,
    },
  };
}
