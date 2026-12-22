import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProjects } from "../projects";
import PhotoZoom from "../../components/PhotoZoom";
import { siteDescription } from "../../site";

export async function generateStaticParams() {
  return getProjects().map((project) => ({ id: project.id }));
}

interface PageProps {
  params: Promise<{ id: string }>;
}

// タブの名前：「作品名 — rin_nonokawa」。SNS で共有したときのカードは、作品のサムネイルと、サイト共通の説明文
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const project = getProjects().find((p) => p.id === id);
  if (!project) return {};
  const title = `${project.title} — rin_nonokawa`;
  const description = siteDescription;
  const image = project.thumbnail ?? project.image;
  return {
    title,
    description,
    openGraph: {
      title,
      description,
      url: `/works/${project.id}`,
      siteName: "rin_nonokawa",
      locale: "ja_JP",
      type: "article",
      ...(image ? { images: [image] } : {}),
    },
  };
}

function renderTextWithLinks(text: string) {
  const regex = /\[(.*?)\]\((.*?)\)/g;
  const parts = [];
  let lastIndex = 0;
  let match;
  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIndex) parts.push(text.slice(lastIndex, match.index));
    const [, linkText, linkUrl] = match;
    parts.push(
      <Link key={match.index} href={linkUrl} className="underline underline-offset-2">
        {linkText}
      </Link>
    );
    lastIndex = regex.lastIndex;
  }
  if (lastIndex < text.length) parts.push(text.slice(lastIndex));
  return parts;
}

function youtubeId(url: string) {
  const m = url.match(/(?:v=|youtu\.be\/|embed\/)([\w-]{11})/);
  return m ? m[1] : null;
}

function Section({ label, text }: { label: string; text: string }) {
  return (
    <section className="flex flex-col gap-[4px]">
      <h2 className="text-base">{label}</h2>
      <p className="text-body whitespace-pre-wrap">{renderTextWithLinks(text)}</p>
    </section>
  );
}

export default async function ProjectPage({ params }: PageProps) {
  const { id } = await params;
  const projects = getProjects();
  const index = projects.findIndex((p) => p.id === id);
  if (index === -1) notFound();
  const project = projects[index];
  const prev = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];

  // 文字列は1枚、配列は横に並べる1行
  const photos = [project.image, ...(project.images ?? [])].filter(
    (item): item is string | string[] => Boolean(item)
  );
  const bg = project.bgColor ? { backgroundColor: project.bgColor } : undefined;
  // 拡大表示で順に送れるように、写真を上から順に1列に並べたもの。zoomIndex は写真ごとの番号
  const flat = photos.flat();
  let zoomCount = 0;
  const zoomIndex = () => zoomCount++;
  const vid = project.video ? youtubeId(project.video) : null;

  // 写真1枚の枠：横は8列分、縦は「画面の高さ − 上の余白 − 下の余白」
  const frameMaxH = "md:max-h-[calc(100vh-var(--content-top)-var(--bottom-gap))]";

  return (
    <main className="grid-12 pt-[var(--content-top)] pb-[96px] md:pb-0 items-start gap-y-[32px]">
      {/* PCでは下の余白を右の列の中に持たせる。main に付けると、最後までスクロールしたとき左の固定部分がその分押し上げられるため */}
      {/* 左：テキスト（1〜4列目）。PCでは画面に固定し、文章だけがスクロール。Prev / Next は下端に固定 */}
      <div className="col-span-4 md:col-span-4 md:sticky md:top-[var(--content-top)] md:h-[calc(100vh-var(--content-top)-var(--bottom-gap))] flex flex-col gap-[24px] md:gap-[16px]">
        <div className="md:flex-1 md:min-h-0 md:overflow-y-auto md:pr-[var(--gutter)] flex flex-col gap-[24px]">
          <Link href="/" className="text-base text-sub">← works</Link>

          <div>
            <h1 className="text-base">{project.title}</h1>
            {project.date && <p className="text-meta">{project.date}</p>}
            {project.link && project.link !== "#" && (
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="text-meta underline underline-offset-2"
              >
                Visit Website
              </a>
            )}
          </div>

          {/* 受賞名（テキスト）：作品名の下。マークの画像は左下 */}
          {project.award && (
            <a
              href={project.award.url}
              target="_blank"
              rel="noopener noreferrer"
              className="self-start text-meta underline underline-offset-2"
            >
              {project.award.name}
            </a>
          )}

          {project.description && <Section label="overview" text={project.description} />}
          {project.concept && <Section label="concept" text={project.concept} />}
          {project.content && <Section label="content" text={project.content} />}
        </div>

        {/* 受賞マーク（画像）：左下（Prev / Next のすぐ上）に固定 */}
        {project.award?.logo && (
          <a
            href={project.award.url}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 self-start"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={project.award.logo} alt="GOOD DESIGN NEW HOPE AWARD" className="block h-[64px] md:h-[120px] w-auto" />
          </a>
        )}

        {/* PC：左の列の下端に固定（写真の下端とそろう）。
            スマホ：画面の下端に常に固定（作品ごとに位置が変わらないように）。ヘッダーと同じく背景なし（透過）。ヘッダーより下、写真の拡大表示より下の重なり */}
        <nav className="flex justify-between text-base text-sub fixed bottom-0 left-0 right-0 z-40 px-[var(--edge)] py-[12px] md:static md:shrink-0 md:p-0 md:pr-[var(--gutter)]">
          <Link href={`/works/${prev.id}`}>← Prev</Link>
          <Link href={`/works/${next.id}`}>Next →</Link>
        </nav>
      </div>

      {/* 右：動画と写真（5〜12列目、切らずに枠いっぱい、左端をそろえる） */}
      {/* 写真はクリック（タップ）で拡大表示（PhotoZoom） */}
      <PhotoZoom
        srcs={flat}
        className="col-span-4 md:col-start-5 md:col-span-8 flex flex-col gap-[var(--gutter)] items-start md:pb-[96px]"
      >
        {vid && (
          <div className="w-full aspect-video bg-black">
            <iframe
              className="w-full h-full"
              src={`https://www.youtube-nocookie.com/embed/${vid}`}
              title={`${project.title} video`}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          </div>
        )}
        {photos.map((item, i) =>
          Array.isArray(item) ? (
            // 横に並べる1行：同じ幅で並べる
            <div
              key={i}
              className="grid w-full gap-[var(--gutter)] items-start"
              style={{ gridTemplateColumns: `repeat(${item.length}, 1fr)` }}
            >
              {item.map((src, j) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  key={j}
                  src={src}
                  alt={`${project.title} ${i + 1}-${j + 1}`}
                  className="block w-full h-auto cursor-zoom-in"
                  style={bg}
                  loading="lazy"
                  data-zoom={zoomIndex()}
                />
              ))}
            </div>
          ) : (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={i}
              src={item}
              alt={`${project.title} ${i + 1}`}
              className={`block w-auto h-auto max-w-full cursor-zoom-in ${frameMaxH}`}
              style={bg}
              loading={i === 0 ? "eager" : "lazy"}
              data-zoom={zoomIndex()}
            />
          )
        )}
      </PhotoZoom>
    </main>
  );
}
