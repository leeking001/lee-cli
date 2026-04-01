import Anthropic from '@anthropic-ai/sdk';
import { config } from 'dotenv';
import chalk from 'chalk';

config();

// 尝试多个可能的API密钥环境变量
const apiKey = process.env.ANTHROPIC_API_KEY ||
               process.env.CLAUDE_API_KEY ||
               process.env.ANTHROPIC_AUTH_TOKEN;

const baseURL = process.env.ANTHROPIC_BASE_URL || undefined;

const anthropic = new Anthropic({
  apiKey: apiKey,
  baseURL: baseURL,
});

/**
 * 调用Claude API生成内容
 */
export async function callClaude(prompt, options = {}) {
  try {
    // 使用环境变量中的模型或默认模型
    const model = options.model ||
                  process.env.ANTHROPIC_MODEL ||
                  process.env.ANTHROPIC_DEFAULT_SONNET_MODEL ||
                  'anthropic/claude-sonnet-4-5';

    const message = await anthropic.messages.create({
      model: model,
      max_tokens: options.maxTokens || 2000,
      temperature: options.temperature || 1,
      messages: [{
        role: 'user',
        content: prompt
      }]
    });

    // 确保返回文本内容
    if (message?.content?.[0]?.text) {
      return message.content[0].text;
    }

    console.error('未预期的响应格式:', message);
    return '生成内容失败：响应格式不正确';
  } catch (error) {
    console.error('Claude API调用错误:', {
      message: error.message,
      status: error.status,
      type: error.type
    });

    if (error.message?.includes('API key') || error.message?.includes('apiKey')) {
      throw new Error('请设置环境变量 ANTHROPIC_API_KEY、CLAUDE_API_KEY 或 ANTHROPIC_AUTH_TOKEN');
    }

    throw error;
  }
}
