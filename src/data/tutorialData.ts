export type OS = 'mac' | 'windows';
export type Tool = 'claude' | 'codex';

export interface CommandStep {
  id: string;
  title: string;
  description: string;
  note?: string;
  commands: {
    mac?: string;
    windows?: string;
    both?: string;
  };
  expectedOutput?: {
    mac?: string;
    windows?: string;
    both?: string;
  };
  outputNote?: string;
  commonErrors?: {
    error: string;
    solution: string;
    tag?: string;
  }[];
  tip?: string;
  isOptional?: boolean;
}

export interface TutorialSection {
  id: string;
  icon: string;
  title: string;
  subtitle: string;
  steps: CommandStep[];
}

// ===================== CLAUDE CODE =====================
export const claudeSections: TutorialSection[] = [
  {
    id: 'check-env',
    icon: '🔍',
    title: '第一步：检查你的电脑环境',
    subtitle: '先来看看你的电脑是否已经准备好了基础工具',
    steps: [
      {
        id: 'check-node',
        title: '检查 Node.js 是否已安装',
        description:
          'Claude Code 需要 Node.js 运行环境。我们先来检查一下你的电脑有没有它。打开终端（Mac）或命令提示符（Windows），输入下面的命令，然后按回车键 ↵',
        note: '💡 什么是终端/命令提示符？Mac 上叫「终端」(Terminal)，在 Spotlight 搜索里输入"终端"就能找到。Windows 上叫「命令提示符」或「PowerShell」，按 Win+R 输入 cmd 回车即可打开。',
        commands: {
          both: 'node --version',
        },
        expectedOutput: {
          both: 'v20.11.0',
        },
        outputNote:
          '✅ 如果你看到类似 v18.x.x 或 v20.x.x 这样的版本号，说明 Node.js 已安装，可以跳到下一步！\n❌ 如果看到"未找到命令"或"不是内部或外部命令"，说明需要安装 Node.js，请看下面的安装步骤。',
        commonErrors: [
          {
            error: "command not found: node\n或\n'node' 不是内部或外部命令",
            solution:
              '需要安装 Node.js。请访问 https://nodejs.org 下载「LTS 长期支持版」，安装完成后重新打开终端再试一次。',
            tag: '需安装',
          },
        ],
      },
      {
        id: 'check-npm',
        title: '检查 npm 是否可用',
        description: '安装好 Node.js 之后，npm（包管理工具）也会自动安装。我们来确认一下：',
        commands: {
          both: 'npm --version',
        },
        expectedOutput: {
          both: '10.2.4',
        },
        outputNote: '✅ 看到一串数字版本号就说明 npm 没问题！',
        commonErrors: [
          {
            error: "command not found: npm",
            solution: '重新安装 Node.js，确保安装完成后重启终端。',
            tag: '重启终端',
          },
        ],
      },
    ],
  },
  {
    id: 'install-node',
    icon: '📦',
    title: '第二步：安装 Node.js（如果还没有的话）',
    subtitle: '按照你的系统选择对应的安装方式',
    steps: [
      {
        id: 'install-node-mac',
        title: 'Mac 用户：用 Homebrew 安装（推荐）',
        description:
          'Homebrew 是 Mac 上最流行的包管理工具，可以用它来安装 Node.js。如果你还没有 Homebrew，先安装它：',
        commands: {
          mac: '/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"',
        },
        expectedOutput: {
          mac: '==> Downloading and installing Homebrew...\n==> Installation successful!\n==> Homebrew has enabled anonymous aggregate formulae and cask analytics.',
        },
        outputNote:
          '⏳ 这个步骤可能需要几分钟，耐心等待，期间可能会提示你输入电脑密码（输入时屏幕不会显示字符，这是正常的！直接输入然后回车）。',
        commonErrors: [
          {
            error: 'curl: (7) Failed to connect',
            solution: '网络问题，请检查网络连接，或者使用手机热点重试。',
            tag: '网络问题',
          },
        ],
        tip: '安装 Homebrew 之后，再运行：brew install node',
      },
      {
        id: 'install-node-windows',
        title: 'Windows 用户：直接下载安装包',
        description:
          '访问 https://nodejs.org，点击绿色的「LTS」按钮下载安装包，然后双击安装，一路点「Next」即可。安装完成后，关闭并重新打开命令提示符，再运行 node --version 验证。',
        commands: {
          windows: 'node --version',
        },
        expectedOutput: {
          windows: 'v20.11.0',
        },
        outputNote: '✅ 安装成功后应该能看到版本号。',
        commonErrors: [
          {
            error: '安装后还是提示"不是内部或外部命令"',
            solution:
              '需要重启命令提示符（关掉重新打开），或者重启电脑。如果还不行，检查安装时是否勾选了"Add to PATH"选项。',
            tag: '重启生效',
          },
        ],
      },
    ],
  },
  {
    id: 'install-claude',
    icon: '🤖',
    title: '第三步：安装 Claude Code',
    subtitle: '正式安装 Claude Code！这一步只需要一条命令',
    steps: [
      {
        id: 'npm-install-claude',
        title: '用 npm 全局安装 Claude Code',
        description:
          '在终端中输入下面这条命令。"-g" 表示全局安装，这样你在任何文件夹都可以使用 claude 命令。',
        commands: {
          both: 'npm install -g @anthropic-ai/claude-code',
        },
        expectedOutput: {
          both: 'added 1 package in 3s\n\n1 package, 0 vulnerabilities',
        },
        outputNote:
          '⏳ 安装过程中会有很多滚动的文字，这是正常的！等待出现类似上面的"added X package"提示就说明成功了。\n\n⚠️ 注意：安装过程中你可能会看到一些黄色的"warn"警告，这些通常是正常的，不需要担心！只有红色的"error"才需要处理。',
        commonErrors: [
          {
            error: 'EACCES: permission denied',
            solution:
              'Mac 用户：在命令前加 sudo，即 sudo npm install -g @anthropic-ai/claude-code，然后输入电脑密码。\nWindows 用户：右键点击命令提示符，选择"以管理员身份运行"，然后重新输入命令。',
            tag: '权限问题',
          },
          {
            error: 'npm ERR! network\n或 ETIMEDOUT',
            solution: '网络超时，请检查网络连接后重试，或切换到更稳定的网络环境。',
            tag: '网络超时',
          },
          {
            error: "npm WARN deprecated",
            solution: '这是"过时"警告，不是错误，可以忽略，继续等待安装完成即可。',
            tag: '可忽略',
          },
        ],
      },
      {
        id: 'verify-claude',
        title: '验证安装成功',
        description: '安装完成后，输入以下命令确认 Claude Code 安装成功：',
        commands: {
          both: 'claude --version',
        },
        expectedOutput: {
          both: '1.x.x (claude-code)',
        },
        outputNote: '✅ 看到版本号就说明 Claude Code 安装成功啦！🎉',
        commonErrors: [
          {
            error: "command not found: claude",
            solution:
              '尝试关闭终端重新打开，再运行此命令。如果还是不行，可能是 PATH 环境变量没有更新，重启电脑后再试。',
            tag: '重启终端',
          },
        ],
      },
    ],
  },
  {
    id: 'config-api',
    icon: '🔑',
    title: '第四步：配置 Femai 共学营 API Token',
    subtitle: '把我们发给你的 Token 配置好，就可以开始使用啦！',
    steps: [
      {
        id: 'get-token',
        title: '领取你的专属 Token',
        description:
          '查收 Femai 共学营发给你的邮件，里面有你的专属 API Token 和接入地址。邮件中会包含：\n• API Key（类似 sk-femai-xxxx 的字符串）\n• Base URL（类似 https://api.femai.ai/v1 的地址）\n\n如果还没有收到邮件，请检查垃圾箱，或者联系助教获取。',
        commands: {
          both: '',
        },
        tip: '💌 Token 就像你的专属通行证，请妥善保管，不要分享给他人哦！',
      },
      {
        id: 'set-env-mac',
        title: 'Mac 用户：设置环境变量',
        description:
          '将下面的命令中的 YOUR_TOKEN 替换成你实际的 Token，YOUR_BASE_URL 替换成邮件中的接入地址：',
        commands: {
          mac: 'export ANTHROPIC_API_KEY="YOUR_TOKEN"\nexport ANTHROPIC_BASE_URL="YOUR_BASE_URL"',
        },
        expectedOutput: {
          mac: '（没有任何输出表示设置成功！）',
        },
        outputNote:
          '✅ 这个命令没有输出是正常的，"没有消息就是好消息"！\n\n⚠️ 注意：这种方式设置的环境变量只在当前终端会话有效，关闭终端后会失效。如果想永久生效，请看下面的永久配置方法。',
        tip: '永久配置（可选）：运行 echo \'export ANTHROPIC_API_KEY="YOUR_TOKEN"\' >> ~/.zshrc && source ~/.zshrc',
        commonErrors: [
          {
            error: 'export: not valid in this context',
            solution: '你可能在使用 Windows 的命令提示符，Mac 用户请使用"终端"应用。',
            tag: '用错终端',
          },
        ],
      },
      {
        id: 'set-env-windows',
        title: 'Windows 用户：设置环境变量',
        description:
          '在命令提示符中输入（将 YOUR_TOKEN 和 YOUR_BASE_URL 替换为实际值）：',
        commands: {
          windows: 'set ANTHROPIC_API_KEY=YOUR_TOKEN\nset ANTHROPIC_BASE_URL=YOUR_BASE_URL',
        },
        expectedOutput: {
          windows: '（没有任何输出表示设置成功！）',
        },
        outputNote:
          '✅ 同样，没有输出就是成功！\n\n⚠️ 注意：Windows 的 set 命令也是临时的。永久设置方法：右键"此电脑"→"属性"→"高级系统设置"→"环境变量"，在用户变量中添加。',
        commonErrors: [
          {
            error: "The syntax of the command is incorrect",
            solution: '检查是否有多余的空格，等号两边不要有空格，直接是 set KEY=VALUE 格式。',
            tag: '语法错误',
          },
        ],
      },
    ],
  },
  {
    id: 'first-run',
    icon: '🚀',
    title: '第五步：启动 Claude Code！',
    subtitle: '一切准备就绪，让我们开始吧！',
    steps: [
      {
        id: 'create-project',
        title: '创建一个练习文件夹',
        description: '先创建一个专门用来学习的文件夹：',
        commands: {
          mac: 'mkdir ~/femai-practice && cd ~/femai-practice',
          windows: 'mkdir %USERPROFILE%\\femai-practice && cd %USERPROFILE%\\femai-practice',
        },
        expectedOutput: {
          both: '（没有输出，表示文件夹创建成功并进入了该文件夹）',
        },
        outputNote: '✅ 命令执行后，你的终端提示符会显示你现在所在的文件夹路径。',
      },
      {
        id: 'run-claude',
        title: '启动 Claude Code',
        description: '在你的项目文件夹中运行：',
        commands: {
          both: 'claude',
        },
        expectedOutput: {
          both: '╔═══════════════════════════════════╗\n║     Claude Code v1.x.x            ║\n║  Your AI coding assistant         ║\n╚═══════════════════════════════════╝\n\n> ',
        },
        outputNote:
          '✅ 看到欢迎界面和 ">" 提示符，就说明 Claude Code 成功运行了！\n\n现在你可以直接用中文和 Claude 对话了，比如输入："帮我写一个 Hello World 的 Python 程序"',
        commonErrors: [
          {
            error: 'Error: ANTHROPIC_API_KEY is not set\n或 Authentication error',
            solution:
              '说明 API Key 没有设置成功。请重新回到第四步，确认 Token 设置命令执行正确，然后不要关闭终端，直接再次运行 claude。',
            tag: 'Token 未设置',
          },
          {
            error: 'Error: 401 Unauthorized',
            solution:
              'Token 可能有误，请检查你复制的 Token 是否完整，有没有多余的空格。也可以联系助教确认 Token 是否有效。',
            tag: 'Token 无效',
          },
          {
            error: 'Error: connect ECONNREFUSED\n或 Network error',
            solution:
              '网络连接问题。检查网络，或者确认 ANTHROPIC_BASE_URL 是否正确设置。',
            tag: '网络问题',
          },
        ],
        tip: '退出 Claude Code：输入 /exit 或者按 Ctrl+C',
      },
    ],
  },
];

// ===================== CODEX =====================
export const codexSections: TutorialSection[] = [
  {
    id: 'codex-check-env',
    icon: '🔍',
    title: '第一步：确认 Node.js 环境',
    subtitle: 'Codex CLI 同样需要 Node.js，如果你已经安装过 Claude Code，可以跳过这一步',
    steps: [
      {
        id: 'codex-check-node',
        title: '检查 Node.js 版本',
        description: '在终端中输入：',
        commands: {
          both: 'node --version',
        },
        expectedOutput: {
          both: 'v20.11.0',
        },
        outputNote:
          '✅ 需要 v22 或更高版本。如果版本较低，请参考 Claude Code 教程中的 Node.js 安装步骤先升级。\n\n如果已经安装过 Claude Code，Node.js 应该已经准备好了，直接进入下一步！',
        commonErrors: [
          {
            error: "command not found: node",
            solution: '请先参考 Claude Code 教程中的第一、二步安装 Node.js。',
            tag: '未安装Node',
          },
        ],
      },
    ],
  },
  {
    id: 'codex-install',
    icon: '📦',
    title: '第二步：安装 Codex CLI',
    subtitle: '一条命令搞定！',
    steps: [
      {
        id: 'npm-install-codex',
        title: '全局安装 Codex CLI',
        description: '在终端中输入：',
        commands: {
          both: 'npm install -g @openai/codex',
        },
        expectedOutput: {
          both: 'added 1 package in 5s\n\n1 package, 0 vulnerabilities',
        },
        outputNote:
          '⏳ 安装时会有很多文字滚过，不要慌！等到出现 "added X package" 就完成了。\n\n同样，黄色的 warn 警告可以忽略，只有 error 才需要处理。',
        commonErrors: [
          {
            error: 'EACCES: permission denied',
            solution:
              'Mac 用户：sudo npm install -g @openai/codex\nWindows 用户：以管理员身份运行命令提示符。',
            tag: '权限问题',
          },
          {
            error: 'npm ERR! network',
            solution: '网络问题，切换网络后重试。',
            tag: '网络问题',
          },
        ],
      },
      {
        id: 'verify-codex',
        title: '验证安装',
        description: '安装完成后验证：',
        commands: {
          both: 'codex --version',
        },
        expectedOutput: {
          both: '0.x.x',
        },
        outputNote: '✅ 出现版本号表示安装成功！',
        commonErrors: [
          {
            error: "command not found: codex",
            solution: '重启终端后再试，或者重启电脑。',
            tag: '重启终端',
          },
        ],
      },
    ],
  },
  {
    id: 'codex-config',
    icon: '🔑',
    title: '第三步：配置 Femai API Token',
    subtitle: '把共学营给你的 Token 配置进去',
    steps: [
      {
        id: 'codex-set-env',
        title: '设置 API 环境变量',
        description:
          'Codex 使用 OpenAI 格式的 API。将 YOUR_TOKEN 替换为 Femai 邮件中的 Token，YOUR_BASE_URL 替换为接入地址：',
        commands: {
          mac: 'export OPENAI_API_KEY="YOUR_TOKEN"\nexport OPENAI_BASE_URL="YOUR_BASE_URL"',
          windows: 'set OPENAI_API_KEY=YOUR_TOKEN\nset OPENAI_BASE_URL=YOUR_BASE_URL',
        },
        expectedOutput: {
          both: '（没有输出 = 成功！）',
        },
        outputNote:
          '✅ 记住：没有任何输出是正常的，代表设置成功！\n\n⚠️ 这里变量名是 OPENAI_API_KEY，和 Claude Code 的 ANTHROPIC_API_KEY 不同，请注意区分！',
        tip: 'Mac 永久配置：echo \'export OPENAI_API_KEY="YOUR_TOKEN"\' >> ~/.zshrc && source ~/.zshrc',
      },
    ],
  },
  {
    id: 'codex-first-run',
    icon: '🚀',
    title: '第四步：启动 Codex！',
    subtitle: '开始你的 AI 编程之旅！',
    steps: [
      {
        id: 'codex-run',
        title: '运行 Codex',
        description: '在你的项目文件夹中运行，可以直接跟上你的需求描述：',
        commands: {
          both: 'codex "帮我创建一个显示当前时间的网页"',
        },
        expectedOutput: {
          both: 'Codex CLI v0.x.x\n\nAnalyzing your request...\n\nI\'ll create an HTML file that displays the current time...\n\n[创建文件的过程...]',
        },
        outputNote:
          '✅ Codex 会分析你的需求，然后自动编写代码！你可以用中文描述你想要实现的功能。',
        commonErrors: [
          {
            error: 'AuthenticationError: Invalid API key',
            solution: '检查 OPENAI_API_KEY 是否正确设置，Token 是否完整复制。',
            tag: 'Token 问题',
          },
          {
            error: 'Error: OPENAI_API_KEY is not set',
            solution: '回到上一步重新设置 API Key，不要关闭这个终端窗口再运行。',
            tag: '未设置Key',
          },
        ],
        tip: '也可以直接输入 codex 进入交互模式，然后在 > 提示符后面输入你的需求',
      },
    ],
  },
];
