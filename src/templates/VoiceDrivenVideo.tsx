import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  Audio,
  staticFile,
  interpolate,
} from "remotion";

interface VoiceDrivenVideoProps {
  audioFile: string;
  title: string;
}

export const VoiceDrivenVideo: React.FC<VoiceDrivenVideoProps> = ({
  audioFile,
  title,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const currentTime = frame / fps;

  // 简单的淡入动画
  const opacity = interpolate(frame, [0, 30], [0, 1], {
    extrapolateLeft: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#0a0a0f",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "PingFang SC, Microsoft YaHei, sans-serif",
      }}
    >
      {/* 音频文件 */}
      <Audio src={staticFile(audioFile)} />

      {/* 标题 */}
      <h1
        style={{
          fontSize: 60,
          color: "#fff",
          opacity,
          textAlign: "center",
          padding: "0 60px",
        }}
      >
        {title}
      </h1>

      {/* 时间显示（调试用） */}
      <p style={{ color: "#666", marginTop: 40, fontSize: 24 }}>
        {currentTime.toFixed(1)}s
      </p>

      {/* 提示 */}
      <p style={{ color: "#444", position: "absolute", bottom: 100 }}>
        把音频文件放在 public/audio/ 目录下
      </p>
    </AbsoluteFill>
  );
};
