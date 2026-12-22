import Image from "next/image";

// about の中身。about のページと、トップページのマークの両方で使う

function Item({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <section className="flex flex-col">
      <h2 className="text-base">{label}</h2>
      <div className="text-body">{children}</div>
    </section>
  );
}

export function AboutText() {
  return (
    <div className="flex flex-col gap-[24px]">
      <div>
        <h1 className="text-base">野々川 凜</h1>
        <p className="text-base">Rin Nonokawa</p>
      </div>

      <Item label="Origin">愛知県名古屋市</Item>

      <Item label="Affiliation">
        東京都立大学システムデザイン研究科
        <br />
        インダストリアルアート学域 修士1年 インタフェースデザインスタジオ
      </Item>

      <Item label="Achievements">
        <ul className="flex flex-col gap-[8px]">
          <li>
            <a
              href="https://newhope.g-mark.org/award/2026/26NHA030010.html"
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-2"
            >
              <span>
                2026年度グッドデザイン・ニューホープ賞 入選（情報のデザイン）timesector
              </span>
            </a>
          </li>
          <li>TMU EntreBloom ビジネスアイデアチャレンジ 2025 ATOMIca&amp;KDDI 賞受賞</li>
        </ul>
      </Item>

      <Item label="Contact">
        <a
          href="https://www.instagram.com/rin_nonokawa/"
          target="_blank"
          rel="noopener noreferrer"
          className="underline underline-offset-2"
        >
          Instagram (@rin_nonokawa)
        </a>
      </Item>
    </div>
  );
}

export function AboutPhoto({ className = "w-full h-auto", priority = false }: { className?: string; priority?: boolean }) {
  return (
    <Image
      src="/rin.jpg"
      alt="野々川 凜"
      width={1080}
      height={1440}
      className={`block ${className}`}
      priority={priority}
    />
  );
}
