import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  XCircle,
  Lightbulb,
  Flag,
  HelpCircle,
} from 'lucide-react';
import {
  QUIZ_QUESTIONS,
  POINTS_PER_CORRECT,
  QuizQuestion,
  parseStudentNumber,
  numbersMatch,
} from '../data/questions';
import { AnswerRecord } from '../types/game';
import { QuestionVisuals } from './QuestionVisuals';
import { soundEngine } from '../utils/sound';

interface QuizStageProps {
  currentIndex: number;
  records: AnswerRecord[];
  onRecordAnswer: (record: AnswerRecord) => void;
  onNext: () => void;
  onJumpTo: (index: number) => void;
  onFinish: () => void;
}

const TRIANGLE_OPTIONS = [
  { id: 'ab_ad', label: 'Đáy AB, đường cao AD', valid: true },
  { id: 'ad_ab', label: 'Đáy AD, đường cao AB', valid: true },
  { id: 'bd_ab', label: 'Đáy BD, đường cao AB', valid: false },
  { id: 'ad_bd', label: 'Đáy AD, đường cao BD', valid: false },
];

const TRAPEZOID_OPTIONS = [
  { id: 'be_dc_ec', label: 'Hai đáy BE và DC, đường cao EC', valid: true },
  { id: 'bd_ec_be', label: 'Hai đáy BD và EC, đường cao BE', valid: false },
  { id: 'bc_de_ec', label: 'Hai đáy BC và DE, đường cao EC', valid: false },
  { id: 'be_ec_dc', label: 'Hai đáy BE và EC, đường cao DC', valid: false },
];

export const QuizStage: React.FC<QuizStageProps> = ({
  currentIndex,
  records,
  onRecordAnswer,
  onNext,
  onJumpTo,
  onFinish,
}) => {
  const question: QuizQuestion = QUIZ_QUESTIONS[currentIndex];
  const existingRecord = records.find((r) => r.questionId === question.id);
  const isAnswered = Boolean(existingRecord);

  // Local input states reset when question changes
  const [hoveredOption, setHoveredOption] = useState<'A' | 'B' | 'C' | 'D' | null>(null);
  const [selectedMcq, setSelectedMcq] = useState<'A' | 'B' | 'C' | 'D' | null>(null);
  const [inputValues, setInputValues] = useState<Record<string, string>>({});
  const [inputError, setInputError] = useState<string | null>(null);
  const [triChoice, setTriChoice] = useState<string | null>(null);
  const [trapChoice, setTrapChoice] = useState<string | null>(null);
  const [showHint, setShowHint] = useState(false);

  const firstInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    setHoveredOption(null);
    setSelectedMcq(null);
    setInputValues({});
    setInputError(null);
    setTriChoice(null);
    setTrapChoice(null);
    setShowHint(false);
    if (
      (question.type === 'numeric' || question.type === 'dual-numeric') &&
      !existingRecord
    ) {
      const timer = setTimeout(() => {
        firstInputRef.current?.focus();
      }, 120);
      return () => clearTimeout(timer);
    }
  }, [question.id, question.type, existingRecord]);

  const isLastQuestion = currentIndex === QUIZ_QUESTIONS.length - 1;
  const highestUnlockedIndex = Math.min(records.length, QUIZ_QUESTIONS.length - 1);

  const handleMcqSelect = (optionId: 'A' | 'B' | 'C' | 'D') => {
    if (isAnswered) return;
    setSelectedMcq(optionId);
    const chosen = question.options?.find((o) => o.id === optionId);
    const isCorrect = optionId === question.correctOptionId;

    if (isCorrect) {
      soundEngine.playCorrect();
    } else {
      soundEngine.playIncorrect();
    }

    onRecordAnswer({
      questionId: question.id,
      isCorrect,
      pointsEarned: isCorrect ? POINTS_PER_CORRECT : 0,
      studentAnswerText: chosen ? `${chosen.id}. ${chosen.label}` : optionId,
    });
  };

  const handleNumericSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (isAnswered || !question.numericFields) return;

    const parsedFields: { id: string; val: number | null; raw: string }[] =
      question.numericFields.map((field) => {
        const raw = inputValues[field.id] ?? '';
        return {
          id: field.id,
          val: parseStudentNumber(raw),
          raw: raw.trim(),
        };
      });

    if (parsedFields.some((f) => f.raw === '')) {
      setInputError('Em hãy nhập đầy đủ đáp án trước khi kiểm tra nhé!');
      soundEngine.playClick();
      return;
    }

    if (parsedFields.some((f) => f.val === null)) {
      setInputError('Đáp án cần là một số hợp lệ (ví dụ: 0,112 hoặc 23,5).');
      soundEngine.playClick();
      return;
    }

    setInputError(null);

    const allCorrect = question.numericFields.every((field, idx) =>
      numbersMatch(parsedFields[idx].val, field.expectedValue)
    );

    if (allCorrect) {
      soundEngine.playCorrect();
    } else {
      soundEngine.playIncorrect();
    }

    const answerSummary = question.numericFields
      .map((field, idx) => {
        const raw = parsedFields[idx].raw;
        return field.suffix ? `${raw} ${field.suffix}` : raw;
      })
      .join(' ; ');

    onRecordAnswer({
      questionId: question.id,
      isCorrect: allCorrect,
      pointsEarned: allCorrect ? POINTS_PER_CORRECT : 0,
      studentAnswerText: answerSummary,
    });
  };

  const handleGeometrySubmit = () => {
    if (isAnswered) return;
    if (!triChoice || !trapChoice) {
      setInputError('Em hãy chọn đầy đủ đáp án cho cả Tam giác ABD và Hình thang BECD nhé!');
      soundEngine.playClick();
      return;
    }
    setInputError(null);

    const triObj = TRIANGLE_OPTIONS.find((o) => o.id === triChoice);
    const trapObj = TRAPEZOID_OPTIONS.find((o) => o.id === trapChoice);
    const isCorrect = Boolean(triObj?.valid && trapObj?.valid);

    if (isCorrect) {
      soundEngine.playCorrect();
    } else {
      soundEngine.playIncorrect();
    }

    onRecordAnswer({
      questionId: question.id,
      isCorrect,
      pointsEarned: isCorrect ? POINTS_PER_CORRECT : 0,
      studentAnswerText: `${triObj?.label ?? ''} | ${trapObj?.label ?? ''}`,
    });
  };

  const insertComma = (fieldId: string) => {
    soundEngine.playClick();
    setInputValues((prev) => {
      const current = prev[fieldId] ?? '';
      if (current.includes(',') || current.includes('.')) return prev;
      return { ...prev, [fieldId]: current ? `${current},` : '0,' };
    });
  };

  const renderPromptWithFraction = (text: string) => {
    if (!text.includes('5/3')) return text;
    const parts = text.split('5/3');
    return (
      <>
        {parts[0]}
        <span
          className="mx-1 inline-flex flex-col items-center align-middle font-mono text-sm font-bold leading-none text-slate-900"
          aria-label="5 phần 3"
        >
          <span className="border-b border-slate-800 px-1 pb-0.5">5</span>
          <span className="px-1 pt-0.5">3</span>
        </span>
        {parts[1]}
      </>
    );
  };

  return (
    <div className="mx-auto w-full max-w-5xl px-4 py-6 sm:px-6">
      {/* Compact Step Progress Map */}
      <div className="mb-5 overflow-x-auto pb-1">
        <div className="flex items-center gap-1.5 min-w-max">
          {QUIZ_QUESTIONS.map((q, idx) => {
            const rec = records.find((r) => r.questionId === q.id);
            const isCurrent = idx === currentIndex;
            const isUnlocked = idx <= highestUnlockedIndex;

            let btnStyle =
              'border-slate-200 bg-white text-slate-400 cursor-not-allowed';
            if (rec) {
              btnStyle = rec.isCorrect
                ? isCurrent
                  ? 'border-emerald-600 bg-emerald-600 text-white ring-2 ring-emerald-200'
                  : 'border-emerald-200 bg-emerald-50 text-emerald-800 hover:bg-emerald-100'
                : isCurrent
                  ? 'border-rose-600 bg-rose-600 text-white ring-2 ring-rose-200'
                  : 'border-rose-200 bg-rose-50 text-rose-800 hover:bg-rose-100';
            } else if (isCurrent) {
              btnStyle =
                'border-blue-600 bg-blue-600 text-white shadow-xs ring-2 ring-blue-200';
            } else if (isUnlocked) {
              btnStyle =
                'border-slate-300 bg-white text-slate-700 hover:border-blue-400';
            }

            return (
              <button
                key={q.id}
                type="button"
                disabled={!isUnlocked}
                onClick={() => {
                  if (isUnlocked && idx !== currentIndex) {
                    soundEngine.playClick();
                    onJumpTo(idx);
                  }
                }}
                title={`${q.code}: ${q.topic}`}
                className={`flex h-9 min-w-[46px] items-center justify-center rounded-lg border px-2 font-mono text-xs font-bold transition-colors whitespace-nowrap ${btnStyle}`}
              >
                {q.code.replace('Câu ', '')}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Question Stage Card */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-8">
        {/* Clean Unboxed Metadata Header */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4">
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
            <span className="font-mono text-sm font-bold text-blue-700">{question.code}</span>
            <span aria-hidden="true">·</span>
            <span className="font-semibold text-slate-700">
              {question.level} ({question.levelLabel})
            </span>
            <span aria-hidden="true">·</span>
            <span>{question.topic}</span>
          </div>
          <div className="font-mono text-xs font-semibold text-amber-700 tabular-nums">
            +{POINTS_PER_CORRECT} điểm nếu đúng
          </div>
        </div>

        {/* Question Prompt */}
        <h2 className="mt-5 text-lg font-bold leading-relaxed text-slate-900 sm:text-xl">
          {renderPromptWithFraction(question.prompt)}
        </h2>

        {question.subNote && (
          <p className="mt-2 text-xs leading-relaxed text-slate-500">{question.subNote}</p>
        )}

        {/* Scientific Diagram / Interactive Visual */}
        {question.visual !== 'none' && (
          <div className="mt-5">
            <QuestionVisuals
              visual={question.visual}
              isAnswered={isAnswered}
              selectedOptionId={hoveredOption || selectedMcq}
            />
          </div>
        )}

        {/* Answer Input Zone */}
        <div className="mt-6">
          {/* MCQ Controls */}
          {question.type === 'mcq' && question.options && (
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {question.options.map((opt) => {
                const isCorrectOption = opt.id === question.correctOptionId;
                const isStudentChoice =
                  existingRecord?.studentAnswerText.startsWith(`${opt.id}.`) ||
                  selectedMcq === opt.id;

                let cardClass =
                  'border-slate-200 bg-white text-slate-800 hover:border-blue-400 hover:bg-blue-50/40';
                let badgeClass = 'bg-slate-100 text-slate-700 border-slate-200';

                if (isAnswered) {
                  if (isCorrectOption) {
                    cardClass = 'border-emerald-500 bg-emerald-50 text-emerald-950';
                    badgeClass = 'bg-emerald-600 text-white border-emerald-600';
                  } else if (isStudentChoice) {
                    cardClass = 'border-rose-400 bg-rose-50 text-rose-950';
                    badgeClass = 'bg-rose-600 text-white border-rose-600';
                  } else {
                    cardClass = 'border-slate-200 bg-slate-50/60 text-slate-400';
                    badgeClass = 'bg-slate-100 text-slate-400 border-slate-200';
                  }
                }

                return (
                  <button
                    key={opt.id}
                    type="button"
                    disabled={isAnswered}
                    onMouseEnter={() => !isAnswered && setHoveredOption(opt.id)}
                    onMouseLeave={() => !isAnswered && setHoveredOption(null)}
                    onClick={() => handleMcqSelect(opt.id)}
                    className={`flex min-h-[56px] items-center gap-3.5 rounded-xl border-2 px-4 py-3 text-left transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${cardClass}`}
                  >
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border font-mono text-sm font-bold ${badgeClass}`}
                    >
                      {opt.id}
                    </span>
                    <span className="text-sm font-semibold leading-snug sm:text-base">
                      {opt.label}
                    </span>
                  </button>
                );
              })}
            </div>
          )}

          {/* Numeric / Dual-Numeric Controls */}
          {(question.type === 'numeric' || question.type === 'dual-numeric') &&
            question.numericFields && (
              <form onSubmit={handleNumericSubmit} className="space-y-4">
                <div
                  className={`grid grid-cols-1 gap-4 ${
                    question.numericFields.length > 1 ? 'sm:grid-cols-2' : ''
                  }`}
                >
                  {question.numericFields.map((field, idx) => (
                    <div
                      key={field.id}
                      className="rounded-xl border border-slate-200 bg-slate-50/70 p-4"
                    >
                      <label
                        htmlFor={`field-${field.id}`}
                        className="block text-sm font-semibold text-slate-700"
                      >
                        {field.prefix}
                      </label>
                      <div className="mt-2 flex items-center gap-2">
                        <input
                          ref={idx === 0 ? firstInputRef : undefined}
                          id={`field-${field.id}`}
                          type="text"
                          inputMode="decimal"
                          disabled={isAnswered}
                          value={inputValues[field.id] ?? ''}
                          onChange={(e) => {
                            setInputError(null);
                            setInputValues((prev) => ({
                              ...prev,
                              [field.id]: e.target.value,
                            }));
                          }}
                          placeholder={field.placeholder || 'Nhập số...'}
                          className="min-h-[46px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 font-mono text-lg font-bold text-slate-900 tabular-nums placeholder:text-sm placeholder:font-normal placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-100 disabled:bg-slate-100 disabled:text-slate-600"
                        />
                        {!isAnswered && (
                          <button
                            type="button"
                            onClick={() => insertComma(field.id)}
                            title="Chèn dấu phẩy thập phân"
                            className="flex h-[46px] w-11 shrink-0 items-center justify-center rounded-lg border border-slate-300 bg-white font-mono text-lg font-bold text-slate-700 hover:bg-slate-100"
                          >
                            ,
                          </button>
                        )}
                        {field.suffix && (
                          <span className="shrink-0 font-mono text-sm font-semibold text-slate-700">
                            {field.suffix}
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                {inputError && (
                  <p className="text-sm font-medium text-rose-600" role="alert">
                    {inputError}
                  </p>
                )}

                {!isAnswered && (
                  <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                    {question.hint ? (
                      <button
                        type="button"
                        onClick={() => {
                          soundEngine.playClick();
                          setShowHint((h) => !h);
                        }}
                        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold text-amber-700 hover:bg-amber-50"
                      >
                        <HelpCircle className="h-4 w-4" aria-hidden="true" />
                        <span>{showHint ? 'Ẩn gợi ý' : 'Xem gợi ý'}</span>
                      </button>
                    ) : (
                      <div />
                    )}

                    <button
                      type="submit"
                      className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-2.5 text-sm font-bold text-white shadow-xs transition-colors hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 whitespace-nowrap"
                    >
                      <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                      <span>Kiểm tra đáp án</span>
                    </button>
                  </div>
                )}
              </form>
            )}

          {/* Geometry Question 5 Interactive Matching */}
          {question.type === 'geometry-5' && (
            <div className="space-y-5">
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                {/* Part 1: Tam giác ABD */}
                <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
                  <div className="text-sm font-bold text-slate-900">
                    1. Với tam giác ABD:
                  </div>
                  <div className="mt-3 space-y-2">
                    {TRIANGLE_OPTIONS.map((opt) => {
                      const isPicked = triChoice === opt.id;
                      let cls =
                        'border-slate-200 bg-white text-slate-800 hover:border-blue-400';
                      if (isAnswered) {
                        if (opt.valid && isPicked) {
                          cls = 'border-emerald-500 bg-emerald-50 text-emerald-900 font-semibold';
                        } else if (!opt.valid && isPicked) {
                          cls = 'border-rose-400 bg-rose-50 text-rose-900';
                        } else if (opt.valid && !isPicked && !TRIANGLE_OPTIONS.some((o) => o.valid && o.id === triChoice)) {
                          cls = 'border-emerald-300 bg-emerald-50/50 text-emerald-800';
                        } else {
                          cls = 'border-slate-200 bg-white/60 text-slate-400';
                        }
                      } else if (isPicked) {
                        cls = 'border-blue-600 bg-blue-50 text-blue-900 font-semibold';
                      }

                      return (
                        <button
                          key={opt.id}
                          type="button"
                          disabled={isAnswered}
                          onClick={() => {
                            soundEngine.playClick();
                            setInputError(null);
                            setTriChoice(opt.id);
                          }}
                          className={`flex min-h-[44px] w-full items-center justify-between rounded-lg border px-3.5 py-2 text-left text-sm transition-colors ${cls}`}
                        >
                          <span>{opt.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Part 2: Hình thang BECD */}
                <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
                  <div className="text-sm font-bold text-slate-900">
                    2. Với hình thang BECD:
                  </div>
                  <div className="mt-3 space-y-2">
                    {TRAPEZOID_OPTIONS.map((opt) => {
                      const isPicked = trapChoice === opt.id;
                      let cls =
                        'border-slate-200 bg-white text-slate-800 hover:border-amber-400';
                      if (isAnswered) {
                        if (opt.valid) {
                          cls = 'border-emerald-500 bg-emerald-50 text-emerald-900 font-semibold';
                        } else if (isPicked) {
                          cls = 'border-rose-400 bg-rose-50 text-rose-900';
                        } else {
                          cls = 'border-slate-200 bg-white/60 text-slate-400';
                        }
                      } else if (isPicked) {
                        cls = 'border-amber-600 bg-amber-50 text-amber-950 font-semibold';
                      }

                      return (
                        <button
                          key={opt.id}
                          type="button"
                          disabled={isAnswered}
                          onClick={() => {
                            soundEngine.playClick();
                            setInputError(null);
                            setTrapChoice(opt.id);
                          }}
                          className={`flex min-h-[44px] w-full items-center justify-between rounded-lg border px-3.5 py-2 text-left text-sm transition-colors ${cls}`}
                        >
                          <span>{opt.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {inputError && (
                <p className="text-sm font-medium text-rose-600" role="alert">
                  {inputError}
                </p>
              )}

              {!isAnswered && (
                <div className="flex flex-wrap items-center justify-between gap-3">
                  {question.hint ? (
                    <button
                      type="button"
                      onClick={() => {
                        soundEngine.playClick();
                        setShowHint((h) => !h);
                      }}
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold text-amber-700 hover:bg-amber-50"
                    >
                      <HelpCircle className="h-4 w-4" aria-hidden="true" />
                      <span>{showHint ? 'Ẩn gợi ý' : 'Xem gợi ý'}</span>
                    </button>
                  ) : (
                    <div />
                  )}

                  <button
                    type="button"
                    onClick={handleGeometrySubmit}
                    className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-2.5 text-sm font-bold text-white shadow-xs transition-colors hover:bg-blue-700 whitespace-nowrap"
                  >
                    <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                    <span>Kiểm tra đáp án</span>
                  </button>
                </div>
              )}
            </div>
          )}

          {/* Optional Hint Callout */}
          {showHint && !isAnswered && question.hint && (
            <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50/70 p-3.5 text-xs leading-relaxed text-amber-950 animate-pop-in">
              <span className="font-bold">Gợi ý: </span>
              {question.hint}
            </div>
          )}
        </div>

        {/* Immediate Feedback & Scientific Solution Card */}
        {isAnswered && existingRecord && (
          <div
            className={`mt-6 rounded-xl border p-5 animate-pop-in ${
              existingRecord.isCorrect
                ? 'border-emerald-200 bg-emerald-50/70'
                : 'border-rose-200 bg-rose-50/70'
            }`}
            role="status"
            aria-live="polite"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                {existingRecord.isCorrect ? (
                  <CheckCircle2 className="h-6 w-6 text-emerald-600 shrink-0" aria-hidden="true" />
                ) : (
                  <XCircle className="h-6 w-6 text-rose-600 shrink-0" aria-hidden="true" />
                )}
                <div>
                  <div
                    className={`text-base font-extrabold ${
                      existingRecord.isCorrect ? 'text-emerald-900' : 'text-rose-900'
                    }`}
                  >
                    {existingRecord.isCorrect
                      ? `Chính xác! +${POINTS_PER_CORRECT} điểm`
                      : 'Chưa chính xác!'}
                  </div>
                  {!existingRecord.isCorrect && (
                    <div className="mt-0.5 text-xs font-medium text-rose-800">
                      Đáp án đúng là:{' '}
                      <strong className="font-mono font-bold text-slate-900">
                        {question.correctSummary}
                      </strong>
                    </div>
                  )}
                </div>
              </div>

              {existingRecord.isCorrect && (
                <span className="font-mono text-sm font-extrabold text-emerald-700 tabular-nums">
                  +{POINTS_PER_CORRECT} điểm
                </span>
              )}
            </div>

            {/* Scientific Step-by-step Solution */}
            <div className="mt-4 rounded-lg border border-slate-200/80 bg-white p-4">
              <div className="flex items-center gap-1.5 text-xs font-bold text-slate-800">
                <Lightbulb className="h-4 w-4 text-amber-500" aria-hidden="true" />
                <span>Hướng dẫn giải chi tiết</span>
              </div>
              <ul className="mt-2.5 space-y-1.5 text-xs leading-relaxed text-slate-700 sm:text-sm">
                {question.solutionSteps.map((step, i) => (
                  <li key={i} className="flex gap-2">
                    <span className="font-semibold text-slate-900 shrink-0">{step.label}:</span>
                    <span>{step.detail}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Next Question / Finish Button */}
            <div className="mt-5 flex items-center justify-end">
              {isLastQuestion ? (
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    onFinish();
                  }}
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-emerald-600 px-6 py-2.5 text-sm font-bold text-white shadow-xs transition-colors hover:bg-emerald-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 whitespace-nowrap"
                >
                  <Flag className="h-4 w-4" aria-hidden="true" />
                  <span>Hoàn thành & xem tổng điểm</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    onNext();
                  }}
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-blue-600 px-6 py-2.5 text-sm font-bold text-white shadow-xs transition-colors hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 whitespace-nowrap"
                >
                  <span>Câu tiếp theo</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
