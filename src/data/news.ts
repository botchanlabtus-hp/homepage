export type BadgeType = "new" | "activity" | "recruit" | "info";

export interface NewsItem {
  slug: string;
  /** 並べ替えに使う日付。期間のあるものは開始日を入れる */
  date: string;
  /** 表示用の日付。期間表記などに使う（未指定なら date をそのまま表示） */
  dateLabel?: string;
  badge: BadgeType;
  badgeLabel: string;
  title: string;
  body: string;
  images?: string[];
}

const newsItems: NewsItem[] = [

  {
    slug: "ridaisai-2026",
    date: "2026.11.20",
    dateLabel: "2026.11.20〜21",
    badge: "activity",
    badgeLabel: "活動",
    title: "理大祭に出展しました（珍味展）",
    body: `理大祭に「珍味展」として出展しました。`,
  },

  {
    slug: "gold-medal-2026",
    date: "2026.11.17",
    badge: "new",
    badgeLabel: "受賞",
    title: "iGEM 2026 でゴールドメダルを獲得しました",
    body: `iGEM 2026 においてゴールドメダルを獲得しました。`,
    images: ["/news/goldmedal202601.jpg", "/news/goldmedal202602.jpg"],
  },

  {
    slug: "igem2026-paris",
    date: "2026.11.11",
    dateLabel: "2026.11.11〜21",
    badge: "activity",
    badgeLabel: "活動",
    title: "iGEM 2026 本大会（パリ）に参加しました",
    body: `フランス・パリで開催された iGEM 2026 本大会に参加しました。`,
  },

  {
    slug: "wiki-2026",
    date: "2026.10.21",
    badge: "info",
    badgeLabel: "お知らせ",
    title: "2026年度のwikiが完成しました",
    body: `2026年度のプロジェクトwikiが完成しました。`,
  },

  {
    slug: "camp-summer-2026",
    date: "2026.09.03",
    dateLabel: "2026.09.03〜06",
    badge: "activity",
    badgeLabel: "活動",
    title: "夏合宿を行いました",
    body: `9月3日から6日にかけて夏合宿を行いました。`,
  },

  {
    slug: "monozukuri-expo-shinshu-2026",
    date: "2026.08.20",
    badge: "activity",
    badgeLabel: "活動",
    title: "モノづくりEXPO in 信州に参加しました",
    body: `モノづくりEXPO in 信州に参加しました。`,
  },

  {
    slug: "asobi-manabi-kagaku-lab-2026",
    date: "2026.07.19",
    badge: "activity",
    badgeLabel: "活動",
    title: "「あそび まなび かがくラボ」に出展しました",
    body: `「あそび まなび かがくラボ」に出展しました。`,
  },

    {
    slug: "sinkan2-2026",
    date: "2026.04.12",
    badge: "recruit",
    badgeLabel: "募集",
    title: "2026年度 野田で新歓を行いました",
    body: `K706で新歓を行いました!。`,
    images: ["/news/IMG_1273.jpeg","/news/IMG_1272.jpeg","/news/IMG_1276.jpeg"],
  },
  
    {
    slug: "sinkan1-2026",
    date: "2026.04.02",
    badge: "recruit",
    badgeLabel: "募集",
    title: "2026年度 葛飾で新歓を行いました",
    body: `E601で新歓を行いました!。`,
    images: ["/news/sinkan202601.jpg"],
  },

  {
    slug: "recruit-2026",
    date: "2026.03.30",
    badge: "recruit",
    badgeLabel: "募集",
    title: "2026年度 新メンバー募集を開始しました",
    body: `2026年度の新メンバー募集を開始しました。

    坊っちゃんLab.では、iGEM 2026 出場に向けて活動を共にする仲間を募集しています。

    **募集対象**
    東京理科大学に在籍する学部生

    **活動内容**
    - Wet Lab
    - Dry Lab
    - Hardware
    - Human Practice
    詳細につきましては[活動内容](/activity)をご覧ください。

    興味のある方は、Instagramまたは[お問い合わせ](/contact)のフォームよりご連絡ください。`,
  },

  {
    slug: "meetup1st-2026",
    date: "2026.03.25",
    badge: "activity",
    badgeLabel: "活動",
    title: "iGEM Japan Meetup 2026 1stに参加しました",
    body: `iGEM Japan Meetup 2026 1stに参加しました。`,
    images: ["/news/meetup1st202601.jpg", "/news/meetup1st202602.jpg", "/news/meetup1st202603.jpg"],
  },

  {
    slug: "nagoyaexpo2026",
    date: "2026.03.14",
    badge: "activity",
    badgeLabel: "活動",
    title: "全日本学生ものづくりExpo東日本に参加しました",
    body: `全日本学生ものづくりExpo東日本に参加しました。`,
    images: ["/news/nagoya202601.jpg", "/news/nagoya202602.jpg"],
  },

  {
    slug: "camp20261st",
    date: "2026.03.14",
    badge: "activity",
    badgeLabel: "活動",
    title: "合宿を行いました",
    body: `期間中は講義の受講をはじめ、コンピテントセルの作製、および各プロジェクトの推進などに努めました。講義をご担当いただいた坂口先生、ならびにご指導くださった先輩方に、心より御礼申し上げます。`,
    images: ["/news/camp20261st01.jpg", "/news/camp20261st02.jpg"],
  },
  
  
];

// 新しいものが先頭に来るよう、日付の降順に並べ替えて公開する
export const news: NewsItem[] = [...newsItems].sort((a, b) =>
  b.date.localeCompare(a.date)
);
