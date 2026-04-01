/**
 * 搜索AI学习资源
 */
export async function searchAIResources(topic, number) {
  const resourcesDB = {
    llm: [
      {
        title: 'Attention Is All You Need - Transformer原论文',
        description: 'Google提出的Transformer架构，现代大语言模型的基础',
        url: 'https://arxiv.org/abs/1706.03762'
      },
      {
        title: 'GPT-4 Technical Report',
        description: 'OpenAI官方技术报告，了解GPT-4的架构和能力',
        url: 'https://arxiv.org/abs/2303.08774'
      },
      {
        title: 'LLM实战课程 - 李宏毅',
        description: '台大李宏毅教授的深度学习课程，讲解清晰易懂',
        url: 'https://www.youtube.com/c/HungyiLeeNTU'
      },
      {
        title: 'The Illustrated Transformer',
        description: '图解Transformer，最佳入门文章',
        url: 'https://jalammar.github.io/illustrated-transformer/'
      },
      {
        title: 'Prompt Engineering Guide',
        description: '全面的提示词工程指南',
        url: 'https://www.promptingguide.ai/'
      }
    ],
    agent: [
      {
        title: 'ReAct: Reasoning and Acting',
        description: 'Agent推理和行动的经典论文',
        url: 'https://arxiv.org/abs/2210.03629'
      },
      {
        title: 'AutoGPT GitHub',
        description: '自主AI代理的开源实现',
        url: 'https://github.com/Significant-Gravitas/AutoGPT'
      },
      {
        title: 'LangChain Documentation',
        description: 'Agent开发框架完整文档',
        url: 'https://python.langchain.com/'
      },
      {
        title: 'Building LLM Applications Course',
        description: 'Anthropic官方AI Agent开发课程',
        url: 'https://github.com/anthropics/courses'
      },
      {
        title: 'Agent协作模式最佳实践',
        description: '多Agent系统设计指南',
        url: 'https://www.anthropic.com/research'
      }
    ],
    mcp: [
      {
        title: 'Model Context Protocol Specification',
        description: 'MCP官方协议规范文档',
        url: 'https://spec.modelcontextprotocol.io/'
      },
      {
        title: 'Building MCP Servers',
        description: 'MCP服务器开发完整教程',
        url: 'https://modelcontextprotocol.io/docs/getting-started'
      },
      {
        title: 'MCP Server Examples',
        description: '官方MCP服务器示例集合',
        url: 'https://github.com/modelcontextprotocol/servers'
      },
      {
        title: 'Claude Desktop MCP Integration',
        description: 'Claude桌面应用MCP集成指南',
        url: 'https://docs.anthropic.com/claude/docs/mcp'
      },
      {
        title: 'MCP最佳实践',
        description: 'MCP开发的最佳实践和设计模式',
        url: 'https://modelcontextprotocol.io/docs/best-practices'
      }
    ],
    prompt: [
      {
        title: 'Prompt Engineering for Developers',
        description: 'OpenAI和DeepLearning.AI联合课程',
        url: 'https://www.deeplearning.ai/short-courses/chatgpt-prompt-engineering-for-developers/'
      },
      {
        title: 'Anthropic Prompt Engineering Guide',
        description: 'Anthropic官方提示词工程指南',
        url: 'https://docs.anthropic.com/claude/docs/prompt-engineering'
      },
      {
        title: 'Learn Prompting',
        description: '免费的提示词工程课程',
        url: 'https://learnprompting.org/'
      },
      {
        title: 'Prompt Patterns Catalog',
        description: '常用提示词模式目录',
        url: 'https://arxiv.org/abs/2302.11382'
      },
      {
        title: '提示词工程实战',
        description: '中文提示词教程和案例',
        url: 'https://github.com/prompt-engineering/prompt-patterns'
      }
    ]
  };

  const resources = resourcesDB[topic] || resourcesDB.llm;
  return resources.slice(0, number);
}
