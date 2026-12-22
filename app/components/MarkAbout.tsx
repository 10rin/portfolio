'use client';

import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Logo from "./Logo";
import { AboutPhoto, AboutText } from "./AboutContent";

// トップページのマーク。ホバー中は about を表示（左にテキスト、右に写真）。クリックで表示したままにし、もう一度クリックで閉じる。
// 表示したままの状態は URL の「?about」で持つ（ヘッダーの about から「/?about」に来ると、最初から表示したままになる）
export default function MarkAbout() {
  // useSearchParams を使う部分は Suspense で包む（ビルド時に必要）。読み込み前は閉じた状態で表示
  return (
    <Suspense fallback={<MarkAboutView pinned={false} onToggle={() => {}} />}>
      <MarkAboutWithUrl />
    </Suspense>
  );
}

function MarkAboutWithUrl() {
  const router = useRouter();
  const pinned = useSearchParams().has("about");
  const onToggle = () => router.replace(pinned ? "/" : "/?about", { scroll: false });
  return <MarkAboutView pinned={pinned} onToggle={onToggle} />;
}

function MarkAboutView({ pinned, onToggle }: { pinned: boolean; onToggle: () => void }) {
  const [hover, setHover] = useState(false);
  const open = hover || pinned;
  const shown = `transition-opacity duration-300 ${open ? "opacity-100" : "opacity-0 pointer-events-none"}`;

  return (
    // テキスト・マーク・写真の3つを縦の中心でそろえ、まとめて少し下にずらす（ずらす量は translate-y の値）
    // スマホでは作品が下に縦に続くので、マークの場所は画面の高さの70%に固定する
    <div className="relative z-0 h-[70svh] shrink-0 md:h-auto md:flex-1 md:min-h-0 translate-y-[6px]">
      {/* about：左端にテキスト、右端に小さな写真。縦は中央（マークと同じ中心）。
          写真はテキストの行いっぱいに伸ばし、テキストと同じ高さにする。
          入りきらないときは上端から表示して about 全体をスクロール（safe center） */}
      <div className={`grid-12 h-full overflow-y-auto [align-content:safe_center] items-start ${shown}`}>
        <div className="col-span-3 md:col-span-4">
          <AboutText />
        </div>
        {/* 写真：高さはテキストと同じ。ただし幅は 10〜12列目の3列分まで（狭い画面でマークに重ならないように）。
            幅で収まらないときは、縦横比を保って小さくし、右上に寄せる */}
        <div className="hidden md:block md:col-start-10 md:col-span-3 self-stretch relative">
          <AboutPhoto className="absolute inset-y-0 right-0 h-full w-auto max-w-full object-contain object-right-top" />
        </div>
      </div>

      {/* マーク：中央。反応するのはマークの部分だけ。
          高さは「場所の52%・312px・画面の幅の45%」のいちばん小さい値（狭い画面ではマークも幅に合わせて小さくなる） */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        {/* スマホでは about を開いている間だけマークを薄くし、重なったテキストを読めるようにする */}
        <button
          type="button"
          aria-label="about"
          aria-expanded={open}
          onMouseEnter={() => {
            // ホバーで開くのは、マウスのある幅768px以上の画面だけ。狭い画面ではマークを薄くして反応を止めるので、
            // ホバーでも開くと「開く→マークが反応しなくなる→閉じる→…」を繰り返してちらつく。狭い画面はクリック（タップ）で開く
            if (window.matchMedia("(hover: hover) and (min-width: 768px)").matches) setHover(true);
          }}
          onMouseLeave={() => setHover(false)}
          onClick={onToggle}
          className={`h-[min(52%,312px,45vw)] pointer-events-none cursor-pointer outline-none focus-visible:outline-1 focus-visible:outline-solid focus-visible:outline-accent transition-opacity duration-300 ${open ? "opacity-20 md:opacity-100" : ""}`}
        >
          {/* スマホで開いている間は、マークの下のリンク（受賞・Instagram）を押せるようにマークは反応しない。閉じるのはヘッダーの works */}
          <Logo
            active={open}
            className={`h-full w-auto pointer-events-auto ${open ? "max-md:pointer-events-none" : ""}`}
          />
        </button>
      </div>
    </div>
  );
}
