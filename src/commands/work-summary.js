import chalk from 'chalk';
import boxen from 'boxen';
import { getClaudeCodeActivity } from '../utils/claude-activity.js';
import { callClaude } from '../utils/claude-api.js';

export async function workSummary(options) {
  console.log(chalk.bold.yellow('📝 正在分析今日工作情况...\n'));

  try {
    const activity = await getClaudeCodeActivity(options.date);

    const prompt = `根据以下Claude Code的工作记录，生成今日工作总结：

工作数据：
- 会话数：${activity.sessions}
- 工具调用：${activity.toolCalls}
- 文件操作：${activity.fileOps}
- 代码生成：${activity.codeGen}
- 主要任务：${activity.tasks.join(', ')}
- 使用的技术：${activity.technologies.join(', ')}

请生成格式如下的工作总结：

📝 今日工作总结 - ${options.date}

🎯 完成情况：
• （列出主要完成的任务）

💻 技术栈：
• （列出使用的技术和工具）

📊 效率分析：
• （简要分析工作效率和亮点）

💡 明日计划：
• （基于今日工作给出1-2个明日建议）

控制在300字以内。`;

    const summary = await callClaude(prompt);

    const output = boxen(
      chalk.cyan.bold('📝 Claude Code 工作总结\n\n') +
      chalk.gray(`日期: ${options.date}\n`) +
      chalk.gray(`会话: ${activity.sessions} | 工具调用: ${activity.toolCalls}\n\n`) +
      chalk.yellow('━'.repeat(50)) + '\n\n' +
      chalk.white(summary),
      {
        padding: 1,
        margin: 1,
        borderStyle: 'round',
        borderColor: 'green'
      }
    );

    console.log(output);
  } catch (error) {
    console.error(chalk.red('❌ 生成失败:'), error.message);
  }
}
