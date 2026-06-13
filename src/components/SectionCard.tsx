import { useState } from 'react';
import StepCard from './StepCard';
import type { TutorialSection, OS } from '../data/tutorialData';

interface SectionCardProps {
  section: TutorialSection;
  sectionIndex: number;
  os: OS;
  defaultOpen?: boolean;
  onComplete?: (sectionId: string, done: boolean) => void;
  isCompleted?: boolean;
}

export default function SectionCard({
  section,
  sectionIndex,
  os,
  defaultOpen = false,
  onComplete,
  isCompleted = false,
}: SectionCardProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  const handleCheck = (e: React.MouseEvent) => {
    e.stopPropagation();
    onComplete?.(section.id, !isCompleted);
  };

  return (
    <div className={`rounded-2xl border transition-all duration-300 ${
      isCompleted
        ? 'border-emerald-500/30 bg-emerald-950/10'
        : isOpen
        ? 'border-violet-500/30 bg-zinc-900/80 shadow-lg shadow-violet-500/5'
        : 'border-zinc-700/50 bg-zinc-900/40 hover:border-zinc-600/50'
    }`}>
      {/* Section header */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center gap-4 px-5 py-4 text-left"
      >
        {/* Completion checkbox */}
        <button
          onClick={handleCheck}
          className={`w-6 h-6 rounded-full border-2 flex items-center justify-center shrink-0 transition-all duration-200 ${
            isCompleted
              ? 'bg-emerald-500 border-emerald-500'
              : 'border-zinc-600 hover:border-emerald-500/60'
          }`}
          title={isCompleted ? '点击取消完成' : '点击标记为完成'}
        >
          {isCompleted && (
            <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
            </svg>
          )}
        </button>

        <div className={`w-11 h-11 rounded-xl flex items-center justify-center text-xl shrink-0 transition-all ${
          isCompleted
            ? 'bg-emerald-500/20'
            : isOpen
            ? 'bg-violet-600/20 shadow-lg shadow-violet-500/10'
            : 'bg-zinc-800/80'
        }`}>
          {isCompleted ? '✅' : section.icon}
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-0.5">
            <span className="text-xs text-zinc-500 font-medium tracking-wider">STEP {sectionIndex + 1}</span>
            {isCompleted && (
              <span className="text-xs bg-emerald-500/20 text-emerald-400 px-1.5 py-0.5 rounded-full border border-emerald-500/20">
                已完成
              </span>
            )}
          </div>
          <h3 className={`font-semibold text-base leading-snug ${isCompleted ? 'text-zinc-400 line-through' : 'text-white'}`}>
            {section.title}
          </h3>
          <p className="text-zinc-500 text-xs mt-0.5 leading-relaxed">{section.subtitle}</p>
        </div>

        <div className={`w-7 h-7 rounded-full flex items-center justify-center transition-all shrink-0 ${
          isOpen ? 'bg-violet-600/20' : 'bg-zinc-800'
        }`}>
          <svg
            className={`w-3.5 h-3.5 transition-transform duration-300 ${isOpen ? 'rotate-180 text-violet-400' : 'text-zinc-500'}`}
            fill="none" viewBox="0 0 24 24" stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </button>

      {/* Section content */}
      {isOpen && (
        <div className="px-5 pb-6 border-t border-zinc-800/80 pt-5">
          <div className="space-y-0">
            {section.steps.map((step, stepIndex) => (
              <StepCard
                key={step.id}
                step={step}
                stepNumber={stepIndex + 1}
                os={os}
              />
            ))}
          </div>

          {/* Mark complete button */}
          {!isCompleted && (
            <button
              onClick={handleCheck}
              className="mt-4 w-full py-2.5 rounded-xl border border-emerald-700/30 bg-emerald-950/20 text-emerald-400 text-sm font-medium hover:bg-emerald-950/40 hover:border-emerald-500/40 transition-all duration-200 flex items-center justify-center gap-2"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              这一步我完成了！✨
            </button>
          )}
        </div>
      )}
    </div>
  );
}
