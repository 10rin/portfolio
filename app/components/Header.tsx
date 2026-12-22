'use client';

import { Suspense } from "react";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";

// year：© の年。ビルド時に layout.tsx で決めて渡す（ブラウザ側で計算すると、年をまたいだときにサーバーの HTML と食い違うため）
export default function Header({ year }: { year: number }) {
  return (
    <header className="grid-12 fixed top-[var(--header-top)] left-0 right-0 z-50 items-start text-[14px] leading-[1.45] pointer-events-none">
      {/* 1列目から：名前とメニュー */}
      <nav className="col-span-4 md:col-span-8 flex gap-[16px] pointer-events-auto">
        <Link href="/">rin_nonokawa</Link>
        {/* useSearchParams を使う部分は Suspense で包む（ビルド時に必要）。読み込み前は下線なしで表示 */}
        <Suspense fallback={<NavLinks isWorks={false} isAbout={false} />}>
          <NavLinksWithUrl />
        </Suspense>
      </nav>
      {/* 右端：© */}
      <p className="hidden md:block md:col-start-9 md:col-span-4 justify-self-end">
        © {year} rin nonokawa
      </p>
    </header>
  );
}

// about はトップページのマークをクリックした状態（/?about）へ
function NavLinksWithUrl() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const isAbout = pathname === "/" && searchParams.has("about");
  const isWorks = !isAbout && (pathname === "/" || pathname.startsWith("/works"));
  return <NavLinks isWorks={isWorks} isAbout={isAbout} />;
}

function NavLinks({ isWorks, isAbout }: { isWorks: boolean; isAbout: boolean }) {
  return (
    <>
      <Link href="/" className={isWorks ? "underline underline-offset-2" : ""}>
        works
      </Link>
      <Link href="/?about" scroll={false} className={isAbout ? "underline underline-offset-2" : ""}>
        about
      </Link>
    </>
  );
}
