export type Domain =
  | 'ComputerScience' | 'Biology' | 'Physics' | 'Chemistry' | 'Mathematics' | 'SocialSciences';

export type ReadingStage =
  | 'AbstractRead' | 'IntroductionDone' | 'MethodologyDone' | 'ResultsAnalyzed' | 'FullyRead' | 'NotesCompleted';

export type ImpactScore = 'HighImpact' | 'MediumImpact' | 'LowImpact' | 'Unknown';

export type DateRange = 'week' | 'month' | '3months' | 'all';

export interface Paper {
  id: string;
  title: string;
  firstAuthor: string;
  domain: Domain;
  readingStage: ReadingStage;
  citationCount: number;
  impactScore: ImpactScore;
  dateAdded: string;
  createdAt: string;
  updatedAt: string;
}

export interface User { id: string; email: string; createdAt: string }

export interface Analytics {
  byStage: Record<ReadingStage, number>;
  byDomainStage: { domain: Domain; stage: ReadingStage; count: number }[];
  scatter: { id: string; title: string; citationCount: number; impactScore: ImpactScore }[];
  avgCitationsByDomain: Record<Domain, number>;
  completionRate: number;
  totals: { papers: number; fullyRead: number };
}

export interface PaperFilters {
  stages: ReadingStage[];
  domains: Domain[];
  impacts: ImpactScore[];
  dateRange: DateRange;
}
