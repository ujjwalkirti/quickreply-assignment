import type { Domain, ReadingStage, ImpactScore } from '@/types';

export const DOMAINS: Domain[] = ['ComputerScience', 'Biology', 'Physics', 'Chemistry', 'Mathematics', 'SocialSciences'];
export const STAGES: ReadingStage[] = ['AbstractRead', 'IntroductionDone', 'MethodologyDone', 'ResultsAnalyzed', 'FullyRead', 'NotesCompleted'];
export const IMPACTS: ImpactScore[] = ['HighImpact', 'MediumImpact', 'LowImpact', 'Unknown'];

export const STAGE_COLORS: Record<ReadingStage, string> = {
  AbstractRead: '#94a3b8',
  IntroductionDone: '#64748b',
  MethodologyDone: '#3b82f6',
  ResultsAnalyzed: '#8b5cf6',
  FullyRead: '#22c55e',
  NotesCompleted: '#16a34a',
};

export const IMPACT_COLORS: Record<ImpactScore, string> = {
  HighImpact: '#dc2626',
  MediumImpact: '#f59e0b',
  LowImpact: '#3b82f6',
  Unknown: '#94a3b8',
};

export const DOMAIN_COLORS: Record<Domain, string> = {
  ComputerScience: '#6366f1',
  Biology: '#10b981',
  Physics: '#0ea5e9',
  Chemistry: '#f97316',
  Mathematics: '#a855f7',
  SocialSciences: '#ec4899',
};
