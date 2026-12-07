import React from 'react';
import { Play, Volume2, BookOpen, CheckCircle2, Award } from 'lucide-react';
import { QUIZ_QUESTIONS, POINTS_PER_CORRECT } from '../data/questions';
import { soundEngine } from '../utils/sound';

interface TitleScreenProps {
  onStart: () => void;
  muted: boolean;
}

export const TitleScreen: React.FC<TitleScreenProps> = ({ onStart, muted }) => {
  const totalQuestions = QUIZ_QUESTIONS.length;
  const maxPoints = totalQuestions * POINTS_PER_CORRECT;

  const m1Count = QUIZ_QUESTIONS.filter((q) => q.level === 'M1').length;
  const m2Count = QUIZ_QUESTIONS.filter((q) => q.level === 'M2').length;
  const m3Count = QUIZ_QUESTIONS.filter((q) => q.level === 'M3').length;

  const handleTestSound = () => {
    soundEngine.playCorrect();
  };

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 lg:py-12">
      <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
        {/* Left Hero Column */}
        <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8 lg:col-span-7">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-blue-700">
              <span>Toán Lớp 5</span>
              <span aria-hidden="true" className="text-slate-300">
                ·
              </span>
              <span>Ôn Tập Học Kì I</span>
              <span aria-hidden="true" className="text-slate-300">
                ·
              </span>
              <span>{totalQuestions} Thử Thách</span>
            </div>

            <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:text-[2.65rem] lg:leading-[1.15] [text-wrap:balance]">
              Chinh Phục Đề Ôn Tập Học Kì I
            </h1>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600">
              Trò chơi luyện tập toàn diện theo bộ đề Toán Tiểu học: số thập phân, đổi đơn vị đo,
              hình học tam giác – hình thang, toán có lời văn và đọc biểu đồ.
            </p>

            {/* Key Rules Grid */}
            <div className="mt-7 grid grid-cols-1 gap-4 border-t border-slate-100 pt-6 sm:grid-cols-3">
              <div className="rounded-xl bg-slate-50 p-4">
                <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
                  <Award className="h-4 w-4 text-amber-600" aria-hidden="true" />
                  <span>10 điểm / câu</span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                  Mỗi câu trả lời đúng cộng ngay 10 điểm. Tối đa{' '}
                  <span className="font-mono font-semibold text-slate-900 tabular-nums">
                    {maxPoints}
                  </span>{' '}
                  điểm.
                </p>
              </div>

              <div className="rounded-xl bg-slate-50 p-4">
                <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                  <span>Phản hồi tức thì</span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                  Kiểm tra đúng – sai ngay lập tức kèm hướng dẫn giải chi tiết từng bước.
                </p>
              </div>

              <div className="rounded-xl bg-slate-50 p-4">
                <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
                  <BookOpen className="h-4 w-4 text-blue-600" aria-hidden="true" />
                  <span>Làm đến câu cuối</span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                  Hoàn thành trọn vẹn từ Câu 1 đến Câu 10 dù có câu chưa chính xác.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-slate-100 pt-6">
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                onStart();
              }}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-base font-bold text-white shadow-xs transition-colors hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 whitespace-nowrap"
            >
              <Play className="h-5 w-5 fill-current" aria-hidden="true" />
              <span>Bắt đầu làm bài</span>
            </button>

            <button
              type="button"
              onClick={handleTestSound}
              disabled={muted}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-400 disabled:opacity-50 whitespace-nowrap"
            >
              <Volume2 className="h-4 w-4 text-blue-600" aria-hidden="true" />
              <span>{muted ? 'Đang tắt âm thanh' : 'Nghe thử âm thanh'}</span>
            </button>
          </div>
        </div>

        {/* Right Mission Map Column */}
        <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8 lg:col-span-5">
          <div>
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-slate-900">Cấu trúc đề ôn tập</h2>
              <span className="font-mono text-xs font-semibold text-slate-500 tabular-nums">
                Câu 1 → Câu 10
              </span>
            </div>

            <div className="mt-4 grid grid-cols-3 gap-3 text-center">
              <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-2.5">
                <div className="font-mono text-lg font-bold text-blue-700 tabular-nums">
                  {m1Count}
                </div>
                <div className="text-xs font-medium text-slate-600">Mức 1 · Nhận biết</div>
              </div>
              <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-2.5">
                <div className="font-mono text-lg font-bold text-amber-700 tabular-nums">
                  {m2Count}
                </div>
                <div className="text-xs font-medium text-slate-600">Mức 2 · Thông hiểu</div>
              </div>
              <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-2.5">
                <div className="font-mono text-lg font-bold text-emerald-700 tabular-nums">
                  {m3Count}
                </div>
                <div className="text-xs font-medium text-slate-600">Mức 3 · Vận dụng</div>
              </div>
            </div>

            <div className="mt-5 divide-y divide-slate-100 border-t border-slate-100">
              {QUIZ_QUESTIONS.slice(0, 7).map((q) => (
                <div key={q.id} className="flex items-center justify-between py-2 text-xs">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="font-mono font-bold text-slate-900 shrink-0">{q.code}</span>
                    <span className="truncate text-slate-600">{q.topic}</span>
                  </div>
                  <span className="ml-2 font-mono text-slate-500 shrink-0">{q.level}</span>
                </div>
              ))}
              <div className="flex items-center justify-between py-2 text-xs text-slate-500">
                <span>...và 6 thử thách tiếp theo đến Câu 10</span>
                <span className="font-mono font-semibold text-blue-700 tabular-nums">
                  +{maxPoints}đ
                </span>
              </div>
            </div>
          </div>

          <div className="mt-6 rounded-xl border border-blue-100 bg-blue-50/70 p-3.5 text-xs leading-relaxed text-blue-900">
            <span className="font-semibold">Mẹo làm bài:</span> Với các câu điền số thập phân, em
            có thể gõ dấu phẩy <code className="font-mono font-bold">,</code> hoặc dấu chấm{' '}
            <code className="font-mono font-bold">.</code> đều được hệ thống ghi nhận chính xác.
          </div>
        </div>
      </div>
    </div>
  );
};
