export type Category = {
  label: string;
  items: string[];
};

export type MonthEntry = {
  month: string;
  categories: Category[];
};

export const data2025: MonthEntry[] = [
  {
    month: "1・2・3月",
    categories: [
      {
        label: "部活関連",
        items: ["新入生歓迎会の内容の検討", "合宿&実験", "みらい研究室への参加", "南部公民館での実験教室"],
      },
      {
        label: "iGEM関連",
        items: ["iGEMの参加決め", "iGEM参加費の入金", "チームの役割分担", "研究室訪問", "iGEM Japan Meetup への参加"],
      },
    ],
  },
  {
    month: "4月",
    categories: [
      { label: "部活関連", items: ["新入生歓迎会"] },
      { label: "研究関連", items: ["プラスミド設計", "1年生の学生研修"] },
    ],
  },
  {
    month: "5月",
    categories: [
      { label: "部活関連", items: ["SCイベント案出し"] },
      { label: "研究関連", items: ["遺伝子組み換え講習会", "論文・wiki輪読会", "遺伝子組み換え申請の作成"] },
    ],
  },
  {
    month: "6月",
    categories: [
      { label: "部活関連", items: ["朝日新聞が主催するサイエンスフェスに参加", "野田市子供館での実験実習"] },
      { label: "研究関連", items: ["プロトコル作成・モデルの検討などの研究活動", "Safety form をiGEM側に提出"] },
    ],
  },
  {
    month: "7月",
    categories: [
      { label: "部活関連", items: ["Interfex見学", "昭和学院中学・高校細胞生物学チームの実験指導"] },
      { label: "研究関連", items: ["学生実習の実施（マグロの種別判定のためのPCR-RFLP法）"] },
    ],
  },
  {
    month: "8月",
    categories: [
      { label: "部活関連", items: ["野田市南部公民館でのイベント実施"] },
      { label: "研究関連", items: ["来年度に向けたテーマ案決め", "iGEM Japan Meetupへの参加", "バイオリスクマネージメントの参加（国立感染症研究所）", "夏の生命科学の学校参加（希望者のみ）", "胡桃坂研（東大定量研）見学（希望者のみ）"] },
    ],
  },
  {
    month: "9月",
    categories: [
      { label: "部活関連", items: ["西深井小学校での理科の授業を実施"] },
      { label: "研究関連", items: ["研究活動", "研究テーマ決め"] },
    ],
  },
  {
    month: "10月",
    categories: [
      { label: "部活関連", items: ["文化祭の用意（特に夢工房）", "ホームページ作り始め"] },
      { label: "研究関連", items: ["遺伝子組み換え申請の作成"] },
    ],
  },
  {
    month: "11月",
    categories: [
      { label: "部活関連", items: ["文化祭（野田：たこやき / 葛飾：フルーツ飴）"] },
      { label: "研究関連", items: ["前澤先生にテーマ案の相談", "引継ぎ"] },
    ],
  },
  {
    month: "12月",
    categories: [
      { label: "部活関連", items: ["葛飾クリスマスイベント"] },
      { label: "研究関連", items: ["分子生物学年会見学（希望者のみ）"] },
    ],
  },
];

export const data2024: MonthEntry[] = [
  {
    month: "4月",
    categories: [
      { label: "部活関連", items: ["新入生歓迎会"] },
      { label: "iGEM関連", items: ["テーマ案の決定", "1年生のチーム割り振り", "プラスミド設計", "東京薬科大学モデルチームとの交流会"] },
    ],
  },
  {
    month: "5月",
    categories: [
      { label: "部活関連", items: ["SCイベント案出し"] },
      { label: "iGEM関連", items: ["遺伝子組み換え講習会", "ピペット講習", "Human practice 強化週間", "遺伝子組み換え申請の作成"] },
    ],
  },
  {
    month: "6月",
    categories: [
      { label: "部活関連", items: ["サイエンスフェス参加", "野田市子供館での実験実習"] },
      { label: "iGEM関連", items: ["研究活動", "Safety form提出"] },
    ],
  },
  {
    month: "7月",
    categories: [
      { label: "部活関連", items: ["Interfex見学", "公民館イベント実施"] },
      { label: "iGEM関連", items: ["研究活動", "非遺伝子組換え実験"] },
    ],
  },
  {
    month: "8月",
    categories: [
      { label: "部活関連", items: ["東京未来館イベント"] },
      { label: "iGEM関連", items: ["遺伝子組換え実験開始", "各班研究活動", "Meetup参加", "安全講習参加", "共同イベント", "プロモーションビデオ作成"] },
    ],
  },
  {
    month: "9月",
    categories: [
      { label: "部活関連", items: ["小学校での理科授業"] },
      { label: "iGEM関連", items: ["研究活動", "Wiki・動画作成"] },
    ],
  },
  {
    month: "10月",
    categories: [
      { label: "部活関連", items: ["文化祭準備"] },
      { label: "iGEM関連", items: ["Wiki freeze", "発表練習", "フランス渡航"] },
    ],
  },
  {
    month: "11月",
    categories: [
      { label: "部活関連", items: ["文化祭"] },
      { label: "iGEM関連", items: ["成果発表", "結果報告", "引継ぎ"] },
    ],
  },
  {
    month: "12月",
    categories: [
      { label: "部活関連", items: ["冬勧誘準備"] },
      { label: "iGEM関連", items: ["テーマ案決め"] },
    ],
  },
  {
    month: "1・2・3月",
    categories: [
      { label: "部活関連", items: ["新入生歓迎会の内容の検討", "みらい研究室への参加"] },
      { label: "iGEM関連", items: ["iGEMの参加決め", "チームの役割分担", "テーマ案決め", "iGEM Japan Meetup への参加"] },
    ],
  },
];