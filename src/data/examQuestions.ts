import { quoteIdQuestions } from './questionsQuoteId';
import { plotSequenceQuestions, symbolismMatchQuestions } from './questionsSeqAndSym';
import { multipleChoiceQuestions } from './questionsMc';
import { trueFalseQuestions } from './questionsTf';
import { ExamQuestion, QuestionType } from '../types';

export const allExamQuestions: ExamQuestion[] = [
  ...quoteIdQuestions,
  ...plotSequenceQuestions,
  ...multipleChoiceQuestions,
  ...trueFalseQuestions,
  ...symbolismMatchQuestions
];

export const QUESTION_TYPE_LABELS: Record<QuestionType, string> = {
  quote_id: 'Quote Identification',
  plot_sequence: 'Plot Sequencing',
  multiple_choice: 'Multiple Choice',
  true_false: 'True / False',
  symbolism_match: 'Symbolism Matching'
};

export const EXAM_BLUEPRINT: { type: QuestionType; count: number; description: string }[] = [
  {
    type: 'quote_id',
    count: 22,
    description: 'Identify speakers, subjects, and context of pivotal textual quotes.'
  },
  {
    type: 'plot_sequence',
    count: 6,
    description: 'Order major narrative and backstory events chronologically.'
  },
  {
    type: 'multiple_choice',
    count: 36,
    description: '11AP-level analysis of characters, POV, money, themes, and scenes.'
  },
  {
    type: 'true_false',
    count: 39,
    description: 'Spot subtle textual traps, lies, and fine details from all 9 chapters.'
  },
  {
    type: 'symbolism_match',
    count: 7,
    description: 'Match key symbols and color motifs to their deeper literary meanings.'
  }
];

export function getQuestionsForChapter(chapterId: string): ExamQuestion[] {
  return allExamQuestions.filter((q) => q.chapterId === chapterId);
}
