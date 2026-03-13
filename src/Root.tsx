import { Composition } from "remotion";
import { HelloWorld } from "./templates/HelloWorld";
import { VoiceDrivenVideo } from "./templates/VoiceDrivenVideo";
import { OpenClawTutorial } from "./templates/OpenClawTutorial";

// 抖音/小红书竖屏尺寸
const DOUYIN = { width: 1080, height: 1920, fps: 30 };
// B站/YouTube 横屏尺寸
const BILIBILI = { width: 1920, height: 1080, fps: 30 };

export const RemotionRoot = () => {
  return (
    <>
      {/* 基础示例 - HelloWorld */}
      <Composition
        id="hello-world"
        component={HelloWorld}
        durationInFrames={90}
        {...DOUYIN}
        defaultProps={{
          title: "Hello Remotion",
          subtitle: "你的第一个视频",
        }}
      />

      {/* 语音驱动视频 - 示例 */}
      <Composition
        id="voice-video"
        component={VoiceDrivenVideo}
        durationInFrames={300}
        {...DOUYIN}
        defaultProps={{
          audioFile: "audio/demo.mp3",
          title: "语音讲解示例",
        }}
      />

      {/* OpenClaw 安装教程 - 横屏 */}
      <Composition
        id="openclaw-tutorial"
        component={OpenClawTutorial}
        durationInFrames={2100}
        {...BILIBILI}
      />
    </>
  );
};
