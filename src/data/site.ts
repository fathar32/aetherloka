export const SITE = {
  /** Nama website / brand — ubah di sini untuk langsung mengganti seluruh situs */
  name: 'AetherLoka',
  shortName: 'AetherLoka',
  /** Tagline utama yang tampil di Hero & SEO metadata */
  tagline: 'Ruang Aplikasi Mandiri & Patch Terjemahan Game Indonesia.',
  description:
    'Portal modern, bersih, dan bebas iklan untuk berbagi aplikasi mandiri serta patch terjemahan game Bahasa Indonesia di berbagai platform populer.',
  url: 'https://aetherloka.fatharasdigraa.workers.dev',
  locale: 'id_ID',
  lang: 'id',
  version: 'v1.0',

  /** Informasi kreator & tautan komunitas (ganti dengan akun aslimu) */
  author: {
    name: 'AetherLoka Creator',
    handle: '@aetherloka',
    bio: 'Pengembang aplikasi mandiri & pegiat lokalisasi game Bahasa Indonesia. Fokus pada kerapian antarmuka, terjemahan yang alami, dan distribusi gratis tanpa iklan menjebak.',
    email: 'halo@aetherloka.example',
  },

  /**
   * Pengaturan GitHub — isi username & nama repo saat kamu sudah upload ke GitHub
   * agar tombol "Lapor Typo/Bug" dan komentar Giscus aktif otomatis.
   */
  github: {
    username: 'fathar32',
    repo: 'aetherloka',
    repoUrl: 'https://github.com/fathar32/aetherloka',
  },

  /**
   * Konfigurasi Komentar Giscus (gratis via GitHub Discussions).
   * Aktifkan dengan mengubah `enabled: true` setelah memasang repoId & categoryId
   * dari https://giscus.app/id
   */
  giscus: {
    enabled: false,
    repo: 'fathar32/aetherloka',
    repoId: '',
    category: 'General',
    categoryId: '',
  },

  /** Tautan sosial & komunitas (hapus atau kosongkan jika tidak dipakai) */
  socials: {
    github: 'https://github.com/fathar32',
    discord: 'https://discord.gg/',
    telegram: 'https://t.me/',
    youtube: 'https://youtube.com/',
  },

  /** Tautan dukungan sukarela (tampil sopan & opsional, TIDAK mengunci download) */
  support: {
    // Ganti dengan link Saweria aslimu, mis. 'https://saweria.co/usernamekamu' (1 tempat ini otomatis memperbarui seluruh tombol Saweria di website)
    saweria: 'https://saweria.co/aetherloka',
    trakteer: 'https://trakteer.id/',
    kofi: 'https://ko-fi.com/',
  },

  /** Daftar platform populer yang didukung secara global di filter & katalog */
  platforms: [
    'PC (Windows)',
    'Android',
    'Linux / Steam Deck',
    'macOS',
    'PlayStation (PS1)',
    'PlayStation 2',
    'Game Boy Advance (GBA)',
    'Nintendo Switch',
    'PSP / PS Vita',
    'NDS / 3DS',
    'Web',
  ] as const,

  /** Navigasi utama header */
  nav: [
    { label: 'Beranda', href: '/' },
    { label: 'Katalog', href: '/projects' },
    { label: 'Patch Radar', href: '/radar' },
    { label: 'Request Game', href: '/request' },
    { label: 'Cek File', href: '/tools/verify' },
    { label: 'Panduan', href: '/guides' },
    { label: 'Tentang', href: '/about' },
  ] as const,
};

export const STATUS_META = {
  released: {
    label: 'Rilis',
    dotClass: 'bg-emerald-400',
    badgeClass: 'badge-status-released',
  },
  beta: {
    label: 'Beta',
    dotClass: 'bg-amber-400',
    badgeClass: 'badge-status-beta',
  },
  'in-progress': {
    label: 'Dikerjakan',
    dotClass: 'bg-cyan-400',
    badgeClass: 'badge-status-progress',
  },
  planned: {
    label: 'Direncanakan',
    dotClass: 'bg-indigo-400',
    badgeClass: 'badge-status-planned',
  },
  hiatus: {
    label: 'Hiatus',
    dotClass: 'bg-rose-400',
    badgeClass: 'badge-status-hiatus',
  },
} as const;

export type ProjectStatus = keyof typeof STATUS_META;

export function calculateOverallProgress(progress?: {
  dialog: number;
  ui: number;
  textures: number;
  qa: number;
}): number | null {
  if (!progress) return null;
  // Bobot realistis lokalisasi game: Dialog 45%, UI 20%, Tekstur 15%, QA 20%
  const weighted =
    progress.dialog * 0.45 +
    progress.ui * 0.2 +
    progress.textures * 0.15 +
    progress.qa * 0.2;
  return Math.round(weighted);
}

export function formatDateID(date: Date | string): string {
  const d = typeof date === 'string' ? new Date(date) : date;
  return new Intl.DateTimeFormat('id-ID', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(d);
}

export function formatNumberID(num: number): string {
  return new Intl.NumberFormat('id-ID').format(num);
}
