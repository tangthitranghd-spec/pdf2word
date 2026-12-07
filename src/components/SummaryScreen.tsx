import React, { useState } from 'react';
import {
  Trophy,
  RotateCcw,
  CheckCircle2,
  XCircle,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import { QUIZ_QUESTIONS, POINTS_PER_CORRECT, QuestionLevel } from '../data/questions';
import { AnswerRecord } from '../types/game';
import { soundEngine } from '../utils/sound';

interface SummaryScreenProps {
  records: AnswerRecord[];
  onRestart: () => void;
}

export const SummaryScreen: React.FC<SummaryScreenProps> = ({ records, onRestart }) => {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const totalQuestions = QUIZ_QUESTIONS.length;
  const maxScore = totalQuestions * POINTS_PER_CORRECT;
  const totalScore = records.reduce((sum, r) => sum + r.pointsEarned, 0);
  const correctCount = records.filter((r) => r.isCorrect).length;
  const accuracyPct = Math.round((correctCount / totalQuestions) * 100);

  const getRankInfo = (pct: number) => {
    if (pct >= 90) {
      return {
        title: 'Nhà Toán Học Nhí Xuất Sắc',
        message: 'Em nắm rất vững kiến thức Học kì I và tính toán cực kì cẩn thận!',
      };
    }
    if (pct >= 70) {
      return {
        title: 'Chiến Binh Toán Học Giỏi',
        message: 'Kết quả rất tốt! Em hãy xem lại các câu chưa đúng để đạt điểm tối đa nhé.',
      };
    }
    if (pct >= 50) {
      return {
        title: 'Học Sinh Chăm Chỉ',
        message: 'Em đã hoàn thành toàn bộ chặng ôn tập. Hãy ôn kỹ phần hướng dẫn giải bên dưới!',
      };
    }
    return {
      title: 'Tinh Thần Cố Gắng Đáng Khen',
      message: 'Em đã kiên trì làm đến câu cuối cùng. Cùng xem lời giải và thử sức lại nhé!',
    };
  };

  const rank = getRankInfo(accuracyPct);

  const levelStats = (['M1', 'M2', 'M3'] as QuestionLevel[]).map((lvl) => {
    const qs = QUIZ_QUESTIONS.filter((q) => q.level === lvl);
    const right = qs.filter((q) =>
      records.find((r) => r.questionId === q.id && r.isCorrect)
    ).length;
    return {
      level: lvl,
      label: lvl === 'M1' ? 'Nhận biết' : lvl === 'M2' ? 'Thông hiểu' : 'Vận dụng',
      right,
      total: qs.length,
    };
  });

  return (
    <div className="mx-auto w-full max-w-5xl px-4 py-8 sm:px-6">
      {/* Top Celebration Banner */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-amber-700">
              <Trophy className="h-4 w-4" aria-hidden="true" />
              <span>Hoàn thành ôn tập Học kì I</span>
            </div>
            <h1 className="mt-2 text-2xl font-extrabold text-slate-900 sm:text-3xl">
              {rank.title}
            </h1>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-slate-600">{rank.message}</p>
          </div>

          <div className="flex shrink-0 items-center gap-5 rounded-xl border border-slate-200 bg-slate-50 px-6 py-4">
            <div className="text-center">
              <div className="text-xs font-medium text-slate-500">Tổng điểm</div>
              <div className="mt-0.5 font-mono text-3xl font-extrabold text-blue-700 tabular-nums">
                {totalScore}
                <span className="text-base font-semibold text-slate-400">/{maxScore}</span>
              </div>
            </div>
            <div className="h-10 w-px bg-slate-200" />
            <div className="text-center">
              <div className="text-xs font-medium text-slate-500">Số câu đúng</div>
              <div className="mt-0.5 font-mono text-3xl font-extrabold text-emerald-700 tabular-nums">
                {correctCount}
                <span className="text-base font-semibold text-slate-400">/{totalQuestions}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Mastery by Level */}
        <div className="mt-6 grid grid-cols-1 gap-4 border-t border-slate-100 pt-6 sm:grid-cols-3">
          {levelStats.map((st) => {
            const pct = Math.round((st.right / st.total) * 100);
            return (
              <div key={st.level} className="rounded-xl border border-slate-200 bg-slate-50/60 p-4">
                <div className="flex items-center justify-between text-xs font-semibold text-slate-700">
                  <span>
                    {st.level} · {st.label}
                  </span>
                  <span className="font-mono tabular-nums text-slate-900">
                    {st.right}/{st.total} câu ({pct}%)
                  </span>
                </div>
                <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-slate-200">
                  <div
                    className="h-full rounded-full bg-blue-600 transition-all duration-300"
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-6">
          <div className="text-xs text-slate-500">
            Tỉ lệ chính xác chung:{' '}
            <span className="font-mono font-bold text-slate-900 tabular-nums">{accuracyPct}%</span>
          </div>
          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              onRestart();
            }}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-bold text-white shadow-xs transition-colors hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 whitespace-nowrap"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>Chơi lại từ đầu</span>
          </button>
        </div>
      </div>

      {/* Full Question-by-Question Review */}
      <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <h2 className="text-lg font-bold text-slate-900">Bảng tổng hợp & lời giải chi tiết</h2>
          <span className="text-xs text-slate-500">Bấm vào từng câu để xem cách giải</span>
        </div>

        <div className="divide-y divide-slate-100">
          {QUIZ_QUESTIONS.map((q) => {
            const rec = records.find((r) => r.questionId === q.id);
            const isCorrect = rec?.isCorrect ?? false;
            const isExpanded = expandedId === q.id;

            return (
              <div key={q.id} className="py-3.5">
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    setExpandedId(isExpanded ? null : q.id);
                  }}
                  className="flex w-full items-start justify-between gap-4 text-left focus-visible:outline-2 focus-visible:outline-blue-600"
                >
                  <div className="flex items-start gap-3 min-w-0">
                    {isCorrect ? (
                      <CheckCircle2
                        className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600"
                        aria-hidden="true"
                      />
                    ) : (
                      <XCircle
                        className="mt-0.5 h-5 w-5 shrink-0 text-rose-600"
                        aria-hidden="true"
                      />
                    )}
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                        <span className="font-mono font-bold text-slate-900">{q.code}</span>
                        <span aria-hidden="true">·</span>
                        <span>{q.level}</span>
                        <span aria-hidden="true">·</span>
                        <span>{q.topic}</span>
                      </div>
                      <p className="mt-1 text-sm font-medium text-slate-800 line-clamp-2">
                        {q.prompt}
                      </p>
                      <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs">
                        <span className={isCorrect ? 'text-emerald-700' : 'text-rose-700'}>
                          Trả lời: <strong className="font-mono">{rec?.studentAnswerText || '—'}</strong>
                        </span>
                        {!isCorrect && (
                          <span className="text-slate-600">
                            Đáp án đúng:{' '}
                            <strong className="font-mono text-emerald-700">{q.correctSummary}</strong>
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-3">
                    <span
                      className={`font-mono text-sm font-bold tabular-nums ${
                        isCorrect ? 'text-emerald-700' : 'text-slate-400'
                      }`}
                    >
                      {isCorrect ? '+10đ' : '0đ'}
                    </span>
                    {isExpanded ? (
                      <ChevronUp className="h-4 w-4 text-slate-400" aria-hidden="true" />
                    ) : (
                      <ChevronDown className="h-4 w-4 text-slate-400" aria-hidden="true" />
                    )}
                  </div>
                </button>

                {isExpanded && (
                  <div className="mt-3 ml-8 rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs leading-relaxed text-slate-700">
                    <div className="font-semibold text-slate-900">Hướng dẫn giải chi tiết:</div>
                    <ul className="mt-2 space-y-1.5">
                      {q.solutionSteps.map((step, i) => (
                        <li key={i}>
                          <span className="font-semibold text-slate-800">{step.label}: </span>
                          <span>{step.detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
