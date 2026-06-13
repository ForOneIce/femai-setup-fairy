import { useState } from 'react';

export default function TerminalPrimer() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="rounded-2xl border border-violet-500/20 bg-violet-950/10 overflow-hidden mb-6">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center gap-3 px-5 py-4 text-left hover:bg-violet-950/20 transition-colors"
      >
        <span className="text-xl">🎓</span>
        <div className="flex-1">
          <span className="text-violet-300 font-semibold text-sm">命令行新手必读：5 分钟消除终端恐惧</span>
          <p className="text-violet-400/60 text-xs mt-0.5">点开看看命令行到底是什么，输入输出长什么样 →</p>
        </div>
        <svg
          className={`w-4 h-4 text-violet-500 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
          fill="none" viewBox="0 0 24 24" stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {isOpen && (
        <div className="px-5 pb-5 border-t border-violet-800/20">
          <div className="space-y-5 mt-4">

            {/* What is terminal */}
            <div>
              <h4 className="text-white font-semibold text-sm mb-2 flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-violet-600 flex items-center justify-center text-xs">1</span>
                终端是什么？
              </h4>
              <p className="text-zinc-400 text-sm leading-relaxed">
                终端就是一个「对话框」，你输入命令，电脑执行，然后告诉你结果。
                就像你发微信告诉朋友"帮我查一下今天天气"，朋友回复"晴天 25°C"——终端也是这样工作的。
              </p>
            </div>

            {/* How to distinguish input from output */}
            <div>
              <h4 className="text-white font-semibold text-sm mb-2 flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-violet-600 flex items-center justify-center text-xs">2</span>
                怎么区分「我输入的」和「电脑回复的」？
              </h4>
              <div className="bg-zinc-900 rounded-xl overflow-hidden border border-zinc-700/50">
                <div className="flex gap-1.5 px-3 py-2 bg-zinc-800">
                  <div className="w-2.5 h-2.5 rounded-full bg-red-500/80"/>
                  <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/80"/>
                  <div className="w-2.5 h-2.5 rounded-full bg-green-500/80"/>
                </div>
                <div className="p-4 font-mono text-sm space-y-3">
                  <div className="flex items-start gap-2">
                    <span className="text-pink-400 shrink-0">$</span>
                    <span className="text-green-300">node --version</span>
                    <span className="text-zinc-600 text-xs self-center ml-2">← 这是你输入的命令，$ 符号是提示符，不用输入</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-zinc-600 shrink-0 w-3"> </span>
                    <span className="text-zinc-300">v20.11.0</span>
                    <span className="text-zinc-600 text-xs self-center ml-2">← 这是电脑回复的结果，读懂它就行</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-pink-400 shrink-0">$</span>
                    <span className="text-green-300">_</span>
                    <span className="text-zinc-600 text-xs self-center ml-2">← 光标在闪，等待你输入下一条命令</span>
                  </div>
                </div>
              </div>
              <p className="text-zinc-500 text-xs mt-2 leading-relaxed">
                👆 记住：<strong className="text-zinc-400">$ 开头的是你要输入的</strong>，$ 符号本身不需要输入！下面没有 $ 的就是电脑的回复。
              </p>
            </div>

            {/* What is enter / newline */}
            <div>
              <h4 className="text-white font-semibold text-sm mb-2 flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-violet-600 flex items-center justify-center text-xs">3</span>
                「换行」不是报错！
              </h4>
              <p className="text-zinc-400 text-sm leading-relaxed mb-2">
                这是很多新手踩的坑：命令行里的输出会有很多行，这不是报错！只有包含
                <code className="bg-zinc-800 text-rose-400 px-1.5 py-0.5 rounded text-xs mx-1">error</code>
                或
                <code className="bg-zinc-800 text-rose-400 px-1.5 py-0.5 rounded text-xs mx-1">Error</code>
                这些关键词才是错误。
              </p>
              <div className="bg-zinc-900 rounded-xl overflow-hidden border border-zinc-700/50">
                <div className="p-4 font-mono text-xs space-y-1">
                  <div className="text-zinc-300">npm install -g @anthropic-ai/claude-code</div>
                  <div className="text-zinc-500 mt-2">（正在安装，会有很多行输出...）</div>
                  <div className="text-amber-400">npm warn deprecated some-package@1.0.0</div>
                  <div className="text-amber-400">npm warn deprecated other-package@2.0.0</div>
                  <div className="text-zinc-500 flex items-center gap-2">
                    <span>↑ 黄色 warn 不是错误，可以忽略</span>
                    <span className="bg-amber-500/20 text-amber-400 px-1.5 py-0.5 rounded text-xs border border-amber-500/30">可忽略</span>
                  </div>
                  <div className="text-zinc-300 mt-2">added 1 package in 3s</div>
                  <div className="text-emerald-400 flex items-center gap-2">
                    <span>↑ 看到这行，说明安装成功！</span>
                    <span className="bg-emerald-500/20 text-emerald-400 px-1.5 py-0.5 rounded text-xs border border-emerald-500/30">✅ 成功</span>
                  </div>
                </div>
              </div>
            </div>

            {/* How to open terminal */}
            <div>
              <h4 className="text-white font-semibold text-sm mb-2 flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-violet-600 flex items-center justify-center text-xs">4</span>
                怎么打开终端？
              </h4>
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="bg-zinc-800/60 rounded-xl p-3 border border-zinc-700/30">
                  <p className="text-zinc-300 text-sm font-medium mb-2">🍎 Mac</p>
                  <ol className="text-zinc-400 text-xs space-y-1.5 leading-relaxed">
                    <li>1. 按 <kbd className="bg-zinc-700 px-1.5 py-0.5 rounded text-zinc-300">⌘ Command</kbd> + <kbd className="bg-zinc-700 px-1.5 py-0.5 rounded text-zinc-300">Space</kbd></li>
                    <li>2. 输入"终端"或"Terminal"</li>
                    <li>3. 按回车打开</li>
                  </ol>
                </div>
                <div className="bg-zinc-800/60 rounded-xl p-3 border border-zinc-700/30">
                  <p className="text-zinc-300 text-sm font-medium mb-2">🪟 Windows</p>
                  <ol className="text-zinc-400 text-xs space-y-1.5 leading-relaxed">
                    <li>1. 按 <kbd className="bg-zinc-700 px-1.5 py-0.5 rounded text-zinc-300">Win</kbd> + <kbd className="bg-zinc-700 px-1.5 py-0.5 rounded text-zinc-300">R</kbd></li>
                    <li>2. 输入 <code className="bg-zinc-700 text-green-300 px-1 rounded">cmd</code> 然后回车</li>
                    <li>3. 或者搜索"命令提示符"</li>
                  </ol>
                </div>
              </div>
            </div>

            {/* Calm down tips */}
            <div className="bg-gradient-to-r from-fuchsia-950/30 to-violet-950/30 rounded-xl p-4 border border-fuchsia-500/10">
              <p className="text-fuchsia-300 text-sm font-medium mb-1.5">🌸 新手友好提醒</p>
              <ul className="text-zinc-400 text-sm space-y-1.5 leading-relaxed">
                <li>• 遇到不认识的英文输出，先不要慌，仔细找找有没有 "error" 字样</li>
                <li>• 输入密码时屏幕没有任何显示是正常的，直接输入完按回车</li>
                <li>• 可以随时关掉终端重新打开，不会破坏任何东西</li>
                <li>• 截图发给助教，她们会帮你看！</li>
              </ul>
            </div>

          </div>
        </div>
      )}
    </div>
  );
}
