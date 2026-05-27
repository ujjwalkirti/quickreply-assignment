import type { Domain, ReadingStage, ImpactScore, DateRange } from '@/types';

export const domainLabel: Record<Domain, string> = {
  ComputerScience: 'Computer Science',
  Biology: 'Biology',
  Physics: 'Physics',
  Chemistry: 'Chemistry',
  Mathematics: 'Mathematics',
  SocialSciences: 'Social Sciences',
};

export const stageLabel: Record<ReadingStage, string> = {
  AbstractRead: 'Abstract Read',
  IntroductionDone: 'Introduction Done',
  MethodologyDone: 'Methodology Done',
  ResultsAnalyzed: 'Results Analyzed',
  FullyRead: 'Fully Read',
  NotesCompleted: 'Notes Completed',
};

export const impactLabel: Record<ImpactScore, string> = {
  HighImpact: 'High Impact',
  MediumImpact: 'Medium Impact',
  LowImpact: 'Low Impact',
  Unknown: 'Unknown',
};

export const dateRangeLabel: Record<DateRange, string> = {
  week: 'This Week',
  month: 'This Month',
  '3months': 'Last 3 Months',
  all: 'All Time',
};
