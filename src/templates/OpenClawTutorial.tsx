import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
  Sequence,
  Audio,
  staticFile,
} from "remotion";

// 终端组件
const Terminal: React.FC<{
  lines: Array<{ text: string; delay: number; color?: string }>;
}> = ({ lines }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <div
      style={{
        backgroundColor: "#1e1e1e",
        borderRadius: 12,
        padding: 24,
        fontFamily: "'Noto Sans CJK SC', 'PingFang SC', 'Microsoft YaHei', 'SimHei', sans-serif",
        fontSize: 24,
        boxShadow: "0 20px 60px rgba(0,0,0,0.5)",
        border: "1px solid #333",
      }}
    >
      {/* 终端头部 */}
      <div
        style={{
          display: "flex",
          gap: 8,
          marginBottom: 18,
          paddingBottom: 14,
          borderBottom: "1px solid #333",
        }}
      >
        <div style={{ width: 12, height: 12, borderRadius: "50%", backgroundColor: "#ff5f57" }} />
        <div style={{ width: 12, height: 12, borderRadius: "50%", backgroundColor: "#febc2e" }} />
        <div style={{ width: 12, height: 12, borderRadius: "50%", backgroundColor: "#28c840" }} />
        <span style={{ color: "#666", marginLeft: 16, fontSize: 16 }}>Terminal - zsh</span>
      </div>

      {/* 终端内容 */}
      <div style={{ color: "#fff" }}>
        {lines.map((line, index) => {
          const startFrame = line.delay;
          const endFrame = startFrame + 0.5 * fps;

          const opacity = interpolate(frame, [startFrame, endFrame], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });

          const translateX = interpolate(frame, [startFrame, endFrame], [-10, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });

          return (
            <div
              key={index}
              style={{
                opacity,
                marginBottom: 8,
                color: line.color || "#fff",
                transform: `translateX(${translateX}px)`,
              }}
            >
              {line.text}
            </div>
          );
        })}

        {/* 闪烁光标 */}
        <span
          style={{
            color: "#28c840",
            opacity: interpolate(frame, [0, fps * 0.5, fps * 1], [1, 1, 0], {
              extrapolateRight: "loop",
            }),
          }}
        >
          ▊
        </span>
      </div>
    </div>
  );
};

// 步骤标题组件
const StepTitle: React.FC<{
  title: string;
  step: number;
  startFrame: number;
  description?: string;
}> = ({ title, step, startFrame, description }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const progress = spring({
    frame: frame - startFrame,
    fps,
    config: { damping: 15, stiffness: 100 },
  });

  const scale = interpolate(progress, [0, 1], [0.8, 1]);
  const opacity = interpolate(frame, [startFrame, startFrame + 0.5 * fps], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const descOpacity = interpolate(frame, [startFrame + 0.5 * fps, startFrame + 1 * fps], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 16,
        marginBottom: 24,
        opacity,
        transform: `scale(${scale})`,
      }}
    >
      <div
        style={{
          width: 45,
          height: 45,
          borderRadius: "50%",
          backgroundColor: "#6366f1",
          color: "#fff",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 20,
          fontWeight: "bold",
        }}
      >
        {step}
      </div>
      <div>
        <h2
          style={{
            fontSize: 36,
            color: "#fff",
            margin: 0,
          }}
        >
          {title}
        </h2>
        {description && (
          <p
            style={{
              fontSize: 18,
              color: "#888",
              margin: "4px 0 0 0",
              opacity: descOpacity,
            }}
          >
            {description}
          </p>
        )}
      </div>
    </div>
  );
};

// 飞书配置卡片
const FeishuConfigCard: React.FC<{
  title: string;
  items: Array<{ label: string; value: string }>;
  frame: number;
  startFrame: number;
  fps: number;
}> = ({ title, items, frame, startFrame, fps }) => {
  const cardOpacity = interpolate(frame, [startFrame, startFrame + 0.5 * fps], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const cardScale = interpolate(frame, [startFrame, startFrame + 0.5 * fps], [0.9, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        backgroundColor: "#fff",
        borderRadius: 16,
        padding: 24,
        boxShadow: "0 20px 60px rgba(0,0,0,0.3)",
        opacity: cardOpacity,
        transform: `scale(${cardScale})`,
      }}
    >
      <h3
        style={{
          fontSize: 24,
          color: "#333",
          margin: "0 0 20px 0",
          borderBottom: "2px solid #6366f1",
          paddingBottom: 12,
        }}
      >
        {title}
      </h3>
      {items.map((item, index) => {
        const itemOpacity = interpolate(
          frame,
          [startFrame + 0.5 * fps + index * 0.3 * fps, startFrame + 0.8 * fps + index * 0.3 * fps],
          [0, 1],
          { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
        );

        return (
          <div
            key={index}
            style={{
              display: "flex",
              marginBottom: 12,
              opacity: itemOpacity,
            }}
          >
            <div
              style={{
                width: "40%",
                color: "#666",
                fontSize: 18,
                fontWeight: 500,
              }}
            >
              {item.label}
            </div>
            <div
              style={{
                width: "60%",
                color: "#6366f1",
                fontSize: 18,
                fontFamily: "'Noto Sans Mono CJK SC', 'PingFang SC', monospace",
                fontWeight: 600,
              }}
            >
              {item.value}
            </div>
          </div>
        );
      })}
    </div>
  );
};

// 飞书网页配置界面模拟
const FeishuWebUI: React.FC<{ frame: number; startFrame: number; fps: number }> = ({
  frame,
  startFrame,
  fps,
}) => {
  const opacity = interpolate(frame, [startFrame, startFrame + 0.5 * fps], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        backgroundColor: "#f5f6f7",
        borderRadius: 12,
        padding: 20,
        boxShadow: "0 15px 50px rgba(0,0,0,0.2)",
        opacity,
        fontFamily: "PingFang SC, Microsoft YaHei, sans-serif",
      }}
    >
      {/* 飞书开放平台头部 */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          marginBottom: 20,
          paddingBottom: 15,
          borderBottom: "1px solid #e0e0e0",
        }}
      >
        <div
          style={{
            width: 32,
            height: 32,
            backgroundColor: "#00d6b9",
            borderRadius: 6,
            marginRight: 12,
          }}
        />
        <span style={{ fontSize: 20, color: "#333", fontWeight: "bold" }}>
          飞书开放平台
        </span>
      </div>

      {/* 配置项 */}
      <div style={{ display: "flex", flexDirection: "column", gap: 15 }}>
        {/* App ID */}
        <div>
          <label
            style={{
              fontSize: 14,
              color: "#666",
              display: "block",
              marginBottom: 6,
            }}
          >
            App ID
          </label>
          <div
            style={{
              backgroundColor: "#fff",
              border: "1px solid #ddd",
              borderRadius: 6,
              padding: "10px 14px",
              fontSize: 16,
              color: "#333",
              fontFamily: "'Noto Sans Mono CJK SC', 'PingFang SC', monospace",
            }}
          >
            cli_xxxxxxxxxxxxx
          </div>
        </div>

        {/* App Secret */}
        <div>
          <label
            style={{
              fontSize: 14,
              color: "#666",
              display: "block",
              marginBottom: 6,
            }}
          >
            App Secret
          </label>
          <div
            style={{
              backgroundColor: "#fff",
              border: "1px solid #ddd",
              borderRadius: 6,
              padding: "10px 14px",
              fontSize: 16,
              color: "#333",
              fontFamily: "'Noto Sans Mono CJK SC', 'PingFang SC', monospace",
            }}
          >
            ••••••••••••••••
          </div>
        </div>

        {/* 事件订阅 */}
        <div>
          <label
            style={{
              fontSize: 14,
              color: "#666",
              display: "block",
              marginBottom: 6,
            }}
          >
            事件订阅
          </label>
          <div
            style={{
              backgroundColor: "#fff",
              border: "1px solid #ddd",
              borderRadius: 6,
              padding: "12px 14px",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", marginBottom: 8 }}>
              <div style={{ width: 16, height: 16, backgroundColor: "#00d6b9", borderRadius: 3, marginRight: 8 }} />
              <span style={{ fontSize: 15, color: "#333" }}>使用长连接接收事件 (WebSocket)</span>
            </div>
            <div style={{ paddingLeft: 24, fontSize: 14, color: "#666" }}>
              ✓ im.message.receive_v1 (接收消息)
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// 开场标题
const Intro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const scale = spring({
    frame,
    fps,
    config: { damping: 12, stiffness: 80 },
  });

  const subtitleOpacity = interpolate(frame, [0.5 * fps, 1 * fps], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        top: "50%",
        left: "50%",
        transform: `translate(-50%, -50%) scale(${scale})`,
        textAlign: "center",
      }}
    >
      <h1
        style={{
          fontSize: 80,
          fontWeight: "bold",
          color: "#fff",
          margin: 0,
          textShadow: "0 0 60px #6366f180",
        }}
      >
        OpenClaw
      </h1>
      <p
        style={{
          fontSize: 32,
          color: "#888",
          marginTop: 16,
          opacity: subtitleOpacity,
        }}
      >
        完整安装配置教程 · Qwen + 飞书
      </p>
    </div>
  );
};

// 主视频组件
export const OpenClawTutorial: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();

  return (
    <AbsoluteFill
      style={{
        background: "linear-gradient(135deg, #0f0f1a 0%, #1a1a2e 50%, #16213e 100%)",
        fontFamily: "PingFang SC, Microsoft YaHei, sans-serif",
        padding: 40,
      }}
    >
      {/* 背景装饰 */}
      <div
        style={{
          position: "absolute",
          width: 400,
          height: 400,
          borderRadius: "50%",
          background: "radial-gradient(circle, #6366f120 0%, transparent 70%)",
          top: -100,
          right: -100,
        }}
      />
      <div
        style={{
          position: "absolute",
          width: 300,
          height: 300,
          borderRadius: "50%",
          background: "radial-gradient(circle, #6366f115 0%, transparent 70%)",
          bottom: -50,
          left: -50,
        }}
      />

      {/* 开场标题 - 0 到 4 秒 */}
      <Sequence from={0} durationInFrames={4 * fps}>
        <Intro />
      </Sequence>

      {/* 步骤 1: 环境检查 - 4 到 9 秒 */}
      <Sequence from={4 * fps} durationInFrames={5 * fps}>
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: "100%",
            maxWidth: 1000,
          }}
        >
          <StepTitle title="环境检查" step={1} startFrame={4 * fps} />
          <Terminal
            lines={[
              { text: "$ node --version", delay: 0 * fps, color: "#61afef" },
              { text: "v22.0.0", delay: 0.6 * fps, color: "#98c379" },
              { text: "", delay: 1 * fps },
              { text: "$ git --version", delay: 1.3 * fps, color: "#61afef" },
              { text: "git version 2.39.0", delay: 1.9 * fps, color: "#98c379" },
              { text: "", delay: 2.2 * fps },
              { text: "$ npm --version", delay: 2.8 * fps, color: "#61afef" },
              { text: "10.0.0", delay: 3.4 * fps, color: "#98c379" },
              { text: "", delay: 3.8 * fps },
              { text: "✅ 环境检查通过！", delay: 4.2 * fps, color: "#98c379" },
            ]}
          />
        </div>
      </Sequence>

      {/* 步骤 2: 安装 OpenClaw - 9 到 14 秒 */}
      <Sequence from={9 * fps} durationInFrames={5 * fps}>
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: "100%",
            maxWidth: 1000,
          }}
        >
          <StepTitle title="安装 OpenClaw" step={2} startFrame={9 * fps} />
          <Terminal
            lines={[
              { text: "$ npm install -g openclaw", delay: 0 * fps, color: "#61afef" },
              { text: "npm WARN deprecated...", delay: 0.8 * fps, color: "#e5c07b" },
              { text: "added 156 packages in 23s", delay: 2 * fps, color: "#98c379" },
              { text: "", delay: 2.5 * fps },
              { text: "$ openclaw --version", delay: 3 * fps, color: "#61afef" },
              { text: "OpenClaw v2026.3.7", delay: 3.6 * fps, color: "#98c379" },
              { text: "", delay: 4 * fps },
              { text: "✅ 安装成功！", delay: 4.4 * fps, color: "#98c379" },
            ]}
          />
        </div>
      </Sequence>

      {/* 步骤 3: 启动 QuickStart - 14 到 20 秒 */}
      <Sequence from={14 * fps} durationInFrames={6 * fps}>
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: "100%",
            maxWidth: 1000,
          }}
        >
          <StepTitle title="启动 QuickStart" step={3} startFrame={14 * fps} />
          <Terminal
            lines={[
              { text: "$ openclaw quickstart", delay: 0 * fps, color: "#61afef" },
              { text: "", delay: 0.6 * fps },
              { text: "🤖 Welcome to OpenClaw!", delay: 1 * fps, color: "#6366f1" },
              { text: "", delay: 1.4 * fps },
              { text: "? 选择配置模式:", delay: 1.8 * fps, color: "#e5c07b" },
              { text: "  ❯ QuickStart (快速开始)", delay: 2.3 * fps, color: "#61afef" },
              { text: "    Advanced (高级配置)", delay: 2.3 * fps, color: "#61afef" },
              { text: "", delay: 3.3 * fps },
              { text: "→ 已选择: QuickStart", delay: 3.8 * fps, color: "#98c379" },
              { text: "", delay: 4.2 * fps },
              { text: "📋 正在检测本地环境...", delay: 4.6 * fps, color: "#e5c07b" },
            ]}
          />
        </div>
      </Sequence>

      {/* 步骤 4: 配置 Qwen 模型 - 20 到 27 秒 */}
      <Sequence from={20 * fps} durationInFrames={7 * fps}>
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: "100%",
            maxWidth: 1000,
          }}
        >
          <StepTitle title="配置 Qwen 模型" step={4} startFrame={20 * fps} />
          <Terminal
            lines={[
              { text: "? 选择模型提供商:", delay: 0 * fps, color: "#e5c07b" },
              { text: "  ○ OpenAI (GPT-4)", delay: 0.4 * fps, color: "#61afef" },
              { text: "  ○ Anthropic (Claude)", delay: 0.4 * fps, color: "#61afef" },
              { text: "  ❯ Qwen (通义千问)", delay: 0.4 * fps, color: "#61afef" },
              { text: "  ○ DeepSeek", delay: 0.4 * fps, color: "#61afef" },
              { text: "", delay: 1.8 * fps },
              { text: "→ 已选择: Qwen", delay: 2.2 * fps, color: "#98c379" },
              { text: "", delay: 2.6 * fps },
              { text: "? 请输入 DashScope API Key:", delay: 3 * fps, color: "#e5c07b" },
              { text: "sk-*********************", delay: 4 * fps, color: "#98c379" },
              { text: "", delay: 5 * fps },
              { text: "✅ API Key 验证成功！", delay: 5.5 * fps, color: "#98c379" },
              { text: "📍 获取地址: dashscope.aliyun.com", delay: 6 * fps, color: "#666" },
            ]}
          />
        </div>
      </Sequence>

      {/* 步骤 5: 飞书开放平台配置 - 27 到 37 秒 */}
      <Sequence from={27 * fps} durationInFrames={10 * fps}>
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: "100%",
            maxWidth: 1100,
          }}
        >
          <StepTitle
            title="飞书开放平台配置"
            step={5}
            startFrame={27 * fps}
            description="访问 open.feishu.cn 创建企业自建应用"
          />

          <div style={{ display: "flex", gap: 30, alignItems: "flex-start" }}>
            {/* 左侧：步骤说明 */}
            <div style={{ flex: 1 }}>
              <Terminal
                lines={[
                  { text: "1️⃣ 登录飞书开放平台", delay: 0 * fps, color: "#e5c07b" },
                  { text: "   → open.feishu.cn", delay: 0.5 * fps, color: "#98c379" },
                  { text: "", delay: 1 * fps },
                  { text: "2️⃣ 创建企业自建应用", delay: 1.3 * fps, color: "#e5c07b" },
                  { text: "   → 填写应用名称和描述", delay: 1.8 * fps, color: "#98c379" },
                  { text: "", delay: 2.3 * fps },
                  { text: "3️⃣ 获取凭证", delay: 2.6 * fps, color: "#e5c07b" },
                  { text: "   → App ID + App Secret", delay: 3.1 * fps, color: "#98c379" },
                  { text: "", delay: 3.6 * fps },
                  { text: "4️⃣ 配置事件订阅", delay: 3.9 * fps, color: "#e5c07b" },
                  { text: "   → 选择「使用长连接」", delay: 4.4 * fps, color: "#98c379" },
                  { text: "   → 添加 im.message.receive_v1", delay: 5 * fps, color: "#98c379" },
                  { text: "", delay: 5.6 * fps },
                  { text: "5️⃣ 配置权限", delay: 6 * fps, color: "#e5c07b" },
                  { text: "   → im:message (发送消息)", delay: 6.5 * fps, color: "#98c379" },
                  { text: "   → im:user (获取用户)", delay: 7 * fps, color: "#98c379" },
                  { text: "   → im:chat (群组信息)", delay: 7.5 * fps, color: "#98c379" },
                  { text: "", delay: 8.1 * fps },
                  { text: "6️⃣ 发布应用", delay: 8.5 * fps, color: "#e5c07b" },
                ]}
              />
            </div>

            {/* 右侧：飞书配置界面 */}
            <div style={{ flex: 1 }}>
              <FeishuWebUI frame={frame} startFrame={29 * fps} fps={fps} />
            </div>
          </div>
        </div>
      </Sequence>

      {/* 步骤 6: 在 OpenClaw 中配置飞书 - 37 到 46 秒 */}
      <Sequence from={37 * fps} durationInFrames={9 * fps}>
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: "100%",
            maxWidth: 1000,
          }}
        >
          <StepTitle title="配置飞书 Channel" step={6} startFrame={37 * fps} />
          <Terminal
            lines={[
              { text: "? 选择消息渠道:", delay: 0 * fps, color: "#e5c07b" },
              { text: "  ○ Telegram", delay: 0.4 * fps, color: "#61afef" },
              { text: "  ❯ 飞书 (Feishu)", delay: 0.4 * fps, color: "#61afef" },
              { text: "  ○ Discord", delay: 0.4 * fps, color: "#61afef" },
              { text: "  ○ Slack", delay: 0.4 * fps, color: "#61afef" },
              { text: "", delay: 1.8 * fps },
              { text: "→ 已选择: 飞书", delay: 2.2 * fps, color: "#98c379" },
              { text: "", delay: 2.6 * fps },
              { text: "📱 正在安装飞书插件...", delay: 3 * fps, color: "#e5c07b" },
              { text: "$ openclaw plugins install @openclaw/feishu", delay: 3.5 * fps, color: "#61afef" },
              { text: "✅ 飞书插件安装成功", delay: 4.8 * fps, color: "#98c379" },
              { text: "", delay: 5.2 * fps },
              { text: "? 请输入飞书应用凭证:", delay: 5.6 * fps, color: "#e5c07b" },
              { text: "App ID: cli_xxxxxxxxxxxxx", delay: 6.5 * fps, color: "#98c379" },
              { text: "App Secret: **********************", delay: 7.5 * fps, color: "#98c379" },
              { text: "Bot Name: 我的AI助手", delay: 8.2 * fps, color: "#98c379" },
              { text: "", delay: 8.6 * fps },
              { text: "✅ 飞书配置完成！", delay: 8.8 * fps, color: "#98c379" },
            ]}
          />
        </div>
      </Sequence>

      {/* 步骤 7: 启动 Gateway - 46 到 54 秒 */}
      <Sequence from={46 * fps} durationInFrames={8 * fps}>
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: "100%",
            maxWidth: 1000,
          }}
        >
          <StepTitle title="启动 OpenClaw Gateway" step={7} startFrame={46 * fps} />
          <Terminal
            lines={[
              { text: "$ openclaw gateway start", delay: 0 * fps, color: "#61afef" },
              { text: "", delay: 0.7 * fps },
              { text: "🚀 OpenClaw Gateway 正在启动...", delay: 1 * fps, color: "#e5c07b" },
              { text: "", delay: 1.8 * fps },
              { text: "✓ Qwen 模型已连接", delay: 2.2 * fps, color: "#98c379" },
              { text: "✓ 飞书 WebSocket 连接成功", delay: 2.8 * fps, color: "#98c379" },
              { text: "✓ 事件监听: im.message.receive_v1", delay: 3.4 * fps, color: "#98c379" },
              { text: "", delay: 4 * fps },
              { text: "🎉 OpenClaw Gateway 运行中！", delay: 4.4 * fps, color: "#6366f1" },
              { text: "", delay: 5 * fps },
              { text: "📍 Web UI: http://localhost:3000", delay: 5.4 * fps, color: "#6366f1" },
              { text: "📍 Gateway: http://localhost:8080", delay: 5.9 * fps, color: "#6366f1" },
              { text: "", delay: 6.5 * fps },
              { text: "按 Ctrl+C 停止服务", delay: 6.9 * fps, color: "#666" },
            ]}
          />
        </div>
      </Sequence>

      {/* 步骤 8: 在飞书中使用 - 54 到 62 秒 */}
      <Sequence from={54 * fps} durationInFrames={8 * fps}>
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: "100%",
            maxWidth: 900,
          }}
        >
          <StepTitle title="在飞书中对话" step={8} startFrame={54 * fps} />

          {/* 模拟飞书对话界面 */}
          <div
            style={{
              backgroundColor: "#f5f5f5",
              borderRadius: 16,
              padding: 25,
              boxShadow: "0 20px 60px rgba(0,0,0,0.3)",
            }}
          >
            {/* 飞书头部 */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                marginBottom: 20,
                paddingBottom: 16,
                borderBottom: "1px solid #e0e0e0",
              }}
            >
              <div
                style={{
                  width: 45,
                  height: 45,
                  borderRadius: "50%",
                  backgroundColor: "#6366f1",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 22,
                }}
              >
                🤖
              </div>
              <div style={{ marginLeft: 12 }}>
                <div style={{ fontSize: 18, fontWeight: "bold", color: "#333" }}>我的AI助手</div>
                <div style={{ fontSize: 13, color: "#999" }}>OpenClaw · Qwen</div>
              </div>
            </div>

            {/* 对话内容 */}
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              {/* 用户消息 */}
              <div
                style={{
                  alignSelf: "flex-end",
                  backgroundColor: "#6366f1",
                  color: "#fff",
                  padding: "12px 18px",
                  borderRadius: 18,
                  borderBottomRightRadius: 4,
                  maxWidth: "70%",
                  opacity: interpolate(frame, [54 * fps, 55 * fps], [0, 1], {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                  }),
                }}
              >
                帮我用 TypeScript 写一个快速排序
              </div>

              {/* AI 回复 */}
              <div
                style={{
                  alignSelf: "flex-start",
                  backgroundColor: "#fff",
                  color: "#333",
                  padding: "12px 18px",
                  borderRadius: 18,
                  borderBottomLeftRadius: 4,
                  maxWidth: "80%",
                  boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
                  opacity: interpolate(frame, [55.5 * fps, 57 * fps], [0, 1], {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                  }),
                }}
              >
                <div style={{ fontSize: 15, lineHeight: 1.6 }}>
                  好的，这是 TypeScript 快速排序实现：
                  <br />
                  <br />
                  <code
                    style={{
                      backgroundColor: "#f0f0f0",
                      padding: "6px 10px",
                      borderRadius: 6,
                      fontSize: 13,
                      display: "block",
                      marginTop: 8,
                    }}
                  >
                    {"function quickSort<T>(arr: T[]): T[] {"}
                    <br />
                    {"  if (arr.length <= 1) return arr;"}
                    <br />
                    {"  // ... 完整实现"}
                    <br />
                    {"}"}
                  </code>
                </div>
              </div>
            </div>

            {/* 输入框提示 */}
            <div
              style={{
                marginTop: 20,
                paddingTop: 16,
                borderTop: "1px solid #e0e0e0",
                fontSize: 14,
                color: "#999",
                opacity: interpolate(frame, [58 * fps, 59 * fps], [0, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                }),
              }}
            >
              💡 直接在飞书中 @机器人 或私聊对话
            </div>
          </div>
        </div>
      </Sequence>

      {/* 结尾 - 62 到 70 秒 */}
      <Sequence from={62 * fps} durationInFrames={8 * fps}>
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: `translate(-50%, -50%) scale(${interpolate(frame, [62 * fps, 63 * fps], [0.8, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            })})`,
            textAlign: "center",
          }}
        >
          <h1
            style={{
              fontSize: 65,
              fontWeight: "bold",
              color: "#fff",
              margin: 0,
              textShadow: "0 0 60px #6366f180",
            }}
          >
            🎉 配置完成！
          </h1>
          <p
            style={{
              fontSize: 28,
              color: "#888",
              marginTop: 25,
              opacity: interpolate(frame, [63 * fps, 64 * fps], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
            }}
          >
            OpenClaw + Qwen + 飞书
          </p>
          <div
            style={{
              marginTop: 35,
              display: "flex",
              gap: 30,
              justifyContent: "center",
              opacity: interpolate(frame, [64 * fps, 65 * fps], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
            }}
          >
            <div style={{ textAlign: "center" }}>
              <div style={{ fontSize: 36 }}>📖</div>
              <div style={{ fontSize: 16, color: "#666", marginTop: 8 }}>文档</div>
              <div style={{ fontSize: 14, color: "#6366f1" }}>openclaw.ai</div>
            </div>
            <div style={{ textAlign: "center" }}>
              <div style={{ fontSize: 36 }}>🐙</div>
              <div style={{ fontSize: 16, color: "#666", marginTop: 8 }}>GitHub</div>
              <div style={{ fontSize: 14, color: "#6366f1" }}>github.com/openclaw</div>
            </div>
            <div style={{ textAlign: "center" }}>
              <div style={{ fontSize: 36 }}>💬</div>
              <div style={{ fontSize: 16, color: "#666", marginTop: 8 }}>社区</div>
              <div style={{ fontSize: 14, color: "#6366f1" }}>加入讨论</div>
            </div>
          </div>
        </div>
      </Sequence>

      {/* 进度条 */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          height: 5,
          width: `${Math.min(100, (frame / (70 * fps)) * 100)}%`,
          backgroundColor: "#6366f1",
        }}
      />

      {/* 底部提示 */}
      <div
        style={{
          position: "absolute",
          bottom: 30,
          left: 0,
          right: 0,
          textAlign: "center",
        }}
      >
        <p style={{ color: "#555", fontSize: 16, margin: 0 }}>
          📺 Remotion Tutorial | OpenClaw v2026.3 | openclaw.ai
        </p>
      </div>
    </AbsoluteFill>
  );
};
