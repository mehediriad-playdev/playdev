export const FPS = 30;
export const W = 1920;
export const H = 1080;
export const AUDIO_SEC = 215.484;
export const TOTAL_FRAMES = Math.ceil(AUDIO_SEC * FPS);

// সিনের শুরুর সময় (সেকেন্ড) — SRT থেকে
export const SCENE_STARTS = [0, 41.38, 78.45, 99.44, 150.94, 197.1];

// যে সময়ে কলআউট বাবল / কার্ড / স্ট্যাম্প আছে, তখন নিচের ক্যাপশন লুকানো থাকবে
export const HIDE: [number, number][] = [
  [0.2, 8.9],
  [22.3, 28.1],
  [28.8, 31.1],
  [55.2, 58.8],
  [74.9, 78.3],
  [79.0, 84.7],
  [87.3, 90.8],
  [121.9, 133.2],
  [168.4, 188.9],
  [194.8, 197.2],
  [197.1, 216],
];
