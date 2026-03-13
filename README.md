# Remotion 视频工作室

## 项目结构

```
remotion/
├── src/
│   ├── Root.tsx              # 视频合成注册
│   ├── templates/            # 视频模板
│   │   ├── HelloWorld.tsx    # 基础示例
│   │   └── VoiceDrivenVideo.tsx  # 语音驱动视频
│   └── components/           # 可复用组件
├── public/
│   ├── audio/                # 放音频文件
│   └── images/               # 放图片素材
└── out/                      # 渲染输出目录
```

## 快速开始

### 1. 安装依赖
```bash
npm install
```

### 2. 启动开发服务器
```bash
npm run dev
```
打开 http://localhost:3000 预览

### 3. 渲染视频
```bash
# 渲染到 MP4
npx remotion render src/index.ts hello-world out/hello.mp4

# 指定质量
npx remotion render src/index.ts hello-world out/hello.mp4 --quality=80
```

## 添加新视频

1. 在 `src/templates/` 创建新组件
2. 在 `src/Root.tsx` 中注册 Composition
3. 运行 `npm run dev` 预览

## 素材管理

- **音频**: 放入 `public/audio/`
- **图片**: 放入 `public/images/`
- **字体**: 放入 `public/fonts/`
