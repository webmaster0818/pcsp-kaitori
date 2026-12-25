import raw from "@/data/companies.json";
import { jaDate } from "@/lib/site";

export interface Operator {
  name: string;
  address: string;
  kobutsu: string | null;
  source: string;
  /** 会社概要の追加項目（代表者・設立など。公式の会社概要で確認したもの） */
  extra?: { label: string; value: string }[] | null;
}

/** 費用まわり（宅配買取の実務項目） */
export interface Hiyou {
  satei?: string | null; // 査定料
  souryou?: string | null; // 送料（業者宛）
  kit?: string | null; // 梱包キット
  hensou?: string | null; // 返送料（キャンセル時）
}

export interface Company {
  slug: string;
  name: string;
  official_url: string;
  affiliateUrl?: string | null;
  /** ASP 発行の計測画像（1×1）。発行コードのまま */
  affiliateImpression?: string | null;
  /** kaitori=買取業者 / platform=一括査定・価格比較サービス */
  kind: "kaitori" | "platform";
  operator: Operator;
  service_type?: string | null;
  target?: string | null;
  methods?: string | null; // 宅配・店頭・出張
  area?: string | null;
  hiyou: Hiyou;
  satei_days?: string | null; // 査定日数
  nyukin?: string | null;
  cancel?: string | null;
  honnin?: string | null; // 本人確認書類
  data_erase?: string | null; // データ消去の扱い
  broken?: string | null; // 画面割れ・故障・起動不可の扱い
  houjin?: string | null; // 法人対応
  features: string[];
  confirmed_date: string;
  /** 公式が告知している年末年始の休業・振込の締切（業者ページの冒頭だけに表示。公式の原文にもとづき確認日付き） */
  holiday?: {
    checked: string;
    heading: string;
    rows: string[][];
    note?: string;
    sources: { label: string; url: string }[];
  } | null;
  note?: string | null;
  /** 検索語に合わせた個別 title/description/h1（未指定なら共通テンプレート） */
  seo?: { title: string; description: string; h1?: string; modified?: string } | null;
  /** h1直下に置く「検索語への直接の答え」（公式確認値・出典・確認日を記載） */
  lead?: {
    heading: string;
    answer: string;
    points?: string[];
    sources: { label: string; url: string }[];
    checked: string;
  } | null;
  /** 口コミサイトの評価の内訳と傾向（掲載サイト・件数・確認日が必須。個別の口コミの創作・転載はしない） */
  reviews?: {
    title: string;
    intro: string;
    headers: string[];
    rows: string[][];
    good: string[];
    bad: string[];
    note: string;
    source: { label: string; url: string };
    checked: string;
  } | null;
  /** 公式が告知しているサービス停止などの状況（ページ冒頭・比較表・カードに表示。公式の原文どおり・確認日付き） */
  notice?: {
    checked: string;
    heading: string;
    points: string[];
    short: string;
    /** 宅配買取の申し込みを止めている場合に true（店頭買取は受付中）（DosparaStopNote の表示条件） */
    intakeStop?: boolean;
    sources: { label: string; url: string }[];
  } | null;
  /** 業者別の追加セクション（流れ・条件の整理。公式の記載にもとづき出典・確認日を付ける） */
  sections?: {
    title: string;
    intro?: string;
    steps?: boolean;
    items: { t: string; d: string }[];
    links?: { label: string; href: string }[];
    source: string;
  }[] | null;
  /** 公式が公開している参考買取価格の転記（公式表示のみ・出典と確認日必須。架空・推計の金額は入れない） */
  price_table?: {
    title: string;
    intro: string;
    /** 列見出し（未指定なら「機種・容量／未使用品／中古品」。2つだけ指定すると中古品の列を出さない） */
    headers?: string[];
    groups: { label: string; rows: { model: string; unused: string; used?: string }[] }[];
    notes: string[];
    source: string;
    checked: string;
  } | null;
  /** 手数料・費用の一覧表（項目ごとに公式の記載と出典。冒頭の答えの直下に出す） */
  fee_table?: {
    checked: string;
    rows: { item: string; cost: string; detail: string; source: string }[];
  } | null;
  /** 品目ごとの買取可否（公式の記載・確認日つき。冒頭の答えの直下に出す） */
  item_table?: { title: string; head: string[]; rows: string[][]; note: string } | null;
  /** 業者別の追加FAQ（スマホ・PCを売る人向けの論点） */
  extra_faq?: { q: string; a: string }[] | null;
}

export const companies = raw as unknown as Company[];
export const kaitoriCompanies = companies.filter((c) => c.kind === "kaitori");
export const platformCompanies = companies.filter((c) => c.kind === "platform");

/** 掲載社の確認日の範囲（confirmed_date の最古〜最新）。同じ年なら後ろの年を省く。slugs 省略時は全社 */
export function checkedRange(slugs?: string[]): string {
  const dates = (slugs ? companies.filter((c) => slugs.includes(c.slug)) : companies).map((c) => c.confirmed_date).sort();
  const a = dates[0];
  const b = dates[dates.length - 1];
  if (a === b) return jaDate(a);
  return `${jaDate(a)}〜${a.slice(0, 4) === b.slice(0, 4) ? jaDate(b).replace(/^\d+年/, "") : jaDate(b)}`;
}

export const NA = "公式では確認できず";

/** null/未確認項目は「公式では確認できず」を返す */
export function fmt(v: string | null | undefined): string {
  return v && v.trim() !== "" ? v : NA;
}

export function isNA(v: string | null | undefined): boolean {
  return !v || v.trim() === "";
}

export function getCompany(slug: string): Company {
  const c = companies.find((x) => x.slug === slug);
  if (!c) throw new Error(`company not found: ${slug}`);
  return c;
}

export function serviceTypeOf(c: Company): string {
  return fmt(c.service_type);
}

/** 査定料・送料のまとめ表示 */
export function feeSummary(c: Company): string {
  return `査定: ${fmt(c.hiyou.satei)} ／ 送料: ${fmt(c.hiyou.souryou)}`;
}

/** 梱包キット・返送料のまとめ表示 */
export function kitSummary(c: Company): string {
  return `梱包キット: ${fmt(c.hiyou.kit)} ／ 返送料: ${fmt(c.hiyou.hensou)}`;
}

/** CTAリンク: affiliateUrlがあれば優先(sponsored)・なければ公式(nofollow) */
export function ctaFor(c: Company): { href: string; rel: string; pixel: string | null; sponsored: boolean } {
  if (c.affiliateUrl) {
    return { href: c.affiliateUrl, rel: "sponsored nofollow noopener", pixel: c.affiliateImpression ?? null, sponsored: true };
  }
  return { href: c.official_url, rel: "nofollow noopener", pixel: null, sponsored: false };
}

export interface Category {
  slug: string;
  path: string;
  name: string;
  short: string;
  lead: string;
  companySlugs: string[];
}

export const categories: Category[] = [
  {
    slug: "iphone",
    path: "/iphone/",
    name: "iPhoneの買取",
    short: "iPhone",
    lead: "iPhoneは機種・容量・状態で条件が細かく分かれます。宅配買取を中心に、送料・返送料・入金・データ消去の扱いを、公式サイトでの一次確認にもとづき整理しています。",
    companySlugs: ["furuichi", "netoff", "mac-kaitori-net", "geo-kaitori", "nicosuma-kaitori", "bookoff-mobile", "keitai-ichiba", "daikoku-mobile", "recommerce", "iosys-kaitori", "mobile-ichiban", "kaitori-rudeya", "apple-trade-in", "dospara-kaitori", "treasure-factory", "2nd-street", "hardoff", "eco-ring"],
  },
  {
    slug: "android",
    path: "/android/",
    name: "Androidスマホの買取",
    short: "Android",
    lead: "Galaxy・Xperia・AQUOS・PixelなどのAndroid端末は、メーカーが多く条件の確認が煩雑になりがちです。売却方法と対応業者の条件をまとめています。",
    companySlugs: ["furuichi", "netoff", "geo-kaitori", "nicosuma-kaitori", "bookoff-mobile", "keitai-ichiba", "daikoku-mobile", "recommerce", "iosys-kaitori", "mobile-ichiban", "kaitori-rudeya", "apple-trade-in", "dospara-kaitori", "treasure-factory", "2nd-street", "hardoff", "eco-ring"],
  },
  {
    slug: "mac",
    path: "/mac/",
    name: "Mac・MacBookの買取",
    short: "Mac",
    lead: "MacBook・iMac・Mac miniはMac専門の買取サービスという選択肢があります。専門業者の条件と、売る前の初期化・「探す」解除の要点を整理しています。",
    companySlugs: ["mac-kaitori-net", "iosys-kaitori", "mobile-ichiban", "kaitori-rudeya", "apple-trade-in", "dospara-kaitori", "tsukumo-kaitori", "kaitori-kensakukun", "2nd-street", "hardoff", "eco-ring"],
  },
  {
    slug: "pc",
    path: "/pc/",
    name: "Windows PC・ノートPCの買取",
    short: "PC",
    lead: "ノートPC・デスクトップ・自作PCは、データ消去の責任が最も重いカテゴリです。売る前の消去手順と、一括査定・価格比較型サービスの利用方法を整理しています。",
    companySlugs: ["janpara", "pc-koubou", "rakuuru-sofmap", "takakuureru", "pcwrap", "pasokai", "recommerce", "iosys-kaitori", "kaitori-rudeya", "dospara-kaitori", "tsukumo-kaitori", "kaitori-kensakukun", "2nd-street", "hardoff", "eco-ring"],
  },
  {
    slug: "tablet",
    path: "/tablet/",
    name: "iPad・タブレットの買取",
    short: "タブレット",
    lead: "iPad・Androidタブレットについて、Wi-Fiモデルとセルラーモデルの違いやアクティベーションロック解除など、タブレット特有の注意点と対応業者をまとめています。",
    companySlugs: ["furuichi", "netoff", "mac-kaitori-net", "geo-kaitori", "nicosuma-kaitori", "bookoff-mobile", "keitai-ichiba", "daikoku-mobile", "iosys-kaitori", "mobile-ichiban", "kaitori-rudeya", "apple-trade-in", "dospara-kaitori", "tsukumo-kaitori", "kaitori-kensakukun", "treasure-factory", "2nd-street", "hardoff", "eco-ring"],
  },
];

export function getCategory(slug: string): Category {
  const c = categories.find((x) => x.slug === slug);
  if (!c) throw new Error(`category not found: ${slug}`);
  return c;
}

export function categoriesOf(company: Company): Category[] {
  return categories.filter((cat) => cat.companySlugs.includes(company.slug));
}

/** 業者詳細ページ用FAQ（データからのみ生成・創作なし） */
export function companyFaq(c: Company): { q: string; a: string }[] {
  const naAnswer = (item: string) =>
    `${item}については、公式サイトでは確認できませんでした（${c.confirmed_date}時点の当サイト調査）。申込前に${c.name}へ直接ご確認ください。`;
  return [
    {
      q: `${c.name}の送料・梱包キットは無料ですか？`,
      a: isNA(c.hiyou.souryou)
        ? naAnswer("送料")
        : `公式サイトの記載では、送料は「${c.hiyou.souryou}」、梱包キットは「${fmt(c.hiyou.kit)}」です（${c.confirmed_date}確認）。`,
    },
    {
      q: `${c.name}の入金はいつですか？`,
      a: isNA(c.nyukin)
        ? naAnswer("入金タイミング")
        : `公式サイトの記載では「${c.nyukin}」とされています（${c.confirmed_date}確認）。`,
    },
    {
      q: `${c.name}は査定額に納得できなかったらキャンセルできますか？返送料は？`,
      a: isNA(c.cancel)
        ? naAnswer("キャンセル規定・返送料")
        : `公式サイトの記載では「${c.cancel}」、返送料は「${fmt(c.hiyou.hensou)}」とされています（${c.confirmed_date}確認）。実際の条件は、必ず申込時の規約にてご確認ください。`,
    },
    {
      q: `${c.name}に送った端末のデータはどうなりますか？`,
      a: isNA(c.data_erase)
        ? naAnswer("データ消去の取り扱い")
        : `公式サイトの記載では「${c.data_erase}」とされています（${c.confirmed_date}確認）。いずれの業者でも、送付前にご自身で初期化と「探す」の解除を済ませてください。`,
    },
  ];
}
