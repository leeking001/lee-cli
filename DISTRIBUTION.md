# lee-cli 分发指南

让其他人安装和使用你的 CLI 工具有以下几种方式:

## 🚀 方案1: 发布到 npm (推荐)

### 步骤

#### 1. 注册 npm 账号
```bash
# 如果还没有账号,访问 https://www.npmjs.com/signup 注册
npm adduser
# 或登录现有账号
npm login
```

#### 2. 发布到 npm
```bash
cd ~/projects/lee-cli

# 确保代码没有问题
npm test  # 如果有测试的话

# 发布
npm publish --access public
```

#### 3. 其他人安装
```bash
# 全局安装
npm install -g @leeking001/lee-cli

# 或使用 npx (无需安装)
npx @leeking001/lee-cli joke
```

#### 4. 更新版本
```bash
# 修改代码后更新版本
npm version patch  # 1.0.0 -> 1.0.1
npm version minor  # 1.0.1 -> 1.1.0
npm version major  # 1.1.0 -> 2.0.0

# 重新发布
npm publish
```

### 优点
- ✅ 最专业和标准的方式
- ✅ 用户可以通过 `npm install -g` 一键安装
- ✅ 自动管理依赖
- ✅ 支持版本管理和更新
- ✅ 有 npm 镜像加速下载

---

## 📦 方案2: GitHub + npm 安装

### 步骤

#### 1. 推送到 GitHub
```bash
cd ~/projects/lee-cli

# 初始化 git (如果还没有)
git init

# 添加 .gitignore
cat > .gitignore << 'EOF'
node_modules/
.env
.DS_Store
*.log
EOF

# 提交代码
git add .
git commit -m "Initial commit: lee-cli v1.0.0"

# 创建 GitHub 仓库后推送
git remote add origin https://github.com/leeking001/lee-cli.git
git branch -M main
git push -u origin main
```

#### 2. 其他人安装
```bash
# 直接从 GitHub 安装
npm install -g https://github.com/leeking001/lee-cli.git

# 或指定版本/分支
npm install -g https://github.com/leeking001/lee-cli.git#v1.0.0
```

### 优点
- ✅ 开源,代码透明
- ✅ 可以接受社区贡献
- ✅ 免费托管

---

## 📁 方案3: 打包 tarball 分发

### 步骤

#### 1. 打包项目
```bash
cd ~/projects/lee-cli

# 打包成 .tgz 文件
npm pack

# 会生成: leeking001-lee-cli-1.0.0.tgz
```

#### 2. 分发方式

**方式A: 本地文件分发**
```bash
# 把 .tgz 文件发给其他人,他们执行:
npm install -g /path/to/leeking001-lee-cli-1.0.0.tgz
```

**方式B: 通过 HTTP/网盘分发**
```bash
# 上传到网盘或服务器后:
npm install -g https://your-domain.com/lee-cli-1.0.0.tgz
```

### 优点
- ✅ 简单直接
- ✅ 适合内网或私有分发
- ✅ 不需要注册账号

---

## 🐳 方案4: Docker 镜像

### 创建 Dockerfile
```bash
cd ~/projects/lee-cli
cat > Dockerfile << 'EOF'
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install --production

COPY . .

ENTRYPOINT ["node", "bin/lee-cli.js"]
CMD ["--help"]
EOF
```

### 构建和使用
```bash
# 构建镜像
docker build -t lee-cli:1.0.0 .

# 运行
docker run lee-cli:1.0.0 joke
docker run lee-cli:1.0.0 news

# 发布到 Docker Hub
docker tag lee-cli:1.0.0 leeking001/lee-cli:1.0.0
docker push leeking001/lee-cli:1.0.0

# 其他人使用
docker run leeking001/lee-cli:1.0.0 all
```

---

## 🔧 方案5: 安装脚本

### 创建一键安装脚本

```bash
cd ~/projects/lee-cli
cat > install.sh << 'EOF'
#!/bin/bash

echo "🚀 安装 lee-cli..."

# 检查 Node.js
if ! command -v node &> /dev/null; then
    echo "❌ 请先安装 Node.js (>=18.0.0)"
    exit 1
fi

# 克隆或下载
if [ -d "lee-cli" ]; then
    echo "📦 更新现有安装..."
    cd lee-cli
    git pull
else
    echo "📦 下载 lee-cli..."
    git clone https://github.com/leeking001/lee-cli.git
    cd lee-cli
fi

# 安装依赖
echo "📦 安装依赖..."
npm install

# 全局链接
echo "🔗 创建全局命令..."
npm link

echo "✅ 安装完成!"
echo ""
echo "使用方法:"
echo "  lee-cli --help"
echo "  lee-cli joke"
echo "  lee-cli all"
echo ""
echo "⚠️  记得设置环境变量: ANTHROPIC_API_KEY"
EOF

chmod +x install.sh
```

### 使用
```bash
# 一键安装
curl -fsSL https://raw.githubusercontent.com/leeking001/lee-cli/main/install.sh | bash

# 或
wget -qO- https://raw.githubusercontent.com/leeking001/lee-cli/main/install.sh | bash
```

---

## 📝 推荐流程

### 对于个人/小团队
1. 推送到 GitHub
2. 提供打包的 tarball
3. 编写简单的安装说明

### 对于公开分享
1. 发布到 npm
2. 同时推送到 GitHub 开源
3. 写好 README 和示例

---

## 📚 完整发布清单

### 发布前检查
- [ ] 更新 README.md
- [ ] 检查 .gitignore (排除 node_modules, .env)
- [ ] 测试所有功能
- [ ] 更新版本号
- [ ] 添加 LICENSE 文件
- [ ] 编写 CHANGELOG.md

### 发布步骤 (npm)
```bash
# 1. 确保登录 npm
npm whoami

# 2. 检查要发布的文件
npm pack --dry-run

# 3. 发布
npm publish --access public

# 4. 验证
npm info @leeking001/lee-cli
```

### 发布后
- [ ] 在 GitHub 创建 Release
- [ ] 更新文档链接
- [ ] 通知用户
- [ ] 收集反馈

---

## 🎯 快速开始 - 推荐方案

我推荐你使用 **npm + GitHub** 的组合:

```bash
# 1. 推送到 GitHub
cd ~/projects/lee-cli
git init
git add .
git commit -m "Initial commit"
# 在 GitHub 创建仓库后:
git remote add origin https://github.com/leeking001/lee-cli.git
git push -u origin main

# 2. 打包 tarball (备用)
npm pack

# 3. 发布到 npm (可选)
npm publish --access public
```

### 安装说明 (给用户)
```markdown
## 安装

### 方式1: npm 安装 (推荐)
\`\`\`bash
npm install -g @leeking001/lee-cli
\`\`\`

### 方式2: GitHub 安装
\`\`\`bash
npm install -g https://github.com/leeking001/lee-cli.git
\`\`\`

### 方式3: 手动安装
\`\`\`bash
git clone https://github.com/leeking001/lee-cli.git
cd lee-cli
npm install
npm link
\`\`\`

## 配置

设置环境变量:
\`\`\`bash
export ANTHROPIC_API_KEY=your_api_key_here
\`\`\`

## 使用

\`\`\`bash
lee-cli --help
lee-cli joke
lee-cli all
\`\`\`
```

---

需要我帮你执行哪个方案?
