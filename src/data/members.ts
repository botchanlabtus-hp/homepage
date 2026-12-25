// メンバー情報（年度別）
// 写真は public/members/<年度>/ に置き、photo に "/members/<年度>/ファイル名" を指定してください。
// photo を省略するとイニシャルのアイコンが表示されます。
// 新しい年度を追加するときは memberYears の先頭に追加してください（先頭が /members に表示されます）。

export interface Member {
  name: string;       // 漢字表記
  nameEn?: string;    // ローマ字表記
  faculty: string;    // 学部
  department: string; // 学科
  note?: string;      // 補足（例: 現所属）
  grade?: number;     // 学年（その年度時点）
  roles: string[];
  photo?: string;
  photoPos?: string;   // 写真の切り抜き位置（CSS object-position）例: "50% 75%"
  photoScale?: number; // 写真の拡大率 例: 1.5
}

export interface MemberYear {
  year: number;
  teamName: string;     // iGEM に登録したチーム名
  wiki?: string;        // チーム Wiki の URL
  result?: string;      // 大会の結果 例: "Gold Medal"
  photoAspect: string;  // 写真枠の縦横比 例: "4 / 5"
  leaders: Member[];
  members: Member[];
}

// 参考: https://2026.igem.wiki/tus-japan/team , https://www.tus.ac.jp/today/archive/20261118_5571.html
const y2026: MemberYear = {
  year: 2026,
  teamName: "TUS-Japan",
  wiki: "https://2026.igem.wiki/tus-japan/team",
  result: "Gold Medal",
  photoAspect: "4 / 5",
  leaders: [
    { name: "金 唯真",   nameEn: "Weizhen Jin",     faculty: "創域理工学部", department: "生命生物科学科",     grade: 2, roles: ["Wet Leader", "Design Leader", "Wiki"], photo: "/members/2026/weizhen-jin.avif", photoPos: "50% 50%", photoScale: 1 },
    { name: "高山 翔那", nameEn: "Shona Takayama",  faculty: "薬学部",       department: "生命創薬科学科",     grade: 3, roles: ["Dry Leader", "Wiki Leader", "Design"], photo: "/members/2026/shona-takayama.avif", photoPos: "37% 75%", photoScale: 1.45 },
    { name: "神里 風音", nameEn: "Funon Kamisato",  faculty: "薬学部",       department: "薬学科",             grade: 3, roles: ["Hardware Leader", "Wiki"], photo: "/members/2026/funon-kamisato.avif", photoPos: "50% 75%", photoScale: 1.5 },
    { name: "今野 響",   nameEn: "Hibiki Imano",    faculty: "先進工学部",   department: "生命システム工学科", grade: 2, roles: ["iHP Leader", "Wiki"], photo: "/members/2026/hibiki-imano.avif", photoPos: "50% 75%", photoScale: 1.7 },
    { name: "大野 倖寛", nameEn: "Yukihiro Ono",    faculty: "先進工学部",   department: "生命システム工学科", grade: 3, roles: ["Fundraising Leader", "iHP"], photo: "/members/2026/yukihiro-ono.avif", photoPos: "54% 80%", photoScale: 1.7 },
  ],
  members: [
    { name: "中野 佑海",   nameEn: "Yu Nakano",        faculty: "先進工学部",   department: "物理工学科",         grade: 2, roles: ["Dry", "Wiki"], photo: "/members/2026/yu-nakano.avif", photoPos: "10% 58%", photoScale: 1.5 },
    { name: "松本 光平",   nameEn: "Kohhei Matsumoto", faculty: "薬学部",       department: "生命創薬科学科",     grade: 3, roles: ["Wet"], photo: "/members/2026/kohhei-matsumoto.avif", photoPos: "34% 89%", photoScale: 2 },
    { name: "小林 眞穂",   nameEn: "Maho Kobayashi",   faculty: "創域理工学部", department: "生命生物科学科",     grade: 2, roles: ["Wet"], photo: "/members/2026/maho-kobayashi.avif", photoPos: "60% 0%", photoScale: 1.15 },
    { name: "八須 俊",     nameEn: "Shun Yasu",        faculty: "薬学部",       department: "生命創薬科学科",     grade: 3, roles: ["Dry", "Wiki"], photo: "/members/2026/shun-yasu.avif", photoPos: "50% 89%", photoScale: 1.9 },
    { name: "野地 輝",     nameEn: "Hikaru Nochi",     faculty: "薬学部",       department: "生命創薬科学科",     grade: 1, roles: ["Wet"], photo: "/members/2026/hikaru-nochi.avif", photoPos: "17% 50%", photoScale: 1.5 },
    { name: "井手 浩人",   nameEn: "Hiroto Ide",       faculty: "薬学部",       department: "生命創薬科学科",     grade: 1, roles: ["Hardware"], photo: "/members/2026/hiroto-ide.avif", photoPos: "47% 60%", photoScale: 2 },
    { name: "多々 美咲",   nameEn: "Misaki Tada",      faculty: "創域理工学部", department: "生命生物科学科",     grade: 3, roles: ["iHP"], photo: "/members/2026/misaki-tada.avif", photoPos: "50% 50%", photoScale: 1 },
    { name: "月生田 圭太", nameEn: "Keita Tsukiuda",   faculty: "先進工学部",   department: "生命システム工学科", grade: 3, roles: ["Dry"], photo: "/members/2026/keita-tsukiuda.avif", photoPos: "100% 29%", photoScale: 1.43 },
    { name: "田中 祐之眞", nameEn: "Yunoshin Tanaka",  faculty: "創域理工学部", department: "生命生物科学科",     grade: 2, roles: ["iHP"], photo: "/members/2026/yunoshin-tanaka.avif", photoPos: "50% 80%", photoScale: 2 },
    { name: "齊木 紅璃",   nameEn: "Akari Saiki",      faculty: "先進工学部",   department: "生命システム工学科", grade: 3, roles: ["Dry"], note: "現・神戸大学農学部", photo: "/members/2026/akari-saiki.avif", photoPos: "50% 50%", photoScale: 1 },
    { name: "早川 湊",     nameEn: "Sou Hayakawa",     faculty: "先進工学部",   department: "生命システム工学科", grade: 1, roles: ["iHP"], photo: "/members/2026/sou-hayakawa.avif", photoPos: "53% 60%", photoScale: 2 },
    { name: "國分 海湊",   nameEn: "Minato Kokubu",    faculty: "先進工学部",   department: "生命システム工学科", grade: 3, roles: [], photo: "/members/2026/minato-kokubu.avif", photoPos: "44% 70%", photoScale: 2.3 },
  ],
};

// 参考: https://2024.igem.wiki/botchanlab-tokyo/team
const y2024: MemberYear = {
  year: 2024,
  teamName: "BotchanLab",
  wiki: "https://2024.igem.wiki/botchanlab-tokyo/team",
  photoAspect: "1 / 1",
  leaders: [
    { name: "田中 遼真", nameEn: "Ryoma Tanaka",    faculty: "理工学部", department: "応用生物科学科", grade: 3, roles: ["Team Leader", "Human Practice Leader"], photo: "/members/2024/tanaka.jpg" },
    { name: "阪田 智治", nameEn: "Tomoharu Sakata", faculty: "理工学部", department: "応用生物科学科", grade: 3, roles: ["Wet Leader"], photo: "/members/2024/sakata.jpg" },
    { name: "田原 大地", nameEn: "Daichi Tabaru",   faculty: "理工学部", department: "応用生物科学科", grade: 3, roles: ["Dry Leader"], photo: "/members/2024/tabard.jpg" },
    { name: "大根 翔悟", nameEn: "Shogo Oone",      faculty: "薬学部",   department: "生命創薬科学科", grade: 3, roles: ["Hardware Leader"], photo: "/members/2024/oone.jpg" },
    { name: "高山 翔那", nameEn: "Shona Takayama",  faculty: "薬学部",   department: "生命創薬科学科", grade: 1, roles: ["Wiki Coding Leader"], photo: "/members/2024/takayama.jpg" },
  ],
  members: [
    { name: "陳 宇哲",     nameEn: "Yuzhe Chen",       faculty: "理工学部",     department: "応用生物科学科",     grade: 3, roles: [], photo: "/members/2024/utetsu.jpg" },
    { name: "難波 恵大",   nameEn: "Keita Namba",      faculty: "理工学部",     department: "応用生物科学科",     grade: 3, roles: [], photo: "/members/2024/nanba.jpg" },
    { name: "合田 智貴",   nameEn: "Tomoki Gouda",     faculty: "理工学部",     department: "応用生物科学科",     grade: 3, roles: [], photo: "/members/2024/gouda.jpg" },
    { name: "中川 聡太",   nameEn: "Souta Nakagawa",   faculty: "薬学部",       department: "生命創薬科学科",     grade: 3, roles: [], photo: "/members/2024/nakagawa.jpg" },
    { name: "竹内 悠莉",   nameEn: "Yuri Takeuchi",    faculty: "理工学部",     department: "応用生物科学科",     grade: 3, roles: [], photo: "/members/2024/takeuchi.jpg" },
    { name: "名取 未夏",   nameEn: "Mika Natori",      faculty: "理工学部",     department: "応用生物科学科",     grade: 3, roles: [], photo: "/members/2024/natori.jpg" },
    { name: "小川 優進",   nameEn: "Yushin Ogawa",     faculty: "先進工学部",   department: "生命システム工学科", grade: 2, roles: [], photo: "/members/2024/ogawa.jpg" },
    { name: "岩田 崇佑",   nameEn: "Shusuke Iwata",    faculty: "先進工学部",   department: "生命システム工学科", grade: 2, roles: [], photo: "/members/2024/iwata.jpg" },
    { name: "王 思怡",     nameEn: "Siyii Wang",       faculty: "薬学部",       department: "生命創薬科学科",     grade: 2, roles: [], photo: "/members/2024/oh.jpg" },
    { name: "大野 倖寛",   nameEn: "Yukihiro Ono",     faculty: "先進工学部",   department: "生命システム工学科", grade: 1, roles: [], photo: "/members/2024/oono.jpg" },
    { name: "森田 奈桜",   nameEn: "Nao Morita",       faculty: "薬学部",       department: "生命創薬科学科",     grade: 1, roles: [], photo: "/members/2024/morita.jpg" },
    { name: "矢澤 志龍",   nameEn: "Shiryu Yazawa",    faculty: "薬学部",       department: "生命創薬科学科",     grade: 1, roles: [], photo: "/members/2024/shiryu.png" },
    { name: "後藤 菜々子", nameEn: "Nanako Goto",      faculty: "薬学部",       department: "薬学科",             grade: 1, roles: [], photo: "/members/2024/goto.jpg" },
    { name: "中村 達矢",   nameEn: "Tatsuya Nakamura", faculty: "理工学部",     department: "応用生物科学科",     grade: 4, roles: [], photo: "/members/2024/nakamura.jpg" },
  ],
};

export const memberYears: MemberYear[] = [y2026, y2024];
