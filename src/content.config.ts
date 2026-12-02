import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const planSchema = z.object({
  cycle: z.string(),
  name: z.string(),
  price: z.string(),
  discountedPrice: z.string().optional(),
  traffic: z.string(),
  speed: z.string(),
  devices: z.string(),
  highlights: z.array(z.string()).default([]),
});

const airports = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/airports' }),
  schema: z.object({
    name: z.string(),
    logo: z.string().optional(),
    tagline: z.string(),
    summary: z.string(),
    rank2027: z.number().int().min(1),
    rating: z.number().min(0).max(10),
    tier: z.enum(['旗舰专线', '高性价比', 'AI与流媒体特化', '轻量备用']),
    lineType: z.string(),
    protocols: z.array(z.string()),
    startingPrice: z.string(),
    yearlyNote: z.string().optional(),
    billingOptions: z.array(z.string()),
    minTraffic: z.string(),
    trafficRange: z.string().optional(),
    hasBuyout: z.boolean().default(false),
    peakSpeed: z.string().optional(),
    latency: z.string().optional(),
    stabilityRate: z.string().optional(),
    suitableFor: z.string().optional(),
    unlocks: z.array(z.string()),
    clients: z.array(z.string()),
    regions: z.array(z.string()),
    couponCode: z.string().optional(),
    couponDiscount: z.string().optional(),
    officialUrl: z.string().url().optional(),
    pros: z.array(z.string()),
    cons: z.array(z.string()),
    plans: z.array(planSchema).default([]),
    metrics: z.object({
      speedScore: z.number().min(1).max(100),
      stabilityScore: z.number().min(1).max(100),
      unlockScore: z.number().min(1).max(100),
      valueScore: z.number().min(1).max(100),
    }),
    featured: z.boolean().default(false),
    isTemplateSample: z.boolean().default(false),
    testDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
  }),
});

const posts = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    category: z.enum([
      '年度榜单',
      '深度评测',
      '避坑指南',
      '协议科普',
      '客户端教程',
    ]),
    tags: z.array(z.string()).default([]),
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
    author: z.string().default('2027 节点测评组'),
  }),
});

export const collections = { airports, posts };
