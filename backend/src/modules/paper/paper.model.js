const mongoose = require('mongoose');

const DOMAINS = ['ComputerScience', 'Biology', 'Physics', 'Chemistry', 'Mathematics', 'SocialSciences'];
const STAGES = ['AbstractRead', 'IntroductionDone', 'MethodologyDone', 'ResultsAnalyzed', 'FullyRead', 'NotesCompleted'];
const IMPACTS = ['HighImpact', 'MediumImpact', 'LowImpact', 'Unknown'];

const paperSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    title: { type: String, required: true, trim: true, maxlength: 500 },
    firstAuthor: { type: String, required: true, trim: true, maxlength: 200 },
    domain: { type: String, enum: DOMAINS, required: true },
    readingStage: { type: String, enum: STAGES, required: true },
    citationCount: { type: Number, min: 0, default: 0 },
    impactScore: { type: String, enum: IMPACTS, default: 'Unknown' },
    dateAdded: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

paperSchema.index({ userId: 1, dateAdded: -1 });

paperSchema.methods.toJSON = function toJSON() {
  return {
    id: this._id.toString(),
    title: this.title,
    firstAuthor: this.firstAuthor,
    domain: this.domain,
    readingStage: this.readingStage,
    citationCount: this.citationCount,
    impactScore: this.impactScore,
    dateAdded: this.dateAdded,
    createdAt: this.createdAt,
    updatedAt: this.updatedAt,
  };
};

const Paper = mongoose.model('Paper', paperSchema);

module.exports = Paper;
module.exports.DOMAINS = DOMAINS;
module.exports.STAGES = STAGES;
module.exports.IMPACTS = IMPACTS;
