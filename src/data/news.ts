export type BadgeType = "new" | "activity" | "recruit" | "info";

export interface NewsItem {
  slug: string;
  date: string;
  badge: BadgeType;
  badgeLabel: string;
  title: string;
  body: string;
  images?: string[];
}

export const news: NewsItem[] = [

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
