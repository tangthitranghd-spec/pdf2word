import { useState } from 'react';
import { Volume2, VolumeX, RotateCcw } from 'lucide-react';
import { QUIZ_QUESTIONS, POINTS_PER_CORRECT } from './data/questions';
import { AnswerRecord, GameState } from './types/game';
import { TitleScreen } from './components/TitleScreen';
import { QuizStage } from './components/QuizStage';
import { SummaryScreen } from './components/SummaryScreen';
import { soundEngine } from './utils/sound';

export default function App() {
  const [gameState, setGameState] = useState<GameState>('TITLE_MENU');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [records, setRecords] = useState<AnswerRecord[]>([]);
  const [muted, setMuted] = useState(false);

  const totalScore = records.reduce((sum, r) => sum + r.pointsEarned, 0);
  const maxScore = QUIZ_QUESTIONS.length * POINTS_PER_CORRECT;

  const toggleMute = () => {
    const next = !muted;
    setMuted(next);
    soundEngine.setMuted(next);
    if (!next) {
      soundEngine.playClick();
    }
  };

  const handleStart = () => {
    setRecords([]);
    setCurrentIndex(0);
    setGameState('PLAYING');
  };

  const handleRecordAnswer = (record: AnswerRecord) => {
    setRecords((prev) => {
      if (prev.some((r) => r.questionId === record.questionId)) return prev;
      return [...prev, record];
    });
  };

  const handleNext = () => {
    if (currentIndex < QUIZ_QUESTIONS.length - 1) {
      setCurrentIndex((i) => i + 1);
    }
  };

  const handleFinish = () => {
    const finalScore = records.reduce((sum, r) => sum + r.pointsEarned, 0);
    soundEngine.playComplete(finalScore >= maxScore * 0.7);
    setGameState('SUMMARY');
  };

  const handleRestart = () => {
    setRecords([]);
    setCurrentIndex(0);
    setGameState('TITLE_MENU');
  };

  return (
    <div className="flex min-h-screen flex-col">
      {/* Clean Three-Zone Top Bar */}
      <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/95 backdrop-blur-xs">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-4 py-3 sm:px-6">
          {/* Zone 1: Single-line Brand Title */}
          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              setGameState('TITLE_MENU');
            }}
            className="font-display text-base font-extrabold tracking-tight text-slate-900 whitespace-nowrap shrink-0 sm:text-lg"
          >
            Toán 5 · Ôn Tập Học Kì I
          </button>

          {/* Zone 2: Live Progress & Score HUD (during active play) */}
          <div className="flex flex-1 items-center justify-center gap-4 min-w-0">
            {gameState === 'PLAYING' && (
              <div className="flex w-full max-w-md items-center gap-3">
                <span className="font-mono text-xs font-semibold text-slate-600 tabular-nums whitespace-nowrap shrink-0">
                  {currentIndex + 1}/{QUIZ_QUESTIONS.length}
                </span>
                <div className="h-2 flex-1 overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full bg-blue-600 transition-all duration-300"
                    style={{
                      width: `${Math.round((records.length / QUIZ_QUESTIONS.length) * 100)}%`,
                    }}
                  />
                </div>
                <span className="font-mono text-xs font-extrabold text-amber-700 tabular-nums whitespace-nowrap shrink-0 sm:text-sm">
                  {totalScore} điểm
                </span>
              </div>
            )}
          </div>

          {/* Zone 3: Audio & Reset Controls */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={toggleMute}
              aria-label={muted ? 'Bật âm thanh' : 'Tắt âm thanh'}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0"
            >
              {muted ? (
                <VolumeX className="h-4 w-4 text-slate-400" aria-hidden="true" />
              ) : (
                <Volume2 className="h-4 w-4 text-blue-600" aria-hidden="true" />
              )}
              <span className="hidden sm:inline">{muted ? 'Đang tắt âm' : 'Âm thanh'}</span>
            </button>

            {gameState !== 'TITLE_MENU' && (
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  handleRestart();
                }}
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0"
              >
                <RotateCcw className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
                <span className="hidden sm:inline">Làm lại</span>
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {gameState === 'TITLE_MENU' && (
          <TitleScreen onStart={handleStart} muted={muted} />
        )}

        {gameState === 'PLAYING' && (
          <QuizStage
            currentIndex={currentIndex}
            records={records}
            onRecordAnswer={handleRecordAnswer}
            onNext={handleNext}
            onJumpTo={(idx) => setCurrentIndex(idx)}
            onFinish={handleFinish}
          />
        )}

        {gameState === 'SUMMARY' && (
          <SummaryScreen records={records} onRestart={handleStart} />
        )}
      </main>
    </div>
  );
}
