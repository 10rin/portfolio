export interface Project {
  id: string;
  title: string;
  description: string;
  link?: string;
  video?: string;
  award?: { name: string; url: string; logo?: string };
  date?: string;
  /** true にすると、一覧にも作品ページにも出さない（データは残す） */
  hidden?: boolean;
  /** works一覧のサムネイル（4:3で表示）。なければ image を使う */
  thumbnail?: string;
  /** 作品ページの一番上の画像 */
  image?: string;
  /** 作品ページの2枚目以降。配列にすると、その画像を横に並べて1行で表示する */
  images?: (string | string[])[];
  bgColor?: string;
  concept?: string;
  content?: string;
}

export const projectsData: Project[] = [

  {
    "id": "timesector",
    "title": "timesector",
    "description": "Slit-Scan による映像生成アプリケーション。日常を記録した映像を手描きの線で切り取り、持続する映像体験へと紡ぎ出す。卒業制作。",
    "content": "",
    "link": "#",
    "date": "卒業制作 2025-2026",
    "thumbnail": "/works/timesector/thumb.jpg",
    "image": "/works/timesector/01.jpg",
    "images": [
      "/works/timesector/02.jpg",
      "/works/timesector/03.jpg",
      "/works/timesector/04.jpg",
      "/works/timesector/05.jpg",
      "/works/timesector/06.jpg"
    ],
    "bgColor": "",
    "concept": "光や風、水がつくる美しい色や模様は、一瞬だけ現れて消えてしまう。撮りためた日常の映像を時間方向に積んで立体として扱い、描いた線をそのまま映像の断面にした。ふつうは決まった直線で切り出すスリットスキャンを、自由な線で切り口を探れるものにし、一瞬の美しさを自分の手で取り出せるようにした。"
  },


  {
  "id": "timesector2",
  "video": "https://www.youtube.com/watch?v=KMkAeytUKN0",
  "award": {
    "name": "2026年度グッドデザイン・ニューホープ賞 入選（情報のデザイン）",
    "url": "https://newhope.g-mark.org/award/2026/26NHA030010.html",
    "logo": "/works/timesector2/gda.svg"
  },
  "title": "timesector2",
  "description": "[timesector](/works/timesector) の操作をバージョンアップした Web 版。線をキャンバスではなく、映像の立体の表面に直接描けるようにした。",
  "content": "",
  "link": "https://10rin.github.io/timesector-web/",
  "date": "2026",
  "thumbnail": "/works/timesector2/01.jpg",
  "image": "/works/timesector2/01.jpg",
  "images": [
    "/works/timesector2/02.jpg",
    "/works/timesector2/03.jpg",
  ],
  "concept": "timesector では、前面・側面・上面の3つのキャンバスに描いた線を、立体に重ねて断面にしていた。timesector2 では、立体の表面に触れてそのまま線を描き、描いた面の向きに押し出して断面にする。iPad と Apple Pencil で直感的に描け、ブラウザから誰でも体験できる。"
  },


  {
  "id": "seikatsu",
  "title": "生活所作標本/生活所作合理標本",
  "description": "暮らしの所作を「合理的な手段」と「合理的でないとされた手段」の2通りで録音し、2枚の MP3 アルバムにした作品。",
  "link": "#",
  "date": "2026視覚伝達特論",
  "thumbnail": "/works/seikatsu/thumb.jpg",
  "image": "/works/seikatsu/package_two_albums.jpg",
  // 左（上）＝生活所作標本（合理的でないとされた手段）、右（下）＝生活合理所作標本（合理的手段）
  "images": [
    // 所作：上段＝合理的でないとされた手段、下段＝合理的手段（掃除・支払い・沸かす・淹れる・書く・灯す・聴く）
    [
      "/works/seikatsu/contents_01_cleaning_broom.jpg",
      "/works/seikatsu/contents_02_paying_cash.jpg",
      "/works/seikatsu/contents_03_boiling_kettle.jpg",
      "/works/seikatsu/contents_04_brewing_handdrip.jpg",
      "/works/seikatsu/contents_05_writing_pen.jpg",
      "/works/seikatsu/contents_06_lighting_match.jpg",
      "/works/seikatsu/contents_07_listening_record.jpg",
    ],
    [
      "/works/seikatsu/contents_01_cleaning_vacuum.jpg",
      "/works/seikatsu/contents_02_paying_cashless.jpg",
      "/works/seikatsu/contents_03_boiling_electric_kettle.jpg",
      "/works/seikatsu/contents_04_brewing_instant.jpg",
      "/works/seikatsu/contents_05_writing_keyboard.jpg",
      "/works/seikatsu/contents_06_lighting_lighter.jpg",
      "/works/seikatsu/contents_07_listening_streaming.jpg",
    ],
    ["/works/seikatsu/album_applemusic_specimens.jpg", "/works/seikatsu/album_applemusic_optimized.jpg"],
    ["/works/seikatsu/package_specimens_cd.jpg", "/works/seikatsu/package_optimized_cd.jpg"],
    ["/works/seikatsu/package_specimens_lyrics_front.jpg", "/works/seikatsu/package_optimized_lyrics_front.jpg"],
    ["/works/seikatsu/package_specimens_lyrics_back.jpg", "/works/seikatsu/package_optimized_lyrics_back.jpg"],
    "/works/seikatsu/package_open.jpg",
    "/works/seikatsu/01.jpg",
  ],
  "concept": "効率化が進むほど、行為のプロセスやその手触りは意識されにくくなる。7つの所作を2通りの方法で録音し、同じトラック番号同士を聴き比べられるようにした。音は通して聴かないと分からないため、聴く人は自然と行為の時間に向き合う。",
  "content": "掃除：ほうき × 掃除機\n支払い：現金 × キャッシュレス\n沸かす：やかん × 電気ケトル\n淹れる：ハンドドリップ × インスタント\n書く：ペン × キーボード\n灯す：マッチ × ライター\n聴く：レコード × ストリーミング\n合理的でない手段では15分、合理的な手段では6分"
  },



  {
    "id": "cap5",
    "title": "techne(Cap5 Fashion Show)",
    "description": "都立大唯一のファッションショー制作団体 Cap5 の2023年のショー。代表として約50名をまとめ、満席の約300名を集めた。",
    "content": "",
    "link": "#",
    "date": "2022-2023 自主制作（サークル活動）",
    "thumbnail": "/works/cap5/thumb.jpg",
    "image": "/works/cap5/01.jpg",
    // 舞台の全景（4人が並ぶパネルの舞台）→ 本番のルック（光る服の色が赤・黄・青）→ コンクリートの壁の前の演出
    "images": [
      ["/works/cap5/02.jpg", "/works/cap5/03.jpg", "/works/cap5/04.jpg", "/works/cap5/05.jpg"],
      ["/works/cap5/06.jpg", "/works/cap5/07.jpg", "/works/cap5/08.jpg"],
      ["/works/cap5/09.jpg", "/works/cap5/10.jpg", "/works/cap5/11.jpg"]
    ],
    "bgColor": "",
    "concept": "techne は古代ギリシアで「創作活動全般の知識や能力」を指す言葉。デザイン、メイク、モデル、演出と分かれて進む仕事を、デザインとテクノロジーと演出の融合によって、ひとつのショーにまとめた。"
  },


  {
    "id": "cap5_lookbook",
    "title": "techne_lookbook",
    "description": "techne の全10ルックを記録したルックブック。A5・16ページで印刷し、ショーの来場者に販売した。",
    "content": "",
    "link": "#",
    "date": "2022-2023 自主制作（サークル活動）",
    "image": "/works/cap5_lookbook/01.jpg",
    "images": [
      // 中のページ（冊子の順）。人名は scripts/redact.mjs で画像から消してある。消していない版は置かないこと
      [
        "/works/cap5_lookbook/page_12.jpg",
        "/works/cap5_lookbook/page_13.jpg",
        "/works/cap5_lookbook/page_14.jpg",
        "/works/cap5_lookbook/page_15.jpg",
        "/works/cap5_lookbook/page_16.jpg",
        "/works/cap5_lookbook/page_05.jpg",
        "/works/cap5_lookbook/page_17.jpg",
        "/works/cap5_lookbook/page_18.jpg",
      ],
      [
        "/works/cap5_lookbook/page_19.jpg",
        "/works/cap5_lookbook/page_20.jpg",
        "/works/cap5_lookbook/page_21.jpg",
        "/works/cap5_lookbook/page_22.jpg",
        "/works/cap5_lookbook/page_23.jpg",
        "/works/cap5_lookbook/page_24.jpg",
        "/works/cap5_lookbook/page_25.jpg",
        "/works/cap5_lookbook/page_26.jpg",
      ],
    ],
    "bgColor": "",
    "concept": "Cap5 には過去の衣装を記録する仕組みがなく、ショーが終わると次の代に引き継げなかった。大学構内のコンクリート壁の前で全ルックを同じ条件で撮り、デザイナー・モデル・メイクの名前とデザイナーの言葉を載せた、手に取りたくなるカタログにした。"
  },


  {
    "id": "cap5_mainvisual",
    "title": "techne_mainvisual",
    "description": "techne のメインビジュアル。「技術の根源」を、山・ガラスの球・雲・波紋の4つのモチーフで描いたポスターシリーズ。",
    "content": "",
    "link": "#",
    "date": "2022-2023 自主制作（サークル活動）",
    "thumbnail": "/works/cap5_mainvisual/thumb.jpg",
    "image": "/works/cap5_mainvisual/01.jpg",
    "images": [
      "/works/cap5_mainvisual/02.jpg",
      "/works/cap5_mainvisual/03.jpg",
      "/works/cap5_mainvisual/04.jpg"
    ],
    "bgColor": "",
    "concept": "原子や分子、波や自然現象を、techne の根源にあたるモチーフとして取り出した。Blender で20案以上の形と質感を試し、見え方のよい4つを残した。ロゴと文字の位置は4枚とも同じにし、並べて貼るとひとつのシリーズとして読めるようにした。"
  },


  {
    "id": "jutei",
    "title": "重低",
    "description": "東京の DUB グループ「重低」のイベントフライヤー。体に響く低音の感覚を、スキャナで紙に写した。",
    "content": "",
    "link": "#",
    "date": "2024-2025 自主制作",
    "thumbnail": "/works/jutei/thumb.jpg",
    "image": "/works/jutei/01.jpg",
    "images": [
      "/works/jutei/02.jpg",
      "/works/jutei/03.jpg",
      "/works/jutei/04.jpg",
      "/works/jutei/05.jpg",
      "/works/jutei/06.jpg",
      "/works/jutei/07.jpg"
    ],
    "bgColor": "",
    "concept": "フラットベッドスキャナーは、一列のセンサーが動きながら画像を一行ずつ読み取る。読み取り中に綿やティッシュを動かすと像が歪み、DUB 特有のエコーやリバーブのような揺らぎが生まれる。色と情報にあふれた会場で目立つよう、モノクロと余白でまとめた。"
  },

{
  "id": "busycom",
  "hidden": true,
  "title": "Q-me (キューミー)",
  "description": "学生同士が無料でアンケートを作り、答え合えるプラットフォーム。TMU EntreBloom ビジネスアイデアチャレンジ2025 ATOMIca&KDDI 賞。",
  "link": "#",
  "date": "TMU EntreBloom ビジネスアイデアチャレンジ 2025",
  "image": "/works/busycom/01.jpg",
  "images": [
    "/works/busycom/02.jpg",
    "/works/busycom/03.jpg",
  ],
  "concept": "学生同士のアンケートは「頼みづらい」「答えても得がない」ために集まりにくい。お金で報酬を払う代わりに、回答から AI が性格を分析する自己分析と、自分の答えが全体のどこにあるかを示すフィードバックを返し、答える理由をつくった。",
  "content": ""
  },



  {
    "id": "flower",
    "title": "Smile Flower",
    "description": "離れて暮らす家族や友人と、笑顔でゆるやかにつながる花型のコミュニケーションデバイス。",
    "content": "",
    "link": "#",
    "date": "2025 インタラクティブデザイン実習/演習Ⅱ",
    "thumbnail": "/works/flower/thumb.jpg",
    "image": "/works/flower/01.jpg",
    "images": [
      "/works/flower/02.jpg",
      "/works/flower/03.jpg",
      "/works/flower/04.jpg"
    ],
    "bgColor": "",
    "concept": "一人暮らしの人は孤独を感じやすく、それが健康にも影響する。笑顔をつくることや花を見ることには、気持ちを落ち着かせる効果がある。デバイスに3秒笑いかけると、自分と相手の花びらが少しずつ開き、笑顔を重ねるほど満開に近づく。"
  },


  {
    "id": "bookdesign",
    "title": "Guns, Germs, and Steel (Book Design)",
    "description": "ジャレド・ダイアモンド『銃・病原菌・鉄』の書籍カバー。拾った石を並べて文字をつくった。",
    "content": "",
    "link": "#",
    "date": "2024 グラフィックデザイン実習/演習Ⅰ",
    "thumbnail": "/works/bookdesign/thumb.jpg",
    "image": "/works/bookdesign/01.jpg",
    "images": [
      "/works/bookdesign/02.jpg",
      "/works/bookdesign/03.jpg",
      "/works/bookdesign/04.jpg",
      "/works/bookdesign/05.jpg"
    ],
    "bgColor": "",
    "concept": "文明の格差は人種の優劣ではなく、地理や生態の違いから生まれた、というのが本書の主張である。その「大地」を表すため、人が描いた文字ではなく本物の石でタイトルを組み、スキャンしたざらつきをそのまま表紙にした。"
  },


  {
    "id": "spacedesign",
    "hidden": true,
    "title": "RAY",
    "description": "ビルに囲まれたオフィス街に、1日の光と影の移ろいを感じられる庭園を設計した。",
    "content": "",
    "link": "#",
    "date": "2023 Basic of Space Design",
    "image": "/works/spacedesign/01.jpg",
    "images": [
      "/works/spacedesign/02.jpg",
      "/works/spacedesign/03.jpg"
    ],
    "bgColor": "",
    "concept": "季節の移ろいを取り入れる日本庭園の考え方を、1日の時間の変化に置き換えた。出勤する朝、昼休み、退勤する夕方と、働く人の時間に合わせて光の入り方や影の形が変わり、同じ場所でも違う表情を見せる。"
  },

  
  {
    "id": "moon",
    "hidden": true,
    "title": "月の歩き方",
    "description": "月旅行のためのガイドブック。旅行の前から、現地での体験を計画し想像できる一冊にした。",
    "content": "",
    "link": "#",
    "date": "2026 研究プロジェクト演習",
    "image": "/works/moon/01.jpg",
    "images": [
      "/works/moon/02.jpg",
      "/works/moon/03.jpg"
    ],
    "bgColor": "",
    "concept": "月はまだ誰も旅したことがなく、現地で何をするのか想像しにくい。月面を歩くときの体の感覚やスケール感など、一人称の体験に絞って紹介し、「行った気になる」ことを目指した。"
  },


  {
    "id": "accountbook",
    "hidden": true,
    "title": "accountbook-obsidian",
    "description": "レシートを撮るだけで記録できる、手元で完結する個人用の家計簿。",
    "content": "",
    "link": "#",
    "date": "2025-2026 自主制作",
    "image": "/works/accountbook/01.jpg",
    "images": [],
    "bgColor": "",
    "concept": "家計簿は手で入力する手間がかかり、クラウドに預けるのも不安がある。iPhone でレシートを撮ると Mac が自動で読み取り、AI が店名・金額・品目を分類して Obsidian のダッシュボードに反映する。データを手元に置いたまま、続けやすくした。"
  }
];
