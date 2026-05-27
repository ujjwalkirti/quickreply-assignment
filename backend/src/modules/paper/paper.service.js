const Paper = require('./paper.model');
const ApiError = require('../../utils/ApiError');

function dateRangeStart(range) {
  if (range === 'all') return null;
  const now = new Date();
  const start = new Date(now);
  if (range === 'week') start.setDate(now.getDate() - 7);
  else if (range === 'month') start.setMonth(now.getMonth() - 1);
  else if (range === '3months') start.setMonth(now.getMonth() - 3);
  return start;
}

function splitCsv(value) {
  if (!value) return [];
  return String(value).split(',').map((s) => s.trim()).filter(Boolean);
}

function buildFilter(userId, query) {
  const filter = { userId };
  const stages = splitCsv(query.stages);
  const domains = splitCsv(query.domains);
  const impacts = splitCsv(query.impacts);
  if (stages.length) filter.readingStage = { $in: stages };
  if (domains.length) filter.domain = { $in: domains };
  if (impacts.length) filter.impactScore = { $in: impacts };
  const start = dateRangeStart(query.dateRange || 'all');
  if (start) filter.dateAdded = { $gte: start };
  return filter;
}

async function list(userId, query) {
  const filter = buildFilter(userId, query);
  return Paper.find(filter).sort({ dateAdded: -1, createdAt: -1 });
}

async function create(userId, data) {
  return Paper.create({ ...data, userId });
}

async function update(userId, id, data) {
  const paper = await Paper.findOneAndUpdate({ _id: id, userId }, data, {
    new: true,
    runValidators: true,
  });
  if (!paper) throw new ApiError(404, 'Paper not found');
  return paper;
}

async function remove(userId, id) {
  const paper = await Paper.findOneAndDelete({ _id: id, userId });
  if (!paper) throw new ApiError(404, 'Paper not found');
  return paper;
}

module.exports = { list, create, update, remove, buildFilter };
