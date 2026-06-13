import { useState } from 'react';

interface ErrorItem {
  error: string;
  solution: string;
  tag?: string;
}

interface ErrorCardProps {
  errors: ErrorItem[];
}

const tagColors: Record<string, string> = {
  '权限问题': 'bg-red-500/20 text-red-300 border-red-500/30',
  '网络问题': 'bg-orange-500/20 text-orange-300 border-orange-500/30',
  '网络超时': 'bg-orange-500/20 text-orange-300 border-orange-500/30',
  '重启终端': 'bg-blue-500/20 text-blue-300 border-blue-500/30',
  '重启生效': 'bg-blue-500/20 text-blue-300 border-blue-500/30',
  '可忽略': 'bg-green-500/20 text-green-300 border-green-500/30',
  '需安装': 'bg-purple-500/20 text-purple-300 border-purple-500/30',
  'Token 未设置': 'bg-yellow-500/20 text-yellow-300 border-yellow-500/30',
  'Token 无效': 'bg-yellow-500/20 text-yellow-300 border-yellow-500/30',
  'Token 问题': 'bg-yellow-500/20 text-yellow-300 border-yellow-500/30',
  '未设置Key': 'bg-yellow-500/20 text-yellow-300 border-yellow-500/30',
  '语法错误': 'bg-red-500/20 text-red-300 border-red-500/30',
  '用错终端': 'bg-purple-500/20 text-purple-300 border-purple-500/30',
  '未安装Node': 'bg-purple-500/20 text-purple-300 border-purple-500/30',
};

export default function ErrorCard({ errors }: ErrorCardProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="mt-4">
      <div className="flex items-center gap-2 mb-2">
        <span className="text-sm font-medium text-zinc-400">遇到报错了？别慌，点开看看：</span>
      </div>
      <div className="space-y-2">
        {errors.map((item, i) => (
          <div
            key={i}
            className="rounded-lg border border-rose-900/40 bg-rose-950/20 overflow-hidden"
          >
            <button
              onClick={() => setOpenIndex(openIndex === i ? null : i)}
              className="w-full flex items-center justify-between px-4 py-3 text-left hover:bg-rose-950/30 transition-colors"
            >
              <div className="flex items-center gap-3 flex-1 min-w-0">
                <span className="text-rose-400 shrink-0">⚠️</span>
                <div className="flex items-center gap-2 flex-wrap">
                  {item.tag && (
                    <span
                      className={`text-xs px-2 py-0.5 rounded-full border font-medium shrink-0 ${
                        tagColors[item.tag] || 'bg-zinc-700/50 text-zinc-300 border-zinc-600'
                      }`}
                    >
                      {item.tag}
                    </span>
                  )}
                  <code className="text-rose-300 text-xs font-mono truncate">
                    {item.error.split('\n')[0]}
                  </code>
                </div>
              </div>
              <svg
                className={`w-4 h-4 text-zinc-500 shrink-0 ml-2 transition-transform ${
                  openIndex === i ? 'rotate-180' : ''
                }`}
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            {openIndex === i && (
              <div className="px-4 pb-4 border-t border-rose-900/30">
                <div className="mt-3">
                  <p className="text-xs text-zinc-500 mb-1.5">错误信息：</p>
                  <pre className="text-rose-300 text-xs font-mono bg-zinc-900/80 rounded-lg p-3 whitespace-pre-wrap leading-relaxed">
                    {item.error}
                  </pre>
                </div>
                <div className="mt-3">
                  <p className="text-xs text-zinc-500 mb-1.5">💡 解决方法：</p>
                  <div className="bg-emerald-950/30 border border-emerald-900/30 rounded-lg p-3">
                    <p className="text-emerald-300 text-sm leading-relaxed whitespace-pre-wrap">
                      {item.solution}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
