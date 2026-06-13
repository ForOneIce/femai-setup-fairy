interface ProgressBarProps {
  total: number;
  completed: number;
  toolName: string;
}

export default function ProgressBar({ total, completed, toolName }: ProgressBarProps) {
  const pct = total === 0 ? 0 : Math.round((completed / total) * 100);

  return (
    <div className="bg-zinc-900/60 backdrop-blur rounded-2xl border border-zinc-700/50 px-5 py-4 mb-6 shadow-lg">
      <div className="flex items-center justify-between mb-2">
        <span className="text-zinc-400 text-sm font-medium">安装进度</span>
        <span className={`text-sm font-bold ${pct === 100 ? 'text-emerald-400' : 'text-zinc-300'}`}>
          {pct === 100 ? '🎉 全部完成！' : `${completed} / ${total} 步`}
        </span>
      </div>
      <div className="w-full h-2.5 bg-zinc-800 rounded-full overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-500 ease-out bg-gradient-to-r from-fuchsia-500 to-violet-500"
          style={{ width: `${pct}%` }}
        />
      </div>
      {pct > 0 && pct < 100 && (
        <p className="text-zinc-600 text-xs mt-2">
          继续加油！安装 {toolName} 还有 {total - completed} 步 ✨
        </p>
      )}
      {pct === 0 && (
        <p className="text-zinc-600 text-xs mt-2">
          从第一步开始，按照步骤来，一步一步走 🚶‍♀️
        </p>
      )}
    </div>
  );
}
