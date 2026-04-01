import chalk from 'chalk';
import boxen from 'boxen';
import { getCalendarEvents } from '../utils/calendar.js';
import { getClaudeCodeTasks } from '../utils/claude-activity.js';
import { callClaude } from '../utils/claude-api.js';

export async function todoList(options) {
  console.log(chalk.bold.yellow('✅ 正在生成待办事项列表...\n'));

  try {
    const days = parseInt(options.days);
    const calendarEvents = await getCalendarEvents(days);
    const codeTasks = await getClaudeCodeTasks();

    const prompt = `根据以下日历事件和工作任务，生成一份智能待办清单：

📅 日历事件（未来${days}天）：
${calendarEvents.map(e => `- ${e.date} ${e.time}: ${e.title}`).join('\n')}

💻 Claude Code 进行中的任务：
${codeTasks.map(t => `- ${t.status}: ${t.title}`).join('\n')}

请生成格式如下的待办清单：

✅ 智能待办清单

🔥 今日必做（按优先级排序）：
□ （从日历和任务中提取今日最重要的3-5项）

📅 本周计划：
□ （整理本周的重要事项）

💡 工作建议：
• （根据日历和任务情况，给出1-2条时间管理建议）

控制在400字以内。`;

    const todolist = await callClaude(prompt);

    const output = boxen(
      chalk.cyan.bold('✅ 智能待办清单\n\n') +
      chalk.gray(`未来 ${days} 天 | 生成时间: ${new Date().toLocaleString('zh-CN')}\n\n`) +
      chalk.yellow('━'.repeat(50)) + '\n\n' +
      chalk.white(todolist),
      {
        padding: 1,
        margin: 1,
        borderStyle: 'round',
        borderColor: 'yellow'
      }
    );

    console.log(output);
  } catch (error) {
    console.error(chalk.red('❌ 生成失败:'), error.message);
  }
}
