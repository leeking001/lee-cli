# lee-cli 快速使用指南

## 🚀 已完成功能

✅ **所有5个功能已实现并测试通过!**

### 1. 天气冷笑话 🌤️
```bash
lee-cli joke                    # 默认北京
lee-cli joke --city 上海        # 指定城市
```

### 2. 新闻日报 📰
```bash
lee-cli news                           # 默认科技、财经、国际
lee-cli news --categories 科技,娱乐    # 自定义分类
```

### 3. 工作总结 📝
```bash
lee-cli summary                     # 今日总结
lee-cli summary --date 2026-03-31   # 指定日期
```

### 4. AI学习资源 🎓
```bash
lee-cli learn                       # 默认LLM主题
lee-cli learn --topic agent         # Agent主题
lee-cli learn --topic mcp -n 5      # MCP主题,5条推荐
lee-cli learn --topic prompt        # 提示词工程
```

### 5. 智能Todo清单 ✅
```bash
lee-cli todo                  # 未来3天
lee-cli todo --days 7         # 未来7天
```

### 一键执行所有功能 🎯
```bash
lee-cli all
```

## 📦 项目位置

```
~/projects/lee-cli/
```

## 🔧 技术实现

- ✅ Commander.js - CLI框架
- ✅ Chalk - 终端美化
- ✅ Boxen - 文本框
- ✅ Anthropic SDK - Claude API
- ✅ Axios - HTTP请求
- ✅ 自动读取环境变量中的API密钥
- ✅ 自动适配正确的模型名称

## 🌟 特色功能

1. **智能天气集成** - 真实天气API + AI生成笑话
2. **多源新闻聚合** - 科技/财经/国际等多分类
3. **工作数据分析** - 自动读取Claude Code活动记录
4. **精选学习资源** - 预置高质量AI学习材料
5. **智能待办管理** - 结合日历和工作情况
6. **美观输出** - 彩色框架,表情符号,清晰排版

## 📝 使用示例

```bash
# 早上起床,看天气笑话
lee-cli joke

# 上班路上,读今日新闻
lee-cli news

# 午休时间,学习AI知识
lee-cli learn --topic llm

# 下班前,写工作总结
lee-cli summary

# 睡前,看明天待办
lee-cli todo

# 或者一键全部执行!
lee-cli all
```

## 🎯 后续优化方向

- [ ] 添加配置文件支持
- [ ] 支持更多新闻源
- [ ] 增加数据可视化
- [ ] 支持导出报告
- [ ] 添加定时任务(cron)
- [ ] 集成更多第三方服务

---

Made with ❤️ by Claude Code
2026-04-01
