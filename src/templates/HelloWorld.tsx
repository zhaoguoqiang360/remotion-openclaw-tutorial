import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
} from "remotion";

interface HelloWorldProps {
  title: string;
  subtitle: string;
}

export const HelloWorld: React.FC<HelloWorldProps> = ({ title, subtitle }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // 标题动画
  const titleScale = spring({
    frame,
    fps,
    config: { damping: 12 },
  });

  // 副标题淡入
  const subtitleOpacity = interpolate(frame, [30, 50], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "PingFang SC, Microsoft YaHei, sans-serif",
      }}
    >
      <h1
        style={{
          fontSize: 80,
          color: "#fff",
          margin: 0,
          transform: `scale(${titleScale})`,
          textShadow: "0 4px 20px rgba(0,0,0,0.3)",
        }}
      >
        {title}
      </h1>
      <p
        style={{
          fontSize: 40,
          color: "rgba(255,255,255,0.9)",
          marginTop: 20,
          opacity: subtitleOpacity,
        }}
      >
        {subtitle}
      </p>
    </AbsoluteFill>
  );
};
