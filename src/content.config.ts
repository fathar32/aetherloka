import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    subtitle: z.string().optional(),
    type: z.enum(['patch', 'app']),
    tagline: z.string(),
    status: z.enum(['released', 'beta', 'in-progress', 'planned', 'hiatus']),
    featured: z.boolean().default(false),
    isSample: z.boolean().default(false),
    version: z.string(),
    releaseDate: z.coerce.date(),
    updatedDate: z.coerce.date(),
    accentColor: z.string().default('#22D3EE'),

    // Metadata umum & platform
    platforms: z.array(z.string()).min(1),
    tags: z.array(z.string()).default([]),
    license: z.string().optional(),
    requirements: z.string().optional(),
    developerOriginal: z.string().optional(),

    // Khusus Patch Terjemahan Game
    languagePair: z.string().optional(),
    targetGameVersion: z.string().optional(),
    patchFormat: z.string().optional(),
    progress: z
      .object({
        dialog: z.number().min(0).max(100),
        ui: z.number().min(0).max(100),
        textures: z.number().min(0).max(100),
        qa: z.number().min(0).max(100),
      })
      .optional(),
    estimatedRelease: z.string().optional(),

    // Media & Komparasi
    cover: z.string(),
    beforeAfter: z
      .array(
        z.object({
          label: z.string(),
          beforeLabel: z.string().default('Asli'),
          afterLabel: z.string().default('Indonesia'),
          before: z.string(),
          after: z.string(),
          caption: z.string().optional(),
        })
      )
      .default([]),
    screenshots: z.array(z.string()).default([]),

    // Unduhan, Trust Shield & Auto-Sync GitHub
    githubRepo: z.string().optional(),
    downloadCount: z.number().default(0),
    fileSize: z.string(),
    sha256: z.string().optional(),
    virusTotalUrl: z.string().optional(),
    virusTotalSummary: z.string().optional(),
    downloads: z
      .object({
        primary: z
          .object({
            label: z.string(),
            url: z.string(),
          })
          .optional(),
        mirrors: z
          .array(
            z.object({
              label: z.string(),
              url: z.string(),
            })
          )
          .default([]),
      })
      .optional(),

    // Wizard Instalasi Interaktif
    installSteps: z
      .array(
        z.object({
          platform: z.string().default('Umum'),
          steps: z.array(
            z.object({
              title: z.string(),
              detail: z.string(),
              copyText: z.string().optional(),
              tip: z.string().optional(),
            })
          ),
        })
      )
      .default([]),

    // Riwayat Versi
    changelog: z
      .array(
        z.object({
          version: z.string(),
          date: z.string(),
          highlight: z.string().optional(),
          changes: z.array(z.string()),
        })
      )
      .default([]),

    // Glosarium / Catatan Penerjemah
    glossary: z
      .array(
        z.object({
          original: z.string(),
          translated: z.string(),
          note: z.string(),
        })
      )
      .default([]),

    // Fitur utama (khusus aplikasi atau sorotan patch)
    highlights: z.array(z.string()).default([]),
  }),
});

const guides = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/guides' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    category: z.enum(['Instalasi', 'Keamanan', 'Tips & Backup', 'FAQ']),
    readTime: z.string(),
    updatedDate: z.coerce.date(),
    order: z.number().default(10),
    icon: z.enum(['wrench', 'shield', 'harddrive', 'sparkles']).default('wrench'),
  }),
});

export const collections = { projects, guides };
