export enum AppScreen {
  Setup = 'S1_Setup',
  Calibration = 'S2_Calibration',
  ActiveGrading = 'S3_ActiveGrading',
  LiveAnalytics = 'S4_LiveAnalytics',
  Reflection = 'S5_Reflection',
  Finalization = 'S6_Finalization',
}

export interface RubricCriterion {
  id: string;
  label: string;
  description: string;
  maxScore: number;
}

export interface Assignment {
  id: string;
  title: string;
  courseId: string;
  rubric: RubricCriterion[];
}

export interface Submission {
  id: string;
  studentName: string;
  content: string;
  status: 'pending' | 'calibrated' | 'graded';
}

export interface Grade {
  submissionId: string;
  scores: Record<string, number>; // criterionId -> score
  explanations: Record<string, string>; // criterionId -> text
  validity: Record<string, 'supported' | 'partial' | 'unsupported'>; // criterionId -> status
  feedback: Record<string, string>; // AI feedback per criterion
}

export interface CalibrationBaseline {
  meanScores: Record<string, number>;
  explanationLengthMean: number;
}

export interface AnalyticsMetrics {
  validityRate: number;
  scoreDrift: number;
  unsupportedCount: number;
  totalGraded: number;
}