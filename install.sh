#!/bin/bash

# lee-cli 一键安装脚本
# 使用方法: bash install.sh

set -e

echo "🚀 lee-cli 安装程序"
echo "===================="
echo ""

# 颜色定义
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# 检查 Node.js
echo "📋 检查环境..."
if ! command -v node &> /dev/null; then
    echo -e "${RED}❌ 未找到 Node.js${NC}"
    echo "请先安装 Node.js (>=18.0.0)"
    echo "访问: https://nodejs.org/"
    exit 1
fi

NODE_VERSION=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
if [ "$NODE_VERSION" -lt 18 ]; then
    echo -e "${RED}❌ Node.js 版本过低: $(node -v)${NC}"
    echo "需要 Node.js >= 18.0.0"
    exit 1
fi

echo -e "${GREEN}✅ Node.js: $(node -v)${NC}"
echo -e "${GREEN}✅ npm: $(npm -v)${NC}"
echo ""

# 选择安装方式
echo "请选择安装方式:"
echo "1) 从 GitHub 安装 (推荐)"
echo "2) 从 npm 安装"
echo "3) 本地安装 (当前目录)"
echo ""
read -p "请输入选项 [1-3]: " choice

case $choice in
  1)
    echo ""
    echo "📦 从 GitHub 安装..."

    # 检查是否已存在
    if [ -d "$HOME/.lee-cli" ]; then
        echo "发现已有安装,是否更新? (y/n)"
        read -p "> " update
        if [ "$update" = "y" ]; then
            cd "$HOME/.lee-cli"
            git pull
        else
            cd "$HOME/.lee-cli"
        fi
    else
        echo "克隆仓库到 ~/.lee-cli ..."
        git clone https://github.com/leeking001/lee-cli.git "$HOME/.lee-cli"
        cd "$HOME/.lee-cli"
    fi

    echo "安装依赖..."
    npm install --production

    echo "创建全局命令..."
    npm link
    ;;

  2)
    echo ""
    echo "📦 从 npm 安装..."
    npm install -g @leeking001/lee-cli
    ;;

  3)
    echo ""
    echo "📦 本地安装..."

    if [ ! -f "package.json" ]; then
        echo -e "${RED}❌ 错误: 当前目录不是 lee-cli 项目${NC}"
        exit 1
    fi

    echo "安装依赖..."
    npm install

    echo "创建全局命令..."
    npm link
    ;;

  *)
    echo -e "${RED}❌ 无效选项${NC}"
    exit 1
    ;;
esac

echo ""
echo -e "${GREEN}✅ 安装完成!${NC}"
echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""
echo "⚙️  配置说明:"
echo ""
echo "需要设置 Anthropic API Key:"
echo ""
echo -e "${YELLOW}export ANTHROPIC_API_KEY=your_api_key_here${NC}"
echo ""
echo "或添加到 ~/.bashrc 或 ~/.zshrc:"
echo ""
echo -e "${YELLOW}echo 'export ANTHROPIC_API_KEY=your_key' >> ~/.bashrc${NC}"
echo ""
echo "获取 API Key: https://console.anthropic.com/"
echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""
echo "🎉 使用方法:"
echo ""
echo "  lee-cli --help          # 查看帮助"
echo "  lee-cli joke            # 天气冷笑话"
echo "  lee-cli news            # 今日新闻"
echo "  lee-cli summary         # 工作总结"
echo "  lee-cli learn           # AI学习资源"
echo "  lee-cli todo            # 待办清单"
echo "  lee-cli all             # 执行所有功能"
echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""
echo "📚 文档: https://github.com/leeking001/lee-cli"
echo ""
