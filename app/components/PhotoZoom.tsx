'use client';

import { useCallback, useEffect, useRef, useState } from "react";

// 作品ページの写真をクリック（タップ）すると、画面いっぱいに拡大して表示する。
// 中の写真はサーバーで描いたまま。data-zoom="番号" の付いた写真のクリックをここでまとめて受け取る。
// 拡大中：左右の矢印・キーボードの ← → ・スマホの左右スワイプで前後の写真へ。× ・Esc・背景のクリックで閉じる。
export default function PhotoZoom({
  srcs,
  className = "",
  children,
}: {
  srcs: string[];
  className?: string;
  children: React.ReactNode;
}) {
  const [index, setIndex] = useState<number | null>(null);
  const touchX = useRef<number | null>(null);
  const open = index !== null;

  const close = useCallback(() => setIndex(null), []);
  const step = useCallback(
    (d: number) => setIndex((i) => (i === null ? i : (i + d + srcs.length) % srcs.length)),
    [srcs.length]
  );

  // 拡大中はキーボードで操作でき、後ろのページはスクロールしない
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      else if (e.key === "ArrowRight") step(1);
      else if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
    };
  }, [open, close, step]);

  const onClick = (e: React.MouseEvent) => {
    const img = (e.target as HTMLElement).closest<HTMLElement>("[data-zoom]");
    if (img) setIndex(Number(img.dataset.zoom));
  };

  const many = srcs.length > 1;

  return (
    <>
      <div className={className} onClick={onClick}>
        {children}
      </div>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="写真の拡大表示"
          className="fixed inset-0 z-[100] bg-background/95 flex items-center justify-center"
          onClick={close}
          onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            if (touchX.current === null) return;
            const dx = e.changedTouches[0].clientX - touchX.current;
            touchX.current = null;
            if (many && Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={srcs[index]}
            alt=""
            className="max-w-[calc(100vw-var(--edge)*2)] max-h-[calc(100svh-96px)] w-auto h-auto object-contain"
            onClick={(e) => {
              // 写真の上のクリック：左半分で前、右半分で次（1枚だけのときは閉じる）
              e.stopPropagation();
              if (!many) return close();
              const r = e.currentTarget.getBoundingClientRect();
              step(e.clientX < r.left + r.width / 2 ? -1 : 1);
            }}
          />

          {/* 上：枚数と閉じるボタン */}
          <div className="absolute top-[var(--header-top)] left-0 right-0 grid-12 text-base pointer-events-none">
            <p className="col-span-2 text-sub">{many && `${index + 1} / ${srcs.length}`}</p>
            <button
              type="button"
              onClick={close}
              aria-label="閉じる"
              className="col-start-3 col-span-2 md:col-start-11 md:col-span-2 justify-self-end pointer-events-auto cursor-pointer hover:text-accent transition-colors"
            >
              × close
            </button>
          </div>

          {/* 左右：前後の写真へ */}
          {many && (
            <>
              <button
                type="button"
                aria-label="前の写真"
                onClick={(e) => {
                  e.stopPropagation();
                  step(-1);
                }}
                className="absolute left-[var(--edge)] top-1/2 -translate-y-1/2 text-base text-sub hover:text-accent transition-colors cursor-pointer p-[8px]"
              >
                ←
              </button>
              <button
                type="button"
                aria-label="次の写真"
                onClick={(e) => {
                  e.stopPropagation();
                  step(1);
                }}
                className="absolute right-[var(--edge)] top-1/2 -translate-y-1/2 text-base text-sub hover:text-accent transition-colors cursor-pointer p-[8px]"
              >
                →
              </button>
            </>
          )}
        </div>
      )}
    </>
  );
}
