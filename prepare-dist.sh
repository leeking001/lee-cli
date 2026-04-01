#!/bin/bash

# lee-cli 分发包准备脚本
# 创建一个完整的分发包供他人安装

set -e

echo "📦 准备 lee-cli 分发包..."
echo ""

cd ~/projects/lee-cli

# 创建分发目录
DIST_DIR="lee-cli-dist"
rm -rf "$DIST_DIR"
mkdir -p "$DIST_DIR"

echo "1️⃣  打包 npm tarball..."
npm pack
mv leeking001-lee-cli-*.tgz "$DIST_DIR/"

echo "2️⃣  复制安装脚本..."
cp install.sh "$DIST_DIR/"
cp INSTALL_GUIDE.md "$DIST_DIR/README.md"

echo "3️⃣  复制文档..."
mkdir -p "$DIST_DIR/docs"
cp README.md "$DIST_DIR/docs/"
cp QUICKSTART.md "$DIST_DIR/docs/"
cp DISTRIBUTION.md "$DIST_DIR/docs/"
cp LICENSE "$DIST_DIR/"

echo "4️⃣  创建快速安装说明..."
cat > "$DIST_DIR/快速安装.txt" << 'EOF'
lee-cli 安装说明
==================

方式1: 使用安装脚本(推荐)
--------------------------
bash install.sh

方式2: 直接安装 tarball
--------------------------
npm install -g leeking001-lee-cli-1.0.0.tgz

方式3: 从源码安装
--------------------------
1. 解压 lee-cli-source.zip
2. cd lee-cli
3. npm install
4. npm link

安装后配置
--------------------------
export ANTHROPIC_API_KEY=your_api_key_here

测试
--------------------------
lee-cli --version
lee-cli joke

详细文档请查看 README.md
EOF

echo "5️⃣  打包源代码..."
git archive --format=zip --output="$DIST_DIR/lee-cli-source.zip" HEAD 2>/dev/null || \
    zip -r "$DIST_DIR/lee-cli-source.zip" . -x "node_modules/*" ".git/*" "$DIST_DIR/*" "*.tgz"

echo "6️⃣  生成 SHA256 校验和..."
cd "$DIST_DIR"
shasum -a 256 *.tgz *.zip > checksums.txt
cd ..

echo "7️⃣  创建最终压缩包..."
zip -r lee-cli-dist.zip "$DIST_DIR"

echo ""
echo "✅ 分发包准备完成!"
echo ""
echo "📦 生成的文件:"
echo "  - lee-cli-dist.zip           (完整分发包)"
echo "  - lee-cli-dist/              (分发目录)"
echo ""
echo "📂 分发包内容:"
ls -lh "$DIST_DIR"
echo ""
echo "💡 使用方法:"
echo "  1. 将 lee-cli-dist.zip 发给其他人"
echo "  2. 解压后运行 bash install.sh"
echo "  3. 或直接安装 .tgz 文件"
echo ""
