import { defineCollection } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';

const link = z.object({ label: z.string(), url: z.string().url() });

const projects = defineCollection({
  // projects/ko/*.md are the Korean versions
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      shortTitle: z.string().optional(), // used on home-page cards when the full title is long
      summary: z.string(),
      category: z.enum(['workplace', 'personal-academic']),
      org: z.string(),
      period: z.string().optional(),
      team: z.string().optional(), // e.g. "Team project · 6 people"; omit if not a team project
      status: z.enum(['done', 'upcoming']).default('done'),
      order: z.number(),
      tags: z.array(z.string()).default([]),
      cover: image().optional(),
      coverAlt: z.string().optional(),
      gallery: z.array(z.object({ src: image(), alt: z.string(), caption: z.string().optional() })).default([]),
      youtube: z.array(z.object({ id: z.string(), title: z.string(), vertical: z.boolean().default(false) })).default([]),
      video: z.object({ src: z.string(), poster: image(), caption: z.string() }).optional(),
      links: z.array(link).default([]),
    }),
});

const entry = z.object({
  title: z.string(),
  org: z.string(),
  place: z.string().optional(),
  period: z.string(),
  points: z.array(z.string()).default([]),
  project: z.string().optional(), // id of a related project page
});

const experience = defineCollection({ loader: file('src/data/experience.yaml'), schema: entry });
const volunteering = defineCollection({ loader: file('src/data/volunteering.yaml'), schema: entry });
const education = defineCollection({ loader: file('src/data/education.yaml'), schema: entry });
const certificate = z.object({
  title: z.string(),
  issuer: z.string(),
  date: z.string(),
  credentialId: z.string().optional(),
  url: z.string().url().optional(),
});
const skill = z.object({ group: z.string(), items: z.string() });
const certificates = defineCollection({ loader: file('src/data/certificates.yaml'), schema: certificate });
const skills = defineCollection({ loader: file('src/data/skills.yaml'), schema: skill });

// Korean versions of the data files, in src/data/ko/ with the same ids.
const ko = <S extends typeof entry | typeof certificate | typeof skill>(name: string, schema: S) =>
  defineCollection({ loader: file(`src/data/ko/${name}.yaml`), schema });

export const collections = {
  projects, experience, volunteering, education, certificates, skills,
  experienceKo: ko('experience', entry),
  volunteeringKo: ko('volunteering', entry),
  educationKo: ko('education', entry),
  certificatesKo: ko('certificates', certificate),
  skillsKo: ko('skills', skill),
};
