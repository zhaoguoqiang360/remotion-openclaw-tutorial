# 视频渲染指南

由于 macOS 系统版本限制，本地 FFmpeg 渲染存在问题。以下是多种渲染方案：

## 方案 1: GitHub Actions（推荐，完全免费）

### 步骤：

1. **创建 GitHub 仓库**
   ```bash
   cd /Users/zhaoguoqiang/Desktop/remotion
   git init
   git add .
   git commit -m "Initial commit"
   gh repo create remotion-openclaw-tutorial --public --source=. --push
   ```

2. **自动渲染**
   - 推送代码后，GitHub Actions 会自动开始渲染
   - 约 5-10 分钟后，视频会作为 Artifact 上传
   - 同时也会创建 Release，可直接下载视频

3. **下载视频**
   - 访问仓库的 Actions 标签页
   - 点击最新的 workflow run
   - 下载 `openclaw-tutorial-video` artifact

## 方案 2: Docker（如果你有 Docker）

```bash
cd /Users/zhaoguoqiang/Desktop/remotion
docker-compose up --build
```

视频将生成在 `out/openclaw-tutorial.mp4`

## 方案 3: Render 平台（免费 Web Service）

1. 访问 [render.com](https://render.com)
2. 创建 New Web Service
3. 连接你的 GitHub 仓库
4. 使用 Dockerfile 部署
5. 构建完成后下载视频

## 方案 4: 本地修复 FFmpeg

如果你有管理员权限，可以尝试：

```bash
# 修复 Homebrew 权限
sudo chown -R $(whoami) /usr/local/share/man/man8
chmod u+w /usr/local/share/man/man8

# 安装 FFmpeg
HOMEBREW_NO_AUTO_UPDATE=1 brew install ffmpeg

# 然后正常渲染
npx remotion render src/index.ts openclaw-tutorial out/video.mp4
```

## 方案 5: 使用其他电脑

将项目复制到有 FFmpeg 的电脑：

```bash
# 打包项目
cd /Users/zhaoguoqiang/Desktop
zip -r remotion-project.zip remotion/

# 传输到其他电脑后
npm install
npx remotion render src/index.ts openclaw-tutorial out/video.mp4 --quality=90
```

## 当前状态

- ✅ 视频代码已完成
- ✅ 关键帧已导出到 `out/keyframes/`
- ⏳ 完整视频需要上述方案之一渲染

## 推荐的快速方案

**最快获取视频的方法：**

1. 创建 GitHub 仓库（2分钟）
2. 推送代码（1分钟）
3. 等待 GitHub Actions 渲染（5-10分钟）
4. 下载视频（1分钟）

总计约 10-15 分钟即可获得 MP4 视频。
