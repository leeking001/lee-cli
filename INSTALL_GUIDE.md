# 📦 lee-cli 分发包

## 🎁 包内容

- `leeking001-lee-cli-1.0.0.tgz` - npm 安装包
- `install.sh` - 一键安装脚本
- 完整源代码

## 🚀 快速安装

### 方法1: 使用 tarball (推荐给离线/内网用户)

```bash
npm install -g leeking001-lee-cli-1.0.0.tgz
```

安装后设置 API Key:
```bash
export ANTHROPIC_API_KEY=your_api_key_here
```

测试:
```bash
lee-cli --version
lee-cli joke
```

### 方法2: 使用安装脚本

```bash
chmod +x install.sh
./install.sh
```

按提示选择安装方式(本地/GitHub/npm)

### 方法3: npm 直接安装(需要网络)

```bash
npm install -g @leeking001/lee-cli
```

## 📝 使用说明

安装完成后,可以使用以下命令:

```bash
# 查看帮助
lee-cli --help

# 功能1: 天气冷笑话
lee-cli joke

# 功能2: 新闻日报
lee-cli news

# 功能3: 工作总结
lee-cli summary

# 功能4: AI学习资源
lee-cli learn --topic llm

# 功能5: 待办清单
lee-cli todo

# 一键执行所有功能
lee-cli all
```

## ⚙️ 环境要求

- Node.js >= 18.0.0
- npm >= 8.0.0
- Anthropic API Key

## 🔑 获取 API Key

访问 https://console.anthropic.com/ 注册并获取 API Key

## 📚 更多文档

- [完整文档](README.md)
- [快速开始](QUICKSTART.md)
- [分发指南](DISTRIBUTION.md)

## 🐛 问题反馈

如有问题,请访问: https://github.com/leeking001/lee-cli/issues

## 📄 许可证

MIT License
