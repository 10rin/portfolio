// スクリーンショットに iPad 風の枠（黒いベゼル、角丸の本体、銀色の縁、カメラ、影、背景）を付けてPNGで書き出す。
// 元の画像には書き込まない。サイトに載せるときは、このあと npm run img で縮小する。
// 使い方: npm run mockup:ipad -- <スクショ> <出力.png> [--bg "#ffffff"]
//   横長のスクショは横向き、縦長のスクショは縦向きの iPad になる。
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const args = process.argv.slice(2);
const i = args.indexOf("--bg");
const bg = i === -1 ? "#ffffff" : args.splice(i, 2)[1];
const [input, output] = args;
if (!input || !output) {
  console.error('使い方: npm run mockup:ipad -- <スクショ> <出力.png> [--bg "#ffffff"]');
  process.exit(1);
}
if (path.resolve(input) === path.resolve(output)) {
  console.error("入力と出力が同じです。元の画像は上書きしません。");
  process.exit(1);
}

const shot = sharp(input).rotate().toColorspace("srgb");
const { width: W, height: H } = await shot.metadata();
const S = Math.min(W, H); // 大きさはすべてスクショの短い辺に対する比率で決める

const bezel = Math.round(S * 0.055); // 黒い縁の太さ
const edge = Math.max(2, Math.round(S * 0.006)); // 銀色の縁の太さ
const screenR = Math.round(S * 0.025); // 画面の角丸
const bodyR = screenR + bezel; // 本体の角丸
const bw = W + bezel * 2, bh = H + bezel * 2; // 本体の大きさ
const pad = Math.round(S * 0.09); // 周りの余白
const blur = Math.round(S * 0.02);
const outW = bw + pad * 2, outH = bh + pad * 2;
// カメラ：長い辺の中央（横向きなら上、縦向きなら左）
const cam = W >= H ? { x: pad + bw / 2, y: pad + bezel / 2 } : { x: pad + bezel / 2, y: pad + bh / 2 };

const frameSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="${outW}" height="${outH}">
  <defs><filter id="s" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="${blur}"/></filter></defs>
  <rect x="${pad}" y="${pad + blur * 0.8}" width="${bw}" height="${bh}" rx="${bodyR}" fill="#000" fill-opacity="0.22" filter="url(#s)"/>
  <rect x="${pad}" y="${pad}" width="${bw}" height="${bh}" rx="${bodyR}" fill="#c9cacd"/>
  <rect x="${pad + edge}" y="${pad + edge}" width="${bw - edge * 2}" height="${bh - edge * 2}" rx="${bodyR - edge}" fill="#111214"/>
  <circle cx="${cam.x}" cy="${cam.y}" r="${Math.max(2, bezel * 0.09)}" fill="#2a2c30"/>
</svg>`;

// 画面（角を丸めたスクショ）
const screen = await shot
  .composite([{ input: Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}"><rect width="${W}" height="${H}" rx="${screenR}" fill="#fff"/></svg>`), blend: "dest-in" }])
  .png()
  .toBuffer();

fs.mkdirSync(path.dirname(output), { recursive: true });
await sharp({ create: { width: outW, height: outH, channels: 3, background: bg } })
  .composite([
    { input: Buffer.from(frameSvg), top: 0, left: 0 },
    { input: screen, top: pad + bezel, left: pad + bezel },
  ])
  .png()
  .toFile(output);
console.log(`${output}: ${outW}×${outH}px（スクショ ${W}×${H}px）`);
