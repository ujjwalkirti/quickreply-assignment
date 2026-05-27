const mongoose = require('mongoose');
const Paper = require('./paper.model');
const { STAGES, DOMAINS } = require('./paper.model');

function emptyStageMap() {
  return STAGES.reduce((acc, s) => ((acc[s] = 0), acc), {});
}

async function compute(userId) {
  const uid = new mongoose.Types.ObjectId(userId);

  const [byStageRaw, byDomainStageRaw, scatter, avgByDomainRaw, totals] = await Promise.all([
    Paper.aggregate([
      { $match: { userId: uid } },
      { $group: { _id: '$readingStage', count: { $sum: 1 } } },
    ]),
    Paper.aggregate([
      { $match: { userId: uid } },
      { $group: { _id: { domain: '$domain', stage: '$readingStage' }, count: { $sum: 1 } } },
    ]),
    Paper.find({ userId: uid })
      .select({ title: 1, citationCount: 1, impactScore: 1 })
      .lean(),
    Paper.aggregate([
      { $match: { userId: uid } },
      { $group: { _id: '$domain', avg: { $avg: '$citationCount' } } },
    ]),
    Paper.aggregate([
      { $match: { userId: uid } },
      {
        $group: {
          _id: null,
          total: { $sum: 1 },
          fullyRead: {
            $sum: { $cond: [{ $eq: ['$readingStage', 'FullyRead'] }, 1, 0] },
          },
        },
      },
    ]),
  ]);

  const byStage = emptyStageMap();
  for (const row of byStageRaw) byStage[row._id] = row.count;

  const byDomainStage = byDomainStageRaw.map((r) => ({
    domain: r._id.domain,
    stage: r._id.stage,
    count: r.count,
  }));

  const avgCitationsByDomain = DOMAINS.reduce((acc, d) => ((acc[d] = 0), acc), {});
  for (const row of avgByDomainRaw) {
    avgCitationsByDomain[row._id] = Math.round((row.avg + Number.EPSILON) * 100) / 100;
  }

  const total = totals[0]?.total || 0;
  const fullyRead = totals[0]?.fullyRead || 0;
  const completionRate = total === 0 ? 0 : fullyRead / total;

  return {
    byStage,
    byDomainStage,
    scatter: scatter.map((p) => ({
      id: p._id.toString(),
      title: p.title,
      citationCount: p.citationCount,
      impactScore: p.impactScore,
    })),
    avgCitationsByDomain,
    completionRate,
    totals: { papers: total, fullyRead },
  };
}

module.exports = { compute };
