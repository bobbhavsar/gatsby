import React from 'react';
import {
  Award,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Flame,
  Layers,
  Target
} from 'lucide-react';
import { allChapters } from '../data/chapters';
import {
  EXAM_BLUEPRINT,
  QUESTION_TYPE_LABELS,
  TOTAL_EXAM_QUESTIONS,
  getQuestionsForChapter
} from '../data/examQuestions';
import { UserProgress } from '../types';
import { ActiveView } from './Sidebar';

interface DashboardProps {
  progress: UserProgress;
  onSelectView: (view: ActiveView) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ progress, onSelectView }) => {
  const completedCount = progress.completedChapters.length;
  const masteryPct = Math.round((completedCount / allChapters.length) * 100);

  const quizEntries = Object.values(progress.chapterQuizScores);
  const avgQuizPct =
    quizEntries.length > 0
      ? Math.round(
          (quizEntries.reduce((acc, item) => acc + item.score / item.total, 0) /
            quizEntries.length) *
            100
        )
      : null;

  return (
    <div>
      {/* Hero Banner */}
      <div className="deco-card">
        <div className="eyebrow">11AP Literature & Composition • Exam Prep Suite</div>
        <h1 className="display-h1" style={{ marginTop: 8 }}>
          The Great Gatsby — 100% Mastery Guide
        </h1>
        <p className="lead-text" style={{ maxWidth: 740 }}>
          Built directly from your 11AP Study Guide and the complete text of F. Scott
          Fitzgerald’s novel. Study all 15 chapters, master every exact quote and symbol,
          and conquer the full {TOTAL_EXAM_QUESTIONS}-question exam simulator.
        </p>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 22 }}>
          <button
            className="btn-gold"
            onClick={() => onSelectView({ kind: 'chapter', chapterId: allChapters[0].id })}
          >
            <BookOpen size={17} /> Start Chapter 1
          </button>
          <button
            className="btn-emerald"
            onClick={() => onSelectView({ kind: 'mock_exam' })}
          >
            <ClipboardCheck size={17} /> Take {TOTAL_EXAM_QUESTIONS}-Question Mock Exam
          </button>
          <button
            className="btn-outline"
            onClick={() => onSelectView({ kind: 'flashcards' })}
          >
            <Layers size={17} /> Flashcard Cram Deck
          </button>
          {progress.missedQuestionIds.length > 0 && (
            <button
              className="btn-outline"
              style={{ borderColor: 'rgba(245, 158, 11, 0.5)', color: 'var(--warn-ink)' }}
              onClick={() => onSelectView({ kind: 'weak_spots' })}
            >
              <Flame size={17} /> Drill {progress.missedQuestionIds.length} Missed Questions
            </button>
          )}
        </div>

        <div className="stats-grid">
          <div className="stat-box">
            <div className="stat-value">
              {completedCount}/{allChapters.length}
            </div>
            <div className="stat-label">Study Chapters Mastered ({masteryPct}%)</div>
            <div className="progress-track" style={{ marginTop: 8 }}>
              <div className="progress-fill" style={{ width: `${masteryPct}%` }} />
            </div>
          </div>

          <div className="stat-box">
            <div className="stat-value">
              {avgQuizPct !== null ? `${avgQuizPct}%` : '—'}
            </div>
            <div className="stat-label">
              Chapter Quiz Average ({quizEntries.length}/15 taken)
            </div>
          </div>

          <div className="stat-box">
            <div className="stat-value">
              {progress.lastMockExam
                ? `${progress.lastMockExam.score}/${progress.lastMockExam.total}`
                : `0/${TOTAL_EXAM_QUESTIONS}`}
            </div>
            <div className="stat-label">Last Full Mock Exam Score</div>
          </div>

          <div className="stat-box">
            <div className="stat-value">{TOTAL_EXAM_QUESTIONS}</div>
            <div className="stat-label">Total Exam Points (Exact Blueprint)</div>
          </div>
        </div>
      </div>

      {/* Exam Blueprint Section */}
      <div className="deco-divider">
        <Target size={18} />
        <span className="display-h3">
          11AP Exam Blueprint — {TOTAL_EXAM_QUESTIONS} Questions / {TOTAL_EXAM_QUESTIONS} Points
        </span>
      </div>

      <div className="deco-card">
        <p style={{ color: 'var(--ivory-muted)', fontSize: '0.9rem', marginBottom: 14 }}>
          Click any question type below to launch a focused drill on just that section of
          your exam:
        </p>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: 12
          }}
        >
          {EXAM_BLUEPRINT.map((bp) => (
            <button
              key={bp.type}
              className="chapter-tile"
              style={{ padding: 15 }}
              onClick={() => onSelectView({ kind: 'type_drill', filterType: bp.type })}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  width: '100%'
                }}
              >
                <span className="badge badge-gold">{bp.count} Qs</span>
                <span style={{ fontSize: '0.75rem', color: 'var(--green-light)' }}>
                  Drill →
                </span>
              </div>
              <div
                style={{
                  fontFamily: 'var(--font-display)',
                  fontWeight: 700,
                  color: 'var(--ivory)',
                  fontSize: '0.96rem',
                  marginTop: 4
                }}
              >
                {QUESTION_TYPE_LABELS[bp.type]}
              </div>
              <div style={{ fontSize: '0.8rem', color: 'var(--ivory-muted)' }}>
                {bp.description}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* 15 Study Chapters Grid */}
      <div className="deco-divider">
        <Award size={18} />
        <span className="display-h3">All 15 Study Guide Chapters</span>
      </div>

      <div className="chapter-grid">
        {allChapters.map((ch) => {
          const isDone = progress.completedChapters.includes(ch.id);
          const quizScore = progress.chapterQuizScores[ch.id];
          const qCount = getQuestionsForChapter(ch.id).length;

          return (
            <button
              key={ch.id}
              className="chapter-tile"
              onClick={() => onSelectView({ kind: 'chapter', chapterId: ch.id })}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  width: '100%'
                }}
              >
                <span className="badge badge-gold">Chapter {ch.number}</span>
                {isDone ? (
                  <span className="badge badge-green">
                    <CheckCircle2 size={12} /> Mastered
                  </span>
                ) : (
                  <span style={{ fontSize: '0.75rem', color: 'var(--ivory-muted)' }}>
                    {qCount} Practice Qs
                  </span>
                )}
              </div>

              <div
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.05rem',
                  fontWeight: 700,
                  color: 'var(--gold-light)',
                  marginTop: 2
                }}
              >
                {ch.title}
              </div>

              <div
                style={{
                  fontSize: '0.82rem',
                  color: 'var(--ivory-muted)',
                  lineHeight: 1.45,
                  flex: 1
                }}
              >
                {ch.subtitle}
              </div>

              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  width: '100%',
                  paddingTop: 8,
                  borderTop: '1px solid color-mix(in srgb, var(--gold) 14%, transparent)',
                  fontSize: '0.78rem'
                }}
              >
                <span style={{ color: 'var(--gold)' }}>
                  {quizScore
                    ? `Quiz: ${quizScore.score}/${quizScore.total}`
                    : 'Quiz not taken'}
                </span>
                <span style={{ color: 'var(--ivory)' }}>Study →</span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
