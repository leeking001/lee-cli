import chalk from 'chalk';
import boxen from 'boxen';
import { searchNews } from '../utils/news-search.js';
import { callClaude } from '../utils/claude-api.js';

export async function newsDaily(options) {
  console.log(chalk.bold.yellow('📰 正在获取今日热点新闻...\n'));

  try {
    const categories = options.categories.split(',').map(c => c.trim());
    const allNews = [];

    // 获取各类新闻
    for (const category of categories) {
      console.log(chalk.gray(`  - 搜索${category}新闻...`));
      const news = await searchNews(category);
      allNews.push(...news);
    }

    // 使用Claude生成新闻日报
    const prompt = `根据以下今日新闻内容，生成一份简洁的新闻日报。要求：

新闻列表：
${allNews.map((n, i) => `${i + 1}. ${n.title}\n   ${n.summary || ''}`).join('\n\n')}

请生成格式如下的日报：
📰 今日新闻日报 ${new Date().toLocaleDateString('zh-CN')}

【科技】
• 标题 - 一句话摘要

【财经】
• 标题 - 一句话摘要

【国际】
• 标题 - 一句话摘要

💡 今日关注：
（从新闻中提炼1-2个最值得关注的趋势或事件）

控制在500字以内，简洁明了。`;

    const report = await callClaude(prompt);

    const output = boxen(
      chalk.cyan.bold('📰 今日新闻日报\n\n') +
      chalk.white(report),
      {
        padding: 1,
        margin: 1,
        borderStyle: 'round',
        borderColor: 'blue'
      }
    );

    console.log(output);
  } catch (error) {
    console.error(chalk.red('❌ 生成失败:'), error.message);
  }
}
