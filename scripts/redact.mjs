// 画像の一部を、元に戻せない形で消す（人名などの個人情報用）
// 使い方: npm run redact -- <in> <out> --box x,y,w,h [--box ...]
//   座標は画像に対する割合（0〜1）。例: --box 0.02,0.11,0.36,0.10
// 枠の部分を 1/40 に縮小してから戻し（モザイク）、さらに強くぼかして貼り戻す。
// 縮小の時点で文字の情報は失われるため、画像を保存しても読めない。メタデータも残さない。
import path from "node:path";
import sharp from "sharp";

const args = process.argv.slice(2);
const [input, output] = args.filter((a, i) => !a.startsWith("--") && args[i - 1] !== "--box");
if (!input || !output) {
  console.error("使い方: npm run redact -- <in> <out> --box x,y,w,h [--box ...]");
  process.exit(1);
}
if (path.resolve(input) === path.resolve(output)) {
  console.error("入力と出力が同じです。元の画像を残すため、別の名前にしてください。");
  process.exit(1);
}
const boxes = args.flatMap((a, i) => (a === "--box" ? [args[i + 1].split(",").map(Number)] : []));
if (!boxes.length) {
  console.error("--box が1つもありません。");
  process.exit(1);
}

const base = sharp(input).rotate();
const { width: W, height: H } = await base.metadata();
const patches = [];
for (const [x, y, w, h] of boxes) {
  const left = Math.max(0, Math.round(x * W)), top = Math.max(0, Math.round(y * H));
  const width = Math.min(W - left, Math.round(w * W)), height = Math.min(H - top, Math.round(h * H));
  const small = await sharp(input).rotate()
    .extract({ left, top, width, height })
    .resize(Math.max(1, Math.round(width / 40)), Math.max(1, Math.round(height / 40)), { fit: "fill" })
    .toBuffer();
  const input2 = await sharp(small).resize(width, height, { fit: "fill", kernel: "cubic" })
    .blur(Math.max(2, Math.min(width, height) / 12)).toBuffer();
  patches.push({ input: input2, left, top });
}
await sharp(input).rotate().composite(patches).toFile(output);
console.log(`${path.basename(output)}: ${boxes.length}か所を消しました`);
