const { renderMedia } = require('@remotion/renderer');
const path = require('path');

async function render() {
  console.log('Starting render...');

  try {
    const composition = await renderMedia({
      composition: {
        id: 'openclaw-tutorial',
        width: 1920,
        height: 1080,
        fps: 30,
        durationInFrames: 2100,
      },
      serveUrl: path.join(__dirname, '..', 'src', 'index.ts'),
      codec: 'h264',
      outputLocation: path.join(__dirname, '..', 'out', 'openclaw-tutorial.mp4'),
      quality: 90,
      onProgress: ({ progress }) => {
        console.log(`Progress: ${(progress * 100).toFixed(1)}%`);
      },
    });

    console.log('Render completed:', composition);
  } catch (error) {
    console.error('Render failed:', error);
    process.exit(1);
  }
}

render();
