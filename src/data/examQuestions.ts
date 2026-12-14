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

export const TOTAL_EXAM_QUESTIONS = allExamQuestions.length;

export const QUESTION_TYPE_LABELS: Record<QuestionType, string> = {
  quote_speaker: 'Who Said This?',
  quote_subject: 'Who Is Being Described?',
  plot_sequence: 'Plot Sequencing',
  multiple_choice: 'Multiple Choice',
  true_false: 'True / False',
  symbolism_match: 'Symbolism Matching'
};

const BLUEPRINT_NOTES: { type: QuestionType; description: string }[] = [
  {
    type: 'quote_speaker',
    description: 'Read a pivotal quote and name the character who says it.'
  },
  {
    type: 'quote_subject',
    description: 'Read a description from the novel and name the character described.'
  },
  {
    type: 'plot_sequence',
    description: 'Order major narrative and backstory events chronologically.'
  },
  {
    type: 'multiple_choice',
    description: '11AP-level analysis of characters, POV, money, themes, and scenes.'
  },
  {
    type: 'true_false',
    description: 'Spot subtle textual traps, lies, and fine details from all 9 chapters.'
  },
  {
    type: 'symbolism_match',
    description: 'Match key symbols and color motifs to their deeper literary meanings.'
  }
];

/** Counts are derived from the question bank, so the blueprint never drifts. */
export const EXAM_BLUEPRINT: { type: QuestionType; count: number; description: string }[] =
  BLUEPRINT_NOTES.map((note) => ({
    ...note,
    count: allExamQuestions.filter((q) => q.type === note.type).length
  }));

export function getQuestionsForChapter(chapterId: string): ExamQuestion[] {
  return allExamQuestions.filter((q) => q.chapterId === chapterId);
}
