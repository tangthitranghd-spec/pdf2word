import React, { useState } from 'react';
import { BACKPACK_DATA, VisualType } from '../data/questions';

interface QuestionVisualsProps {
  visual: VisualType;
  isAnswered: boolean;
  selectedOptionId?: 'A' | 'B' | 'C' | 'D' | null;
}

export const QuestionVisuals: React.FC<QuestionVisualsProps> = ({
  visual,
  isAnswered,
  selectedOptionId,
}) => {
  if (visual === 'none') return null;

  if (visual === 'flow-2b') {
    return <FlowDiagram2b isAnswered={isAnswered} selectedOptionId={selectedOptionId} />;
  }
  if (visual === 'geometry-5') {
    return <GeometryDiagram5 isAnswered={isAnswered} />;
  }
  if (visual === 'convenient-7a') {
    return <ConvenientDiagram7a isAnswered={isAnswered} />;
  }
  if (visual === 'division-7b') {
    return <DivisionBoard7b isAnswered={isAnswered} />;
  }
  if (visual === 'backpack-10') {
    return <BackpackChart10 />;
  }
  return null;
};

const FlowDiagram2b: React.FC<{
  isAnswered: boolean;
  selectedOptionId?: 'A' | 'B' | 'C' | 'D' | null;
}> = ({ isAnswered, selectedOptionId }) => {
  const previewMap: Record<string, [string, string, string]> = {
    A: ['304', '3,04', '30,4'],
    B: ['3040', '30,4', '0,304'],
    C: ['3040', '3,04', '0,304'],
    D: ['304', '3,04', '0,0304'],
  };

  const values = isAnswered
    ? ['304', '3,04', '0,0304']
    : selectedOptionId && previewMap[selectedOptionId]
      ? previewMap[selectedOptionId]
      : ['?', '?', '?'];

  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
        <div className="flex h-12 min-w-[78px] items-center justify-center rounded-lg border-2 border-slate-800 bg-white px-3 font-mono text-base font-bold text-slate-900 tabular-nums">
          3,04
        </div>

        <FlowArrow label="× 100" />
        <FlowBox value={values[0]} highlighted={isAnswered} />

        <FlowArrow label="× 0,01" />
        <FlowBox value={values[1]} highlighted={isAnswered} />

        <FlowArrow label=": 100" />
        <FlowBox value={values[2]} highlighted={isAnswered} />
      </div>
    </div>
  );
};

const FlowArrow: React.FC<{ label: string }> = ({ label }) => (
  <div className="flex flex-col items-center px-1">
    <span className="mb-1 font-mono text-xs font-semibold text-blue-700 tabular-nums">
      {label}
    </span>
    <svg width="42" height="14" viewBox="0 0 42 14" fill="none" aria-hidden="true">
      <path
        d="M1 7H39M39 7L33 2M39 7L33 12"
        stroke="#2563EB"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  </div>
);

const FlowBox: React.FC<{ value: string; highlighted: boolean }> = ({
  value,
  highlighted,
}) => (
  <div
    className={`flex h-12 min-w-[82px] items-center justify-center rounded-lg border-2 px-3 font-mono text-base font-bold tabular-nums transition-colors ${
      highlighted
        ? 'border-emerald-600 bg-emerald-50 text-emerald-800'
        : value === '?'
          ? 'border-dashed border-slate-400 bg-white text-slate-400'
          : 'border-blue-600 bg-blue-50 text-blue-800'
    }`}
  >
    {value}
  </div>
);

const GeometryDiagram5: React.FC<{ isAnswered: boolean }> = ({ isAnswered }) => {
  const [focusShape, setFocusShape] = useState<'all' | 'triangle' | 'trapezoid'>('all');

  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-semibold text-slate-600">
          Hình minh họa tương tác (chạm để tô màu hình cần xem):
        </span>
        <div className="flex flex-wrap items-center gap-1 rounded-lg bg-slate-200/70 p-1">
          <button
            type="button"
            onClick={() => setFocusShape('all')}
            className={`rounded-md px-2.5 py-1 text-xs font-medium whitespace-nowrap transition-colors ${
              focusShape === 'all'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Toàn hình
          </button>
          <button
            type="button"
            onClick={() => setFocusShape('triangle')}
            className={`rounded-md px-2.5 py-1 text-xs font-medium whitespace-nowrap transition-colors ${
              focusShape === 'triangle'
                ? 'bg-blue-600 text-white shadow-xs'
                : 'text-slate-700 hover:text-slate-900'
            }`}
          >
            Tam giác ABD
          </button>
          <button
            type="button"
            onClick={() => setFocusShape('trapezoid')}
            className={`rounded-md px-2.5 py-1 text-xs font-medium whitespace-nowrap transition-colors ${
              focusShape === 'trapezoid'
                ? 'bg-amber-600 text-white shadow-xs'
                : 'text-slate-700 hover:text-slate-900'
            }`}
          >
            Hình thang BECD
          </button>
        </div>
      </div>

      <div className="flex justify-center">
        <svg
          viewBox="0 0 420 220"
          className="h-auto w-full max-w-[420px] rounded-lg border border-slate-200 bg-white p-2"
          role="img"
          aria-label="Hình chữ nhật AECD với điểm B trên cạnh AE, đoạn thẳng BD và BC"
        >
          {/* Triangle ABD fill */}
          <polygon
            points="44,36 184,36 44,184"
            fill={focusShape === 'triangle' ? '#DBEAFE' : 'transparent'}
            className="transition-colors duration-200"
          />

          {/* Trapezoid BECD fill */}
          <polygon
            points="184,36 376,36 376,184 44,184"
            fill={focusShape === 'trapezoid' ? '#FEF3C7' : 'transparent'}
            className="transition-colors duration-200"
          />

          {/* Right angle marker at A */}
          <polyline
            points="44,50 58,50 58,36"
            fill="none"
            stroke="#334155"
            strokeWidth="1.5"
          />
          {/* Right angle marker at E */}
          <polyline
            points="362,36 362,50 376,50"
            fill="none"
            stroke="#334155"
            strokeWidth="1.5"
          />

          {/* Outer rectangle AECD */}
          <rect
            x="44"
            y="36"
            width="332"
            height="148"
            fill="none"
            stroke="#1E293B"
            strokeWidth="2"
          />

          {/* Diagonals BD and BC */}
          <line x1="184" y1="36" x2="44" y2="184" stroke="#1E293B" strokeWidth="2" />
          <line x1="184" y1="36" x2="376" y2="184" stroke="#1E293B" strokeWidth="2" />

          {/* Highlighted edges depending on focus or answered state */}
          {(focusShape === 'triangle' || isAnswered) && (
            <>
              <line
                x1="44"
                y1="36"
                x2="184"
                y2="36"
                stroke="#2563EB"
                strokeWidth={focusShape === 'triangle' ? '4' : '3'}
              />
              <line
                x1="44"
                y1="36"
                x2="44"
                y2="184"
                stroke="#2563EB"
                strokeWidth={focusShape === 'triangle' ? '4' : '3'}
              />
            </>
          )}

          {(focusShape === 'trapezoid' || isAnswered) && (
            <>
              <line
                x1="184"
                y1="36"
                x2="376"
                y2="36"
                stroke="#D97706"
                strokeWidth={focusShape === 'trapezoid' ? '4' : '3'}
              />
              <line
                x1="44"
                y1="184"
                x2="376"
                y2="184"
                stroke="#D97706"
                strokeWidth={focusShape === 'trapezoid' ? '4' : '3'}
              />
              <line
                x1="376"
                y1="36"
                x2="376"
                y2="184"
                stroke="#059669"
                strokeWidth={focusShape === 'trapezoid' ? '4' : '3'}
              />
            </>
          )}

          {/* Vertex points */}
          <circle cx="44" cy="36" r="3.5" fill="#0F172A" />
          <circle cx="184" cy="36" r="3.5" fill="#0F172A" />
          <circle cx="376" cy="36" r="3.5" fill="#0F172A" />
          <circle cx="44" cy="184" r="3.5" fill="#0F172A" />
          <circle cx="376" cy="184" r="3.5" fill="#0F172A" />

          {/* Vertex labels */}
          <text x="30" y="30" className="fill-slate-900 font-mono text-sm font-bold">
            A
          </text>
          <text x="180" y="25" className="fill-slate-900 font-mono text-sm font-bold">
            B
          </text>
          <text x="380" y="30" className="fill-slate-900 font-mono text-sm font-bold">
            E
          </text>
          <text x="30" y="202" className="fill-slate-900 font-mono text-sm font-bold">
            D
          </text>
          <text x="380" y="202" className="fill-slate-900 font-mono text-sm font-bold">
            C
          </text>
        </svg>
      </div>
    </div>
  );
};

const ConvenientDiagram7a: React.FC<{ isAnswered: boolean }> = ({ isAnswered }) => (
  <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 text-center">
    <div className="inline-flex flex-wrap items-center justify-center gap-2 font-mono text-lg font-bold text-slate-900 sm:text-xl">
      <span className={isAnswered ? 'rounded-md bg-blue-100 px-2 py-1 text-blue-800' : ''}>
        0,25
      </span>
      <span className="text-slate-400">×</span>
      <span>1,08</span>
      <span className="text-slate-400">×</span>
      <span className={isAnswered ? 'rounded-md bg-blue-100 px-2 py-1 text-blue-800' : ''}>
        0,04
      </span>
      {isAnswered && (
        <>
          <span className="text-slate-400">=</span>
          <span className="rounded-md bg-emerald-100 px-2.5 py-1 text-emerald-800">
            0,0108
          </span>
        </>
      )}
    </div>
  </div>
);

const DivisionBoard7b: React.FC<{ isAnswered: boolean }> = ({ isAnswered }) => (
  <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
    <div className="mx-auto max-w-xs rounded-lg border border-slate-200 bg-white p-4 font-mono text-sm tabular-nums">
      <div className="grid grid-cols-[1fr_auto_1fr] items-start gap-x-2">
        <div className="pr-2 text-right font-bold text-slate-900">
          {isAnswered ? '22,86' : '2,286'}
        </div>
        <div className="h-full w-px bg-slate-400" />
        <div className="pl-2 font-bold text-slate-900">
          {isAnswered ? '18' : '1,8'}
        </div>

        <div className="pr-2 text-right text-slate-600">
          {isAnswered ? (
            <div className="space-y-0.5 pt-1">
              <div className="text-slate-500">4 8</div>
              <div className="text-slate-500">1 2 6</div>
              <div className="font-bold text-emerald-700">0</div>
            </div>
          ) : (
            <div className="pt-2 text-xs text-slate-400">Đặt tính...</div>
          )}
        </div>
        <div className="h-full w-px bg-slate-400" />
        <div className="border-t border-slate-400 pl-2 pt-1 font-bold text-emerald-700">
          {isAnswered ? '1,27' : '?'}
        </div>
      </div>
    </div>
  </div>
);

const BackpackChart10: React.FC = () => {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const maxVal = 5.0;

  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
      <div className="mb-3 flex items-center justify-between text-xs text-slate-600">
        <span className="font-semibold text-slate-800">
          Biểu đồ khối lượng cặp sách trong 5 ngày học (đơn vị: kg)
        </span>
        {hoveredIdx !== null && (
          <span className="font-mono font-bold text-blue-700 tabular-nums">
            {BACKPACK_DATA[hoveredIdx].day}: {BACKPACK_DATA[hoveredIdx].weight.toString().replace('.', ',')} kg
          </span>
        )}
      </div>

      <div className="flex justify-center">
        <svg
          viewBox="0 0 440 210"
          className="h-auto w-full max-w-[440px] rounded-lg border border-slate-200 bg-white p-2"
          role="img"
          aria-label="Biểu đồ cột khối lượng cặp sách từ Thứ Hai đến Thứ Sáu"
        >
          {/* Horizontal grid lines 0 to 5 kg */}
          {[0, 1, 2, 3, 4, 5].map((tick) => {
            const y = 172 - (tick / maxVal) * 140;
            return (
              <g key={tick}>
                <line
                  x1="44"
                  y1={y}
                  x2="416"
                  y2={y}
                  stroke={tick === 0 ? '#334155' : '#E2E8F0'}
                  strokeWidth={tick === 0 ? '1.5' : '1'}
                />
                <text
                  x="36"
                  y={y + 4}
                  textAnchor="end"
                  className="fill-slate-500 font-mono text-[10px]"
                >
                  {tick}
                </text>
              </g>
            );
          })}

          <text x="14" y="22" className="fill-slate-600 font-mono text-[10px] font-semibold">
            kg
          </text>

          {/* Bars */}
          {BACKPACK_DATA.map((item, idx) => {
            const barWidth = 42;
            const gap = 28;
            const x = 66 + idx * (barWidth + gap);
            const barHeight = (item.weight / maxVal) * 140;
            const y = 172 - barHeight;
            const isMax = item.weight === 4.1;
            const isMin = item.weight === 2.9;
            const isActive = hoveredIdx === idx;

            return (
              <g
                key={item.day}
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
                className="cursor-pointer"
              >
                <rect
                  x={x}
                  y={y}
                  width={barWidth}
                  height={barHeight}
                  rx="4"
                  fill={
                    isActive
                      ? '#1D4ED8'
                      : isMax
                        ? '#D97706'
                        : isMin
                          ? '#059669'
                          : '#2563EB'
                  }
                  className="transition-colors duration-150"
                />
                <text
                  x={x + barWidth / 2}
                  y={y - 6}
                  textAnchor="middle"
                  className="fill-slate-900 font-mono text-[11px] font-bold"
                >
                  {item.weight.toString().replace('.', ',')}
                </text>
                <text
                  x={x + barWidth / 2}
                  y="192"
                  textAnchor="middle"
                  className="fill-slate-700 text-[11px] font-medium"
                >
                  {item.day}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
};
