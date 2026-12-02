import type { AppProgress, MathOperation, ScreenId, ScreenMeta } from '../types/mpi';

export const SCREEN_ORDER: ScreenId[] = [
  'H01',
  'H02',
  'H03',
  'H04',
  'H05',
  'H06',
  'H07',
  'H08',
  'H09',
  'H10',
  'H11',
  'H12',
  'H13',
  'H14',
  'H15',
  'H16',
];

export const SCREEN_META: Record<ScreenId, ScreenMeta> = {
  H01: {
    id: 'H01',
    shortTitle: 'Sampul',
    fullTitle: 'Misi Detektif Matematika',
    sectionLabel: 'Pembuka',
    speechText:
      'Selamat datang di Misi Detektif Matematika! Baca Ceritanya, Temukan Petunjuknya, Pecahkan Masalahnya! Matematika Fase B Kelas 3 SD.',
  },
  H02: {
    id: 'H02',
    shortTitle: 'Papan Investigasi',
    fullTitle: 'Menu Utama Papan Investigasi',
    sectionLabel: 'Menu Utama',
    speechText:
      'Ini adalah Papan Investigasi Detektif. Pilih misi atau bagian yang ingin kamu pelajari hari ini.',
  },
  H03: {
    id: 'H03',
    shortTitle: 'Panduan',
    fullTitle: 'Panduan 5 Langkah Detektif',
    sectionLabel: 'Persiapan',
    speechText:
      'Ada lima langkah detektif: satu, baca cerita. Dua, tandai angka atau informasi penting. Tiga, cari apa yang ditanyakan. Empat, pilih operasi dan hitung. Lima, periksa jawaban.',
  },
  H04: {
    id: 'H04',
    shortTitle: 'Tujuan',
    fullTitle: 'Tujuan Pembelajaran',
    sectionLabel: 'Persiapan',
    speechText:
      'Tujuan pembelajaran kita: Setelah menyelesaikan misi, aku dapat memahami soal cerita, menemukan informasi penting, memilih operasi hitung, dan menyelesaikan masalah sehari-hari.',
  },
  H05: {
    id: 'H05',
    shortTitle: 'Misi 1: Pemantik',
    fullTitle: 'Misi 1: Pemantik Cerita Perpustakaan',
    sectionLabel: 'Misi 1',
    speechText:
      'Di perpustakaan ada 24 buku cerita. Petugas menambahkan 13 buku lagi. Berapa buku sekarang? Ayo klik petunjuk pentingnya!',
  },
  H06: {
    id: 'H06',
    shortTitle: 'Misi 2: Membaca Cerita',
    fullTitle: 'Misi 2: Catatan Detektif Cerita Stiker',
    sectionLabel: 'Misi 2',
    speechText:
      'Rani memiliki 35 stiker. Ia memberikan 12 stiker kepada adiknya. Berapa sisanya? Ketuk kata atau angka untuk dimasukkan ke Kotak Catatan Detektif.',
  },
  H07: {
    id: 'H07',
    shortTitle: 'Misi 3: Petunjuk',
    fullTitle: 'Misi 3: Pilah Petunjuk Penting dan Pengecoh',
    sectionLabel: 'Misi 3',
    speechText:
      'Detektif teliti bisa membedakan petunjuk penting dan informasi pengecoh. Pilih informasi penting dan tandai informasi yang tidak diperlukan.',
  },
  H08: {
    id: 'H08',
    shortTitle: 'Misi 4: Pilih Operasi',
    fullTitle: 'Misi 4: Memilih Operasi Hitung',
    sectionLabel: 'Misi 4',
    speechText:
      'Pelajari arti tambah, kurang, kali, dan bagi dengan benda konkret, lalu cocokkan kejadian dalam cerita dengan operasi yang tepat.',
  },
  H09: {
    id: 'H09',
    shortTitle: 'Misi 5: Pemecahan',
    fullTitle: 'Misi 5: Pecahkan 4 Kasus Sehari-hari',
    sectionLabel: 'Misi 5',
    speechText:
      'Saatnya memecahkan empat kasus nyata: di kantin, alat tulis, kotak krayon, dan pembagian jeruk. Isi langkah diketahui, ditanya, operasi, perhitungan, jawaban, dan alasannya.',
  },
  H10: {
    id: 'H10',
    shortTitle: 'Rangkuman',
    fullTitle: 'Rangkuman: Urutkan 6 Strategi Detektif',
    sectionLabel: 'Rangkuman',
    speechText:
      'Susun enam kartu langkah strategi detektif secara berurutan: baca, tandai, tentukan, pilih, hitung, dan periksa.',
  },
  H11: {
    id: 'H11',
    shortTitle: 'Kuis 1',
    fullTitle: 'Kuis 1: Pilihan Tunggal',
    sectionLabel: 'Evaluasi',
    speechText:
      'Kuis satu: Di meja ada 26 buku. Guru meletakkan 14 buku lagi. Berapa jumlah buku sekarang? Pilih jawaban yang benar.',
  },
  H12: {
    id: 'H12',
    shortTitle: 'Kuis 2',
    fullTitle: 'Kuis 2: Benar atau Salah',
    sectionLabel: 'Evaluasi',
    speechText:
      'Kuis dua: Dina memiliki 32 kelereng. Ia memberikan 9 kepada temannya. Untuk mengetahui sisa kelereng, kita menghitung 32 dikurangi 9 sama dengan 23. Apakah pernyataan ini benar atau salah?',
  },
  H13: {
    id: 'H13',
    shortTitle: 'Kuis 3',
    fullTitle: 'Kuis 3: Isian Singkat',
    sectionLabel: 'Evaluasi',
    speechText:
      'Kuis tiga: Kerjakan dua soal isian singkat tentang kantong permen dan pembagian kartu.',
  },
  H14: {
    id: 'H14',
    shortTitle: 'Refleksi',
    fullTitle: 'Refleksi Detektif Cilik',
    sectionLabel: 'Penutup',
    speechText:
      'Bagaimana perasaanmu setelah belajar hari ini? Isi refleksi detektif dan tulis apa yang kamu pelajari.',
  },
  H15: {
    id: 'H15',
    shortTitle: 'Referensi',
    fullTitle: 'Referensi & Profil Penyusun',
    sectionLabel: 'Info',
    speechText:
      'Media Pembelajaran Interaktif ini disusun oleh Syahrul Dinova, S.Pd. dari SDN Gunting dua, mengacu pada Capaian Pembelajaran Matematika Fase B.',
  },
  H16: {
    id: 'H16',
    shortTitle: 'Selesai',
    fullTitle: 'Lencana Detektif Matematika',
    sectionLabel: 'Sertifikat',
    speechText:
      'Selamat! Kamu telah menyelesaikan Misi Detektif Matematika. Lihat perolehan bintang dan lencana emasmu.',
  },
};

export function getNextScreen(current: ScreenId): ScreenId | null {
  const idx = SCREEN_ORDER.indexOf(current);
  if (idx === -1 || idx >= SCREEN_ORDER.length - 1) return null;
  return SCREEN_ORDER[idx + 1];
}

export function getPrevScreen(current: ScreenId): ScreenId | null {
  const idx = SCREEN_ORDER.indexOf(current);
  if (idx <= 0) return null;
  return SCREEN_ORDER[idx - 1];
}

// H05: Pemantik logic
export interface PemantikToken {
  id: string;
  label: string;
  isImportant: boolean;
  role?: 'initial' | 'added' | 'question';
}

export const PEMANTIK_TOKENS: PemantikToken[] = [
  { id: 'di_perpustakaan', label: 'Di perpustakaan ada', isImportant: false },
  { id: '24', label: '24 buku cerita.', isImportant: true, role: 'initial' },
  { id: 'petugas', label: 'Petugas menambahkan', isImportant: false },
  { id: '13', label: '13 buku lagi.', isImportant: true, role: 'added' },
  { id: 'pertanyaan', label: 'Berapa buku sekarang?', isImportant: true, role: 'question' },
];

export function validatePemantikSelection(selectedIds: string[]): {
  isComplete: boolean;
  hasDistractor: boolean;
  message: string;
} {
  const required = ['24', '13', 'pertanyaan'];
  const hasDistractor = selectedIds.some((id) => !required.includes(id));
  const hasAllRequired = required.every((id) => selectedIds.includes(id));

  if (hasDistractor) {
    return {
      isComplete: false,
      hasDistractor: true,
      message:
        'Ada kata yang bukan angka atau pertanyaan inti. Fokus pada jumlah awal, jumlah tambahan, dan apa yang ditanyakan.',
    };
  }

  if (hasAllRequired) {
    return {
      isComplete: true,
      hasDistractor: false,
      message: 'Bagus! Kamu menemukan petunjuk berupa jumlah awal dan jumlah tambahan.',
    };
  }

  const remaining = required.filter((id) => !selectedIds.includes(id)).length;
  return {
    isComplete: false,
    hasDistractor: false,
    message: `Sudah tepat! Masih ada ${remaining} petunjuk penting lagi yang perlu dipilih.`,
  };
}

// H06: Membaca Cerita logic
export interface StoryNoteToken {
  id: string;
  text: string;
  targetSlot: 'diketahui' | 'ditanya' | 'none';
}

export const H06_TOKENS: StoryNoteToken[] = [
  { id: 'rani', text: 'Rani', targetSlot: 'none' },
  { id: '35_stiker', text: 'memiliki 35 stiker.', targetSlot: 'diketahui' },
  { id: 'ia', text: 'Ia', targetSlot: 'none' },
  { id: '12_stiker', text: 'memberikan 12 stiker kepada adiknya.', targetSlot: 'diketahui' },
  { id: 'berapa_sisa', text: 'Berapa sisanya?', targetSlot: 'ditanya' },
];

export function validateStoryNoteSlot(
  tokenId: string,
  chosenSlot: 'diketahui' | 'ditanya'
): { valid: boolean; message: string } {
  const token = H06_TOKENS.find((t) => t.id === tokenId);
  if (!token || token.targetSlot === 'none') {
    return {
      valid: false,
      message: 'Baca kembali kalimat yang menyebut jumlah dan kejadian.',
    };
  }
  if (token.targetSlot !== chosenSlot) {
    return {
      valid: false,
      message:
        chosenSlot === 'diketahui'
          ? 'Kalimat itu adalah pertanyaan, cocoknya masuk ke kotak "Apa yang ditanyakan?".'
          : 'Kalimat itu berisi angka kejadian, cocoknya masuk ke kotak "Apa yang diketahui?".',
    };
  }
  return {
    valid: true,
    message: 'Petunjuk ditemukan!',
  };
}

// H07: Menemukan Petunjuk (Pilihan penting vs pengecoh)
export interface ClueSortingCase {
  id: string;
  title: string;
  storyFull: string;
  phrases: Array<{
    id: string;
    text: string;
    category: 'penting' | 'pengecoh';
  }>;
  operationHint: string;
}

export const H07_CASES: ClueSortingCase[] = [
  {
    id: 'kantin_susu',
    title: 'Kasus A: Kotak Susu di Kantin',
    storyFull:
      'Pada hari Selasa yang cerah, Ibu Kantin menata 18 kotak susu rasa stroberi. Lalu datang lagi 12 kotak susu dari gudang. Berapa banyak kotak susu di kantin sekarang?',
    phrases: [
      { id: 'selasa', text: 'Pada hari Selasa yang cerah', category: 'pengecoh' },
      { id: '18_susu', text: '18 kotak susu', category: 'penting' },
      { id: 'stroberi', text: 'rasa stroberi', category: 'pengecoh' },
      { id: 'datang_12', text: 'datang lagi 12 kotak susu', category: 'penting' },
      { id: 'berapa_sekarang', text: 'Berapa banyak kotak susu sekarang?', category: 'penting' },
    ],
    operationHint:
      'Apakah jumlahnya bertambah, berkurang, dikelompokkan sama banyak, atau dibagi rata?',
  },
  {
    id: 'pensil_warna',
    title: 'Kasus B: Pensil Warna Edo',
    storyFull:
      'Edo memakai baju biru dan membawa 24 pensil warna baru. Sebanyak 8 pensil dipinjamkan kepada teman sebangkunya. Berapa sisa pensil warna Edo?',
    phrases: [
      { id: 'baju_biru', text: 'memakai baju biru', category: 'pengecoh' },
      { id: '24_pensil', text: '24 pensil warna', category: 'penting' },
      { id: '8_dipinjam', text: '8 pensil dipinjamkan', category: 'penting' },
      { id: 'sisa_pensil', text: 'Berapa sisa pensil warna Edo?', category: 'penting' },
    ],
    operationHint:
      'Apakah jumlahnya bertambah, berkurang, dikelompokkan sama banyak, atau dibagi rata?',
  },
];

export function evaluateClueSorting(
  caseItem: ClueSortingCase,
  selections: Record<string, 'penting' | 'pengecoh' | undefined>
): { allCorrect: boolean; correctCount: number; total: number; message: string } {
  const total = caseItem.phrases.length;
  let correctCount = 0;
  let allAnswered = true;

  for (const phrase of caseItem.phrases) {
    const choice = selections[phrase.id];
    if (!choice) {
      allAnswered = false;
    } else if (choice === phrase.category) {
      correctCount += 1;
    }
  }

  if (!allAnswered) {
    return {
      allCorrect: false,
      correctCount,
      total,
      message: 'Tandai semua potongan kalimat sebagai Penting atau Pengecoh terlebih dahulu.',
    };
  }

  if (correctCount === total) {
    return {
      allCorrect: true,
      correctCount,
      total,
      message: `Hebat! Semua petunjuk penting dan pengecoh berhasil dipilah. Sekarang pikirkan: ${caseItem.operationHint}`,
    };
  }

  return {
    allCorrect: false,
    correctCount,
    total,
    message: `Ada ${total - correctCount} pilihan yang perlu dicek ulang. Ingat: waktu, warna baju, atau rasa tidak memengaruhi hitungan. ${caseItem.operationHint}`,
  };
}

// H08: Memilih Operasi
export interface OperationMiniStory {
  id: string;
  story: string;
  correctOp: MathOperation;
  explanation: string;
}

export const H08_MINI_STORIES: OperationMiniStory[] = [
  {
    id: 'op_plus',
    story: 'Beni memetik 14 jambu. Kakak memetik 9 jambu lagi, lalu mereka gabungkan dalam satu keranjang. Berapa seluruh jambu mereka?',
    correctOp: '+',
    explanation: 'Jambu Beni dan Kakak digabungkan sehingga jumlahnya bertambah (+).',
  },
  {
    id: 'op_minus',
    story: 'Di rak ada 30 bola pingpong. Sebanyak 11 bola dibawa ke lapangan untuk bermain. Berapa bola yang tersisa di rak?',
    correctOp: '-',
    explanation: 'Bola diambil dari rak sehingga jumlahnya berkurang (−).',
  },
  {
    id: 'op_times',
    story: 'Ibu guru menyiapkan 5 piring kue. Setiap piring berisi 4 kue bolu yang sama banyak. Berapa semua kue bolu?',
    correctOp: '×',
    explanation: 'Ada 5 kelompok piring yang masing-masing berisi sama banyak (×).',
  },
  {
    id: 'op_divide',
    story: 'Ada 24 buku gambar yang akan dibagikan sama rata kepada 6 kelompok belajar. Berapa buku yang diterima tiap kelompok?',
    correctOp: '÷',
    explanation: 'Buku dibagikan sama rata ke beberapa kelompok sehingga memakai pembagian (÷).',
  },
];

export function evaluateOperationChoice(
  storyId: string,
  chosenOp: MathOperation
): { correct: boolean; message: string } {
  const item = H08_MINI_STORIES.find((s) => s.id === storyId);
  if (!item) {
    return { correct: false, message: 'Cerita tidak ditemukan.' };
  }
  if (item.correctOp === chosenOp) {
    return {
      correct: true,
      message: `Tepat sekali! ${item.explanation}`,
    };
  }
  return {
    correct: false,
    message:
      'Belum tepat. Cocokkan kejadian dalam cerita, jangan hanya mengandalkan kata kunci.',
  };
}

// H09: Misi Pemecahan (4 Kartu Misi Kontekstual)
export interface SolveMission {
  id: 'A' | 'B' | 'C' | 'D';
  title: string;
  contextName: string;
  story: string;
  diketahuiOptions: string[];
  correctDiketahui: string;
  ditanyaOptions: string[];
  correctDitanya: string;
  correctOp: MathOperation;
  num1: number;
  num2: number;
  correctAnswer: number;
  unit: string;
  reasonOptions: string[];
  correctReason: string;
}

export const H09_MISSIONS: SolveMission[] = [
  {
    id: 'A',
    title: 'Misi A: Kantin Sekolah',
    contextName: 'Kantin',
    story:
      'Di etalase kantin ada 18 roti cokelat. Penjaga kantin menambah 7 roti baru dari dapur. Berapa jumlah roti di kantin sekarang?',
    diketahuiOptions: [
      'Ada 18 roti dan ditambah 7 roti lagi',
      'Ada 18 roti dan dimakan 7 roti',
      'Ada 7 kotak berisi 18 roti',
    ],
    correctDiketahui: 'Ada 18 roti dan ditambah 7 roti lagi',
    ditanyaOptions: [
      'Berapa sisa roti yang terjual?',
      'Berapa jumlah roti di kantin sekarang?',
      'Berapa harga semua roti?',
    ],
    correctDitanya: 'Berapa jumlah roti di kantin sekarang?',
    correctOp: '+',
    num1: 18,
    num2: 7,
    correctAnswer: 25,
    unit: 'roti',
    reasonOptions: [
      'Karena roti bertambah dan digabungkan.',
      'Karena roti berkurang dimakan.',
      'Karena roti dibagi sama rata.',
    ],
    correctReason: 'Karena roti bertambah dan digabungkan.',
  },
  {
    id: 'B',
    title: 'Misi B: Alat Tulis Kelas',
    contextName: 'Alat Tulis',
    story:
      'Koperasi sekolah memiliki 42 pensil. Sebanyak 15 pensil sudah dibeli siswa. Berapa sisa pensil di koperasi?',
    diketahuiOptions: [
      'Ada 42 pensil dan dibeli 15 pensil',
      'Ada 42 pensil dan ditambah 15 pensil',
      'Ada 42 kotak berisi 15 pensil',
    ],
    correctDiketahui: 'Ada 42 pensil dan dibeli 15 pensil',
    ditanyaOptions: [
      'Berapa jumlah pensil seluruhnya?',
      'Berapa sisa pensil di koperasi?',
      'Berapa pensil tiap anak?',
    ],
    correctDitanya: 'Berapa sisa pensil di koperasi?',
    correctOp: '-',
    num1: 42,
    num2: 15,
    correctAnswer: 27,
    unit: 'pensil',
    reasonOptions: [
      'Karena pensilnya dikelompokkan sama banyak.',
      'Karena pensilnya bertambah dari kiriman baru.',
      'Karena pensil diambil/dibeli sehingga berkurang.',
    ],
    correctReason: 'Karena pensil diambil/dibeli sehingga berkurang.',
  },
  {
    id: 'C',
    title: 'Misi C: Kotak Krayon',
    contextName: 'Krayon',
    story:
      'Siti menyiapkan 4 kotak krayon untuk lomba menggambar. Setiap kotak berisi 6 krayon. Berapa jumlah semua krayon Siti?',
    diketahuiOptions: [
      'Ada 4 kotak, setiap kotak berisi 6 krayon',
      'Ada 6 krayon lalu dibuang 4 krayon',
      'Ada 4 krayon dan 6 krayon digabung',
    ],
    correctDiketahui: 'Ada 4 kotak, setiap kotak berisi 6 krayon',
    ditanyaOptions: [
      'Berapa kotak krayon yang kosong?',
      'Berapa jumlah semua krayon Siti?',
      'Berapa krayon yang patah?',
    ],
    correctDitanya: 'Berapa jumlah semua krayon Siti?',
    correctOp: '×',
    num1: 4,
    num2: 6,
    correctAnswer: 24,
    unit: 'krayon',
    reasonOptions: [
      'Karena ada 4 kelompok dengan isi sama banyak (6 tiap kotak).',
      'Karena krayon dibagi rata ke 4 kotak.',
      'Karena 6 krayon diambil dari 4 kotak.',
    ],
    correctReason: 'Karena ada 4 kelompok dengan isi sama banyak (6 tiap kotak).',
  },
  {
    id: 'D',
    title: 'Misi D: Berbagi Buah Jeruk',
    contextName: 'Buah Jeruk',
    story:
      'Panitia piknik membawa 20 buah jeruk segar. Semua jeruk dibagi rata kepada 5 anak. Berapa buah jeruk yang diterima setiap anak?',
    diketahuiOptions: [
      'Ada 20 jeruk dibagi rata kepada 5 anak',
      'Ada 20 jeruk ditambah 5 jeruk lagi',
      'Ada 20 anak membawa 5 jeruk',
    ],
    correctDiketahui: 'Ada 20 jeruk dibagi rata kepada 5 anak',
    ditanyaOptions: [
      'Berapa jumlah semua anak?',
      'Berapa jeruk yang belum matang?',
      'Berapa buah jeruk yang diterima setiap anak?',
    ],
    correctDitanya: 'Berapa buah jeruk yang diterima setiap anak?',
    correctOp: '÷',
    num1: 20,
    num2: 5,
    correctAnswer: 4,
    unit: 'jeruk',
    reasonOptions: [
      'Karena jeruk bertambah banyak.',
      'Karena seluruh jeruk dibagi sama rata kepada 5 anak.',
      'Karena ada 20 kelompok masing-masing 5 jeruk.',
    ],
    correctReason: 'Karena seluruh jeruk dibagi sama rata kepada 5 anak.',
  },
];

export interface MissionInput {
  diketahui: string;
  ditanya: string;
  operation: MathOperation | '';
  calcNum1: string;
  calcNum2: string;
  answer: string;
  reason: string;
}

export function validateMissionSubmission(
  mission: SolveMission,
  input: MissionInput
): {
  isValid: boolean;
  stepErrors: Partial<Record<keyof MissionInput, string>>;
  feedback: string;
} {
  const stepErrors: Partial<Record<keyof MissionInput, string>> = {};

  if (input.diketahui !== mission.correctDiketahui) {
    stepErrors.diketahui = 'Periksa kembali informasi angka dan kejadian pada bagian Diketahui.';
  }
  if (input.ditanya !== mission.correctDitanya) {
    stepErrors.ditanya = 'Pilih kalimat pertanyaan yang benar-benar ditanyakan dalam cerita.';
  }
  if (input.operation !== mission.correctOp) {
    stepErrors.operation = `Operasi hitung belum tepat. Perhatikan apakah bendanya bertambah (+), berkurang (−), berkelompok sama banyak (×), atau dibagi rata (÷).`;
  }

  const n1 = Number(input.calcNum1);
  const n2 = Number(input.calcNum2);
  const ans = Number(input.answer);

  const numbersMatch =
    mission.correctOp === '+' || mission.correctOp === '×'
      ? (n1 === mission.num1 && n2 === mission.num2) || (n1 === mission.num2 && n2 === mission.num1)
      : n1 === mission.num1 && n2 === mission.num2;

  if (!input.calcNum1.trim() || !input.calcNum2.trim() || !numbersMatch) {
    stepErrors.calcNum1 = `Pastikan angka perhitungannya sesuai cerita (${mission.num1} ${mission.correctOp} ${mission.num2}).`;
  }

  if (!input.answer.trim() || Number.isNaN(ans) || ans !== mission.correctAnswer) {
    stepErrors.answer = `Hasil hitungan belum tepat. Coba hitung lagi ${mission.num1} ${mission.correctOp} ${mission.num2}.`;
  }

  if (input.reason !== mission.correctReason) {
    stepErrors.reason = 'Alasan singkat belum sesuai dengan kejadian pada cerita.';
  }

  const errorKeys = Object.keys(stepErrors);
  if (errorKeys.length === 0) {
    return {
      isValid: true,
      stepErrors: {},
      feedback: `Luar biasa! ${mission.title} berhasil dipecahkan: ${mission.num1} ${mission.correctOp} ${mission.num2} = ${mission.correctAnswer} ${mission.unit}.`,
    };
  }

  const firstError = stepErrors[errorKeys[0] as keyof MissionInput] || 'Ada langkah yang perlu diperbaiki.';
  return {
    isValid: false,
    stepErrors,
    feedback: firstError,
  };
}

// H10: Rangkuman Strategy Sequencing
export interface StrategyStepCard {
  id: string;
  keyword: string;
  description: string;
  order: number;
}

export const STRATEGY_CORRECT_ORDER: StrategyStepCard[] = [
  { id: 'BACA', keyword: 'BACA', description: 'Baca soal cerita dengan teliti', order: 1 },
  { id: 'TANDAI', keyword: 'TANDAI', description: 'Tandai angka dan kata penting', order: 2 },
  { id: 'TENTUKAN', keyword: 'TENTUKAN', description: 'Tentukan apa yang ditanyakan', order: 3 },
  { id: 'PILIH', keyword: 'PILIH', description: 'Pilih operasi hitung (+, −, ×, ÷)', order: 4 },
  { id: 'HITUNG', keyword: 'HITUNG', description: 'Hitung dengan cermat', order: 5 },
  { id: 'PERIKSA', keyword: 'PERIKSA', description: 'Periksa kembali jawabanmu', order: 6 },
];

export const INITIAL_SHUFFLED_STRATEGY_IDS: string[] = [
  'PILIH',
  'BACA',
  'PERIKSA',
  'TENTUKAN',
  'HITUNG',
  'TANDAI',
];

export function isStrategyOrderCorrect(orderedIds: string[]): boolean {
  if (orderedIds.length !== STRATEGY_CORRECT_ORDER.length) return false;
  return STRATEGY_CORRECT_ORDER.every((step, idx) => orderedIds[idx] === step.id);
}

export function moveStrategyCard(
  currentIds: string[],
  fromIndex: number,
  toIndex: number
): string[] {
  if (
    fromIndex < 0 ||
    fromIndex >= currentIds.length ||
    toIndex < 0 ||
    toIndex >= currentIds.length
  ) {
    return currentIds;
  }
  const copy = [...currentIds];
  const [moved] = copy.splice(fromIndex, 1);
  copy.splice(toIndex, 0, moved);
  return copy;
}

// H11, H12, H13: Quiz Grading
export function gradeQuiz1(option: 'A' | 'B' | 'C'): { correct: boolean; message: string } {
  if (option === 'C') {
    return {
      correct: true,
      message: 'Benar! Di meja ada 26 buku lalu diletakkan 14 buku lagi: 26 + 14 = 40 buku.',
    };
  }
  if (option === 'A') {
    return {
      correct: false,
      message: 'Hampir! 12 didapat dari 26 − 14. Padahal guru meletakkan buku lagi, jadi bukunya bertambah. Coba lagi!',
    };
  }
  return {
    correct: false,
    message: 'Belum tepat. Hitung kembali satuan 6 + 4 = 10, simpan 1 puluhan ke 2 + 1 + 1 = 4 puluhan. Coba lagi!',
  };
}

export function gradeQuiz2(answer: 'benar' | 'salah'): { correct: boolean; message: string } {
  if (answer === 'benar') {
    return {
      correct: true,
      message:
        'Benar! Karena Dina memberikan 9 kelereng kepada temannya, jumlah kelereng berkurang sehingga dihitung 32 − 9 = 23.',
    };
  }
  return {
    correct: false,
    message:
      'Pernyataan tersebut sebenarnya BENAR. Memberikan kelereng berarti berkurang (−), dan 32 − 9 hasilnya memang 23. Yuk coba periksa lagi!',
  };
}

export function gradeQuiz3Part(
  part: 1 | 2,
  rawAnswer: string
): { correct: boolean; showVisualHint: boolean; message: string } {
  const cleaned = rawAnswer.trim();
  const parsed = Number(cleaned);
  if (!cleaned || Number.isNaN(parsed)) {
    return {
      correct: false,
      showVisualHint: true,
      message: 'Tuliskan angka jawaban terlebih dahulu, ya!',
    };
  }

  if (part === 1) {
    if (parsed === 15) {
      return {
        correct: true,
        showVisualHint: false,
        message: 'Tepat sekali! 3 kantong × 5 permen = 15 permen.',
      };
    }
    return {
      correct: false,
      showVisualHint: true,
      message: 'Belum tepat. Perhatikan gambar 3 kantong yang masing-masing berisi 5 permen di bawah ini, lalu hitung lagi!',
    };
  }

  if (parsed === 4) {
    return {
      correct: true,
      showVisualHint: false,
      message: 'Hebat! 24 kartu dibagi rata kepada 6 anak: 24 ÷ 6 = 4 kartu tiap anak.',
    };
  }
  return {
    correct: false,
    showVisualHint: true,
    message: 'Belum tepat. Lihat bantuan visual 24 kartu yang dibagi rata ke 6 kelompok anak, lalu hitung lagi!',
  };
}

// H16: Summary & Stars Calculation
export function calculateDetectiveSummary(progress: AppProgress): {
  stars: number;
  maxStars: number;
  quizScore: number;
  quizTotal: number;
  completedLearningCount: number;
  rankTitle: string;
} {
  const quizScore =
    (progress.quiz1Correct ? 1 : 0) +
    (progress.quiz2Correct ? 1 : 0) +
    (progress.quiz3Part1Correct ? 1 : 0) +
    (progress.quiz3Part2Correct ? 1 : 0);
  const quizTotal = 4;

  const learningTargets: ScreenId[] = ['H05', 'H06', 'H07', 'H08', 'H09', 'H10'];
  const completedLearningCount = learningTargets.filter((id) =>
    progress.completedScreens.includes(id)
  ).length;

  // Up to 5 stars based on missions + quizzes + reflection
  const totalPoints =
    completedLearningCount + quizScore + (progress.reflectionSaved ? 1 : 0);
  const maxPoints = learningTargets.length + quizTotal + 1; // 11
  const stars = Math.max(1, Math.min(5, Math.round((totalPoints / maxPoints) * 5)));

  let rankTitle = 'Detektif Muda Bersemangat';
  if (stars === 5) rankTitle = 'Detektif Utama Matematika';
  else if (stars === 4) rankTitle = 'Detektif Cerdas Teliti';
  else if (stars === 3) rankTitle = 'Detektif Terampil';

  return {
    stars,
    maxStars: 5,
    quizScore,
    quizTotal,
    completedLearningCount,
    rankTitle,
  };
}
