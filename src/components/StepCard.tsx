import TerminalBlock from './TerminalBlock';
import ErrorCard from './ErrorCard';
import type { CommandStep, OS } from '../data/tutorialData';

interface StepCardProps {
  step: CommandStep;
  stepNumber: number;
  os: OS;
}

export default function StepCard({ step, stepNumber, os }: StepCardProps) {
  const getCommand = () => {
    if (step.commands.both !== undefined) return step.commands.both;
    return os === 'mac' ? step.commands.mac || '' : step.commands.windows || '';
  };

  const getOutput = () => {
    if (!step.expectedOutput) return undefined;
    if (step.expectedOutput.both !== undefined) return step.expectedOutput.both;
    return os === 'mac' ? step.expectedOutput.mac : step.expectedOutput.windows;
  };

  const command = getCommand();
  const output = getOutput();

  // If step has no relevant command for this OS, skip it
  const hasContentForOS =
    step.commands.both !== undefined ||
    (os === 'mac' && step.commands.mac !== undefined) ||
    (os === 'windows' && step.commands.windows !== undefined);

  if (!hasContentForOS) return null;

  return (
    <div className="relative pl-8 pb-8 last:pb-0">
      {/* Step line */}
      <div className="absolute left-0 top-0 bottom-0 flex flex-col items-center">
        <div className="w-7 h-7 rounded-full bg-gradient-to-br from-fuchsia-500 to-violet-600 flex items-center justify-center text-white text-xs font-bold shadow-lg shadow-violet-500/20 shrink-0 z-10">
          {stepNumber}
        </div>
        <div className="w-0.5 flex-1 bg-gradient-to-b from-violet-500/40 to-transparent mt-1" />
      </div>

      {/* Content */}
      <div className="ml-4">
        <h4 className="text-white font-semibold text-base mb-2">{step.title}</h4>

        {step.description && (
          <div className="text-zinc-400 text-sm leading-relaxed mb-3 whitespace-pre-wrap">
            {step.description}
          </div>
        )}

        {step.note && (
          <div className="bg-violet-950/30 border border-violet-700/30 rounded-lg px-4 py-3 mb-3">
            <p className="text-violet-300 text-sm leading-relaxed">{step.note}</p>
          </div>
        )}

        {command && (
          <TerminalBlock
            command={command}
            output={output}
            outputNote={step.outputNote}
            label={
              step.commands.both !== undefined
                ? undefined
                : os === 'mac'
                ? '🍎 Mac 终端'
                : '🪟 Windows 命令提示符'
            }
          />
        )}

        {!command && step.outputNote && (
          <div className="bg-zinc-800/50 rounded-lg px-4 py-3 my-3">
            {step.outputNote.split('\n').map((line, i) => (
              <p key={i} className="text-zinc-300 text-sm leading-relaxed py-0.5 whitespace-pre-wrap">
                {line}
              </p>
            ))}
          </div>
        )}

        {step.tip && (
          <div className="flex items-start gap-2 bg-amber-950/20 border border-amber-700/20 rounded-lg px-4 py-3 mt-3">
            <span className="text-amber-400 shrink-0 mt-0.5">💡</span>
            <div>
              <p className="text-amber-300 text-sm leading-relaxed font-medium mb-0.5">小贴士</p>
              <p className="text-amber-200/80 text-sm leading-relaxed font-mono whitespace-pre-wrap">{step.tip}</p>
            </div>
          </div>
        )}

        {step.commonErrors && step.commonErrors.length > 0 && (
          <ErrorCard errors={step.commonErrors} />
        )}
      </div>
    </div>
  );
}
