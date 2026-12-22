import MarkAbout from "./components/MarkAbout";
import WorksLoop from "./components/WorksLoop";
import { getProjects } from "./works/projects";

export default function Home() {
  // サムネイルのある作品だけ
  const items = getProjects().flatMap((project) => {
    const thumb = project.thumbnail ?? project.image;
    return thumb ? [{ project, thumb }] : [];
  });

  return (
    // PC：画面の高さぴったり。上の残りの部分の中央にマーク、下端に作品を1行（横スクロール）
    // スマホ：マークの下に作品を縦2列で並べ、ページごと縦にスクロール
    <main className="min-h-svh md:h-svh flex flex-col pt-[var(--content-top)] pb-[var(--bottom-gap)]">
      {/* マーク（ホバー・クリックで about を表示）。一番下の層なので、はみ出しても作品の下に回る */}
      <MarkAbout />

      {/* 作品：PCは1行で横スクロール（回り続ける）、スマホは縦2列（WorksLoop.tsx） */}
      <WorksLoop
        items={items.map(({ project, thumb }) => ({
          id: project.id,
          title: project.title,
          date: project.date,
          thumb,
          bgColor: project.bgColor || undefined,
        }))}
      />
    </main>
  );
}
