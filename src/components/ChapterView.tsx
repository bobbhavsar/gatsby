import React, { useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookMarked,
  BookOpen,
  CheckCircle2,
  Quote,
  Sparkles
} from 'lucide-react';
import { ExamQuestion, StudyChapter } from '../types';
import { getQuestionsForChapter } from '../data/examQuestions';
import { VOCAB_CHAPTERS, vocabularyByChapter } from '../data/vocabulary';
import { QuizEngine } from './QuizEngine';

interface ChapterViewProps {
  chapter: StudyChapter;
  isCompleted: boolean;
  onToggleComplete: (chapterId: string) => void;
  onNavigateChapter: (direction: -1 | 1) => void;
  hasPrev: boolean;
  hasNext: boolean;
  onQuizFinish: (
    chapterId: string,
    score: number,
    total: number,
    missedIds: string[],
    correctIds: string[]
  ) => void;
}

export const ChapterView: React.FC<ChapterViewProps> = ({
  chapter,
  isCompleted,
  onToggleComplete,
  onNavigateChapter,
  hasPrev,
  hasNext,
  onQuizFinish
}) => {
  const [showQuiz, setShowQuiz] = useState(false);
  const [vocabChapter, setVocabChapter] = useState(1);
  const chapterQuestions: ExamQuestion[] = getQuestionsForChapter(chapter.id);
  const vocabWords = vocabularyByChapter[vocabChapter] ?? [];

  return (
    <div>
      {/* Chapter Header */}
      <div className="deco-card">
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            flexWrap: 'wrap',
            gap: 12
          }}
        >
          <div>
            <div className="eyebrow">Study Guide Chapter {chapter.number} of 15</div>
            <h1 className="display-h1" style={{ marginTop: 6 }}>
              {chapter.title}
            </h1>
          </div>

          <button
            className={isCompleted ? 'btn-emerald' : 'btn-outline'}
            onClick={() => onToggleComplete(chapter.id)}
          >
            <CheckCircle2 size={17} />
            {isCompleted ? 'Mastered ✓' : 'Mark as Mastered'}
          </button>
        </div>

        <div
          style={{
            marginTop: 14,
            padding: '10px 14px',
            borderRadius: 9,
            background: 'color-mix(in srgb, var(--gold) 8%, transparent)',
            border: '1px solid color-mix(in srgb, var(--gold) 25%, transparent)',
            fontSize: '0.85rem',
            color: 'var(--gold-light)'
          }}
        >
          <strong>Study Guide Bullet:</strong> {chapter.studyGuideBullet}
        </div>

        <p className="lead-text">{chapter.subtitle}</p>

        {/* Key Takeaways */}
        <div style={{ marginTop: 20 }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 7,
              color: 'var(--ok-ink)',
              fontWeight: 700,
              fontSize: '0.86rem',
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
              marginBottom: 8
            }}
          >
            <Sparkles size={15} /> Core Exam Takeaways
          </div>
          <ul style={{ paddingLeft: 20, display: 'flex', flexDirection: 'column', gap: 6 }}>
            {chapter.keyTakeaways.map((kt, i) => (
              <li key={i} style={{ color: 'var(--ivory)', fontSize: '0.92rem' }}>
                {kt}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Detailed Study Sections */}
      {chapter.sections.map((sec, idx) => (
        <div key={idx} className="deco-card" style={{ marginTop: 18 }}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: 10,
              marginBottom: 12
            }}
          >
            <h2 className="display-h2">{sec.title}</h2>
            {sec.badge && <span className="badge badge-gold">{sec.badge}</span>}
          </div>

          {sec.paragraphs &&
            sec.paragraphs.map((p, pIdx) => (
              <p
                key={pIdx}
                style={{
                  color: 'var(--ivory)',
                  fontSize: '0.94rem',
                  marginBottom: pIdx < sec.paragraphs!.length - 1 ? 10 : 0
                }}
              >
                {p}
              </p>
            ))}

          {sec.bullets && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 6 }}>
              {sec.bullets.map((b, bIdx) => (
                <div
                  key={bIdx}
                  style={{
                    padding: '12px 14px',
                    borderRadius: 10,
                    background: 'var(--panel-inset)',
                    border: '1px solid color-mix(in srgb, var(--gold) 16%, transparent)'
                  }}
                >
                  <div
                    style={{
                      fontWeight: 700,
                      color: 'var(--gold-light)',
                      fontSize: '0.92rem',
                      marginBottom: 3
                    }}
                  >
                    {b.label}
                  </div>
                  <div style={{ fontSize: '0.88rem', color: 'var(--ivory)' }}>{b.detail}</div>
                </div>
              ))}
            </div>
          )}

          {sec.table && (
            <div className="study-table-wrap">
              <table className="study-table">
                <thead>
                  <tr>
                    {sec.table.headers.map((h, hIdx) => (
                      <th key={hIdx}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {sec.table.rows.map((row, rIdx) => (
                    <tr key={rIdx}>
                      {row.map((cell, cIdx) => (
                        <td
                          key={cIdx}
                          style={
                            cIdx === 0
                              ? { fontWeight: 700, color: 'var(--gold-light)' }
                              : undefined
                          }
                        >
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      ))}

      {/* Must-Know Textual Quotes */}
      {chapter.quotes.length > 0 && (
        <div className="deco-card" style={{ marginTop: 18 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
            <Quote size={18} color="var(--gold-light)" />
            <h2 className="display-h2">Must-Know Quotes for Quote Identification</h2>
          </div>
          {chapter.quotes.map((q, qIdx) => (
            <div key={qIdx} className="quote-block">
              <div className="quote-text">{q.text}</div>
              <div className="quote-meta">
                — {q.speaker} ({q.ref}) •{' '}
                <span style={{ color: 'var(--ivory-muted)', fontWeight: 400 }}>
                  {q.context}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Exam Traps */}
      {chapter.examTraps.length > 0 && (
        <div
          className="deco-card"
          style={{
            marginTop: 18,
            borderColor: 'rgba(245, 158, 11, 0.45)',
            background: 'var(--warn-panel)'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
            <AlertTriangle size={18} color="var(--warn-ink)" />
            <h2 className="display-h2" style={{ color: 'var(--warn-ink)' }}>
              100% Exam Traps to Watch Out For
            </h2>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {chapter.examTraps.map((trap, tIdx) => (
              <div
                key={tIdx}
                style={{
                  fontSize: '0.9rem',
                  color: 'var(--warn-ink)',
                  padding: '9px 12px',
                  borderRadius: 8,
                  background: 'rgba(245, 158, 11, 0.08)',
                  border: '1px solid rgba(245, 158, 11, 0.22)'
                }}
              >
                {trap}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Vocabulary — reference only, not tested */}
      <div className="deco-card" style={{ marginTop: 18 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
          <BookMarked size={18} color="var(--gold-light)" />
          <h2 className="display-h2">Vocabulary</h2>
          <span className="badge badge-gold">Reference · Not on the exam</span>
        </div>
        <p
          style={{
            color: 'var(--ivory-muted)',
            fontSize: '0.88rem',
            marginBottom: 12,
            maxWidth: '70ch'
          }}
        >
          Fitzgerald writes in the formal, old-fashioned English of 1925. These are the hard
          words from the novel, in the order the book uses them. Pick a chapter to see the words
          that appear there, what they mean, and why the word matters to the story.
        </p>

        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: 6,
            marginBottom: 14
          }}
        >
          {VOCAB_CHAPTERS.map((n) => {
            const active = n === vocabChapter;
            return (
              <button
                key={n}
                onClick={() => setVocabChapter(n)}
                aria-pressed={active}
                style={{
                  padding: '5px 12px',
                  fontSize: '0.8rem',
                  fontWeight: 600,
                  letterSpacing: '0.02em',
                  cursor: 'pointer',
                  borderRadius: 'var(--radius-pill, 999px)',
                  border: `1px solid ${active ? 'var(--gold)' : 'color-mix(in srgb, var(--gold) 30%, transparent)'}`,
                  background: active ? 'var(--gold)' : 'transparent',
                  color: active ? 'var(--btn-ink)' : 'var(--ivory-muted)'
                }}
              >
                Ch. {n}
              </button>
            );
          })}
        </div>

        <div className="study-table-wrap">
          <table className="study-table">
            <thead>
              <tr>
                <th style={{ width: '22%' }}>Word</th>
                <th style={{ width: '32%' }}>Meaning</th>
                <th>Where it appears and why it matters</th>
              </tr>
            </thead>
            <tbody>
              {vocabWords.map((v) => (
                <tr key={v.word}>
                  <td>
                    <span style={{ fontWeight: 700, color: 'var(--gold-light)' }}>{v.word}</span>
                    <div
                      style={{
                        fontSize: '0.74rem',
                        color: 'var(--ivory-muted)',
                        fontWeight: 400,
                        fontStyle: 'italic'
                      }}
                    >
                      {v.type}
                    </div>
                  </td>
                  <td style={{ color: 'var(--ivory)' }}>{v.meaning}</td>
                  <td style={{ color: 'var(--ivory-muted)' }}>{v.usage}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Chapter Practice Quiz */}
      <div className="deco-divider">
        <BookOpen size={18} />
        <span className="display-h3">
          Chapter {chapter.number} Practice Quiz ({chapterQuestions.length} Questions)
        </span>
      </div>

      {!showQuiz ? (
        <div className="deco-card" style={{ textAlign: 'center', padding: '28px 24px' }}>
          <h3 className="display-h2">Test Your Mastery of Chapter {chapter.number}</h3>
          <p className="lead-text" style={{ marginBottom: 18 }}>
            Includes {chapterQuestions.length} targeted exam questions (Quote ID, Multiple
            Choice, True/False, Symbolism, or Sequencing) with instant explanations.
          </p>
          <button className="btn-gold" onClick={() => setShowQuiz(true)}>
            Start Chapter {chapter.number} Quiz →
          </button>
        </div>
      ) : (
        <QuizEngine
          key={chapter.id}
          title={`Chapter ${chapter.number} Quiz: ${chapter.title}`}
          subtitle="Instant feedback enabled • All missed questions are saved to Weak Spots"
          questions={chapterQuestions}
          mode="instant"
          onFinish={(res) => {
            onQuizFinish(chapter.id, res.score, res.total, res.missedIds, res.correctIds);
          }}
          onExit={() => setShowQuiz(false)}
        />
      )}

      {/* Prev / Next Chapter Footer */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          marginTop: 26
        }}
      >
        <button
          className="btn-outline"
          disabled={!hasPrev}
          style={{ opacity: hasPrev ? 1 : 0.35 }}
          onClick={() => {
            setShowQuiz(false);
            onNavigateChapter(-1);
          }}
        >
          <ArrowLeft size={16} /> Previous Chapter
        </button>

        <button
          className="btn-gold"
          disabled={!hasNext}
          style={{ opacity: hasNext ? 1 : 0.35 }}
          onClick={() => {
            setShowQuiz(false);
            onNavigateChapter(1);
          }}
        >
          Next Chapter <ArrowRight size={16} />
        </button>
      </div>
    </div>
  );
};
