const ApiError = require('../../utils/ApiError');
const paperService = require('./paper.service');
const analyticsService = require('./paper.analytics.service');
const {
  createPaperSchema,
  updatePaperSchema,
  listQuerySchema,
} = require('./paper.validation');

function parse(schema, value) {
  const result = schema.safeParse(value);
  if (!result.success) {
    throw new ApiError(400, 'Validation failed', result.error.flatten());
  }
  return result.data;
}

async function list(req, res) {
  const query = parse(listQuerySchema, req.query);
  const papers = await paperService.list(req.userId, query);
  res.json({ success: true, data: papers });
}

async function create(req, res) {
  const data = parse(createPaperSchema, req.body);
  const paper = await paperService.create(req.userId, data);
  res.status(201).json({ success: true, data: paper });
}

async function update(req, res) {
  const data = parse(updatePaperSchema, req.body);
  const paper = await paperService.update(req.userId, req.params.id, data);
  res.json({ success: true, data: paper });
}

async function remove(req, res) {
  await paperService.remove(req.userId, req.params.id);
  res.status(204).send();
}

async function analytics(req, res) {
  const data = await analyticsService.compute(req.userId);
  res.json({ success: true, data });
}

module.exports = { list, create, update, remove, analytics };
