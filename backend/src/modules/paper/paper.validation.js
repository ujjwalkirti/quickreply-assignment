const { z } = require('zod');
const { DOMAINS, STAGES, IMPACTS } = require('./paper.model');

const createPaperSchema = z.object({
  title: z.string().trim().min(1).max(500),
  firstAuthor: z.string().trim().min(1).max(200),
  domain: z.enum(DOMAINS),
  readingStage: z.enum(STAGES),
  citationCount: z.coerce.number().int().min(0).default(0),
  impactScore: z.enum(IMPACTS).default('Unknown'),
  dateAdded: z.coerce.date().optional(),
});

const updatePaperSchema = createPaperSchema.partial();

const listQuerySchema = z.object({
  stages: z.string().optional(),
  domains: z.string().optional(),
  impacts: z.string().optional(),
  dateRange: z.enum(['week', 'month', '3months', 'all']).optional().default('all'),
});

module.exports = { createPaperSchema, updatePaperSchema, listQuerySchema };
