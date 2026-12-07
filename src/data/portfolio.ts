/** RPG風の情報パネルで使う表示データの型。 */
export type PortfolioSection = {
  id: string;
  label: string;
  title: string;
  description: string;
};

export type PortfolioImage = {
  src: string;
  alt: string;
};

export type Game = {
  id: string;
  title: string;
  status: "リリース済み" | "開発中";
  device: string;
  genre: string;
  duration: string;
  durationAsOf?: string;
  description: string[];
  image?: PortfolioImage;
  mediaShape?: "portrait";
  youtubeId?: string;
  youtubeUrl?: string;
  githubUrl?: string;
  store?: { label: string; url: string; badge?: PortfolioImage };
  pendingStore?: string;
};

// 自分の画像は public/images/works に追加し、ここでファイル名を指定します。
const imagePath = (fileName: string) => `${import.meta.env.BASE_URL}images/works/${fileName}`;

const bomberImage: PortfolioImage = {
  src: imagePath("bomber-board.jpg"),
  alt: "神経衰弱ボンバーでカードが吹き飛んだ盤面",
};

const bomberSecondImage: PortfolioImage = {
  src: imagePath("bomber-match.jpg"),
  alt: "神経衰弱ボンバーで丸いカードと緑色の爆弾が並んだ盤面",
};

const reboundImage: PortfolioImage = {
  src: imagePath("rebound-survive.jpg"),
  alt: "火花をまとった弾丸を描いた Rebound Survive の作品画像",
};

export const gameWorks: Game[] = [
  {
    id: "bomber",
    title: "神経衰弱ボンバー",
    status: "リリース済み",
    device: "スマホ",
    genre: "ボードゲーム",
    duration: "約3ヶ月",
    description: [
      "めくったカードの爆風でカードが吹き飛ぶ神経衰弱です。",
      "リリースには含めませんでしたが、広告を載せようとGoogle AdMobを少し触っていました。",
    ],
    image: bomberImage,
    mediaShape: "portrait",
    store: {
      label: "App Store",
      url: "https://apps.apple.com/jp/app/id6769775542?itscg=30200&itsct=apps_box_badge&mttnsubad=6769775542",
      badge: {
        src: `${import.meta.env.BASE_URL}apple_badge/black.svg`,
        alt: "App Storeでダウンロード",
      },
    },
  },
  {
    id: "rebound-survive",
    title: "Rebound Survive",
    status: "リリース済み",
    device: "PC",
    genre: "サバイバルアクション ミニゲーム",
    duration: "約3週間",
    description: [
      "ステージの壁を跳ね返り続ける弾丸にぶつからないように、生存時間・スコアを稼ぐゲームです。",
      "unityroomのAPIを使用して、ランキングを表示できるようにしました。",
    ],
    youtubeUrl: "https://youtu.be/2IE3hiRx9O8",
    store: { label: "unityroom", url: "https://unityroom.com/games/rebound_survive" },
  },
  {
    id: "hamburg-simulator",
    title: "ハンバーグシミュレーター",
    status: "開発中",
    device: "PC",
    genre: "シミュレーション",
    duration: "約1年",
    durationAsOf: "2026年11月時点",
    description: ["このゲームは2人で制作しています。", "開発・デザイン・3Dモデリングを担当しています。"],
    pendingStore: "Steamで配信予定",
  },
  {
    id: "untitled-horror",
    title: "（タイトル未定）ホラーゲーム",
    status: "開発中",
    device: "PC",
    genre: "チェイスホラー",
    duration: "約2週間",
    durationAsOf: "2026年11月時点",
    description: [],
    pendingStore: "Steamで配信予定",
  },
];

// スライドショーに表示する順に画像を追加します。
export const slides: PortfolioImage[] = [bomberImage, reboundImage, bomberSecondImage];

export const profile = {
  activities: "現在は空いた時間でゲーム開発を中心に活動しています。",
  background: "数年ほど前はイラストをメインに活動していました。",
  work: "仕事は、Webや自動化、AIエージェントなどのITエンジニアをしています。",
};

export const skills = [
  {
    title: "開発全般",
    items: [
      "Unity（C#）",
      "Git / GitHub（バージョン管理）",
      "GitHub Projects（タスク管理）",
      "Notion（ドキュメント・タスク管理）",
      "VS Code（コードエディタ）",
      "ChatGPT / Codex（AI）",
    ],
  },
  {
    title: "その他",
    items: [
      "CLIP STUDIO PAINT（イラスト）",
      "Blender（3Dモデリング）",
      "Substance Painter（テクスチャ）",
      "Figma（UIデザイン）",
      "Audacity（音声加工）",
    ],
  },
];

export const illustrations = [
  // {
  //   src: imagePath("bomber-illustration.png"),
  //   alt: "火花のついた赤いダイナマイトのイラスト",
  //   caption: "神経衰弱ボンバーで使用",
  // },
];
