export type QuestionType =
  | 'quote_speaker'
  | 'quote_subject'
  | 'plot_sequence'
  | 'multiple_choice'
  | 'true_false'
  | 'symbolism_match';

export interface BaseQuestion {
  id: string;
  chapterId: string;
  type: QuestionType;
  prompt: string;
  explanation: string;
  textRef?: string;
}

export interface MultipleChoiceQuestion extends BaseQuestion {
  type: 'multiple_choice' | 'quote_speaker' | 'quote_subject' | 'symbolism_match';
  quote?: string;
  options: string[];
  correctIndex: number;
}

export interface TrueFalseQuestion extends BaseQuestion {
  type: 'true_false';
  statement: string;
  correctAnswer: boolean;
}

export interface PlotSequenceQuestion extends BaseQuestion {
  type: 'plot_sequence';
  /** Events in their TRUE chronological order */
  eventsInOrder: string[];
}

export type ExamQuestion =
  | MultipleChoiceQuestion
  | TrueFalseQuestion
  | PlotSequenceQuestion;

export interface ChapterQuote {
  text: string;
  speaker: string;
  context: string;
  ref: string;
}

export interface ChapterSection {
  title: string;
  badge?: string;
  paragraphs?: string[];
  bullets?: { label: string; detail: string }[];
  table?: {
    headers: string[];
    rows: string[][];
  };
}

export interface StudyChapter {
  id: string;
  number: number;
  title: string;
  studyGuideBullet: string;
  subtitle: string;
  keyTakeaways: string[];
  sections: ChapterSection[];
  quotes: ChapterQuote[];
  examTraps: string[];
}

export interface FlashcardItem {
  id: string;
  category: 'Character' | 'Symbol' | 'Color' | 'Quote' | 'Plot & Setting';
  front: string;
  back: string;
  hint?: string;
}

export interface UserProgress {
  completedChapters: string[];
  chapterQuizScores: Record<string, { score: number; total: number }>;
  missedQuestionIds: string[];
  lastMockExam?: {
    score: number;
    total: number;
    byType: Record<QuestionType, { score: number; total: number }>;
    date: string;
  };
}
