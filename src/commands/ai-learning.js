import chalk from 'chalk';
import boxen from 'boxen';
import { searchAIResources } from '../utils/ai-resources.js';
import { callClaude } from '../utils/claude-api.js';

export async function aiLearning(options) {
  console.log(chalk.bold.yellow('🎓 正在搜索AI学习资源...\n'));

  try {
    const resources = await searchAIResources(options.topic, parseInt(options.number));

    const prompt = `根据以下AI学习资源，生成一份推荐列表：

主题：${options.topic}
资源列表：
${resources.map((r, i) => `${i + 1}. ${r.title}\n   ${r.description}\n   ${r.url}`).join('\n\n')}

请生成格式如下的推荐：

🎓 AI学习资源推荐 - ${options.topic.toUpperCase()}

${resources.map((r, i) =>
  `${i + 1}. ${r.title}\n   📝 ${r.description}\n   🔗 ${r.url}\n   💡 推荐理由：（一句话说明为什么推荐）`
).join('\n\n')}

🌟 学习建议：
（给出1-2条针对这个主题的学习建议）`;

    const recommendation = await callClaude(prompt);

    const output = boxen(
      chalk.cyan.bold('🎓 AI 学习资源推荐\n\n') +
      chalk.gray(`主题: ${options.topic.toUpperCase()}\n\n`) +
      chalk.yellow('━'.repeat(50)) + '\n\n' +
      chalk.white(recommendation),
      {
        padding: 1,
        margin: 1,
        borderStyle: 'round',
        borderColor: 'magenta'
      }
    );

    console.log(output);
  } catch (error) {
    console.error(chalk.red('❌ 生成失败:'), error.message);
  }
}
