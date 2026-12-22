// サイト用に画像を縮小・圧縮して書き出す。元の画像には書き込まない。
// 使い方: npm run img -- <入力> <出力.jpg> [--max 1600] [--kb 200]
//   --max  長辺の最大px（既定 1600）
//   --kb   目標のファイルサイズKB（既定 200）。品質85から下げていき、これ以下になったら止める
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const args = process.argv.slice(2);
const opt = (name, def) => {
  const i = args.indexOf(name);
  if (i === -1) return def;
  const v = Number(args[i + 1]);
  args.splice(i, 2);
  return v;
};
const max = opt("--max", 1600);
const kb = opt("--kb", 200);
const [input, output] = args;

if (!input || !output) {
  console.error("使い方: npm run img -- <入力> <出力.jpg> [--max 1600] [--kb 200]");
  process.exit(1);
}
if (path.resolve(input) === path.resolve(output)) {
  console.error("入力と出力が同じです。元の画像は上書きしません。");
  process.exit(1);
}

const base = sharp(input)
  .rotate() // EXIFの向きを反映
  .resize({ width: max, height: max, fit: "inside", withoutEnlargement: true })
  .toColorspace("srgb");

let buf;
let quality = 85;
for (; quality >= 40; quality -= 5) {
  buf = await base.clone().jpeg({ quality, mozjpeg: true }).toBuffer();
  if (buf.length <= kb * 1024) break;
}

fs.mkdirSync(path.dirname(output), { recursive: true });
fs.writeFileSync(output, buf);
const meta = await sharp(buf).metadata();
const over = buf.length > kb * 1024 ? `（品質40でも ${kb}KB を超えています。--max を小さくしてください）` : "";
console.log(`${output}: ${meta.width}×${meta.height}px, ${Math.round(buf.length / 1024)}KB, quality ${Math.max(quality, 40)}${over}`);
