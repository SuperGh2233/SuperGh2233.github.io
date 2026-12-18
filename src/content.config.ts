import { defineCollection, reference, type SchemaContext } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import topics from './topics.json';

const titled = z.object({ title: z.string(), detail: z.string() });
const link = z.object({ label: z.string(), href: z.string() });

const visual = (image: SchemaContext['image']) => z.discriminatedUnion('type', [
  z.object({
    type: z.literal('image'),
    /** 相对 MDX 文件的路径，例如 ../../assets/projects/demo.jpg；构建时生成 WebP 与多尺寸 */
    src: image(),
    alt: z.string(),
    caption: z.string(),
    fit: z.literal('contain').optional(),
  }),
  z.object({
    type: z.literal('demo'),
    src: z.string(),
    previewSrc: z.string(),
    title: z.string(),
    caption: z.string(),
  }),
  z.object({
    type: z.literal('flow'),
    tone: z.enum(['slate', 'teal', 'violet']),
    label: z.string(),
    steps: z.array(titled),
  }),
]);

const projects = defineCollection({
  loader: glob({ base: './src/content/projects', pattern: '**/*.{md,mdx}' }),
  schema: ({ image }) => z.object({
    /** 卡片与列表中的名称 */
    title: z.string(),
    /** 案例页大标题，缺省时使用 title */
    heading: z.string().optional(),
    /** 卡片简介 */
    description: z.string(),
    homeNote: z.string().optional(),
    /** 案例页导语，缺省时使用 description */
    summary: z.string().optional(),
    /** 搜索引擎描述，缺省时使用 description */
    seoDescription: z.string().optional(),
    status: z.string(),
    /** 列表排序，数字越小越靠前 */
    order: z.number().default(100),
    featured: z.boolean().default(false),
    spotlight: z.boolean().default(false),
    inProgress: z.boolean().default(false),
    tags: z.array(z.string()).default([]),
    highlights: z.array(z.string()).default([]),
    repo: z.url().optional(),
    site: z.url().optional(),
    showcase: z.url().optional(),
    meta: z.array(z.object({ label: z.string(), value: z.string() })).default([]),
    stack: z.array(z.string()).default([]),
    features: z.array(titled).default([]),
    visual: visual(image).optional(),
    proof: z.string().optional(),
    metric: z.object({
      label: z.string(),
      value: z.string(),
      context: z.string(),
      anchor: z.string().regex(/^#[^\s#]+$/),
    }).optional(),
    takeaways: z.array(titled).default([]),
    links: z.array(link).default([]),
  }),
});

const blog = defineCollection({
  loader: glob({ base: './src/content/blog', pattern: '**/*.{md,mdx}' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    /** 主题，取值见 src/topics.json；每篇文章只归一个主题 */
    topic: z.enum(topics.map((t) => t.id) as [string, ...string[]]),
    relatedProject: reference('projects').optional(),
    draft: z.boolean().default(true),
  }),
});

export const collections = { blog, projects };
