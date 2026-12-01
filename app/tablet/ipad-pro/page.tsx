import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "iPad Proの買取｜Wi-Fi・Cellular・キャリア・ガラスの種類で分かれる価格表と、モデル番号の調べ方【2026年12月1日確認】";
const DESC =
  "iPad Proの買取価格表は、Wi-Fi／Cellular、キャリア、Nano-textureガラスの有無で行が分かれます。Appleのモデル番号の調べ方、Mac買取ネットの価格表583件の内訳、ネットオフ・ゲオ・Apple Trade Inの価格の示し方と減額の条件を整理しました（2026年12月1日確認）。";
const PATH = "/tablet/ipad-pro/";
const CHECKED = "2026年12月1日";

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
  datePublished: "2026-12-01",
  dateModified: "2026-12-01",
  mainEntityOfPage: `${SITE_URL}${PATH}`,
  author: { "@type": "Organization", name: OPERATOR.name },
  publisher: { "@type": "Organization", name: SITE_NAME },
};

const mknRows = [
  { k: "掲載件数", v: "583件" },
  { k: "Wi-Fiモデル", v: "199件" },
  { k: "Wi-Fi + Cellularモデル", v: "384件（SoftBank・au・docomo・SIMフリーが各96件）" },
  { k: "新品と中古品の上限金額が同じ行", v: "537件" },
];

const companies = [
  {
    name: "Mac買取ネット",
    slug: "mac-kaitori-net",
    d: "iPad・iPad Air・iPad mini・iPad Proの4つの買取価格表を公開しています。各行はモデル名・接続方式・容量・色・型番（例：iPad Pro 4 11インチ Wi-Fiモデル 128GB スペースグレイ MNXD3J/A）で、「新品買取上限金額」と「中古品買取上限金額」が並びます。中古品の金額は、Macと共通の状態ランク（N・S・A・B・C・J）で決まります。",
    src: [
      { label: "Mac買取ネット「iPad Proの買取価格表」", url: "https://www.mac-kaitori.net/buy/ipad-pro-price" },
      { label: "Mac買取ネット「Macの状態ランクについて」", url: "https://www.mac-kaitori.net/rank" },
    ],
  },
  {
    name: "ネットオフ スマホ買取",
    slug: "netoff",
    d: "iPadの買取ページの「高価買取リスト」は、iPad Pro・iPad Air・iPad mini・iPadで絞り込め、容量ごとに未開封品の価格を表示しています。iPad Pro（M4・M5）はNano-Textureガラスと標準ガラス、Wi-FiとWi-Fi+Cellularで別の行で、Nano-Textureガラスの8つの行はいずれも1TBと2TBだけでした（当サイト確認）。減額は「買取基準と減額目安」の減額率（美品10〜25%〜目立つキズあり40〜60%など）で示され、バッテリー最大容量85%以上の条件は「iPhoneのみ」と記載されています。",
    src: [
      { label: "ネットオフ「iPad 買取」", url: "https://www.netoff.co.jp/mobilebuy/tablet/ipad/" },
      { label: "ネットオフ「買取基準と減額目安」", url: "https://www.netoff.co.jp/mobilebuy/criteria/" },
    ],
  },
  {
    name: "ゲオの買取（スマホ・タブレット）",
    slug: "geo-kaitori",
    d: "「iPadの買取価格」ページのiPad Proシリーズは、Pro 13インチ（M5）、Pro 11インチ（M5）、Pro 13インチ（M4）、Pro 11インチ（M4）、Pro 12.9インチ 第6世代のように、サイズ・チップ・世代別に分かれています。査定基準は未使用品・中古品（上限）・中古品（下限）・中古品（画面ヒビ）・ジャンク品・買取不可の区分で、ネットワーク利用制限が「×」の端末やアクティベーションロックされた端末は買取をお断りすると記載されています。",
    src: [
      { label: "ゲオ「iPadの買取価格」", url: "https://buymobile.geo-online.co.jp/iPad/" },
      { label: "ゲオ「買取できない商品について」", url: "https://buymobile.geo-online.co.jp/guide/unsalable.html" },
    ],
  },
  {
    name: "Apple Trade In",
    slug: "apple-trade-in",
    d: "iPadの正確な下取り額の確認にはシリアル番号が必要です。見積もり額は概算で、パートナー会社で検査した状態が申告と異なる場合は変更後の額が提示されます。変更後の額は承諾または拒否（デバイスは返却）を選べます。",
    src: [{ label: "Apple Trade In", url: "https://www.apple.com/jp/shop/trade-in" }],
  },
];

const checks = [
  {
    t: "モデル番号でWi-Fi／Cellularと世代を特定する",
    d: "Appleは、iPadのモデルはモデル番号から判別できると案内しています。「設定」→「一般」→「情報」で「モデル番号」の右側に表示される部品番号をタップすると、モデル番号が表示されます。Appleの識別ページでは、同じiPad Pro 13インチ（M5）でもWi-FiモデルはA3360、Wi-Fi + CellularモデルはA3361と番号が異なります（11インチ（M5）はA3357とA3358）。",
  },
  {
    t: "Nano-textureガラスは1TB・2TBモデルのオプション",
    d: "Appleの識別ページでは、iPad Pro（M4・M5）のNano-textureガラスは1TBと2TBのモデルで選択できるオプションとして記載されています。ネットオフの高価買取リストでもNano-Textureガラスの行は1TBと2TBだけで、標準ガラスの行とは別の価格です。256GB・512GBのモデルであれば標準ガラスと判断できます。",
  },
  {
    t: "Wi-FiモデルかCellularモデルかを確認する",
    d: "購入時の注文履歴や箱の表記でモデル名と型番を確認します。Mac買取ネットの価格表ではモデル名に「Wi-Fiモデル」「Wi-Fi + Cellularモデル」と書かれ、Cellularモデルはキャリア別の行に分かれるため、購入したキャリア（またはSIMフリー）も把握しておきます。",
  },
  {
    t: "Cellularモデルはネットワーク利用制限を確認する",
    d: "Cellularモデルは、分割払いの残債などでネットワーク利用制限がかかっていると減額や買取不可の対象になります。ゲオは「×」の端末の買取をお断りしており、Wi-Fiモデルにはこの確認は不要です。",
  },
  {
    t: "バッテリーの劣化は申告どおりに",
    d: "Appleは、iPadのバッテリーはフル充電サイクル1,000回で本来の容量の最大80%を維持できるよう設計されていると公表しています。ネットオフのバッテリーの数値基準はiPhoneのみで、iPadには数値の基準が示されていません。ほかの社でも状態の申告と実機が異なると減額の理由になります。",
  },
];

const faqs = [
  {
    q: "当サイトにiPad Proの機種ごとの買取価格は掲載されていますか？",
    a: "掲載しておりません。価格は接続方式・キャリア・容量・色・状態で分かれ、日々更新されるためです。本ページでは、各社の公式の価格表の読み方と減額の条件を整理しています。金額は各社の公式サイトでご確認ください。",
  },
  {
    q: "同じiPadでもCellularモデルのほうが行が多いのはなぜですか？",
    a: "Cellularモデルは購入したキャリアごとに型番が異なるためです。Mac買取ネットのiPad Pro価格表では、Cellularモデル384件がSoftBank・au・docomo・SIMフリーの各96件に分かれていました（2026年12月1日、当サイト集計）。",
  },
  {
    q: "iPad Proのバッテリーの状態で減額されますか？",
    a: "社によります。ネットオフはバッテリー最大容量の数値基準を「iPhoneのみ」としています。Appleの設計上の目安は1,000回のフル充電サイクルで容量の最大80%です。著しい膨張は多くの社で買取不可またはジャンク扱いになります。",
  },
  {
    q: "Apple Pencilや純正キーボードも一緒に売れますか？",
    a: "ゲオはApple Pencilを買取対象にしており、刻印のあるものや技適マークのないものは買取できないと記載しています。ほかの社の扱いは各社の公式サイトでご確認ください。",
  },
];

export default function IpadProPage() {
  return (
    <>
      <JsonLd data={articleLd} />
      <JsonLd data={faqPageLd(faqs)} />
      <Breadcrumbs
        items={[
          { name: "ホーム", path: "/" },
          { name: "iPad・タブレットの買取", path: "/tablet/" },
          { name: "iPad Proの買取", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">IPAD PRO</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          iPad Proの買取｜Wi-Fi・Cellular・キャリア・ガラスの種類で分かれる価格表と減額の条件
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          iPad Proは、同じ世代・同じ容量でも、Wi-FiモデルかWi-Fi + Cellularモデルか、Cellularならどのキャリアで購入したか、M4・M5ではNano-textureガラスかどうかによって、買取店の価格表の行が分かれます。本ページでは、Appleの公式の案内でモデルを特定する方法と、4社の公式サイトで価格がどのように示されているか、減額の条件を、{CHECKED}に各社の公式ページを開いて確認した内容で整理しています。機種ごとの金額は当サイトでは掲載しておりません。
        </p>

        <section className="mt-10 border-2 border-vermilion bg-chalk-warm p-6">
          <h2 className="font-display text-lg text-steel-900">iPad Proの価格表583件のうち、約3分の2はCellularモデルのキャリア別の行でした</h2>
          <p className="mt-3 text-sm leading-loose text-steel-800">
            Mac買取ネットのiPad Pro買取価格表を当サイトで数えた結果です。価格を調べる前に、接続方式とキャリアを特定しておく必要があることがわかります。
          </p>
          <div className="mt-4 overflow-x-auto border border-chalk-line">
            <table className="spec-table">
              <tbody>
                {mknRows.map((r) => (
                  <tr key={r.k}>
                    <th className="w-48 md:w-64">{r.k}</th>
                    <td>{r.v}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs text-steel-500">
            出典：<a href="https://www.mac-kaitori.net/buy/ipad-pro-price" className="underline" rel="nofollow noopener" target="_blank">Mac買取ネット「iPad Proの買取価格表」</a>（{CHECKED}確認・当サイト集計）
          </p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">各社の公式の価格の示し方と減額の条件</h2>
          <p className="mb-6 max-w-3xl text-sm leading-loose text-steel-600">
            送料・入金・データ消去などの条件は、社名のリンク先（当サイトの一次確認ページ）でご確認いただけます。
          </p>
          <div className="space-y-4">
            {companies.map((c) => (
              <div key={c.slug} className="border border-chalk-line bg-chalk-card p-5">
                <h3 className="font-display text-base text-steel-900">
                  <Link href={`/kaitori/${c.slug}/`} className="hover:text-vermilion">{c.name}</Link>
                </h3>
                <p className="mt-2 text-[13px] leading-loose text-steel-700">{c.d}</p>
                <p className="mt-2 text-xs leading-loose text-steel-500">
                  出典：
                  {c.src.map((s, i) => (
                    <span key={s.url}>
                      {i > 0 && "／"}
                      <a href={s.url} className="underline" rel="nofollow noopener" target="_blank">{s.label}</a>
                    </span>
                  ))}
                  （{CHECKED}確認）
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-6">iPad Proの価格表を引く前に確認したいこと</h2>
          <div className="space-y-4">
            {checks.map((c, i) => (
              <div key={c.t} className="border border-chalk-line bg-chalk-card p-5">
                <h3 className="flex items-baseline gap-3 font-display text-base text-steel-900">
                  <span className="font-display text-sm tracking-widest2 text-vermilion">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {c.t}
                </h3>
                <p className="mt-2 text-[13px] leading-loose text-steel-700">{c.d}</p>
              </div>
            ))}
          </div>
          <p className="mt-3 text-xs text-steel-500">
            出典：<a href="https://support.apple.com/ja-jp/108043" className="underline" rel="nofollow noopener" target="_blank">Apple サポート「iPadのモデルを識別する」</a>／<a href="https://support.apple.com/ja-jp/106343" className="underline" rel="nofollow noopener" target="_blank">Apple サポート「iPhone、iPad、iPod touchのモデル番号を調べる」</a>／<a href="https://www.apple.com/jp/batteries/service-and-recycling/" className="underline" rel="nofollow noopener" target="_blank">Apple「バッテリーの修理とリサイクル」</a>（{CHECKED}確認）
          </p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-6">iPad Proの買取についてよくある質問</h2>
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
            {[
              { href: "/tablet/", label: "iPad・タブレットの買取", desc: "モデルの見分け方と宅配買取サービスの条件比較" },
              { href: "/kaitori/mac-kaitori-net/", label: "Mac買取ネットの一次確認情報", desc: "送料・返送料・入金・データ消去" },
              { href: "/iphone/kaitori-kakaku/", label: "iPhoneの買取価格の調べ方", desc: "6社の価格表示と状態ランク・バッテリーの条件" },
              { href: "/guide/activation-lock/", label: "アクティベーションロックの解除", desc: "「iPadを探す」の解除" },
              { href: "/guide/data-shokyo/", label: "売る前のデータ消去の手順", desc: "iPadの初期化の順番" },
              { href: "/compare/", label: "掲載サービスの統一比較表", desc: "送料・返送料・入金・データ消去" },
              { href: "/mac/macbook-pro/", label: "MacBook Proの買取", desc: "Mac買取ネットの状態ランクと付属品の減額" },
            ].map((g) => (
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
