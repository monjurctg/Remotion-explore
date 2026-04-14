import { FFmpeg } from "@ffmpeg/ffmpeg";
import { toBlobURL } from "@ffmpeg/util";

let ffmpeg: FFmpeg | null = null;

export const loadFFmpeg = async () => {
  if (ffmpeg) return ffmpeg;

  const baseURL = "https://unpkg.com/@ffmpeg/core@0.12.6/dist/umd";
  ffmpeg = new FFmpeg();

  await ffmpeg.load({
    coreURL: await toBlobURL(`${baseURL}/ffmpeg-core.js`, "text/javascript"),
    wasmURL: await toBlobURL(`${baseURL}/ffmpeg-core.wasm`, "application/wasm"),
  });

  return ffmpeg;
};

export const renderInBrowser = async (
  frames: string[], // Array of base64 images
  fps: number,
  onProgress: (progress: number) => void,
) => {
  const ffmpeg = await loadFFmpeg();

  // Write frames to virtual files
  for (let i = 0; i < frames.length; i++) {
    const data = frames[i].split(",")[1];
    const uint8Array = new Uint8Array(
      atob(data)
        .split("")
        .map((char) => char.charCodeAt(0)),
    );
    await ffmpeg.writeFile(
      `frame${i.toString().padStart(5, "0")}.png`,
      uint8Array,
    );
    onProgress(0.1 + (i / frames.length) * 0.4); // First 50% for frame writing
  }

  // Run FFmpeg to stitch images into MP4
  // -framerate ${fps} -i frame%05d.png -c:v libx264 -pix_fmt yuv420p out.mp4
  await ffmpeg.exec([
    "-framerate",
    fps.toString(),
    "-i",
    "frame%05d.png",
    "-c:v",
    "libx264",
    "-pix_fmt",
    "yuv420p",
    "out.mp4",
  ]);

  onProgress(0.9);

  const data = await ffmpeg.readFile("out.mp4");
  const blob = new Blob([data], { type: "video/mp4" });

  // Clean up
  for (let i = 0; i < frames.length; i++) {
    await ffmpeg.deleteFile(`frame${i.toString().padStart(5, "0")}.png`);
  }

  onProgress(1);
  return URL.createObjectURL(blob);
};
