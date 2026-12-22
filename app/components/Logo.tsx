// サイトのマーク（ファビコン app/icon.svg と同じ形）。ふだんはグレーの線だけ、ホバー中と active のときは線も中も差し色のピンク。
// 線の太さは表示の大きさに関係なく 1.2px（vector-effect）
export default function Logo({ className = "", active = false }: { className?: string; active?: boolean }) {
  return (
    <svg
      viewBox="-1 -1 321 396"
      aria-hidden="true"
      strokeWidth={1.2}
      className={`transition-colors duration-300 ${active ? "fill-accent stroke-accent" : "fill-transparent stroke-sub hover:fill-accent hover:stroke-accent"} ${className}`}
    >
      <path vectorEffect="non-scaling-stroke" d="M186.768 394L125.58 388.202V309.431L150.962 192.525L170.714 86.8876L211.299 13.6455L246.298 39.2926V113.649L211.299 257.8H279.35L319 265.767L303.335 309.431L194.129 338.262L186.768 394Z" />
      <path vectorEffect="non-scaling-stroke" d="M16.3466 0L64.8995 19.2795V136.185L37.3495 205.274L2.82172 182.666L0 48.8581L16.3466 0Z" />
    </svg>
  );
}
