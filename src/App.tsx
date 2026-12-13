import React, { useEffect, useState } from 'react';
import { Menu } from 'lucide-react';
import { allChapters } from './data/chapters';
import {
  EXAM_BLUEPRINT,
  QUESTION_TYPE_LABELS,
  TOTAL_EXAM_QUESTIONS,
  allExamQuestions
} from './data/examQuestions';
import { QuestionType, UserProgress } from './types';
import { ActiveView, Sidebar } from './components/Sidebar';
import { Dashboard } from './components/Dashboard';
import { ChapterView } from './components/ChapterView';
import { QuizEngine } from './components/QuizEngine';
import { FlashcardsView } from './components/FlashcardsView';
import { PlotTimelineView } from './components/PlotTimelineView';

const STORAGE_KEY = 'gatsby-11ap-progress-v1';

const DEFAULT_PROGRESS: UserProgress = {
  completedChapters: [],
  chapterQuizScores: {},
  missedQuestionIds: []
};

function loadProgress(): UserProgress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    return { ...DEFAULT_PROGRESS, ...JSON.parse(raw) };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export const App: React.FC = () => {
  const [activeView, setActiveView] = useState<ActiveView>({ kind: 'dashboard' });
  const [progress, setProgress] = useState<UserProgress>(loadProgress);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // ignore storage quota errors
    }
  }, [progress]);

  const handleSelectView = (view: ActiveView) => {
    setActiveView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleChapterComplete = (chapterId: string) => {
    setProgress((prev) => {
      const exists = prev.completedChapters.includes(chapterId);
      return {
        ...prev,
        completedChapters: exists
          ? prev.completedChapters.filter((id) => id !== chapterId)
          : [...prev.completedChapters, chapterId]
      };
    });
  };

  const updateMissedQuestions = (missedIds: string[], correctIds: string[]) => {
    setProgress((prev) => {
      const set = new Set(prev.missedQuestionIds);
      missedIds.forEach((id) => set.add(id));
      correctIds.forEach((id) => set.delete(id));
      return {
        ...prev,
        missedQuestionIds: Array.from(set)
      };
    });
  };

  const handleChapterQuizFinish = (
    chapterId: string,
    score: number,
    total: number,
    missedIds: string[],
    correctIds: string[]
  ) => {
    setProgress((prev) => {
      const set = new Set(prev.missedQuestionIds);
      missedIds.forEach((id) => set.add(id));
      correctIds.forEach((id) => set.delete(id));
      const completed =
        score === total && !prev.completedChapters.includes(chapterId)
          ? [...prev.completedChapters, chapterId]
          : prev.completedChapters;

      return {
        ...prev,
        completedChapters: completed,
        chapterQuizScores: {
          ...prev.chapterQuizScores,
          [chapterId]: { score, total }
        },
        missedQuestionIds: Array.from(set)
      };
    });
  };

  const renderMain = () => {
    if (activeView.kind === 'dashboard') {
      return <Dashboard progress={progress} onSelectView={handleSelectView} />;
    }

    if (activeView.kind === 'chapter') {
      const idx = allChapters.findIndex((c) => c.id === activeView.chapterId);
      const chapter = allChapters[idx] || allChapters[0];
      return (
        <ChapterView
          key={chapter.id}
          chapter={chapter}
          isCompleted={progress.completedChapters.includes(chapter.id)}
          onToggleComplete={toggleChapterComplete}
          hasPrev={idx > 0}
          hasNext={idx < allChapters.length - 1}
          onNavigateChapter={(dir) => {
            const target = allChapters[idx + dir];
            if (target) handleSelectView({ kind: 'chapter', chapterId: target.id });
          }}
          onQuizFinish={handleChapterQuizFinish}
        />
      );
    }

    if (activeView.kind === 'mock_exam') {
      return (
        <QuizEngine
          key="mock-exam-full"
          title={`${TOTAL_EXAM_QUESTIONS}-Question Full 11AP Mock Exam`}
          subtitle={EXAM_BLUEPRINT.map((bp) => `${bp.count} ${QUESTION_TYPE_LABELS[bp.type]}`).join(
            ' • '
          )}
          questions={allExamQuestions}
          mode="exam"
          onFinish={(res) => {
            updateMissedQuestions(res.missedIds, res.correctIds);
            setProgress((prev) => ({
              ...prev,
              lastMockExam: {
                score: res.score,
                total: res.total,
                byType: res.byType,
                date: new Date().toISOString()
              }
            }));
          }}
          onExit={() => handleSelectView({ kind: 'dashboard' })}
        />
      );
    }

    if (activeView.kind === 'type_drill') {
      const t = activeView.filterType as QuestionType;
      const filtered = allExamQuestions.filter((q) => q.type === t);
      return (
        <QuizEngine
          key={`drill-${t}`}
          title={`${QUESTION_TYPE_LABELS[t]} Drill`}
          subtitle={`${filtered.length} targeted questions • Instant feedback`}
          questions={filtered}
          mode="instant"
          onFinish={(res) => updateMissedQuestions(res.missedIds, res.correctIds)}
          onExit={() => handleSelectView({ kind: 'dashboard' })}
        />
      );
    }

    if (activeView.kind === 'weak_spots') {
      const missedQs = allExamQuestions.filter((q) =>
        progress.missedQuestionIds.includes(q.id)
      );
      return (
        <QuizEngine
          key={`weak-spots-${missedQs.length}`}
          title="Weak Spots Drill"
          subtitle="Answer missed questions correctly to clear them from your weak spots list."
          questions={missedQs}
          mode="instant"
          onFinish={(res) => updateMissedQuestions(res.missedIds, res.correctIds)}
          onExit={() => handleSelectView({ kind: 'dashboard' })}
        />
      );
    }

    if (activeView.kind === 'flashcards') {
      return <FlashcardsView />;
    }

    if (activeView.kind === 'timeline') {
      return (
        <PlotTimelineView
          onStartDrill={() => handleSelectView({ kind: 'type_drill', filterType: 'plot_sequence' })}
        />
      );
    }

    return null;
  };

  return (
    <div className="app-shell">
      <div className="mobile-topbar">
        <div
          style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 700,
            color: 'var(--gold-light)',
            fontSize: '1rem'
          }}
        >
          THE GREAT GATSBY • 11AP
        </div>
        <button
          className="mobile-menu-btn"
          onClick={() => setMobileOpen(true)}
          aria-label="Open navigation"
        >
          <Menu size={18} /> Chapters
        </button>
      </div>

      <Sidebar
        activeView={activeView}
        onSelectView={handleSelectView}
        progress={progress}
        mobileOpen={mobileOpen}
        onCloseMobile={() => setMobileOpen(false)}
      />

      <main className="main-content">{renderMain()}</main>
    </div>
  );
};

export default App;
