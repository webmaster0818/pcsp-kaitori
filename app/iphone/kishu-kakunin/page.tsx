import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "iPhoneの機種を確認する方法｜設定画面と本体のモデル番号、日本のモデル番号40機種の一覧【2026年12月4日確認】";
const DESC =
  "iPhoneの機種を確認する方法を、Apple公式の手順（設定アプリの「情報」・SIMトレイ・コネクタ）で整理しました。iPhone 8からiPhone Duoまで40機種の日本のモデル番号と、日本のモデルにSIMトレイがない8機種も一覧にしています（2026年12月4日確認）。";
const PATH = "/iphone/kishu-kakunin/";
const CHECKED = "2026年12月4日";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: PATH },
};

const articleLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: TITLE,
  description: DESC,
  datePublished: "2026-12-04",
  dateModified: "2026-12-04",
  mainEntityOfPage: `${SITE_URL}${PATH}`,
  author: { "@type": "Organization", name: OPERATOR.name },
  publisher: { "@type": "Organization", name: SITE_NAME },
};

const SRC = {
  ident: { label: "Apple サポート「iPhoneのモデルを識別する」", url: "https://support.apple.com/ja-jp/108044" },
  num: { label: "Apple サポート「iPhone、iPad、iPod touchのモデル番号を調べる」", url: "https://support.apple.com/ja-jp/106343" },
};

const steps: { t: string; d: string; href?: string }[] = [
  {
    t: "設定アプリの「一般」→「情報」を開く",
    d: "「モデル番号」の右側に、最初は部品番号が表示されます。部品番号をタップすると、Aで始まるモデル番号に切り替わります。画面が表示される端末であれば、この方法が最も確実です。",
  },
  {
    t: "下の一覧でモデル番号を探す",
    d: "Appleの「iPhoneのモデルを識別する」では、機種ごとに国や地域別のモデル番号が掲載されています。日本で販売されたモデルの番号を、当サイトで40機種分抜き出しています。",
  },
  {
    t: "画面が見られない場合は、本体の刻印を見る",
    d: "iPhone 8以降でSIMトレイがある機種は、SIMトレイを取り出したスロットの中、ディスプレイの側面に沿った上側に印字されています。SIMトレイがない機種は、USB-Cコネクタの上側（ディスプレイ側）に印字されています。iPhone 7以前は背面で確認します。明るい光源の下で確認するよう案内されています。",
    href: "/situation/kowareta/",
  },
];

const rows: string[][] = [
  [
    "iPhone Duo",
    "2026",
    "A3719",
    "なし（全モデル）",
    "USB-Cコネクタの上側"
  ],
  [
    "iPhone 18 Pro Max",
    "2026",
    "A3716",
    "なし（日本のモデル）",
    "USB-Cコネクタの上側"
  ],
  [
    "iPhone 18 Pro",
    "2026",
    "A3713",
    "なし（日本のモデル）",
    "USB-Cコネクタの上側"
  ],
  [
    "iPhone 17e",
    "2026",
    "A3575",
    "なし（日本のモデル）",
    "USB-Cコネクタの上側"
  ],
  [
    "iPhone 17 Pro Max",
    "2025",
    "A3525",
    "なし（日本のモデル）",
    "USB-Cコネクタの上側"
  ],
  [
    "iPhone 17 Pro",
    "2025",
    "A3522",
    "なし（日本のモデル）",
    "USB-Cコネクタの上側"
  ],
  [
    "iPhone 17",
    "2025",
    "A3519",
    "なし（日本のモデル）",
    "USB-Cコネクタの上側"
  ],
  [
    "iPhone Air",
    "2025",
    "A3516",
    "なし（全モデル）",
    "USB-Cコネクタの上側"
  ],
  [
    "iPhone 16e",
    "2025",
    "A3409（「その他の国や地域」の番号。日本の記載なし）",
    "あり",
    "SIMトレイを抜いたスロットの中"
  ],
  [
    "iPhone 16 Pro Max",
    "2024",
    "A3295",
    "あり",
    "SIMトレイを抜いたスロットの中"
  ],
  [
    "iPhone 16 Pro",
    "2024",
    "A3292",
    "あり",
    "SIMトレイを抜いたスロットの中"
  ],
  [
    "iPhone 16 Plus",
    "2024",
    "A3289",
    "あり",
    "SIMトレイを抜いたスロットの中"
  ],
  [
    "iPhone 16",
    "2024",
    "A3286",
    "あり",
    "SIMトレイを抜いたスロットの中"
  ],
  [
    "iPhone 15 Pro Max",
    "2023",
    "A3105",
    "あり",
    "SIMトレイを抜いたスロットの中"
  ],
  [
    "iPhone 15 Pro",
    "2023",
    "A3101",
    "あり",
    "SIMトレイを抜いたスロットの中"
  ],
  [
    "iPhone 15 Plus",
    "2023",
    "A3093",
    "あり",
    "SIMトレイを抜いたスロットの中"
  ],
  [
    "iPhone 15",
    "2023",
    "A3089",
    "あり",
    "SIMトレイを抜いたスロットの中"
  ],
  [
    "iPhone 14 Pro Max",
    "2022",
    "A2893",
    "あり",
    "SIMトレイを抜いたスロットの中"
  ],
  [
    "iPhone 14 Pro",
    "2022",
    "A2889",
    "あり",
    "SIMトレイを抜いたスロットの中"
  ],
  [
    "iPhone 14 Plus",
    "2022",
    "A2885",
    "あり",
    "SIMトレイを抜いたスロットの中"
  ],
  [
    "iPhone 14",
    "2022",
    "A2881",
    "あり",
    "SIMトレイを抜いたスロットの中"
  ],
  [
    "iPhone SE（第3世代）",
    "2022",
    "A2782",
    "あり",
    "SIMトレイを抜いたスロットの中"
  ],
  [
    "iPhone 13 Pro Max",
    "2021",
    "A2641",
    "あり",
    "SIMトレイを抜いたスロットの中"
  ],
  [
    "iPhone 13 Pro",
    "2021",
    "A2636",
    "あり",
    "SIMトレイを抜いたスロットの中"
  ],
  [
    "iPhone 13",
    "2021",
    "A2631",
    "あり",
    "SIMトレイを抜いたスロットの中"
  ],
  [
    "iPhone 13 mini",
    "2021",
    "A2626",
    "あり",
    "SIMトレイを抜いたスロットの中"
  ],
  [
    "iPhone 12 Pro Max",
    "2020",
    "A2410",
    "あり",
    "SIMトレイを抜いたスロットの中"
  ],
  [
    "iPhone 12 Pro",
    "2020",
    "A2406",
    "あり",
    "SIMトレイを抜いたスロットの中"
  ],
  [
    "iPhone 12",
    "2020",
    "A2402",
    "あり",
    "SIMトレイを抜いたスロットの中"
  ],
  [
    "iPhone 12 mini",
    "2020",
    "A2398",
    "あり",
    "SIMトレイを抜いたスロットの中"
  ],
  [
    "iPhone SE（第2世代）",
    "2020",
    "A2296（「その他の国や地域」の番号。日本の記載なし）",
    "あり",
    "SIMトレイを抜いたスロットの中"
  ],
  [
    "iPhone 11 Pro",
    "2019",
    "A2215（「その他の国や地域」の番号。日本の記載なし）",
    "あり",
    "SIMトレイを抜いたスロットの中"
  ],
  [
    "iPhone 11 Pro Max",
    "2019",
    "A2218（「その他の国や地域」の番号。日本の記載なし）",
    "あり",
    "SIMトレイを抜いたスロットの中"
  ],
  [
    "iPhone 11",
    "2019",
    "A2221（「その他の国や地域」の番号。日本の記載なし）",
    "あり",
    "SIMトレイを抜いたスロットの中"
  ],
  [
    "iPhone XS",
    "2018",
    "A2098",
    "あり",
    "SIMトレイを抜いたスロットの中"
  ],
  [
    "iPhone XS Max",
    "2018",
    "A2102",
    "あり",
    "SIMトレイを抜いたスロットの中"
  ],
  [
    "iPhone XR",
    "2018",
    "A2106",
    "あり",
    "SIMトレイを抜いたスロットの中"
  ],
  [
    "iPhone X",
    "2017",
    "A1902",
    "あり",
    "SIMトレイを抜いたスロットの中"
  ],
  [
    "iPhone 8",
    "2017",
    "A1906",
    "あり",
    "SIMトレイを抜いたスロットの中"
  ],
  [
    "iPhone 8 Plus",
    "2017",
    "A1898",
    "あり",
    "SIMトレイを抜いたスロットの中"
  ]
];

const faqs = [
  {
    q: "部品番号とモデル番号は違うものですか？",
    a: "異なります。設定アプリの「情報」では、最初に部品番号が表示され、タップするとモデル番号に切り替わります。Appleの機種一覧はモデル番号（Aで始まる番号）で掲載されています。",
  },
  {
    q: "iPhone 11やiPhone SE（第2世代）の日本のモデル番号はどれですか？",
    a: "Appleの一覧では、iPhone 11・11 Pro・11 Pro Max・SE（第2世代）・16eは国名に日本の記載がなく、「その他の国や地域」の番号が掲載されています（2026年12月4日確認）。本ページの表ではその番号を記載しています。",
  },
  {
    q: "SIMトレイがないiPhoneはどれですか？",
    a: "Appleの一覧では、iPhone DuoとiPhone AirはすべてのモデルにSIMトレイがありません。iPhone 18 Pro・18 Pro Max・17・17 Pro・17 Pro Max・17eは、日本などのモデルにSIMトレイがありません（2026年12月4日確認）。",
  },
  {
    q: "機種がわかったら、次に何を確認すればよいですか？",
    a: "買取の申し込みでは、機種に加えて容量・販路（キャリア版かSIMフリー版か）・状態を選びます。容量は設定アプリで確認できます。",
  },
];

const related = [
  { href: "/iphone/iphone-5s/", label: "iPhone 5sの買取価格", desc: "容量別の金額とキャリア版の扱い" },
  { href: "/iphone/", label: "iPhoneの買取", desc: "機種別の買取ページと売る前の準備" },
  { href: "/iphone/youryou-kakunin/", label: "iPhoneの空き容量を確認する方法", desc: "本体容量・iCloudとの違いと機種別の容量一覧" },
  { href: "/iphone/kaitori-kakaku/", label: "iPhoneの買取価格の調べ方", desc: "6社の公式の価格表示と状態ランク" },
  { href: "/guide/activation-lock/", label: "アクティベーションロックと「探す」の解除", desc: "売る前に解除する手順" },
  { href: "/guide/data-shokyo/", label: "売却前のデータ消去手順", desc: "バックアップ・サインアウト・初期化の順番" },
  { href: "/situation/kowareta/", label: "壊れた・起動しない端末の売り方", desc: "画面割れ・起動不可の売り方" },
];

export default function IphoneKishuKakuninPage() {
  return (
    <>
      <JsonLd data={articleLd} />
      <JsonLd data={faqPageLd(faqs)} />
      <Breadcrumbs
        items={[
          { name: "ホーム", path: "/" },
          { name: "iPhoneの買取", path: "/iphone/" },
          { name: "iPhoneの機種を確認する方法", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">iPhone</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          iPhoneの機種を確認する方法｜設定画面と本体のモデル番号
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          iPhoneの買取では、申し込みの最初に機種を選びます。見た目が似た機種もあるため、モデル番号で確かめると選び間違いを防げます。本ページでは、Appleのサポートページを{CHECKED}に開いて確認した手順と、Appleの機種一覧から日本のモデル番号を当サイトで抜き出した一覧を掲載しています。
        </p>

        <section className="mt-10 border-2 border-vermilion bg-chalk-warm p-6">
          <h2 className="font-display text-lg text-steel-900">設定アプリの「情報」で部品番号をタップすると、モデル番号が表示されます</h2>
          <div className="mt-4 space-y-4">
            {steps.map((c, i) => (
              <div key={i} className="border border-chalk-line bg-chalk-card p-5">
                <h3 className="flex items-baseline gap-3 font-display text-base text-steel-900">
                  <span className="font-display text-sm tracking-widest2 text-vermilion">{String(i + 1).padStart(2, "0")}</span>{c.href ? <Link href={c.href} className="hover:text-vermilion">{c.t}</Link> : c.t}
                </h3>
                <p className="mt-2 text-[13px] leading-loose text-steel-700">{c.d}</p>
              </div>
            ))}
          </div>
          <p className="mt-3 text-xs leading-loose text-steel-500">
            出典：<a href={SRC.num.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.num.label}</a>（{CHECKED}確認）
          </p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">日本のモデル番号の一覧（iPhone 8からiPhone Duoまで40機種）</h2>
          <p className="mt-3 max-w-3xl text-sm leading-loose text-steel-800">
            Appleの一覧の各機種のモデル番号から、国名に日本を含む番号を当サイトで抜き出したものです。日本の記載がない機種は、「その他の国や地域」の番号を記載しています。SIMトレイの欄は、日本のモデルについての記載です。
          </p>
          <div className="mt-4 overflow-x-auto border border-chalk-line">
            <table className="spec-table">
              <thead>
                <tr><th>機種</th><th>発売年</th><th>モデル番号</th><th>SIMトレイ</th><th>本体で番号を見る場所</th></tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r[0]}>
                    <th>{r[0]}</th><td>{r[1]}</td><td>{r[2]}</td><td>{r[3]}</td><td>{r[4]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 max-w-3xl text-sm leading-loose text-steel-800">
            40機種のうち、日本のモデルにSIMトレイがないのは8機種（iPhone Duo・iPhone Air・iPhone 18 Pro・18 Pro Max・17・17 Pro・17 Pro Max・17e）でした。iPhone 16シリーズまでは、SIMトレイがないのは米国のモデルだけです。
          </p>
          <p className="mt-3 text-xs leading-loose text-steel-500">
            出典：<a href={SRC.ident.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.ident.label}</a>（{CHECKED}確認）
          </p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">似た機種は、モデル番号で見分けます</h2>
          <p className="mt-3 max-w-3xl text-sm leading-loose text-steel-800">
            iPhone 12・12 Pro・13・13 Proのように、同じ年に発売された機種は日本のモデル番号がそれぞれ異なります。発売年や容量だけでは機種が決まらない場合は、モデル番号を一覧と照らし合わせてください。iPhone SE（第2世代）とiPhone 8のように、ホームボタンのある機種どうしも番号で区別できます。
          </p>
          <p className="mt-3 text-xs leading-loose text-steel-500">
            出典：<a href={SRC.ident.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.ident.label}</a>（{CHECKED}確認）
          </p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-6">iPhoneの機種の確認についてよくある質問</h2>
          <div className="space-y-4">
            {faqs.map((f) => (
              <div key={f.q} className="border border-chalk-line bg-chalk-card p-5">
                <h3 className="flex gap-2 font-display text-base text-steel-900">
                  <span aria-hidden="true" className="text-vermilion">Q.</span>
                  {f.q}
                </h3>
                <p className="mt-3 text-sm leading-loose text-steel-700">{f.a}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-6">関連ページ</h2>
          <ul className="grid gap-3 text-sm md:grid-cols-2">
            {related.map((g) => (
              <li key={g.href}>
                <Link href={g.href} className="block border border-chalk-line bg-chalk-card px-4 py-4 hover:border-vermilion">
                  <span className="font-display text-steel-900">{g.label}</span>
                  <span className="mt-1 block text-xs text-steel-500">{g.desc}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </article>
    </>
  );
}
