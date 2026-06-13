import { useState, useEffect } from 'react';
import type { OS, Tool } from './data/tutorialData';
import { claudeSections, codexSections } from './data/tutorialData';
import OsToolSelector from './components/OsToolSelector';
import SectionCard from './components/SectionCard';
import TerminalPrimer from './components/TerminalPrimer';
import FallbackSection from './components/FallbackSection';
import ProgressBar from './components/ProgressBar';

export default function App() {
  const [os, setOs] = useState<OS>('mac');
  const [tool, setTool] = useState<Tool>('claude');
  const [completedSections, setCompletedSections] = useState<Set<string>>(new Set());

  const sections = tool === 'claude' ? claudeSections : codexSections;
  const toolLabel = tool === 'claude' ? 'Claude Code' : 'Codex CLI';

  // Reset progress when tool changes
  useEffect(() => {
    setCompletedSections(new Set());
  }, [tool]);

  const handleSectionComplete = (sectionId: string, done: boolean) => {
    setCompletedSections((prev) => {
      const next = new Set(prev);
      if (done) next.add(sectionId);
      else next.delete(sectionId);
      return next;
    });
  };

  const allDone = completedSections.size === sections.length;

  return (
    <div className="min-h-screen bg-zinc-950 text-white">
      {/* Ambient background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-60 -right-60 w-[500px] h-[500px] bg-fuchsia-600/5 rounded-full blur-3xl" />
        <div className="absolute -bottom-60 -left-60 w-[500px] h-[500px] bg-violet-600/5 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-indigo-600/3 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-3xl mx-auto px-4 sm:px-6 py-10 pb-20">

        {/* ======= HERO ======= */}
        <header className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-fuchsia-500/10 border border-fuchsia-500/20 rounded-full px-4 py-1.5 mb-6">
            <span className="text-sm">🌸</span>
            <span className="text-fuchsia-300 text-sm font-medium tracking-wide">Femai 全女 AI 共学营</span>
          </div>

          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-4 leading-tight">
            <span className="bg-gradient-to-r from-fuchsia-400 via-violet-400 to-indigo-400 bg-clip-text text-transparent">
              AI 编程工具
            </span>
            <br />
            <span className="text-white">安装指南</span>
          </h1>

          <p className="text-zinc-400 text-base sm:text-lg leading-relaxed max-w-xl mx-auto">
            专为命令行新手设计 · 每步都有预期输出展示
            <br className="hidden sm:block" />
            遇到报错不用慌，这里都有解决方法 💜
          </p>

          {/* Feature badges */}
          <div className="flex flex-wrap items-center justify-center gap-3 mt-8">
            {[
              { icon: '🛡️', label: '报错不用慌', color: 'bg-rose-500/10 border-rose-500/20 text-rose-300' },
              { icon: '👀', label: '看得见效果', color: 'bg-blue-500/10 border-blue-500/20 text-blue-300' },
              { icon: '🆓', label: 'Token 已安排', color: 'bg-emerald-500/10 border-emerald-500/20 text-emerald-300' },
              { icon: '🌏', label: '中文界面', color: 'bg-amber-500/10 border-amber-500/20 text-amber-300' },
            ].map((item) => (
              <div
                key={item.label}
                className={`flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full border font-medium ${item.color}`}
              >
                <span>{item.icon}</span>
                <span>{item.label}</span>
              </div>
            ))}
          </div>
        </header>

        {/* ======= SYSTEM & TOOL SELECTOR ======= */}
        <div className="bg-zinc-900/70 backdrop-blur rounded-2xl border border-zinc-700/50 p-5 mb-6 shadow-xl shadow-black/20">
          <OsToolSelector os={os} tool={tool} onOsChange={setOs} onToolChange={setTool} />

          {/* Confirmation bar */}
          <div className="mt-4 flex items-center gap-3 bg-zinc-800/60 rounded-xl px-4 py-2.5">
            <div className="flex items-center gap-1.5 text-sm">
              <span>{os === 'mac' ? '🍎' : '🪟'}</span>
              <span className="text-zinc-400">当前教程：</span>
              <span className="text-white font-medium">{os === 'mac' ? 'Mac' : 'Windows 64位'}</span>
              <span className="text-zinc-600 mx-1">×</span>
              <span className={`font-semibold ${tool === 'claude' ? 'text-fuchsia-400' : 'text-emerald-400'}`}>
                {toolLabel}
              </span>
            </div>
          </div>
        </div>

        {/* ======= TOKEN NOTICE ======= */}
        <div className="bg-gradient-to-br from-amber-950/40 to-orange-950/20 border border-amber-700/20 rounded-2xl px-5 py-4 mb-6">
          <div className="flex items-start gap-3">
            <div className="w-9 h-9 rounded-xl bg-amber-500/20 flex items-center justify-center text-xl shrink-0">📬</div>
            <div>
              <p className="text-amber-300 font-semibold text-sm mb-1">关于 Token · 完全不用焦虑</p>
              <p className="text-amber-200/70 text-sm leading-relaxed">
                Femai 共学营会通过<strong className="text-amber-300">邮件</strong>给你发放专属的三方 API Key。
                安装完工具后，按照教程里的第四步配置进去即可。
                <strong className="text-amber-300"> Token 消耗完全不用操心</strong>，
                专注好好享受和 AI 互助的过程吧 🌻
              </p>
            </div>
          </div>
        </div>

        {/* ======= PROGRESS BAR ======= */}
        <ProgressBar
          total={sections.length}
          completed={completedSections.size}
          toolName={toolLabel}
        />

        {/* ======= TERMINAL PRIMER ======= */}
        <TerminalPrimer />

        {/* ======= TOOL INTRO ======= */}
        <div className={`rounded-2xl border p-5 mb-6 transition-all ${
          tool === 'claude'
            ? 'border-fuchsia-500/20 bg-gradient-to-br from-fuchsia-950/20 to-violet-950/10'
            : 'border-emerald-500/20 bg-gradient-to-br from-emerald-950/20 to-teal-950/10'
        }`}>
          <div className="flex items-start gap-3">
            <div className={`w-11 h-11 rounded-xl flex items-center justify-center text-2xl shrink-0 ${
              tool === 'claude' ? 'bg-fuchsia-500/20' : 'bg-emerald-500/20'
            }`}>
              {tool === 'claude' ? '🤖' : '✨'}
            </div>
            <div>
              <h2 className="text-white font-bold text-base">{toolLabel}</h2>
              <p className={`text-xs mb-2 ${tool === 'claude' ? 'text-fuchsia-400/70' : 'text-emerald-400/70'}`}>
                {tool === 'claude' ? 'Anthropic 出品 · 命令行 AI 助手' : 'OpenAI 出品 · 代码生成工具'}
              </p>
              <p className="text-zinc-400 text-sm leading-relaxed">
                {tool === 'claude'
                  ? 'Claude Code 是 Anthropic（Claude 的开发公司）推出的命令行 AI 工具。你可以直接用中文让 Claude 帮你写代码、分析文件、执行任务，就像有个 24 小时在线的编程助手陪在身边。'
                  : 'Codex CLI 是 OpenAI 推出的命令行代码生成工具，基于强大的 GPT 模型。只需用自然语言描述你想实现的功能，Codex 就会自动生成可运行的代码。特别适合快速实现各种编程想法。'}
              </p>
            </div>
          </div>
        </div>

        {/* ======= TUTORIAL STEPS ======= */}
        <div className="space-y-4 mb-6">
          {sections.map((section, index) => (
            <SectionCard
              key={`${tool}-${section.id}`}
              section={section}
              sectionIndex={index}
              os={os}
              defaultOpen={index === 0}
              onComplete={handleSectionComplete}
              isCompleted={completedSections.has(section.id)}
            />
          ))}
        </div>

        {/* ======= COMPLETION CELEBRATION ======= */}
        {allDone && (
          <div className="rounded-2xl border border-fuchsia-500/30 bg-gradient-to-br from-fuchsia-950/40 to-violet-950/30 px-6 py-6 mb-6 text-center">
            <div className="text-4xl mb-3">🎊</div>
            <h3 className="text-white font-bold text-xl mb-2">全部完成！太棒了！</h3>
            <p className="text-zinc-400 text-sm leading-relaxed mb-4">
              你已经成功在自己的电脑上安装并配置好了 <strong className="text-fuchsia-300">{toolLabel}</strong>！
              <br />
              现在来试试和 AI 的第一次对话吧 ✨
            </p>
            <div className="flex flex-wrap justify-center gap-2">
              {['帮我写一个 Hello World', '解释一下 Python 变量', '给我推荐一个简单的项目来练习', '帮我分析这段代码'].map((p) => (
                <span key={p} className="bg-fuchsia-900/40 border border-fuchsia-700/30 text-fuchsia-300 text-xs px-3 py-1.5 rounded-full">
                  "{p}"
                </span>
              ))}
            </div>
          </div>
        )}

        {/* ======= NORMAL SUCCESS SECTION ======= */}
        {!allDone && (
          <div className="rounded-2xl border border-emerald-500/15 bg-emerald-950/10 px-5 py-4 mb-6">
            <div className="flex items-start gap-3">
              <span className="text-xl shrink-0">💡</span>
              <div>
                <h3 className="text-emerald-300 font-semibold text-sm mb-1">安装成功后可以试试这些</h3>
                <div className="flex flex-wrap gap-2 mt-2">
                  {['帮我分析这段代码', '写一个网页计算器', '解释这个报错信息', '把这个功能写成 Python'].map((prompt) => (
                    <span key={prompt} className="bg-emerald-900/30 border border-emerald-700/20 text-emerald-400 text-xs px-2.5 py-1 rounded-full">
                      "{prompt}"
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ======= FALLBACK / ALTERNATIVE OPTIONS ======= */}
        <FallbackSection />

        {/* ======= FAQ ======= */}
        <div className="mt-8 rounded-2xl border border-zinc-700/40 bg-zinc-900/30 overflow-hidden">
          <div className="px-5 py-4 border-b border-zinc-800">
            <h3 className="text-white font-semibold text-base flex items-center gap-2">
              <span>❓</span> 常见问题 FAQ
            </h3>
          </div>
          <div className="divide-y divide-zinc-800/60">
            {[
              {
                q: '我的电脑是 Windows 32位，可以安装吗？',
                a: '抱歉，Claude Code 和 Codex CLI 需要 64 位操作系统。如果你的电脑是 32 位，建议使用网页端工具（见下方备用方案）。',
              },
              {
                q: '输入密码时终端什么都不显示，是坏了吗？',
                a: '完全正常！这是命令行的安全设计——密码输入时不显示任何字符（包括星号*也不显示）。你只需要正常输入密码然后按回车就可以了。',
              },
              {
                q: '安装过程中有很多英文，看不懂怎么办？',
                a: '安装时大量英文输出是正常的，你不需要读懂每一行。只需要等待它完成，然后看看最后几行有没有包含"error"或"failed"字样。有的话截图发给助教，没有的话通常就是成功了！',
              },
              {
                q: '我的 Token 用完了怎么办？',
                a: 'Femai 共学营有Token渠道，不用担心！如果学习过程中出现token焦虑可以优先使用免费ai工具解决低难度问题',
              },
              {
                q: '装好之后怎么每次启动 Claude Code？',
                a: '打开终端，进入你的项目文件夹（cd 你的文件夹路径），然后输入 claude 就可以启动。记得先设置好环境变量哦！如果想永久设置 Token，参考教程第四步里的"永久配置"方法。',
              },
              {
                q: '我完全搞不定，可以只用网页版吗？',
                a: '当然可以！命令行工具只是一种使用方式，网页端的 Claude.ai 功能同样强大。学习 AI 工具的核心是学会和 AI 对话、提需求，不一定非要用命令行。不要因为安装困难而放弃！',
              },
            ].map((faq, i) => (
              <FaqItem key={i} q={faq.q} a={faq.a} />
            ))}
          </div>
        </div>

        {/* ======= FOOTER ======= */}
        <footer className="mt-10 text-center">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="text-lg">🌸</span>
            <span className="text-zinc-600 text-sm font-medium">Femai 全女 AI 共学营</span>
          </div>
          <p className="text-zinc-700 text-xs leading-relaxed">
            遇到任何问题，欢迎在社群里求助 · 我们都是互相帮助的小伙伴
          </p>
          <div className="mt-4 flex items-center justify-center gap-4">
            <div className="h-px flex-1 max-w-20 bg-zinc-800" />
            <span className="text-zinc-700 text-xs">学习要快乐，焦虑要减少 💜</span>
            <div className="h-px flex-1 max-w-20 bg-zinc-800" />
          </div>
        </footer>

      </div>
    </div>
  );
}

function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div>
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center gap-3 px-5 py-4 text-left hover:bg-zinc-800/30 transition-colors"
      >
        <span className="text-fuchsia-500 text-lg shrink-0">Q</span>
        <span className="text-zinc-300 text-sm font-medium flex-1">{q}</span>
        <svg
          className={`w-4 h-4 text-zinc-600 shrink-0 transition-transform ${open ? 'rotate-180' : ''}`}
          fill="none" viewBox="0 0 24 24" stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      {open && (
        <div className="px-5 pb-4 flex gap-3">
          <span className="text-emerald-500 text-lg shrink-0">A</span>
          <p className="text-zinc-400 text-sm leading-relaxed">{a}</p>
        </div>
      )}
    </div>
  );
}
