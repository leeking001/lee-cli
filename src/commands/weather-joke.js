import chalk from 'chalk';
import boxen from 'boxen';
import { getWeather } from '../utils/weather.js';
import { callClaude } from '../utils/claude-api.js';

export async function weatherJoke(options) {
  console.log(chalk.bold.yellow('🌤️  正在获取天气信息并生成冷笑话...\n'));

  try {
    const weather = await getWeather(options.city);

    const prompt = `今天${options.city}的天气是：${weather.description}，温度${weather.temperature}°C，湿度${weather.humidity}%。

请结合这个天气情况，讲一个有创意的冷笑话。要求：
1. 笑话要和天气特征相关
2. 要有意想不到的转折
3. 适合在朋友圈分享
4. 长度控制在100字以内

直接输出笑话内容，不要其他解释。`;

    const joke = await callClaude(prompt);

    const output = boxen(
      chalk.cyan.bold('🌤️  今日天气冷笑话\n\n') +
      chalk.white(`📍 城市: ${options.city}\n`) +
      chalk.white(`🌡️  温度: ${weather.temperature}°C\n`) +
      chalk.white(`💧 湿度: ${weather.humidity}%\n`) +
      chalk.white(`☁️  天气: ${weather.description}\n\n`) +
      chalk.yellow('━'.repeat(50)) + '\n\n' +
      chalk.white(joke),
      {
        padding: 1,
        margin: 1,
        borderStyle: 'round',
        borderColor: 'cyan'
      }
    );

    console.log(output);
  } catch (error) {
    console.error(chalk.red('❌ 生成失败:'), error.message);
  }
}
