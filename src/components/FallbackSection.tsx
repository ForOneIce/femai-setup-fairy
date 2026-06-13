export default function FallbackSection() {
  return (
    <div className="mt-8 rounded-2xl border border-fuchsia-500/20 bg-gradient-to-br from-fuchsia-950/30 to-violet-950/30 overflow-hidden">
      {/* Header */}
      <div className="px-6 py-5 border-b border-fuchsia-500/10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-fuchsia-500/20 flex items-center justify-center text-xl">
            🌸
          </div>
          <div>
            <h3 className="text-white font-semibold text-base">安装遇到困难了？没关系！</h3>
            <p className="text-fuchsia-300/70 text-sm mt-0.5">这里有网页端的备用方案，随时可以开始</p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="px-6 py-5">
        <p className="text-zinc-300 text-sm leading-relaxed mb-5">
          编程工具的安装对新手来说确实有些挑战，遇到问题完全正常！
          <strong className="text-white">不要因为安装没成功就放弃学习 AI 工具</strong>，
          以下网页端工具无需安装，打开浏览器就能用 ✨
        </p>

        <div className="grid gap-3 sm:grid-cols-2">
          <a
            href="https://claude.ai"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-start gap-3 p-4 bg-zinc-800/60 hover:bg-zinc-800 border border-zinc-700/50 hover:border-fuchsia-500/40 rounded-xl transition-all duration-200"
          >
            <div className="w-9 h-9 rounded-lg bg-orange-500/20 flex items-center justify-center text-lg shrink-0">
              🟠
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-white font-medium text-sm">Claude.ai</span>
                <svg className="w-3.5 h-3.5 text-zinc-500 group-hover:text-fuchsia-400 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </div>
              <p className="text-zinc-400 text-xs mt-0.5 leading-relaxed">
                Claude 官方网页版，注册即用，功能完整，体验最接近 Claude Code
              </p>
            </div>
          </a>

          <a
            href="https://chatgpt.com"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-start gap-3 p-4 bg-zinc-800/60 hover:bg-zinc-800 border border-zinc-700/50 hover:border-fuchsia-500/40 rounded-xl transition-all duration-200"
          >
            <div className="w-9 h-9 rounded-lg bg-green-500/20 flex items-center justify-center text-lg shrink-0">
              🟢
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-white font-medium text-sm">ChatGPT</span>
                <svg className="w-3.5 h-3.5 text-zinc-500 group-hover:text-fuchsia-400 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </div>
              <p className="text-zinc-400 text-xs mt-0.5 leading-relaxed">
                OpenAI 官方网页版，可以体验 Codex/GPT-4o 的编程能力
              </p>
            </div>
          </a>

          <a
            href="https://cursor.sh"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-start gap-3 p-4 bg-zinc-800/60 hover:bg-zinc-800 border border-zinc-700/50 hover:border-fuchsia-500/40 rounded-xl transition-all duration-200"
          >
            <div className="w-9 h-9 rounded-lg bg-blue-500/20 flex items-center justify-center text-lg shrink-0">
              🔵
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-white font-medium text-sm">Cursor IDE</span>
                <svg className="w-3.5 h-3.5 text-zinc-500 group-hover:text-fuchsia-400 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </div>
              <p className="text-zinc-400 text-xs mt-0.5 leading-relaxed">
                AI 编辑器，安装简单，有免费额度，适合新手快速上手 AI 编程
              </p>
            </div>
          </a>

          <a
            href="https://github.com/features/copilot"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-start gap-3 p-4 bg-zinc-800/60 hover:bg-zinc-800 border border-zinc-700/50 hover:border-fuchsia-500/40 rounded-xl transition-all duration-200"
          >
            <div className="w-9 h-9 rounded-lg bg-purple-500/20 flex items-center justify-center text-lg shrink-0">
              🐙
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-white font-medium text-sm">GitHub Copilot</span>
                <svg className="w-3.5 h-3.5 text-zinc-500 group-hover:text-fuchsia-400 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </div>
              <p className="text-zinc-400 text-xs mt-0.5 leading-relaxed">
                学生免费，集成在 VS Code 中，边写代码边获得 AI 建议
              </p>
            </div>
          </a>
        </div>

        {/* Encouragement */}
        <div className="mt-5 flex items-start gap-3 bg-zinc-800/40 rounded-xl px-4 py-3.5">
          <span className="text-xl shrink-0">💜</span>
          <div>
            <p className="text-zinc-300 text-sm leading-relaxed">
              <strong className="text-fuchsia-300">Token 的消耗不用太担心</strong>——Femai 共学营会帮你搞定这部分！
              你唯一需要做的，就是享受和 AI 一起探索的过程。遇到任何问题，
              群里的助教和小伙伴们都在，随时可以求助 🌟
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
