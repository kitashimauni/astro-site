import {
    isTechnologyId,
    technologies,
    type Technology,
    type TechnologyId,
} from "@data/technologies";

export const workCategories = [
    "Research",
    "Software",
    "Team Projects",
    "Other",
] as const;

export type WorkCategory = (typeof workCategories)[number];

export const workCategoryLabels: Record<WorkCategory, string> = {
    Research: "Research",
    Software: "Personal Projects",
    "Team Projects": "Team Projects",
    Other: "Other",
};

// record-only: 紹介文のみ公開し、作品本体の公開や完成・配布を主張しない制作実績。
export const workStatuses = ["published", "in-development", "archived", "record-only"] as const;

export type WorkStatus = (typeof workStatuses)[number];

export const workStatusLabels: Record<WorkStatus, string> = {
    published: "公開中",
    "in-development": "開発中",
    archived: "過去作品",
    "record-only": "紹介のみ",
};

export const portfolioWorkIds = {
    aaaiStudentAbstract: "strategic-tool-enhanced-negotiation",
} as const;

export const workLinkTypes = [
    "GitHub",
    "Demo",
    "Website",
    "Paper",
    "Distribution",
    "Reference",
] as const;

export type WorkLinkType = (typeof workLinkTypes)[number];

export interface WorkLink {
    type: WorkLinkType;
    label?: string;
    url: string;
}

export interface Publication {
    title: string;
    authors: string[];
    publishedAt: string;
    venue?: string;
    links?: WorkLink[];
}

export interface WorkAvailability {
    repository: "public" | "private" | "none";
    demo: "public" | "private" | "none";
    distribution?: "public" | "private" | "none";
}

export interface WorkImage {
    /** 自サイトで配信する画像へのパス。 */
    src: string;
    alt: string;
    width: number;
    height: number;
    caption?: string;
    source?: { label: string; url: string };
}

export interface Work {
    id: string;
    title: string;
    summary: string;
    category: WorkCategory;
    period?: string;
    status: WorkStatus;
    technologies: TechnologyId[];
    topics?: string[];
    tags?: string[];
    background?: string;
    description?: string;
    /** チーム制作で本人が担当した範囲。 */
    contribution?: string;
    /** 学会・イベントでの発表、出展などの実績。 */
    presentation?: string;
    /** 先頭の1枚をHome・Worksで使用し、詳細では全画像を表示する。 */
    images?: WorkImage[];
    links?: WorkLink[];
    publications?: Publication[];
    availability: WorkAvailability;
    featured?: boolean;
    /** 一覧とHomeから外し、既存URLからの直接アクセスのみ維持する。 */
    listed?: boolean;
    /** 本人の振り返り・感想。空なら詳細ページに表示しない。 */
    comment?: string;
}

export const getWorkStatusLabel = (
    work: Pick<Work, "status" | "availability">,
): string => {
    if (work.status !== "published") {
        return workStatusLabels[work.status];
    }

    if (work.availability.demo === "public") {
        return "公開中";
    }

    if (work.availability.distribution === "public") {
        return "公開配布";
    }

    if (work.availability.repository === "public") {
        return "公開リポジトリ";
    }

    return workStatusLabels[work.status];
};

export const works: Work[] = [
    {
        id: "kitashima-dev",
        listed: false,
        title: "kitashima.dev",
        summary:
            "Astroで構築している個人サイト。プロフィール、ブログ、制作物をまとめています。",
        category: "Software",
        period: "2024–",
        status: "published",
        technologies: ["astro", "typescript", "css", "markdown"],
        topics: ["Web制作", "個人サイト"],
        links: [
            {
                type: "GitHub",
                url: "https://github.com/kitashimauni/astro-site",
            },
            {
                type: "Website",
                url: "https://kitashima.dev/",
            },
        ],
        availability: {
            repository: "public",
            demo: "public",
            distribution: "none",
        },
    },
    {
        id: portfolioWorkIds.aaaiStudentAbstract,
        featured: true,
        title: "大規模言語モデルを用いた多論点自動交渉",
        summary:
            "LLMを用いたエージェントの交渉戦略に関する研究。",
        category: "Research",
        period: "2025.04–",
        status: "published",
        technologies: [],
        topics: ["自動交渉", "大規模言語モデル", "マルチエージェントシステム"],
        background:
            "自律エージェント間の相互作用である自動交渉におけるLLMの活用は、まだ十分に進んでいません。",
        description:
            "LLMをメタ戦略家として位置づけ、その能力に応じて外部の明示的な交渉戦略ツールを選択・実行するエージェントを提案しています。時間依存戦略とTit-for-Tat戦略などを利用します。公開論文ではベースライン（最新のLLM交渉者）と比べ、平均効用が約16%高い結果を報告しています。",
        presentation: "AAAI-26 Student Abstractで筆頭著者としてポスター発表。",
        publications: [
            {
                title:
                    "Strategic Tool Enhanced AI Agent for Multi-Issue Negotiation (Student Abstract)",
                authors: [
                    "Daiki Kitashima",
                    "Ryota Higa",
                    "Katsuhide Fujita",
                ],
                publishedAt: "2026-03-14",
                venue:
                    "Proceedings of the AAAI Conference on Artificial Intelligence, 40(48), 41246–41248",
                links: [
                    {
                        type: "Paper",
                        label: "公式論文ページ",
                        url: "https://ojs.aaai.org/index.php/AAAI/article/view/42230",
                    },
                    {
                        type: "Paper",
                        label: "DOI",
                        url: "https://doi.org/10.1609/aaai.v40i48.42230",
                    },
                ],
            },
        ],
        availability: {
            repository: "none",
            demo: "none",
            distribution: "none",
        },
        comment: "修士の研究内容の一部です。M1の1月に発表しました。学びも多かったです。",
    },
    {
        id: "argument-mining",
        featured: true,
        title: "議論マイニング",
        summary: "大規模言語モデルを用いて文章から議論の構造を抽出する研究。",
        category: "Research",
        period: "2024.04–2025.01",
        status: "record-only",
        technologies: ["python", "transformers"],
        topics: ["議論マイニング", "自然言語処理", "大規模言語モデル"],
        description:
            "文章中の主張や根拠などの議論要素と、それらの関係を抽出する研究に学部時代に取り組みました。構造をテキスト生成として表すTANLの枠組みを用い、Llama 3をQLoRAでファインチューニングする手法を検討しました。",
        availability: {
            repository: "none",
            demo: "none",
        },
        comment: "学部の研究内容です。ここで初めてLLMのファインチューニングをしました。GPUメモリが足りないとか時間がかかるとかで少し苦労しました。",
    },
    {
        id: "spell-rush",
        title: "SPELL RUSH",
        summary:
            "魔法の杖を使って対戦するゲーム。2025年度農工祭に向けてMCCでチーム制作。",
        category: "Team Projects",
        period: "2025",
        status: "record-only",
        technologies: ["unity", "csharp", "extenject", "unitask", "r3", "netcode-for-gameobjects"],
        topics: ["ゲーム制作", "マルチプレイ", "魔法対戦"],
        description:
            "Joy-Conを魔法の杖に見立て、振って魔法を撃ち合う対戦ゲームです。",
        contribution:
            "Unity側のモデル取得・ゲームへの読み込み、タイトル画面のUIと状態管理、設定・依存関係の管理、魔法の処理やネットワーク同期の改善を担当し、チームメンバーの開発もサポートしました。",
        images: [
            {
                src: "/img/works/spell-rush-title.jpg",
                alt: "SPELL RUSHのタイトルロゴ",
                width: 1129,
                height: 637,
                caption: "タイトル画面",
                source: { label: "MCC公式X", url: "https://x.com/TUATMCC/status/1988926901885542742" },
            },
            {
                src: "/img/works/spell-rush-game.jpg",
                alt: "魔法使いのキャラクターとゲームの背景",
                width: 1081,
                height: 606,
                caption: "ゲーム画面",
                source: { label: "MCC公式X", url: "https://x.com/TUATMCC/status/1988926901885542742" },
            },
        ],
        availability: {
            repository: "private",
            demo: "none",
        },
        comment: "コントローラーにSwitchのJoy-Conを使ったゲームです。引継ぎの意味も込めてマネジメントは後輩にやってもらいつつ、雑務やサポートをしていました。",
    },
    {
        id: "ricoshot",
        title: "RicoShot",
        summary:
            "跳ね返るグミを投げ合う4対4のマルチプレイシューティングゲーム。2024年度農工祭に向けてMCCでチーム制作。",
        category: "Team Projects",
        period: "2024",
        status: "published",
        featured: true,
        technologies: ["unity", "csharp", "extenject", "netcode-for-gameobjects", "supabase", "unitask", "r3"],
        topics: ["ゲーム制作", "マルチプレイ", "シューティング"],
        description:
            "Webで作成したキャラクターをゲーム内に反映して対戦するゲームです。Unity側はサーバー・クライアント構成で動作し、サーバーが対戦フィールドを管理します。",
        contribution:
            "Unity側のゲーム基盤・マルチプレイ処理、ゲーム中の状態管理、弾の同期、Supabaseとの連携、スコア・キャラクター表示などの設計・実装を担当しました。",
        presentation:
            "2024年度農工祭に出展。",
        links: [
            {
                type: "GitHub",
                label: "Unity側リポジトリ",
                url: "https://github.com/tuatmcc/SchoolFestival2024_Unity",
            },
            {
                type: "GitHub",
                label: "Web側リポジトリ",
                url: "https://github.com/tuatmcc/SchoolFestival2024_Frontend",
            },
        ],
        images: [
            {
                src: "/img/works/ricoshot-poster.jpg",
                alt: "RicoShotのロゴを載せた農工祭の告知ポスター",
                width: 1460,
                height: 2048,
                caption: "2024年度農工祭の告知ポスター",
                source: { label: "MCC公式X", url: "https://x.com/TUATMCC/status/1854431248997048443" },
            },
        ],
        availability: {
            repository: "public",
            demo: "none",
        },
        comment: "ネットワークを使ったゲームです。Unityの基盤をいろいろやっていて、非常に頑張りました。",
    },
    {
        id: "who-is",
        featured: true,
        title: "Who is?",
        summary: "カメラ映像に顔認識でプロフィールを重ねて表示するWebアプリ。MCCでチーム制作。",
        category: "Team Projects",
        period: "2024",
        status: "record-only",
        technologies: ["python", "flask", "amazon-rekognition", "supabase"],
        topics: ["顔認識", "Webアプリ"],
        description: "プロフィールと顔写真を登録し、カメラ映像に映った人物の名前、SNSアイコン、自己紹介などを重ねて表示するアプリです。",
        contribution: "Python・Flaskによるバックエンドを主に担当し、Amazon Rekognitionを用いた顔の登録・照合機能、Supabaseを用いたプロフィール情報の管理・取得APIを実装しました。",
        presentation: "チームとして技育展2024の決勝大会で発表。",
        links: [
            {
                type: "Reference",
                label: "技育展2024 決勝大会の公式記録",
                url: "https://note.supporterz.jp/n/n7e84e3fc0128",
            },
            {
                type: "Reference",
                label: "技育展2024 発表動画",
                url: "https://youtu.be/xRYd8dV40Ic?t=11124",
            },
        ],
        images: [
            {
                src: "/img/works/who-is-intro.jpg",
                alt: "顔を絵文字で隠したデモ画像とWho is?の使い方を載せた紹介スライド",
                width: 1024,
                height: 576,
                caption: "アプリの紹介スライド",
                source: { label: "MCC公式X", url: "https://x.com/TUATMCC/status/1829832473460752714" },
            },
        ],
        availability: {
            repository: "private",
            demo: "none",
        },
        comment: "Hack Uで取り組んだプロダクトです。結構面白いものができたと思います。ARグラスが普及したら実際にこのようなプロダクトも出てくるんですかね。",
    },
    {
        id: "be-a-bachelor",
        title: "Be A Bachelor",
        summary:
            "単位を集めて留年を回避するゲーム。2024年度新歓・工学部祭に向けてMCCでチーム制作。",
        category: "Team Projects",
        period: "2024",
        status: "published",
        technologies: ["unity", "csharp", "extenject", "unitask"],
        topics: ["ゲーム制作", "キャラクター操作", "通信対戦"],
        description:
            "キャラクターを操作して単位を集めるゲームです。対戦プレイにも対応しました。",
        contribution:
            "Unityプロジェクトの初期構築、ゲーム状態管理、プレイシーン、プレイヤー操作、アイテム取得、スタミナ表示、通信処理の設計・実装や修正を担当しました。",
        links: [
            {
                type: "GitHub",
                url: "https://github.com/tuatmcc/BeABachelor",
            },
        ],
        images: [
            {
                src: "/img/works/be-a-bachelor-video-thumbnail.jpg",
                alt: "単位獲得時のゲームキャラクター",
                width: 1200,
                height: 675,
                caption: "告知動画のサムネイル",
                source: { label: "MCC公式X", url: "https://x.com/TUATMCC/status/1791041039433941067" },
            },
            {
                src: "/img/works/be-a-bachelor-frame-02.jpg",
                alt: "留年と表示されたゲームの終了演出",
                width: 1280,
                height: 720,
                caption: "告知動画の一場面",
                source: { label: "MCC公式X", url: "https://x.com/TUATMCC/status/1791041039433941067" },
            },
        ],
        availability: {
            repository: "public",
            demo: "none",
        },
        comment: "UDP上のオレオレプロトコルで動作しています。インパクトのある面白いゲームです",
    },
    {
        id: "avoid-game",
        title: "AvoidGame",
        summary:
            "全身の動きで障害物を避け、アイテムを集めるモーションキャプチャゲーム。2023年度農工祭に向けてMCCでチーム制作。",
        category: "Team Projects",
        period: "2023",
        status: "published",
        technologies: ["unity", "csharp", "extenject", "mediapipe"],
        topics: ["ゲーム制作", "モーションキャプチャ", "骨格推定"],
        description:
            "Webカメラを使った骨格推定の結果をゲーム内のキャラクターに反映し、体を動かして遊ぶゲームです。",
        contribution:
            "Unity側のシーン遷移、ゲーム進行・状態管理、プレイシーン、アイテム処理、キャラクターへの姿勢反映、オーディオ管理などの設計・実装を担当しました。",
        presentation:
            "2023年度農工祭に出展。",
        links: [
            {
                type: "GitHub",
                url: "https://github.com/tuatmcc/AvoidGame",
            },
            {
                type: "Reference",
                label: "MCC公式の展示記録",
                url: "https://tuatmcc.com/posts/2023-11-10-nokosai/",
            },
        ],
        images: [
            {
                src: "/img/works/avoid-game.jpg",
                alt: "ネオンの街を走る2体のゲームキャラクター",
                width: 1780,
                height: 888,
                caption: "ゲーム画面",
                source: { label: "MCC公式X", url: "https://x.com/TUATMCC/status/1722620350977220726" },
            },
        ],
        availability: {
            repository: "public",
            demo: "none",
        },
        comment: "結構体動かします。楽しいです。設計とかはここで学んだ気がします。",
    },
    {
        id: "technical-blog",
        title: "技術ブログ",
        summary: "学習内容や実装メモを公開している技術ブログです。",
        category: "Other",
        period: "2025–",
        status: "published",
        technologies: ["hugo", "markdown"],
        topics: ["技術記事", "学習記録"],
        description: "Hugoで構築し、自作テーマを使用して技術記事を公開しています。",
        links: [
            {
                type: "GitHub",
                url: "https://github.com/kitashimauni/techblog",
            },
            {
                type: "Website",
                url: "https://tech.n-island.dev/",
            },
        ],
        availability: {
            repository: "public",
            demo: "public",
            distribution: "none",
        },
        comment: "何の変哲もない技術ブログです。最近はAIがあるので書く機会は少ないですが定期的に更新はしたいです。",
    },
    {
        id: "book-manager",
        title: "Book Manager",
        summary:
            "自宅や研究室の蔵書を管理するセルフホスト向けWebアプリケーション。",
        category: "Software",
        period: "2026–",
        status: "published",
        technologies: [
            "react",
            "typescript",
            "vite",
            "fastify",
            "sqlite",
            "drizzle",
            "docker-compose",
        ],
        topics: ["蔵書管理", "セルフホスト"],
        background: "自宅や研究室の本を一元管理するために制作。",
        description:
            "React + TypeScriptのフロントエンドとFastifyのバックエンドをSQLite/Drizzleで構成し、Docker Composeでセルフホストできます。",
        links: [
            {
                type: "GitHub",
                url: "https://github.com/kitashimauni/book-manager",
            },
        ],
        availability: {
            repository: "public",
            demo: "none",
        },
        comment: "本の管理をバーコードでやりたかった。国立図書館のAPIを使っているけど、本格的にやるなら申請が必要みたい。",
    },
    {
        id: "daily-routine-manager",
        title: "Daily Routine Manager",
        summary:
            "毎日のルーティーンを記録し、履歴や達成率を確認するアプリ。",
        category: "Software",
        period: "2026–",
        status: "published",
        technologies: ["nextjs", "react", "typescript", "postgresql"],
        topics: ["習慣管理", "記録", "可視化"],
        background: "毎日やりたいことを継続的に記録するために制作。",
        description:
            "Today、Calendar、Routines、Stats、Settingsの画面で、記録・履歴確認・達成率確認・データ入出力を行えます。",
        links: [
            {
                type: "GitHub",
                url: "https://github.com/kitashimauni/daily-routine-manager",
            },
        ],
        availability: {
            repository: "public",
            demo: "none",
        },
        comment: "作ったはいいものの、いちいち記録するのが面倒であんまり使えてないです…",
    },
    {
        id: "payment-log",
        title: "Payment Log",
        summary: "支払いを数秒で記録できる個人向け支払いログ。",
        category: "Software",
        period: "2026–",
        status: "published",
        technologies: ["nextjs", "typescript", "indexeddb", "postgresql"],
        topics: ["支払い管理", "Local First", "PWA"],
        background: "支払い直後に、金額と支払い方法を素早く記録するために制作。",
        description:
            "IndexedDBへのローカル保存、オフライン表示、PWA、履歴検索、集計、CSV/JSON入出力、設定時の同期機能を備えています。",
        links: [
            {
                type: "GitHub",
                url: "https://github.com/kitashimauni/payment-manager",
            },
        ],
        availability: {
            repository: "public",
            demo: "none",
        },
        comment: "すべての支払いを記録したいと思って作りました。旅行でどれだけ使ったかとか見れて結構よさそう。",
    },
    {
        id: "homecms",
        title: "HomeCMS",
        summary:
            "HugoやEleventyに対応するセルフホスト型ヘッドレスCMS。",
        category: "Software",
        period: "2025–",
        status: "published",
        technologies: ["go", "gin", "docker", "hugo", "eleventy"],
        topics: ["CMS", "静的サイト", "セルフホスト"],
        background: "静的サイトのコンテンツ管理とプレビューを一元化するために制作。",
        description:
            "GitHub OAuth認証、Markdownプレビュー、メディア管理、Gitベースのコンテンツ管理、サイトジェネレーターのプレビューを提供します。",
        links: [
            {
                type: "GitHub",
                url: "https://github.com/kitashimauni/homecms",
            },
        ],
        availability: {
            repository: "public",
            demo: "none",
        },
        comment: "今ある技術ブログと日常ブログをブラウザから一元管理したくて作りました。まだ要改善です。",
    },
    {
        id: "danime-discord-presence",
        featured: true,
        title: "dアニメ Discord Presence",
        summary:
            "dアニメストアで再生中の作品名と時間をDiscord Presenceに表示する拡張機能。",
        category: "Software",
        period: "2024",
        status: "published",
        technologies: ["javascript", "rust", "chrome-extension"],
        topics: ["Chrome拡張", "Discord", "Native Messaging"],
        background: "動画サービスの再生状況をDiscordのPresenceに表示するために制作。",
        description:
            "Chrome拡張で作品情報を取得し、Rust製のNative Messaging Hostを経由してDiscordへ送信します。",
        links: [
            {
                type: "GitHub",
                url: "https://github.com/kitashimauni/d_anime_discord_presence",
            },
            {
                type: "Distribution",
                label: "Chrome Web Store",
                url: "https://chromewebstore.google.com/detail/danimediscordpresence/ifenbhbjocjihjlmbbmdegolkpjmecag",
            },
        ],
        availability: {
            repository: "public",
            demo: "none",
            distribution: "public",
        },
        comment: "どうしてもdアニメストアで視聴中のアニメをDiscordに表示したかった。代替の汎用的な拡張がありますが、動作が不安定なのとログインが必要なので一応アドはあります。",
    },
    {
        id: "realtime-anime-filter-web",
        title: "リアルタイムアニメ風フィルター",
        summary: "リアルタイムアニメ風フィルターのWeb UI。",
        category: "Software",
        period: "2025",
        status: "published",
        technologies: ["react", "typescript", "vite", "opencvjs"],
        topics: ["画像処理", "Web UI"],
        background: "リアルタイムに映像へアニメ風の表現を適用するWeb UIとして制作。",
        description:
            "React + TypeScript + Viteで構成したWeb UIで、READMEにはビルドとデプロイの手順を記載しています。",
        links: [
            {
                type: "GitHub",
                url: "https://github.com/kitashimauni/realtime_anime_filter_web",
            },
        ],
        availability: {
            repository: "public",
            demo: "none",
        },
        comment: "大学の授業の課題でつくりました。一応ネット上に公開はされていますがセルフホストなのでリンクは載せないでおきます…",
    },
    {
        id: "myapp",
        listed: false,
        title: "MyApp",
        summary: "タスクと時間割を管理するAndroidアプリ。",
        category: "Software",
        period: "2023",
        status: "published",
        technologies: ["java", "android"],
        topics: ["タスク管理", "時間割", "Android"],
        background: "タスクと大学の時間割を一つのアプリで管理するために制作。",
        description:
            "タスクの追加・編集・削除・詳細表示と、時間割の登録・変更・削除に対応しています。",
        links: [
            {
                type: "GitHub",
                url: "https://github.com/kitashimauni/MyApp",
            },
        ],
        availability: {
            repository: "public",
            demo: "none",
        },
    },
    {
        id: "bluetooth-windows-remote",
        title: "Bluetooth Controller / Receiver",
        summary:
            "AndroidからBluetooth経由でWindowsを操作するペアアプリ。",
        category: "Software",
        period: "2024",
        status: "published",
        technologies: ["java", "android", "csharp", "bluetooth"],
        topics: ["Bluetooth", "Android", "Windows"],
        background: "Android端末をWindowsのリモコンとして使うために制作。",
        description:
            "ControllerがAndroid側からデータを送信し、ReceiverがWindows側でデータを受信する2リポジトリ構成です。",
        links: [
            {
                type: "GitHub",
                label: "BluetoothController",
                url: "https://github.com/kitashimauni/BluetoothController",
            },
            {
                type: "GitHub",
                label: "BluetoothReceiver",
                url: "https://github.com/kitashimauni/BluetoothReceiver",
            },
        ],
        availability: {
            repository: "public",
            demo: "none",
        },
        comment: "AndroidアプリとWindowsアプリを作りました。いい機会になったと思います。実際に使っているわけではないですが…",
    },
    {
        id: "polaris-observatory",
        title: "ポラリス観測所",
        summary: "Eleventy/Nunjucksで構築した日常ブログ。",
        category: "Other",
        period: "2025–",
        status: "published",
        technologies: ["eleventy", "nunjucks", "javascript"],
        topics: ["日常ブログ", "Web制作"],
        background: "日常の記録を公開するためのブログサイトとして制作。",
        description: "EleventyとNunjucksを使った日記ブログです。",
        links: [
            {
                type: "GitHub",
                url: "https://github.com/kitashimauni/dialy-blog",
            },
            {
                type: "Website",
                url: "https://blog.n-island.dev/",
            },
        ],
        availability: {
            repository: "public",
            demo: "public",
        },
        comment: "技術ブログだけだと雑多なことが書けないなと思い作りました。eleventyを使っているのですが、hugoの速さに気づかされました。",
    },
    {
        id: "report-tools",
        title: "report-tools",
        summary: "レポート執筆用のTypst関数・パッケージ。",
        category: "Other",
        period: "2024",
        status: "published",
        technologies: ["typst"],
        topics: ["Typst", "レポート執筆支援"],
        background: "レポート作成で繰り返し使う表現を再利用するために制作。",
        description:
            "プログラム表示用のshowCodeと、LaTeXのアイテムボックス風のitemboxを提供します。",
        links: [
            {
                type: "GitHub",
                url: "https://github.com/kitashimauni/report-tools",
            },
        ],
        availability: {
            repository: "public",
            demo: "none",
        },
        comment: "ここに書くほどのものか分からないですが、レポート用に作ったTypstのライブラリです。レポートを書いていたころはよく使っていました。",
    },
    {
        id: "tail-caddy",
        title: "tail-caddy",
        summary:
            "Tailscale上のローカルサービスをCaddyで公開するセルフホスト補助ツール。",
        category: "Other",
        period: "2026",
        status: "published",
        technologies: ["shell", "docker", "caddy"],
        topics: ["セルフホスト", "Tailscale", "TLS", "Cloudflare DNS-01"],
        background: "Tailscale IPに限定したサービス公開を簡単に設定するために制作。",
        description:
            "TailscaleのIP検出、Cloudflare DNS-01による証明書発行、Caddyのサイト追加・削除・再読み込みをまとめています。",
        links: [
            {
                type: "GitHub",
                url: "https://github.com/kitashimauni/tail-caddy",
            },
        ],
        availability: {
            repository: "public",
            demo: "none",
        },
        comment: "ProxmoxでTailscale内に絞ってデプロイしたいときに設定が面倒なのでコマンド一発で設定できるようにしたやつです。割と便利かも？",
    },
];

const validateLink = (link: WorkLink, context: string): string[] => {
    const errors: string[] = [];

    try {
        const url = new URL(link.url);

        if (url.protocol !== "https:") {
            errors.push(`${context} must use an HTTPS URL: ${link.url}`);
        }
    } catch {
        errors.push(`${context} must be a valid URL: ${link.url}`);
    }

    return errors;
};

const linkAvailabilityKey: Partial<
    Record<WorkLinkType, keyof WorkAvailability>
> = {
    GitHub: "repository",
    Demo: "demo",
    Website: "demo",
    Distribution: "distribution",
};

const publicationDatePattern =
    /^\d{4}-(?:0[1-9]|1[0-2])(?:-(?:0[1-9]|[12]\d|3[01]))?$/;

const isValidPublicationDate = (value: string): boolean => {
    if (!publicationDatePattern.test(value)) {
        return false;
    }

    const [yearString, monthString, dayString] = value.split("-");
    if (!dayString) {
        return true;
    }

    const year = Number(yearString);
    const month = Number(monthString);
    const day = Number(dayString);
    const isLeapYear = year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0);
    const daysInMonth = [
        31,
        isLeapYear ? 29 : 28,
        31,
        30,
        31,
        30,
        31,
        31,
        30,
        31,
        30,
        31,
    ];

    return day <= daysInMonth[month - 1];
};

/**
 * Validates portfolio data during Astro's build so references fail early.
 * The TechnologyId type catches most mistakes at compile time; this runtime
 * check also protects data loaded or transformed at runtime.
 */
export const validateWorks = (items: readonly Work[]): void => {
    const errors: string[] = [];
    const ids = new Set<string>();
    const technologyIdSet = new Set(technologies.map((technology) => technology.id));

    for (const work of items) {
        if (ids.has(work.id)) {
            errors.push(`Duplicate work id: ${work.id}`);
        }
        ids.add(work.id);

        for (const technologyId of work.technologies) {
            if (!technologyIdSet.has(technologyId) || !isTechnologyId(technologyId)) {
                errors.push(
                    `Undefined technology id "${technologyId}" in work "${work.id}"`,
                );
            }
        }

        for (const [index, image] of (work.images ?? []).entries()) {
            const context = `Work "${work.id}" image ${index + 1}`;
            if (!/^\/img\/works\/[a-z0-9-]+\.(?:jpe?g|png|webp|avif)$/i.test(image.src)) {
                errors.push(`${context} must use a local image under /img/works/: ${image.src}`);
            }
            if (!image.alt.trim()) {
                errors.push(`${context} must have alternative text`);
            }
            if (![image.width, image.height].every((value) => Number.isSafeInteger(value) && value > 0)) {
                errors.push(`${context} must have positive integer dimensions`);
            }
            if (image.source) {
                if (!image.source.label.trim()) errors.push(`${context} must have a source label`);
                errors.push(...validateLink({ type: "Reference", url: image.source.url }, context));
            }
        }

        for (const [index, link] of (work.links ?? []).entries()) {
            errors.push(...validateLink(link, `Work "${work.id}" link ${index + 1}`));

            const availabilityKey = linkAvailabilityKey[link.type];
            if (
                availabilityKey &&
                work.availability[availabilityKey] !== "public"
            ) {
                errors.push(
                    `Work "${work.id}" has a ${link.type} link but its ${availabilityKey} is not public`,
                );
            }
        }

        for (const [index, publication] of (work.publications ?? []).entries()) {
            if (!publication.title.trim()) {
                errors.push(
                    `Work "${work.id}" publication ${index + 1} must have a title`,
                );
            }

            if (
                publication.authors.length === 0 ||
                publication.authors.some((author) => !author.trim())
            ) {
                errors.push(
                    `Work "${work.id}" publication ${index + 1} must have non-empty authors`,
                );
            }

            if (!isValidPublicationDate(publication.publishedAt)) {
                errors.push(
                    `Work "${work.id}" publication ${index + 1} must use YYYY-MM or YYYY-MM-DD`,
                );
            }

            for (const [linkIndex, link] of (publication.links ?? []).entries()) {
                errors.push(
                    ...validateLink(
                        link,
                        `Work "${work.id}" publication ${index + 1} link ${linkIndex + 1}`,
                    ),
                );
            }
        }
    }

    if (errors.length > 0) {
        throw new Error(`Portfolio data validation failed:\n${errors.join("\n")}`);
    }
};

validateWorks(works);

export const getWorkById = (id: string): Work | undefined =>
    works.find((work) => work.id === id);

export const getRequiredPublication = (workId: string): Publication => {
    const work = getWorkById(workId);
    if (!work) {
        throw new Error(`Portfolio work not found: ${workId}`);
    }

    const publication = work.publications?.[0];
    if (!publication) {
        throw new Error(`Portfolio work "${workId}" has no publication`);
    }

    if (!publication.links || publication.links.length === 0) {
        throw new Error(
            `Portfolio work "${workId}" publication has no public links`,
        );
    }

    return publication;
};

export const getListedWorks = (): Work[] =>
    works.filter((work) => work.listed !== false);

export const getFeaturedWorks = (): Work[] =>
    getListedWorks().filter((work) => work.featured);

export const getUsedTechnologies = (items: readonly Work[] = works) => {
    const ids = new Set(items.flatMap((work) => work.technologies));

    return technologies.filter((technology) => ids.has(technology.id));
};

export interface TechnologyGroup {
    category: string;
    technologies: Technology[];
}

export const getUsedTechnologiesByCategory = (
    items: readonly Work[] = works,
): TechnologyGroup[] => {
    const groups = new Map<string, Technology[]>();

    for (const technology of getUsedTechnologies(items)) {
        const group = groups.get(technology.category) ?? [];
        group.push(technology);
        groups.set(technology.category, group);
    }

    return Array.from(groups, ([category, groupedTechnologies]) => ({
        category,
        technologies: groupedTechnologies,
    }));
};

export const getTechnologyWorkCount = (
    technologyId: TechnologyId,
    items: readonly Work[] = works,
): number =>
    items.filter((work) => work.technologies.includes(technologyId)).length;
