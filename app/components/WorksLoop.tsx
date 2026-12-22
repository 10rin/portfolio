'use client';

import Link from "next/link";
import { useEffect, useRef } from "react";

type Item = { id: string; title: string; date?: string; thumb: string; bgColor?: string };

// トップページの作品の行。自動では動かない。横にスクロールすると、端まで行っても最初に戻ってつながり、回り続ける。
// 同じ並びを3回続けて置き、真ん中の1回分を見ている状態を保つ（端に近づいたら1回分だけ位置をずらす。見た目は変わらない）。
// マウスのホイールの縦の動きも横スクロールにする。
// スマホ（768px未満）では、横の行の代わりに縦2列のグリッドで並べ、作品名をその下に出す（タッチではホバーがないため）。
export default function WorksLoop({ items }: { items: Item[] }) {
  return (
    <>
      <WorksGrid items={items} />
      <WorksRow items={items} />
    </>
  );
}

function WorksGrid({ items }: { items: Item[] }) {
  return (
    <ul className="md:hidden grid grid-cols-2 gap-x-[var(--gutter)] gap-y-[16px] px-[var(--edge)]">
      {items.map((item) => (
        <li key={item.id}>
          <Link href={`/works/${item.id}`} className="block">
            <div
              className="relative aspect-[4/3] overflow-hidden bg-surface"
              style={item.bgColor ? { backgroundColor: item.bgColor } : undefined}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={item.thumb} alt={item.title} className="absolute inset-0 w-full h-full object-cover" loading="lazy" />
            </div>
            <p className="mt-[4px] text-meta">{item.title}</p>
          </Link>
        </li>
      ))}
    </ul>
  );
}

function WorksRow({ items }: { items: Item[] }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const one = () => el.scrollWidth / 3; // 1回分の幅
    el.scrollLeft = one();
    // 今どこを見ているか（全体の幅に対する割合）。ウィンドウの幅が変わって作品の幅が変わっても、同じ作品が見えるように使う。
    // スマホ幅で隠れているときは幅が0なので、真ん中の1回分の始まり（1/3）にしておく
    let ratio = el.scrollWidth ? el.scrollLeft / el.scrollWidth : 1 / 3;

    const onScroll = () => {
      const w = one();
      if (el.scrollLeft < w * 0.5) el.scrollLeft += w;
      else if (el.scrollLeft > w * 1.5) el.scrollLeft -= w;
      if (el.scrollWidth) ratio = el.scrollLeft / el.scrollWidth;
    };
    // 作品の行の幅が変わったら（ウィンドウの幅の変更）、同じ割合の位置に戻す
    const ro = new ResizeObserver(() => {
      el.scrollLeft = ratio * el.scrollWidth;
    });
    if (el.firstElementChild) ro.observe(el.firstElementChild);
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
        e.preventDefault();
        el.scrollLeft += e.deltaY;
      }
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => {
      ro.disconnect();
      el.removeEventListener("scroll", onScroll);
      el.removeEventListener("wheel", onWheel);
    };
  }, []);

  return (
    <div ref={ref} className="hidden md:block relative z-10 overflow-x-auto no-scrollbar">
      <ul className="flex w-max">
        {[0, 1, 2].map((copy) =>
          items.map((item) => (
            // 1枚の幅（右の隙間を含む）：画面の幅に合わせてなめらかに変わる（スマホとPCの切り替えで急に変わらない）。
            // 狭い画面では画面の45%（最大228px）、広い画面では 5vw+156px の大きいほう（1440px幅で約228px）。最小176px・最大300px。
            // 横長で低い画面では、画面の高さの40%を超えない
            <li
              key={`${copy}-${item.id}`}
              aria-hidden={copy === 1 ? undefined : true}
              className="shrink-0 pr-[var(--gutter)] w-[clamp(176px,min(max(min(45vw,228px),5vw_+_156px),40svh),300px)]"
            >
              <Link
                href={`/works/${item.id}`}
                tabIndex={copy === 1 ? undefined : -1}
                className="group relative block aspect-[4/3] overflow-hidden bg-surface"
                style={item.bgColor ? { backgroundColor: item.bgColor } : undefined}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={item.thumb}
                  alt={copy === 1 ? item.title : ""}
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 flex flex-col justify-end p-[8px] bg-black/40 text-accent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <p className="text-base">{item.title}</p>
                  {item.date && <p className="text-meta">{item.date}</p>}
                </div>
              </Link>
            </li>
          ))
        )}
      </ul>
    </div>
  );
}
