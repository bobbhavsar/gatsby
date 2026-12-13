import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  CheckCircle2,
  Clock,
  RotateCcw,
  Trophy,
  XCircle
} from 'lucide-react';
import { ExamQuestion, QuestionType } from '../types';
import { QUESTION_TYPE_LABELS } from '../data/examQuestions';

interface QuizEngineProps {
  title: string;
  subtitle?: string;
  questions: ExamQuestion[];
  mode: 'instant' | 'exam';
  onFinish?: (result: {
    score: number;
    total: number;
    missedIds: string[];
    correctIds: string[];
    byType: Record<QuestionType, { score: number; total: number }>;
  }) => void;
  onExit?: () => void;
}

type AnswerValue = number | boolean | string[];

function shuffleDifferent(arr: string[]): string[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  if (copy.every((v, idx) => v === arr[idx]) && copy.length > 1) {
    [copy[0], copy[1]] = [copy[1], copy[0]];
  }
  return copy;
}

function hashString(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h = Math.imul(h ^ input.charCodeAt(i), 16777619);
  }
  return h >>> 0;
}

function mulberry32(seed: number): () => number {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Stable answer order per question, so the correct choice is not biased toward
 * any one slot. Same question id always gives the same order.
 */
function optionOrder(id: string, count: number): number[] {
  const rand = mulberry32(hashString(id));
  const order = Array.from({ length: count }, (_, i) => i);
  for (let i = count - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  if (count > 1 && order.every((v, i) => v === i)) {
    [order[0], order[1]] = [order[1], order[0]];
  }
  return order;
}

function isCorrectAnswer(q: ExamQuestion, ans: AnswerValue | undefined): boolean {
  if (ans === undefined) return false;
  if (q.type === 'true_false') {
    return ans === q.correctAnswer;
  }
  if (q.type === 'plot_sequence') {
    if (!Array.isArray(ans)) return false;
    return q.eventsInOrder.every((ev, idx) => ans[idx] === ev);
  }
  return ans === q.correctIndex;
}

export const QuizEngine: React.FC<QuizEngineProps> = ({
  title,
  subtitle,
  questions,
  mode,
  onFinish,
  onExit
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, AnswerValue>>({});
  const [checkedIds, setCheckedIds] = useState<Record<string, boolean>>({});
  const [submitted, setSubmitted] = useState(false);
  const [secondsElapsed, setSecondsElapsed] = useState(0);
  const [showNavGrid, setShowNavGrid] = useState(false);

  // Shuffled answer order, fixed for this session so positions cannot be memorised
  const [sessionSeed] = useState(() => Math.floor(Math.random() * 1000000));
  const optionOrders = useMemo(() => {
    const map: Record<string, number[]> = {};
    questions.forEach((q) => {
      if ('options' in q && q.options) {
        map[q.id] = optionOrder(`${q.id}-${sessionSeed}`, q.options.length);
      }
    });
    return map;
  }, [questions, sessionSeed]);

  // Initialize shuffled sequences for plot_sequence questions
  const initialSequences = useMemo(() => {
    const map: Record<string, string[]> = {};
    questions.forEach((q) => {
      if (q.type === 'plot_sequence') {
        map[q.id] = shuffleDifferent(q.eventsInOrder);
      }
    });
    return map;
  }, [questions]);

  useEffect(() => {
    setAnswers((prev) => {
      const next = { ...prev };
      Object.entries(initialSequences).forEach(([id, seq]) => {
        if (!next[id]) next[id] = seq;
      });
      return next;
    });
  }, [initialSequences]);

  useEffect(() => {
    if (submitted || mode !== 'exam') return;
    const timer = setInterval(() => setSecondsElapsed((s) => s + 1), 1000);
    return () => clearInterval(timer);
  }, [submitted, mode]);

  if (questions.length === 0) {
    return (
      <div className="deco-card">
        <p style={{ color: 'var(--ivory-muted)' }}>No questions available for this section.</p>
      </div>
    );
  }

  const currentQ = questions[currentIndex];
  const currentAns = answers[currentQ.id];
  const isRevealed = mode === 'instant' ? Boolean(checkedIds[currentQ.id]) : submitted;

  const setAnswer = (qId: string, val: AnswerValue) => {
    if (mode === 'instant' && checkedIds[qId]) return;
    if (submitted) return;
    setAnswers((prev) => ({ ...prev, [qId]: val }));
    if (mode === 'instant' && currentQ.type !== 'plot_sequence') {
      setCheckedIds((prev) => ({ ...prev, [qId]: true }));
    }
  };

  const moveSequenceItem = (qId: string, idx: number, dir: -1 | 1) => {
    if ((mode === 'instant' && checkedIds[qId]) || submitted) return;
    const list = (answers[qId] as string[]) || initialSequences[qId] || [];
    const target = idx + dir;
    if (target < 0 || target >= list.length) return;
    const next = [...list];
    [next[idx], next[target]] = [next[target], next[idx]];
    setAnswers((prev) => ({ ...prev, [qId]: next }));
  };

  const handleSubmitAll = () => {
    const byType: Record<QuestionType, { score: number; total: number }> = {
      quote_id: { score: 0, total: 0 },
      plot_sequence: { score: 0, total: 0 },
      multiple_choice: { score: 0, total: 0 },
      true_false: { score: 0, total: 0 },
      symbolism_match: { score: 0, total: 0 }
    };

    let score = 0;
    const missedIds: string[] = [];
    const correctIds: string[] = [];

    questions.forEach((q) => {
      byType[q.type].total += 1;
      if (isCorrectAnswer(q, answers[q.id])) {
        score += 1;
        byType[q.type].score += 1;
        correctIds.push(q.id);
      } else {
        missedIds.push(q.id);
      }
    });

    setSubmitted(true);
    if (onFinish) {
      onFinish({
        score,
        total: questions.length,
        missedIds,
        correctIds,
        byType
      });
    }
  };

  const handleRestart = () => {
    const resetSeq: Record<string, AnswerValue> = {};
    questions.forEach((q) => {
      if (q.type === 'plot_sequence') {
        resetSeq[q.id] = shuffleDifferent(q.eventsInOrder);
      }
    });
    setAnswers(resetSeq);
    setCheckedIds({});
    setSubmitted(false);
    setCurrentIndex(0);
    setSecondsElapsed(0);
  };

  const answeredCount = questions.filter((q) => {
    if (q.type === 'plot_sequence') {
      return mode === 'instant' ? Boolean(checkedIds[q.id]) : true;
    }
    return answers[q.id] !== undefined;
  }).length;

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  // Summary Results View
  if (submitted) {
    const total = questions.length;
    let score = 0;
    const byType: Record<QuestionType, { score: number; total: number }> = {
      quote_id: { score: 0, total: 0 },
      plot_sequence: { score: 0, total: 0 },
      multiple_choice: { score: 0, total: 0 },
      true_false: { score: 0, total: 0 },
      symbolism_match: { score: 0, total: 0 }
    };

    questions.forEach((q) => {
      byType[q.type].total += 1;
      if (isCorrectAnswer(q, answers[q.id])) {
        score += 1;
        byType[q.type].score += 1;
      }
    });

    const pct = Math.round((score / total) * 100);

    return (
      <div className="deco-card">
        <div style={{ textAlign: 'center', padding: '12px 0 22px' }}>
          <Trophy size={44} color="var(--gold-light)" style={{ marginBottom: 8 }} />
          <div className="eyebrow">Assessment Complete</div>
          <h2 className="display-h1" style={{ marginTop: 6 }}>
            {score} / {total} ({pct}%)
          </h2>
          <p className="lead-text">
            {pct >= 90
              ? 'Outstanding! You are on pace for a 100 on your 11AP Gatsby exam.'
              : pct >= 75
              ? 'Strong foundation! Review the missed explanations below and drill Weak Spots.'
              : 'Keep studying the chapters and retrying—every missed question is saved to your Weak Spots Drill.'}
          </p>

          <div
            style={{
              display: 'flex',
              justifyContent: 'center',
              flexWrap: 'wrap',
              gap: 10,
              marginTop: 18
            }}
          >
            <button className="btn-gold" onClick={handleRestart}>
              <RotateCcw size={16} /> Retake Quiz
            </button>
            {onExit && (
              <button className="btn-outline" onClick={onExit}>
                Back to Overview
              </button>
            )}
          </div>
        </div>

        <div className="deco-divider">
          <span className="display-h3">Score Breakdown by Question Type</span>
        </div>

        <div className="stats-grid" style={{ marginTop: 10, marginBottom: 26 }}>
          {(Object.keys(byType) as QuestionType[])
            .filter((t) => byType[t].total > 0)
            .map((t) => (
              <div key={t} className="stat-box">
                <div className="stat-value" style={{ fontSize: '1.35rem' }}>
                  {byType[t].score}/{byType[t].total}
                </div>
                <div className="stat-label">{QUESTION_TYPE_LABELS[t]}</div>
              </div>
            ))}
        </div>

        <div className="deco-divider">
          <span className="display-h3">Detailed Question Review</span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {questions.map((q, idx) => {
            const correct = isCorrectAnswer(q, answers[q.id]);
            return (
              <div
                key={q.id}
                style={{
                  padding: '16px 18px',
                  borderRadius: 12,
                  border: `1px solid ${
                    correct ? 'rgba(16, 185, 129, 0.45)' : 'rgba(239, 68, 68, 0.45)'
                  }`,
                  background: correct
                    ? 'rgba(16, 185, 129, 0.06)'
                    : 'rgba(239, 68, 68, 0.06)'
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: 10,
                    marginBottom: 6
                  }}
                >
                  <span className="badge badge-gold">
                    Q{idx + 1} • {QUESTION_TYPE_LABELS[q.type]}
                  </span>
                  {correct ? (
                    <span className="badge badge-green">
                      <CheckCircle2 size={12} /> Correct
                    </span>
                  ) : (
                    <span className="badge badge-crimson">
                      <XCircle size={12} /> Missed
                    </span>
                  )}
                </div>

                {q.type !== 'quote_id' && (
                  <div style={{ fontWeight: 600, marginBottom: 6 }}>{q.prompt}</div>
                )}
                {'quote' in q && q.quote && (
                  <div className="quote-block" style={{ margin: '8px 0' }}>
                    <div className="quote-text" style={{ fontSize: '1.02rem' }}>
                      {q.quote}
                    </div>
                  </div>
                )}
                {'statement' in q && (
                  <div style={{ fontStyle: 'italic', color: 'var(--ivory)', marginBottom: 6 }}>
                    “{q.statement}”
                  </div>
                )}

                <div style={{ fontSize: '0.86rem', color: 'var(--ok-ink)', marginTop: 6 }}>
                  <strong>Answer: </strong>
                  {q.type === 'true_false'
                    ? q.correctAnswer
                      ? 'True'
                      : 'False'
                    : q.type === 'plot_sequence'
                    ? q.eventsInOrder.map((ev, i) => `${i + 1}) ${ev}`).join(' → ')
                    : q.options[q.correctIndex]}
                </div>
                <div style={{ fontSize: '0.84rem', color: 'var(--ivory-muted)', marginTop: 4 }}>
                  {q.explanation} {q.textRef ? `(${q.textRef})` : ''}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div className="deco-card">
      {/* Header */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          flexWrap: 'wrap',
          gap: 12,
          marginBottom: 16
        }}
      >
        <div>
          <div className="eyebrow">
            Question {currentIndex + 1} of {questions.length} •{' '}
            {QUESTION_TYPE_LABELS[currentQ.type]}
          </div>
          <h2 className="display-h2" style={{ marginTop: 4 }}>
            {title}
          </h2>
          {subtitle && (
            <p style={{ fontSize: '0.85rem', color: 'var(--ivory-muted)', marginTop: 2 }}>
              {subtitle}
            </p>
          )}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          {mode === 'exam' && (
            <span className="badge badge-gold">
              <Clock size={13} /> {formatTime(secondsElapsed)}
            </span>
          )}
          <button
            className="btn-outline"
            style={{ padding: '6px 12px', fontSize: '0.78rem' }}
            onClick={() => setShowNavGrid((v) => !v)}
          >
            {showNavGrid ? 'Hide Grid' : `Navigator (${answeredCount}/${questions.length})`}
          </button>
          {onExit && (
            <button
              className="btn-outline"
              style={{ padding: '6px 12px', fontSize: '0.78rem' }}
              onClick={onExit}
            >
              Exit
            </button>
          )}
        </div>
      </div>

      {/* Progress Bar */}
      <div className="progress-track" style={{ marginBottom: 18 }}>
        <div
          className="progress-fill"
          style={{ width: `${((currentIndex + 1) / questions.length) * 100}%` }}
        />
      </div>

      {/* Optional Question Navigator Grid */}
      {showNavGrid && (
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: 6,
            padding: 12,
            borderRadius: 10,
            background: 'var(--panel-inset)',
            border: '1px solid var(--border-gold)',
            marginBottom: 18
          }}
        >
          {questions.map((q, idx) => {
            const hasAns = answers[q.id] !== undefined;
            const isCurr = idx === currentIndex;
            return (
              <button
                key={q.id}
                onClick={() => setCurrentIndex(idx)}
                style={{
                  width: 34,
                  height: 30,
                  borderRadius: 6,
                  border: isCurr
                    ? '2px solid var(--gold-light)'
                    : '1px solid color-mix(in srgb, var(--gold) 25%, transparent)',
                  background: hasAns ? 'rgba(16, 185, 129, 0.22)' : 'var(--hover-veil)',
                  color: isCurr ? 'var(--ink-strong)' : 'var(--ivory-muted)',
                  fontSize: '0.76rem',
                  fontWeight: 700,
                  cursor: 'pointer'
                }}
              >
                {idx + 1}
              </button>
            );
          })}
        </div>
      )}

      {/* Question Prompt — quote identification shows the quote only */}
      {currentQ.type !== 'quote_id' && (
        <div style={{ fontSize: '1.05rem', fontWeight: 600, color: 'var(--ink-strong)', marginBottom: 12 }}>
          {currentQ.prompt}
        </div>
      )}

      {'quote' in currentQ && currentQ.quote && (
        <div className="quote-block" style={{ marginBottom: 16 }}>
          <div className="quote-text">{currentQ.quote}</div>
        </div>
      )}

      {currentQ.type === 'true_false' && (
        <div
          style={{
            padding: '16px 18px',
            borderRadius: 10,
            background: 'color-mix(in srgb, var(--gold) 7%, transparent)',
            border: '1px solid var(--border-gold)',
            fontFamily: 'var(--font-serif)',
            fontSize: '1.22rem',
            marginBottom: 16
          }}
        >
          “{currentQ.statement}”
        </div>
      )}

      {/* Answer Controls */}
      {(currentQ.type === 'multiple_choice' ||
        currentQ.type === 'quote_id' ||
        currentQ.type === 'symbolism_match') && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {(optionOrders[currentQ.id] || currentQ.options.map((_, i) => i)).map(
            (optionIndex, displayIdx) => {
              const opt = currentQ.options[optionIndex];
              const isSel = currentAns === optionIndex;
              let cls = 'option-btn';
              if (isRevealed) {
                if (optionIndex === currentQ.correctIndex) cls += ' correct';
                else if (isSel) cls += ' wrong';
              } else if (isSel) {
                cls += ' selected';
              }

              return (
                <button
                  key={optionIndex}
                  className={cls}
                  disabled={isRevealed}
                  onClick={() => setAnswer(currentQ.id, optionIndex)}
                >
                  <span
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontWeight: 700,
                      color: 'var(--gold)',
                      minWidth: 22
                    }}
                  >
                    {String.fromCharCode(65 + displayIdx)}.
                  </span>
                  <span>{opt}</span>
                </button>
              );
            }
          )}
        </div>
      )}

      {currentQ.type === 'true_false' && (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
          {[true, false].map((val) => {
            const isSel = currentAns === val;
            let cls = 'option-btn';
            if (isRevealed) {
              if (val === currentQ.correctAnswer) cls += ' correct';
              else if (isSel) cls += ' wrong';
            } else if (isSel) {
              cls += ' selected';
            }

            return (
              <button
                key={String(val)}
                className={cls}
                disabled={isRevealed}
                style={{ justifyContent: 'center', fontWeight: 700, fontSize: '1rem' }}
                onClick={() => setAnswer(currentQ.id, val)}
              >
                {val ? 'TRUE' : 'FALSE'}
              </button>
            );
          })}
        </div>
      )}

      {currentQ.type === 'plot_sequence' && (
        <div>
          <p style={{ fontSize: '0.84rem', color: 'var(--ivory-muted)', marginBottom: 10 }}>
            Use the arrows to order these events from <strong>1 (Earliest)</strong> to{' '}
            <strong>{currentQ.eventsInOrder.length} (Latest)</strong>:
          </p>
          {((currentAns as string[]) || initialSequences[currentQ.id] || []).map(
            (ev, idx, arr) => {
              const isPosCorrect = isRevealed && currentQ.eventsInOrder[idx] === ev;
              return (
                <div
                  key={ev}
                  className="seq-item"
                  style={{
                    borderColor: isRevealed
                      ? isPosCorrect
                        ? 'var(--green-light)'
                        : 'var(--crimson)'
                      : undefined
                  }}
                >
                  <span className="nav-ch-num">{idx + 1}</span>
                  <div style={{ flex: 1, fontSize: '0.9rem' }}>{ev}</div>
                  {!isRevealed && (
                    <div className="seq-controls">
                      <button
                        className="seq-arrow-btn"
                        disabled={idx === 0}
                        onClick={() => moveSequenceItem(currentQ.id, idx, -1)}
                        aria-label="Move up"
                      >
                        <ArrowUp size={13} />
                      </button>
                      <button
                        className="seq-arrow-btn"
                        disabled={idx === arr.length - 1}
                        onClick={() => moveSequenceItem(currentQ.id, idx, 1)}
                        aria-label="Move down"
                      >
                        <ArrowDown size={13} />
                      </button>
                    </div>
                  )}
                </div>
              );
            }
          )}
          {mode === 'instant' && !isRevealed && (
            <button
              className="btn-gold"
              style={{ marginTop: 8 }}
              onClick={() => setCheckedIds((prev) => ({ ...prev, [currentQ.id]: true }))}
            >
              Check Order
            </button>
          )}
        </div>
      )}

      {/* Instant Feedback Box */}
      {mode === 'instant' && isRevealed && (
        <div
          style={{
            marginTop: 16,
            padding: '14px 16px',
            borderRadius: 10,
            border: `1px solid ${
              isCorrectAnswer(currentQ, currentAns)
                ? 'rgba(16, 185, 129, 0.5)'
                : 'rgba(239, 68, 68, 0.5)'
            }`,
            background: isCorrectAnswer(currentQ, currentAns)
              ? 'rgba(16, 185, 129, 0.1)'
              : 'rgba(239, 68, 68, 0.1)'
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              fontWeight: 700,
              color: isCorrectAnswer(currentQ, currentAns) ? 'var(--ok-ink)' : 'var(--bad-ink)',
              marginBottom: 4
            }}
          >
            {isCorrectAnswer(currentQ, currentAns) ? (
              <>
                <CheckCircle2 size={17} /> Spot On!
              </>
            ) : (
              <>
                <AlertCircle size={17} /> Not Quite — Review This Detail
              </>
            )}
          </div>
          {currentQ.type === 'plot_sequence' && !isCorrectAnswer(currentQ, currentAns) && (
            <div style={{ fontSize: '0.85rem', color: 'var(--ok-ink)', marginBottom: 6 }}>
              <strong>Correct Order:</strong>{' '}
              {currentQ.eventsInOrder.map((e, i) => `${i + 1}) ${e}`).join(' → ')}
            </div>
          )}
          <div style={{ fontSize: '0.88rem', color: 'var(--ivory)' }}>
            {currentQ.explanation}{' '}
            {currentQ.textRef && (
              <span style={{ color: 'var(--gold-light)', fontWeight: 600 }}>
                ({currentQ.textRef})
              </span>
            )}
          </div>
        </div>
      )}

      {/* Footer Navigation */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginTop: 22,
          paddingTop: 16,
          borderTop: '1px solid color-mix(in srgb, var(--gold) 16%, transparent)'
        }}
      >
        <button
          className="btn-outline"
          disabled={currentIndex === 0}
          style={{ opacity: currentIndex === 0 ? 0.4 : 1 }}
          onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
        >
          <ArrowLeft size={16} /> Previous
        </button>

        <div style={{ display: 'flex', gap: 10 }}>
          {currentIndex < questions.length - 1 ? (
            <button
              className="btn-gold"
              onClick={() => setCurrentIndex((i) => Math.min(questions.length - 1, i + 1))}
            >
              Next <ArrowRight size={16} />
            </button>
          ) : (
            <button className="btn-emerald" onClick={handleSubmitAll}>
              <CheckCircle2 size={16} /> Finish & Grade ({questions.length} Qs)
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
