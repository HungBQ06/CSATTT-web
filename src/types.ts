export type NavTab = 'dashboard' | 'chapters' | 'bank' | 'practice' | 'exam' | 'wrong';

export type QuestionType = 'mcq' | 'true_false' | 'essay';
export type QuestionOrigin = 'extracted' | 'compiled';
export type VerificationStatus = 'verified' | 'needs_review' | 'conflict' | 'unverified';

export interface QuestionSource {
  file: string;
  pdfUrl: string;
  page: number;
  originalNumber?: number;
}

export interface TextbookReference {
  file: string;
  pdfUrl: string;
  page: number;
  chapter?: number;
  label: string;
  excerpt: string;
  isSupplementary?: boolean;
}

export interface EditHistory {
  originalQuestion: string;
  originalOptions: string[];
  originalCorrectIndex: number;
  reason: string;
  changedFields: string[];
}

export interface Question {
  id: string;
  chapter: number;
  previousChapter?: number;
  topic: string;
  type: QuestionType;
  origin: QuestionOrigin;
  question: string;
  options: string[];
  correctIndex: number;
  sampleAnswer?: string;
  explanation: string;
  source: QuestionSource;
  reference?: TextbookReference;
  previousReference?: { file: string; page: number; label?: string };
  referenceStatus?: 'verified' | 'supplementary' | 'not_found';
  verificationStatus?: VerificationStatus;
  reasoningType?: 'direct' | 'inferred' | 'no_basis';
  originalCorrectIndex?: number;
  previousCorrectIndex?: number;
  auditNote?: string;
  editHistory?: EditHistory;
}

export interface ChapterDefinition {
  term: string;
  desc: string;
}

export interface ChapterSection {
  id: string;
  title: string;
  slideRange: string;
  startPage: number;
  definitions: ChapterDefinition[];
  keyPoints: string[];
}

export interface ComparisonTable {
  title: string;
  headers: string[];
  rows: string[][];
}

export interface Chapter {
  id: number;
  code: string;
  title: string;
  shortTitle: string;
  pdfFile: string;
  pdfUrl: string;
  totalPages: number;
  summary: string;
  sections: ChapterSection[];
  mustRemember: string[];
  comparisons: ComparisonTable[];
}

export interface AnswerRecord {
  isCorrect: boolean;
  selectedIndex?: number;
  updatedAt: string;
}

export interface ExamChapterStat {
  chapter: number;
  correct: number;
  total: number;
}

export interface ExamAttempt {
  id: string;
  date: string;
  chapters: number[];
  totalQuestions: number;
  correctCount: number;
  score10: number;
  durationSeconds: number;
  timeUsedSeconds: number;
  byChapter: ExamChapterStat[];
}

export interface StudyProgress {
  answered: Record<string, AnswerRecord>;
  wrongIds: string[];
  favoriteIds: string[];
  bookmarkedNotes: string[];
  completedSections: string[];
  examHistory: ExamAttempt[];
  darkMode: boolean;
}

export interface PdfTarget {
  title: string;
  url: string;
  initialPage?: number;
}
