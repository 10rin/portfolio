// スクリーンショットにブラウザ風の枠（タイトルバー、3つの丸、URL欄、角丸、影、背景）を付けてPNGで書き出す。
// 元の画像には書き込まない。サイトに載せるときは、このあと npm run img で縮小する。
// 使い方: npm run mockup -- <スクショ> <出力.png> [--url 10rin.github.io/timesector-web] [--bg "#ffffff"]
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const args = process.argv.slice(2);
const opt = (name, def) => {
  const i = args.indexOf(name);
  if (i === -1) return def;
  const v = args[i + 1];
  args.splice(i, 2);
  return v;
};
const url = opt("--url", "");
const bg = opt("--bg", "#ffffff");
const [input, output] = args;

if (!input || !output) {
  console.error('使い方: npm run mockup -- <スクショ> <出力.png> [--url ...] [--bg "#ffffff"]');
  process.exit(1);
}
if (path.resolve(input) === path.resolve(output)) {
  console.error("入力と出力が同じです。元の画像は上書きしません。");
  process.exit(1);
}

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const shot = sharp(input).rotate().toColorspace("srgb");
const { width: W, height: H } = await shot.metadata();

// 大きさはすべてスクショの幅に対する比率で決める（どの解像度でも同じ見た目になる）
const bar = Math.round(W * 0.03); // タイトルバーの高さ
const r = Math.round(W * 0.01); // 角丸の半径
const pad = Math.round(W * 0.06); // 周りの余白
const winH = H + bar;
const dot = bar * 0.14; // 丸の半径
const dotX = bar * 0.55;
const pillW = Math.round(W * 0.36);
const pillH = Math.round(bar * 0.56);
const pillX = Math.round((W - pillW) / 2);
const pillY = Math.round((bar - pillH) / 2);
const font = Math.round(pillH * 0.52);

// タイトルバー
const barSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${bar}">
  <rect width="${W}" height="${bar}" fill="#f2f2f2"/>
  <line x1="0" y1="${bar - 0.5}" x2="${W}" y2="${bar - 0.5}" stroke="#dcdcdc" stroke-width="1"/>
  <circle cx="${dotX}" cy="${bar / 2}" r="${dot}" fill="#ff5f57"/>
  <circle cx="${dotX + dot * 3.2}" cy="${bar / 2}" r="${dot}" fill="#febc2e"/>
  <circle cx="${dotX + dot * 6.4}" cy="${bar / 2}" r="${dot}" fill="#28c840"/>
  ${url ? `<rect x="${pillX}" y="${pillY}" width="${pillW}" height="${pillH}" rx="${pillH / 2}" fill="#e4e4e4"/>
  <text x="${W / 2}" y="${bar / 2}" dominant-baseline="central" text-anchor="middle"
    font-family="Helvetica Neue, Helvetica, Arial, sans-serif" font-size="${font}" fill="#6b6b6b">${esc(url)}</text>` : ""}
</svg>`;

// ウィンドウ（タイトルバー＋スクショ）を作り、角を丸めて枠線を付ける
const windowBuf = await sharp({ create: { width: W, height: winH, channels: 4, background: "#ffffff" } })
  .composite([
    { input: Buffer.from(barSvg), top: 0, left: 0 },
    { input: await shot.png().toBuffer(), top: bar, left: 0 },
    {
      input: Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${winH}">
        <rect width="${W}" height="${winH}" rx="${r}" fill="#fff"/></svg>`),
      blend: "dest-in",
    },
    {
      input: Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${winH}">
        <rect x="0.5" y="0.5" width="${W - 1}" height="${winH - 1}" rx="${r}" fill="none" stroke="#d9d9d9" stroke-width="1.5"/></svg>`),
    },
  ])
  .png()
  .toBuffer();

// 背景と影
const outW = W + pad * 2;
const outH = winH + pad * 2;
const blur = Math.round(W * 0.012);
const shadowSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="${outW}" height="${outH}">
  <defs><filter id="s" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="${blur}"/></filter></defs>
  <rect x="${pad}" y="${pad + blur * 0.6}" width="${W}" height="${winH}" rx="${r}" fill="#000" fill-opacity="0.18" filter="url(#s)"/>
</svg>`;

fs.mkdirSync(path.dirname(output), { recursive: true });
await sharp({ create: { width: outW, height: outH, channels: 3, background: bg } })
  .composite([
    { input: Buffer.from(shadowSvg), top: 0, left: 0 },
    { input: windowBuf, top: pad, left: pad },
  ])
  .png()
  .toFile(output);

console.log(`${output}: ${outW}×${outH}px（スクショ ${W}×${H}px）`);
