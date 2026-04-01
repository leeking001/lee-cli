#!/usr/bin/env node

import { Command } from 'commander';
import chalk from 'chalk';
import { weatherJoke } from '../src/commands/weather-joke.js';
import { newsDaily } from '../src/commands/news-daily.js';
import { workSummary } from '../src/commands/work-summary.js';
import { aiLearning } from '../src/commands/ai-learning.js';
import { todoList } from '../src/commands/todo-list.js';

const program = new Command();

program
  .name('lee-cli')
  .description(chalk.cyan('🚀 Personal AI Assistant CLI - 你的智能工作助手'))
  .version('1.0.0');

// 功能1: 天气冷笑话
program
  .command('joke')
  .description('结合今天的天气讲一个冷笑话 🌤️😄')
  .option('-c, --city <city>', '城市名称', '北京')
  .action(weatherJoke);

// 功能2: 新闻日报
program
  .command('news')
  .description('结合今天的热点出一份新闻日报 📰')
  .option('-c, --categories <categories>', '新闻分类(科技,财经,国际)', '科技,财经,国际')
  .action(newsDaily);

// 功能3: 工作总结
program
  .command('summary')
  .description('结合今天的Claude Code工作情况写一个总结 📝')
  .option('-d, --date <date>', '日期(YYYY-MM-DD)', new Date().toISOString().split('T')[0])
  .action(workSummary);

// 功能4: AI学习资源
program
  .command('learn')
  .description('推荐一些AI学习的文章和视频 🎓')
  .option('-t, --topic <topic>', '主题(llm,agent,mcp,prompt)', 'llm')
  .option('-n, --number <number>', '推荐数量', '5')
  .action(aiLearning);

// 功能5: Todo列表
program
  .command('todo')
  .description('结合日历和Claude Code工作情况列出todolist ✅')
  .option('-d, --days <days>', '未来天数', '3')
  .action(todoList);

// 一键执行所有功能
program
  .command('all')
  .description('执行所有功能 🎯')
  .action(async () => {
    console.log(chalk.bold.cyan('\n🚀 开始执行所有功能...\n'));

    await weatherJoke({ city: '北京' });
    console.log('\n' + chalk.gray('─'.repeat(80)) + '\n');

    await newsDaily({ categories: '科技,财经' });
    console.log('\n' + chalk.gray('─'.repeat(80)) + '\n');

    await workSummary({ date: new Date().toISOString().split('T')[0] });
    console.log('\n' + chalk.gray('─'.repeat(80)) + '\n');

    await aiLearning({ topic: 'llm', number: '3' });
    console.log('\n' + chalk.gray('─'.repeat(80)) + '\n');

    await todoList({ days: '3' });

    console.log(chalk.bold.green('\n✅ 所有功能执行完成!\n'));
  });

program.parse();
