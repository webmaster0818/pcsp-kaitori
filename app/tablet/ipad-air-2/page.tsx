import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "iPad Air 2の買取｜A1566・A1567の見分け方と、オブソリート製品の扱い【2026年12月5日確認】";
const DESC =
  "iPad Air 2を売る前に確認したい、Wi-FiモデルA1566とWi-Fi + CellularモデルA1567の見分け方、4つの容量、Appleのオブソリート製品（ハードウェア修理の提供なし）に入っていること、ネットオフの価格ページの分け方と状態の基準を整理しました（2026年12月5日確認）。";
const PATH = "/tablet/ipad-air-2/";
const CHECKED = "2026年12月5日";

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
  datePublished: "2026-12-05",
  dateModified: "2026-12-05",
  mainEntityOfPage: `${SITE_URL}${PATH}`,
  author: { "@type": "Organization", name: OPERATOR.name },
  publisher: { "@type": "Organization", name: SITE_NAME },
};

const SRC = {
  id: { label: "Apple サポート「iPadのモデルを識別する」", url: "https://support.apple.com/ja-jp/108043" },
  vin: { label: "Apple サポート「保証期限の切れたApple製品の修理サービスを受ける」", url: "https://support.apple.com/ja-jp/102772" },
  netc: { label: "ネットオフ「iPad Air 2 Wi-Fi+Cellular買取」", url: "https://www.netoff.co.jp/mobilebuy/tablet/ipad/ipadair/ipadair2_2nd.html" },
  netw: { label: "ネットオフ「iPad Air 2 Wi-Fi買取」", url: "https://www.netoff.co.jp/mobilebuy/tablet/ipad/ipadair/ipadair2_2ndwifi.html" },
  pck: { label: "パソコン工房「宅配買取」", url: "https://www.pc-koubou.jp/kaitori/re/" },
};

const rowsModel: string[][] = [
  ["iPad Air 2（Wi-Fiモデル）", "A1566", "なし"],
  ["iPad Air 2 Wi-Fi + Cellular", "A1567", "右側面にnano-SIMトレイ"],
  ["iPad Air（第1世代）Wi-Fi", "A1474", "なし"],
  ["iPad Air（第1世代）Wi-Fi + Cellular", "A1475・A1476", "右側面にnano-SIMトレイ"],
];

const rowsGrade: string[][] = [
  ["未開封品", "外箱未開封で、外箱にダメージ等がないもの。交換品・修理品・整備済み製品・デモ機・刻印のあるものは対象外"],
  ["美品 キズなし", "画面にキズ・変色・輝度ムラがなく、本体にキズ・汚れ・ケース跡がないもの"],
  ["使用感が少ない、画面キズなし", "画面にキズ・変色・輝度ムラがなく、本体の小さな傷や汚れが3か所以内のもの"],
  ["ややキズあり", "画面の目立たないキズが2か所以内で、本体に目立つキズ・ヘコミ・変形がないもの"],
  ["目立つキズあり（ヒビ割れ・破損以外）", "画面にキズ・変色・輝度ムラがある、本体に目立つキズがある、カメラに埃・黒点の映り込みがあるもの"],
];

const steps: { t: string; d: string; href?: string }[] = [
  {
    t: "背面のモデル番号を確かめる",
    d: "Appleは、iPad Air 2のモデル番号を背面カバーに記載しています。Wi-FiモデルはA1566、Wi-Fi + CellularモデルはA1567です。ネットオフでは、Wi-FiとWi-Fi + Cellularで価格のページが分かれています。",
  },
  {
    t: "容量を確かめる",
    d: "iPad Air 2の容量は16GB・32GB・64GB・128GBの4種類です。ネットオフの価格ページでも、この4つの容量から選んで金額を調べます。",
  },
  {
    t: "外装の状態を確かめる",
    d: "ネットオフは、状態を5段階に分けて基準を公開しています。色による買取価格の違いはないと記載しています。",
  },
  {
    t: "アクティベーションロックを解除し、初期化する",
    d: "「探す」をオフにしてから初期化します。手順はアクティベーションロックの解除のページで整理しています。",
    href: "/guide/activation-lock/",
  },
];

const faqs = [
  {
    q: "当サイトにiPad Air 2の買取価格は掲載されていますか？",
    a: "本ページには買取店の価格を掲載しておりません。状態で分かれ、日々更新されるためです。iPad Air 2の買取価格は、「iPad Airの買取のページ」に掲載しています。本ページでは、モデルの見分け方と、価格ページの分け方・状態の基準を整理しています。",
  },
  {
    q: "iPad Air 2はAppleで修理できますか？",
    a: "Appleのサポートページでは、iPad Air 2 Wi-FiとiPad Air 2 Wi-Fi + Cellularが「全世界でのiPadのオブソリート製品」に掲載されています。Appleは、オブソリート製品のハードウェア修理サービスは提供せず、サービスプロバイダも部品を発注できないと案内しています（2026年12月5日確認）。",
  },
  {
    q: "iPad AirとiPad Air 2はどう見分けますか？",
    a: "背面のモデル番号で見分けます。iPad Air 2はA1566・A1567、初代のiPad AirはA1474・A1475・A1476です。Appleによると、iPad Air 2のホームボタンにはTouch IDセンサーが搭載されています（2026年12月5日確認）。",
  },
  {
    q: "色によって買取価格は変わりますか？",
    a: "ネットオフのiPad Air 2の価格ページには、カラーによる買取価格の違いはないと記載されています（2026年12月5日確認）。",
  },
];

const related = [
  { href: "/tablet/ipad-air/", label: "iPad Airの買取", desc: "11インチ／13インチの見分け方と、買取店ごとの価格ページの掲載範囲" },
  { href: "/tablet/kaitori-kakaku/", label: "iPadの買取価格の調べ方", desc: "4シリーズの価格表の内訳と各社の価格の示し方" },
  { href: "/tablet/", label: "iPad・タブレットの買取", desc: "モデルの見分け方と宅配買取サービスの条件比較" },
  { href: "/guide/activation-lock/", label: "アクティベーションロックの解除", desc: "売る前に「探す」をオフにする手順" },
  { href: "/kaitori/netoff/", label: "ネットオフ", desc: "宅配買取の条件と減額の基準" },
  { href: "/kaitori/pc-koubou/", label: "パソコン工房買取", desc: "対象・送料・入金の条件" },
];

function Cards({ items, numbered }: { items: { t: string; d: string; href?: string }[]; numbered?: boolean }) {
  return (
    <div className="mt-4 space-y-4">
      {items.map((c, i) => (
        <div key={i} className="border border-chalk-line bg-chalk-card p-5">
          <h3 className="flex items-baseline gap-3 font-display text-base text-steel-900">
            {numbered ? <span className="font-display text-sm tracking-widest2 text-vermilion">{String(i + 1).padStart(2, "0")}</span> : null}
            {c.href ? <Link href={c.href} className="hover:text-vermilion">{c.t}</Link> : c.t}
          </h3>
          <p className="mt-2 text-[13px] leading-loose text-steel-700">{c.d}</p>
        </div>
      ))}
    </div>
  );
}

function Src({ keys }: { keys: (keyof typeof SRC)[] }) {
  return (
    <p className="mt-3 text-xs leading-loose text-steel-500">
      出典：
      {keys.map((k, i) => (
        <span key={k}>
          {i > 0 ? "／" : null}
          <a href={SRC[k].url} className="underline" rel="nofollow noopener" target="_blank">{SRC[k].label}</a>
        </span>
      ))}
      （{CHECKED}確認）
    </p>
  );
}

export default function IpadAir2Page() {
  return (
    <>
      <JsonLd data={articleLd} />
      <JsonLd data={faqPageLd(faqs)} />
      <Breadcrumbs
        items={[
          { name: "ホーム", path: "/" },
          { name: "iPad・タブレットの買取", path: "/tablet/" },
          { name: "iPad Airの買取", path: "/tablet/ipad-air/" },
          { name: "iPad Air 2の買取", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">iPad Air 2</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          iPad Air 2の買取｜A1566・A1567の見分け方と、オブソリート製品の扱い
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          iPad Air 2は、Appleが2014年後期に発売したiPadです。本ページでは、Appleのサポートページと、ネットオフ・パソコン工房の公式ページを{CHECKED}に開いて確認した内容を整理しています。買取店の金額は本ページには掲載しておりません。
          iPad Air 2の買取価格は、
          <Link href="/tablet/ipad-air/" className="text-vermilion underline underline-offset-4">iPad Airの買取のページ</Link>
          に掲載しています。
        </p>

        <section className="mt-10 border-2 border-vermilion bg-chalk-warm p-6">
          <h2 className="font-display text-lg text-steel-900">iPad Air 2は、背面のモデル番号A1566・A1567で見分けます</h2>
          <div className="mt-4 overflow-x-auto border border-chalk-line">
            <table className="spec-table">
              <thead>
                <tr><th>モデル</th><th>モデル番号（背面カバー）</th><th>nano-SIMトレイ</th></tr>
              </thead>
              <tbody>
                {rowsModel.map((r) => (
                  <tr key={r.join("|")}>
                    <th>{r[0]}</th><td>{r[1]}</td><td>{r[2]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 max-w-3xl text-sm leading-loose text-steel-800">
            iPad Air 2の容量は16GB・32GB・64GB・128GBで、フロントベゼルは白または黒です。Touch IDセンサーを搭載したホームボタンがあります。初代のiPad Air（2013年後期および2014年前期発売）と容量の種類は同じため、モデル番号で区別します。
          </p>
          <Src keys={["id"]} />
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">iPad Air 2は、Appleのオブソリート製品に入っています</h2>
          <p className="mt-3 max-w-3xl text-sm leading-loose text-steel-800">
            Appleは、販売店への供給を停止した日から7年以上が経過した製品をオブソリート製品としています。サポートページの「全世界でのiPadのオブソリート製品」に、iPad Air 2 Wi-FiとiPad Air 2 Wi-Fi + Cellularが掲載されています。Appleはオブソリート製品のハードウェア修理サービスを提供せず、サービスプロバイダも部品を発注できないと案内しています。
          </p>
          <p className="mt-3 max-w-3xl text-sm leading-loose text-steel-800">
            故障したまま修理に出せない端末を売る場合は、買取店が故障品を受け付けているかを確認します。
          </p>
          <Src keys={["vin"]} />
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">ネットオフでは、Wi-FiとWi-Fi + Cellularで価格のページが分かれています</h2>
          <p className="mt-3 max-w-3xl text-sm leading-loose text-steel-800">
            ネットオフのiPad Air 2の価格ページは、Wi-FiモデルとWi-Fi + Cellularモデルの2つに分かれています。どちらも容量（16GB・32GB・64GB・128GB）と状態を選んで金額を調べる形式で、次の5段階の状態の基準を示しています。パソコン工房の宅配買取も、買取商品一覧のタブレットにiPadを掲載しています。
          </p>
          <div className="mt-4 overflow-x-auto border border-chalk-line">
            <table className="spec-table">
              <thead>
                <tr><th>ネットオフの状態の区分</th><th>基準（要約）</th></tr>
              </thead>
              <tbody>
                {rowsGrade.map((r) => (
                  <tr key={r.join("|")}>
                    <th>{r[0]}</th><td>{r[1]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <Src keys={["netc", "netw", "pck"]} />
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">iPad Air 2を売る前の手順</h2>
          <Cards items={steps} numbered />
          <Src keys={["id", "netc", "netw"]} />
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-6">iPad Air 2の買取についてよくある質問</h2>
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
