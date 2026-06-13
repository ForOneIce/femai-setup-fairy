import { useState } from 'react';

interface TerminalBlockProps {
  command: string;
  output?: string;
  outputNote?: string;
  label?: string;
  showCopy?: boolean;
}

export default function TerminalBlock({
  command,
  output,
  outputNote,
  label,
  showCopy = true,
}: TerminalBlockProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(command);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (!command) return null;

  return (
    <div className="rounded-xl overflow-hidden shadow-lg border border-zinc-700/50 my-4">
      {/* Terminal header */}
      <div className="flex items-center justify-between px-4 py-2.5 bg-zinc-800">
        <div className="flex items-center gap-2">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-red-500/80" />
            <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
            <div className="w-3 h-3 rounded-full bg-green-500/80" />
          </div>
          {label && (
            <span className="text-zinc-400 text-xs ml-2 font-medium">{label}</span>
          )}
          {!label && (
            <span className="text-zinc-500 text-xs ml-2">终端 / Terminal</span>
          )}
        </div>
        {showCopy && command && (
          <button
            onClick={handleCopy}
            className="flex items-center gap-1.5 text-xs text-zinc-400 hover:text-white transition-colors px-2 py-1 rounded-md hover:bg-zinc-700 active:scale-95"
          >
            {copied ? (
              <>
                <svg className="w-3.5 h-3.5 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span className="text-green-400">已复制！</span>
              </>
            ) : (
              <>
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
                <span>复制命令</span>
              </>
            )}
          </button>
        )}
      </div>

      {/* Command area */}
      <div className="bg-zinc-900 px-5 py-4">
        {command.split('\n').map((line, i) => (
          <div key={i} className="flex items-start gap-2 font-mono">
            <span className="text-pink-400 select-none mt-0.5 text-sm">$</span>
            <span className="text-green-300 text-sm leading-relaxed break-all">{line}</span>
          </div>
        ))}
      </div>

      {/* Output area */}
      {output && (
        <div className="bg-zinc-950 px-5 py-3 border-t border-zinc-800">
          <div className="text-zinc-500 text-xs mb-2 flex items-center gap-1.5">
            <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            预期输出效果：
          </div>
          <pre className="text-zinc-300 text-sm font-mono whitespace-pre-wrap leading-relaxed">{output}</pre>
        </div>
      )}

      {/* Output note */}
      {outputNote && (
        <div className="bg-zinc-900/50 px-5 py-3 border-t border-zinc-800">
          {outputNote.split('\n').map((line, i) => {
            const isSuccess = line.startsWith('✅');
            const isWarning = line.startsWith('⚠️');
            const isError = line.startsWith('❌');
            const isTime = line.startsWith('⏳');
            return (
              <p
                key={i}
                className={`text-sm leading-relaxed py-0.5 ${
                  isSuccess
                    ? 'text-emerald-400'
                    : isWarning
                    ? 'text-amber-400'
                    : isError
                    ? 'text-rose-400'
                    : isTime
                    ? 'text-blue-400'
                    : 'text-zinc-400'
                }`}
              >
                {line}
              </p>
            );
          })}
        </div>
      )}
    </div>
  );
}
