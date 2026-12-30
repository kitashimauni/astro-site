import {
    getRequiredPublication,
    portfolioWorkIds,
} from "@data/portfolio";

export interface AboutLink {
    label: string;
    url: string;
}

export interface TimelineEntry {
    section: "Education";
    period: string;
    title: string;
    organization?: string;
    description: string;
    links?: AboutLink[];
}

export interface AboutItem {
    title: string;
    period?: string;
    description?: string;
    links?: AboutLink[];
}

export const profile = {
    displayName: "KITASHIMA",
    name: "北島 大輝",
    nameEn: "Daiki Kitashima",
    affiliation: "東京農工大学大学院 工学府 知能情報システム工学専攻",
    laboratory: "藤田桂英研究室",
    introduction:
        "東京農工大学大学院で、大規模言語モデル（LLM）を用いた自動交渉やマルチエージェントシステム、強化学習の研究に取り組んでいます。",
};

export const hobbies = [
    {
        title: "ゲーム・ゲーム制作",
        description: "ゲームを遊ぶことに加えて、ゲームを作ることにも関心があります。",
    },
    {
        title: "アニメ・映画",
        description: "アニメや映画を観ることが好きです。",
    },
    {
        title: "競技プログラミング",
        description: "アルゴリズムや問題解決に取り組んでいます。",
    },
    {
        title: "CTF",
        description: "セキュリティに関する問題を解く活動にも関心があります。",
    },
];

export const timeline: TimelineEntry[] = [
    {
        section: "Education",
        period: "2022.04–2025.03",
        title: "東京農工大学工学部",
        organization: "知能情報システム工学科",
        description: "知能情報システム工学を学び、3年間で早期卒業しました。",
        links: [
            {
                label: "東京農工大学",
                url: "https://www.tuat.ac.jp/",
            },
        ],
    },
    {
        section: "Education",
        period: "2025.04–2027.03",
        title: "東京農工大学大学院",
        organization: "工学府 知能情報システム工学専攻",
        description: "知能情報システム工学を専攻しています。2027年3月修了予定です。",
        links: [
            {
                label: "東京農工大学",
                url: "https://www.tuat.ac.jp/",
            },
        ],
    },
];

export const laboratory = {
    name: profile.laboratory,
    since: "2024.04",
    url: "https://katfuji.lab.tuat.ac.jp/",
};

const aaaiPublication = getRequiredPublication(
    portfolioWorkIds.aaaiStudentAbstract,
);

export const achievements: AboutItem[] = [
    {
        period: aaaiPublication.publishedAt.slice(0, 7).replaceAll("-", "."),
        title: aaaiPublication.title,
        description: "AAAI-26 Student Abstractとして公開された自動交渉の研究です。",
        links: aaaiPublication.links?.map((link) => ({
            label: link.label ?? link.type,
            url: link.url,
        })),
    },
];

export const activities: AboutItem[] = [
    {
        period: "継続中",
        title: "個人開発・Web制作",
        description:
            "Webサイトやソフトウェアを制作し、公開可能な成果物をPortfolioにまとめています。",
        links: [
            {
                label: "Portfolioを見る",
                url: "/portfolio/",
            },
        ],
    },
    {
        period: "2026.12",
        title: "ICPC 2026 Yokohama Regional Contest",
        description: "チームn0wc0wで横浜大会に参加し、3問正解で61チーム中52位でした。",
        links: [
            {
                label: "大会公式",
                url: "https://icpc.jp/2026/regional/",
            },
            {
                label: "順位表（非公式）",
                url: "https://icpcapac.solved.ac/2027/yokohama",
            },
        ],
    },
    {
        period: "2026.07",
        title: "ICPC 2026国内予選",
        description: "チームn0wc0wで参加し、5問正解の74位で横浜大会に選抜されました。",
        links: [
            {
                label: "公式結果",
                url: "https://icpc.jp/2026/domestic/results/",
            },
        ],
    },
    {
        period: "2025.12",
        title: "ICPC 2025 Yokohama Regional Contest",
        description:
            "チームKATUNIで横浜大会に参加し、63チーム中56位でした。",
        links: [
            {
                label: "大会公式",
                url: "https://icpc.jp/2025/regional/",
            },
            {
                label: "参加記",
                url: "https://github.com/kitashimauni/techblog/blob/main/content/posts/20251210-icpc2025/index.md",
            },
        ],
    },
    {
        period: "2025.07",
        title: "ICPC 2025国内予選",
        description:
            "MCCからチームKATUNIで参加し、6問正解の66位で横浜大会に選抜されました。",
        links: [
            {
                label: "公式結果",
                url: "https://icpc.jp/2025/domestic/results/",
            },
            {
                label: "参加記",
                url: "https://github.com/kitashimauni/techblog/blob/main/content/posts/20251210-icpc2025/index.md",
            },
        ],
    },
    {
        period: "2025.03",
        title: "Extenject講習会",
        description:
            "MCCでUnityの依存性注入フレームワークExtenjectの講習会を実施し、資料を公開しました。",
        links: [
            {
                label: "講習会の記録",
                url: "https://tech.n-island.dev/posts/20250330-1/",
            },
            {
                label: "講習資料",
                url: "https://github.com/tuatmcc/ExtenjectLecture",
            },
        ],
    },
    {
        title: "応用情報技術者試験（AP）合格",
    },
];
