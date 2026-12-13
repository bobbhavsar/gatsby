import React from 'react';
import {
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Flame,
  Layers,
  LayoutDashboard,
  ListOrdered,
  Sparkles,
  X
} from 'lucide-react';
import { allChapters } from '../data/chapters';
import { TOTAL_EXAM_QUESTIONS } from '../data/examQuestions';
import { UserProgress } from '../types';

export type ActiveView =
  | { kind: 'dashboard' }
  | { kind: 'chapter'; chapterId: string }
  | { kind: 'mock_exam' }
  | { kind: 'type_drill'; filterType: string }
  | { kind: 'weak_spots' }
  | { kind: 'flashcards' }
  | { kind: 'timeline' };

interface SidebarProps {
  activeView: ActiveView;
  onSelectView: (view: ActiveView) => void;
  progress: UserProgress;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeView,
  onSelectView,
  progress,
  mobileOpen,
  onCloseMobile
}) => {
  const selectAndClose = (view: ActiveView) => {
    onSelectView(view);
    onCloseMobile();
  };

  return (
    <aside className={`sidebar ${mobileOpen ? 'open' : ''}`}>
      <div className="sidebar-header">
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start'
          }}
        >
          <div>
            <div className="brand-eyebrow">
              <span className="green-beacon" />
              11AP Exam Mastery
            </div>
            <div className="brand-title">THE GREAT GATSBY</div>
            <div className="brand-sub">15 Chapters • {TOTAL_EXAM_QUESTIONS}-Question Exam Simulator</div>
          </div>
          {mobileOpen && (
            <button
              onClick={onCloseMobile}
              aria-label="Close menu"
              style={{
                background: 'transparent',
                border: 'none',
                color: 'var(--gold-light)',
                cursor: 'pointer',
                padding: 4
              }}
            >
              <X size={20} />
            </button>
          )}
        </div>
      </div>

      <nav className="sidebar-nav">
        <div className="nav-section-label">Command Center</div>
        <button
          className={`nav-btn ${activeView.kind === 'dashboard' ? 'active' : ''}`}
          onClick={() => selectAndClose({ kind: 'dashboard' })}
        >
          <LayoutDashboard size={17} />
          <span className="nav-ch-title">Exam Overview & Progress</span>
        </button>

        <button
          className={`nav-btn ${activeView.kind === 'mock_exam' ? 'active' : ''}`}
          onClick={() => selectAndClose({ kind: 'mock_exam' })}
        >
          <ClipboardCheck size={17} />
          <span className="nav-ch-title">{TOTAL_EXAM_QUESTIONS}-Question Mock Exam</span>
        </button>

        <button
          className={`nav-btn ${activeView.kind === 'timeline' ? 'active' : ''}`}
          onClick={() => selectAndClose({ kind: 'timeline' })}
        >
          <ListOrdered size={17} />
          <span className="nav-ch-title">Plot Sequencing Timeline</span>
        </button>

        <button
          className={`nav-btn ${activeView.kind === 'flashcards' ? 'active' : ''}`}
          onClick={() => selectAndClose({ kind: 'flashcards' })}
        >
          <Layers size={17} />
          <span className="nav-ch-title">Flashcards & Quote Cram</span>
        </button>

        {progress.missedQuestionIds.length > 0 && (
          <button
            className={`nav-btn ${activeView.kind === 'weak_spots' ? 'active' : ''}`}
            onClick={() => selectAndClose({ kind: 'weak_spots' })}
          >
            <Flame size={17} color="#f59e0b" />
            <span className="nav-ch-title">
              Weak Spots Drill ({progress.missedQuestionIds.length})
            </span>
          </button>
        )}

        <div className="nav-section-label">15 Study Guide Chapters</div>
        {allChapters.map((ch) => {
          const isActive =
            activeView.kind === 'chapter' && activeView.chapterId === ch.id;
          const isDone = progress.completedChapters.includes(ch.id);
          return (
            <button
              key={ch.id}
              className={`nav-btn ${isActive ? 'active' : ''}`}
              onClick={() => selectAndClose({ kind: 'chapter', chapterId: ch.id })}
            >
              <span className="nav-ch-num">{ch.number}</span>
              <span className="nav-ch-title">{ch.title}</span>
              {isDone ? (
                <CheckCircle2 size={15} className="nav-check" />
              ) : (
                <BookOpen size={14} style={{ opacity: 0.4, flexShrink: 0 }} />
              )}
            </button>
          );
        })}

        <div
          style={{
            marginTop: 18,
            padding: '12px 14px',
            borderRadius: 10,
            background: 'rgba(16, 185, 129, 0.08)',
            border: '1px solid rgba(16, 185, 129, 0.25)',
            fontSize: '0.77rem',
            color: 'var(--ivory-muted)'
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 6,
              color: '#6ee7b7',
              fontWeight: 700,
              marginBottom: 4
            }}
          >
            <Sparkles size={14} /> Road to 100%
          </div>
          Master all 15 chapters, drill your weak spots, and aim for{' '}
          {TOTAL_EXAM_QUESTIONS}/{TOTAL_EXAM_QUESTIONS} on the full timed simulator.
        </div>
      </nav>
    </aside>
  );
};
