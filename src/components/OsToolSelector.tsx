import type { OS, Tool } from '../data/tutorialData';

interface OsToolSelectorProps {
  os: OS;
  tool: Tool;
  onOsChange: (os: OS) => void;
  onToolChange: (tool: Tool) => void;
}

export default function OsToolSelector({ os, tool, onOsChange, onToolChange }: OsToolSelectorProps) {
  return (
    <div className="flex flex-col sm:flex-row gap-4">
      {/* OS Selector */}
      <div className="flex-1">
        <p className="text-zinc-500 text-xs font-medium mb-2 uppercase tracking-wider">我的电脑系统</p>
        <div className="flex rounded-xl bg-zinc-800/80 p-1 border border-zinc-700/50">
          <button
            onClick={() => onOsChange('mac')}
            className={`flex-1 flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg text-sm font-medium transition-all duration-200 ${
              os === 'mac'
                ? 'bg-white/10 text-white shadow-sm shadow-black/20'
                : 'text-zinc-500 hover:text-zinc-300'
            }`}
          >
            <span className="text-lg">🍎</span>
            <span>Mac</span>
          </button>
          <button
            onClick={() => onOsChange('windows')}
            className={`flex-1 flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg text-sm font-medium transition-all duration-200 ${
              os === 'windows'
                ? 'bg-white/10 text-white shadow-sm shadow-black/20'
                : 'text-zinc-500 hover:text-zinc-300'
            }`}
          >
            <span className="text-lg">🪟</span>
            <span>Windows</span>
          </button>
        </div>
      </div>

      {/* Tool Selector */}
      <div className="flex-1">
        <p className="text-zinc-500 text-xs font-medium mb-2 uppercase tracking-wider">我想安装的工具</p>
        <div className="flex rounded-xl bg-zinc-800/80 p-1 border border-zinc-700/50">
          <button
            onClick={() => onToolChange('claude')}
            className={`flex-1 flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg text-sm font-medium transition-all duration-200 ${
              tool === 'claude'
                ? 'bg-gradient-to-r from-fuchsia-600/40 to-violet-600/40 text-white shadow-sm'
                : 'text-zinc-500 hover:text-zinc-300'
            }`}
          >
            <span className="text-lg">🤖</span>
            <span>Claude Code</span>
          </button>
          <button
            onClick={() => onToolChange('codex')}
            className={`flex-1 flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg text-sm font-medium transition-all duration-200 ${
              tool === 'codex'
                ? 'bg-gradient-to-r from-emerald-600/40 to-teal-600/40 text-white shadow-sm'
                : 'text-zinc-500 hover:text-zinc-300'
            }`}
          >
            <span className="text-lg">✨</span>
            <span>Codex CLI</span>
          </button>
        </div>
      </div>
    </div>
  );
}
