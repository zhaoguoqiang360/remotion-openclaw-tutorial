import { Config } from "@remotion/cli/config";

// Remotion 配置
Config.setVideoImageFormat("jpeg");
Config.setOverwriteOutput(true);

// 默认渲染配置
Config.setChromiumOpenGlRenderer("swiftshader");
