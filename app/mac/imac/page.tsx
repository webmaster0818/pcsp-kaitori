import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "iMacの買取｜年式ごとの最終対応macOSと、価格表75件の内訳・キーボードとマウスの欠品【2026年12月2日確認】";
const DESC =
  "iMacの年式と機種IDの確認方法、Intelモデルの最終対応macOS（2020年27インチはmacOS Tahoe 26）、Mac買取ネットの価格表75件の内訳（Apple silicon 40件・Intel 35件）、デスクトップの減額対象の付属品を整理しました（2026年12月2日確認）。";
const PATH = "/mac/imac/";
const CHECKED = "2026年12月2日";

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
  datePublished: "2026-12-02",
  dateModified: "2026-12-02",
  mainEntityOfPage: `${SITE_URL}${PATH}`,
  author: { "@type": "Organization", name: OPERATOR.name },
  publisher: { "@type": "Organization", name: SITE_NAME },
};

const SRC_ID = "https://support.apple.com/ja-jp/108054";
const SRC_TI = "https://www.apple.com/jp/shop/trade-in";
const SRC_MKN_PRICE = "https://www.mac-kaitori.net/buy/imac-price";
const SRC_MKN_RANK = "https://www.mac-kaitori.net/rank";

const osRows = [
  { m: "iMac（24-inch, M6）", y: "2026年", id: "Mac18,2", os: "macOS 27 Golden Gate", mkn: "行なし" },
  { m: "iMac（24-inch, 2024）", y: "2024年", id: "Mac16,2／Mac16,3", os: "macOS 27 Golden Gate", mkn: "16件（M4）" },
  { m: "iMac（24-inch, 2023）", y: "2023年", id: "Mac15,4／Mac15,5", os: "macOS 27 Golden Gate", mkn: "12件（M3）" },
  { m: "iMac（24-inch, M1, 2021）", y: "2021年", id: "iMac21,1／iMac21,2", os: "macOS 27 Golden Gate", mkn: "12件（M1）" },
  { m: "iMac（Retina 5K, 27-inch, 2020）", y: "2020年", id: "iMac20,1／iMac20,2", os: "macOS Tahoe 26", mkn: "3件（MXWT2・MXWU2・MXWV2）" },
  { m: "iMac（2019）", y: "2019年", id: "iMac19,1／iMac19,2", os: "macOS Sequoia", mkn: "5件（Early 2019 表記）" },
  { m: "iMac Pro（2017）", y: "2017年", id: "iMacPro1,1", os: "macOS Sequoia", mkn: "1件（Late 2017 表記）" },
  { m: "iMac（2017）", y: "2017年", id: "iMac18,1〜18,3", os: "macOS Ventura", mkn: "6件（Mid 2017 表記）" },
  { m: "iMac（Late 2015）", y: "2015年", id: "iMac16,1／16,2／17,1", os: "macOS Monterey", mkn: "6件（Late 2015 表記）" },
  { m: "iMac（Late 2012〜Late 2013）", y: "2012〜2013年", id: "iMac13,1〜14,2", os: "macOS Catalina", mkn: "8件" },
];

const steps = [
  {
    t: "「このMacについて」でモデル名を確かめる",
    d: "Appleは、Macのモデル名を見つける最も簡単な方法として、Appleメニューの「このMacについて」を案内しています。モデル名には画面サイズと年式（例：iMac（24-inch, 2024, Four ports））が入ります。起動しない場合は、シリアル番号から調べる別の手順があります。",
  },
  {
    t: "ポートの数で同じ年式の2モデルを見分ける",
    d: "Appleの識別ページでは、24インチのiMacは同じ年式でも「Two ports」と「Four ports」が別のモデルとして掲載され、2024年はMac16,2とMac16,3のように機種IDも異なります。Mac買取ネットの価格表はCPU・GPUのコア数とメモリ・ストレージ・色の行に分かれているため、構成とあわせて確認します。",
  },
  {
    t: "キーボード・マウス・電源ケーブルをそろえる",
    d: "Mac買取ネットは、減額対象となる付属品（使用に支障のある付属品）として、外箱、キーボード・マウス、デスクトップの場合は電源ケーブルを挙げています。新品購入時に標準付属していたもので、欠品しているものが対象です。",
  },
  {
    t: "画面の曇り・光漏れを確かめる",
    d: "Mac買取ネットの状態ランクでは、正常に動作しているように見えても、液晶の強い光漏れ・色ムラ・明るさムラや、iMacの曇り現象があるものはJランク（故障品〜ジャンク品）に当たると記載されています。",
  },
  {
    t: "「探す」を解除して初期化する",
    d: "ファームウェアパスワードがかかっていて初期化できないなど、動作確認がとれないものもJランクの扱いです。Apple IDからサインアウトし、「Macを探す」を解除してから初期化します。",
  },
];

const faqs = [
  {
    q: "当サイトにiMacの買取価格は掲載されていますか？",
    a: "掲載しておりません。価格は年式・CPU・メモリ・ストレージ・色・状態で分かれ、日々更新されるためです。Apple Trade InのiMacの最大下取り額は、Appleの公式ページで最大65,000円と記載されていました（2026年12月2日確認）。お手元のiMacの額はシリアル番号で見積もる必要があります。",
  },
  {
    q: "Intelの27インチiMac（2020）は、これからもmacOSを更新できますか？",
    a: "Appleの識別ページでは、iMac（Retina 5K, 27-inch, 2020）の最終対応のオペレーティングシステムはmacOS Tahoe 26と記載されています。Apple siliconのiMac（M1以降）はmacOS 27 Golden Gateと記載されていました（2026年12月2日確認）。",
  },
  {
    q: "Mac買取ネットの価格表で「新品」と「中古品」の上限金額が違う行はありますか？",
    a: "75件のうち71件は同じ金額で、異なる4件はすべて24インチ（Late 2024）Apple M4・24GB・SSD 512GBの4色でした（2026年12月2日、当サイト集計）。中古品の実際の金額は状態ランク（A〜J）と付属品の欠品で決まります。",
  },
  {
    q: "2026年発売のiMac（M6）は買取に出せますか？",
    a: "2026年12月2日時点のMac買取ネットのiMac価格表には、M6の行がありませんでした。対象かどうかは、申し込み前に各社にご確認ください。Apple Trade Inは、シリアル番号で見積もる形式です。",
  },
];

export default function ImacPage() {
  return (
    <>
      <JsonLd data={articleLd} />
      <JsonLd data={faqPageLd(faqs)} />
      <Breadcrumbs
        items={[
          { name: "ホーム", path: "/" },
          { name: "Mac・MacBookの買取", path: "/mac/" },
          { name: "iMacの買取", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">IMAC</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          iMacの買取｜年式と最終対応macOSの確認、デスクトップならではの付属品と画面の状態
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          iMacは、2021年以降のApple silicon（24インチ）と、それ以前のIntel（21.5インチ・27インチ）で、対応するmacOSの範囲が分かれます。デスクトップのため、キーボード・マウス・電源ケーブルの欠品や、画面の曇り・光漏れも査定に関わります。本ページでは、Appleの識別ページの年式・機種ID・最終対応のmacOSと、Mac買取ネットの価格表の内訳、減額の条件を、{CHECKED}に公式ページを開いて確認した内容で整理しています。iMacの買取店の金額は当サイトでは掲載しておりません。
          Appleの最大下取り額は、
          <Link href="/kaitori/apple-trade-in/" className="text-vermilion underline underline-offset-4">Apple Trade Inのページ</Link>
          に掲載しています。
        </p>

        <section className="mt-10 border-2 border-vermilion bg-chalk-warm p-6">
          <h2 className="font-display text-lg text-steel-900">Intelの最終モデル（27インチ 2020）は、最終対応がmacOS Tahoe 26と記載されています</h2>
          <p className="mt-3 text-sm leading-loose text-steel-800">
            Appleの識別ページの「最終対応のオペレーティングシステム」と、Mac買取ネットのiMac価格表（全75件）の年式ごとの件数を当サイトで並べた表です。
          </p>
          <div className="mt-4 overflow-x-auto border border-chalk-line">
            <table className="spec-table">
              <thead>
                <tr>
                  <th>Appleの名称</th>
                  <th>年</th>
                  <th>機種ID</th>
                  <th>最終対応のOS</th>
                  <th>Mac買取ネットの行</th>
                </tr>
              </thead>
              <tbody>
                {osRows.map((r) => (
                  <tr key={r.m}>
                    <td>{r.m}</td>
                    <td>{r.y}</td>
                    <td>{r.id}</td>
                    <td>{r.os}</td>
                    <td>{r.mkn}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs leading-loose text-steel-500">
            出典：<a href={SRC_ID} className="underline" rel="nofollow noopener" target="_blank">Apple サポート「iMacのモデルを識別する」</a>／<a href={SRC_MKN_PRICE} className="underline" rel="nofollow noopener" target="_blank">Mac買取ネット「iMacの買取価格表」</a>（{CHECKED}確認・当サイト集計）。Retina 5K 27インチ（Mid 2015）と2014年の2モデルの最終対応はmacOS Big Surと記載されています（価格表には各1件）。価格表には、表の行のほかに「21.5インチ (Mid 2020)」表記の3件があります。2020年の27インチの件数は、Appleの識別ページの部品番号と照合して数えています。
          </p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">Mac買取ネットのiMac価格表75件の内訳</h2>
          <div className="mt-4 overflow-x-auto border border-chalk-line">
            <table className="spec-table">
              <tbody>
                <tr><th className="w-48 md:w-64">掲載件数</th><td>75件（Late 2012〜Late 2024）</td></tr>
                <tr><th className="w-48 md:w-64">Apple silicon</th><td>40件（M1 12件・M3 12件・M4 16件。すべて24インチ）</td></tr>
                <tr><th className="w-48 md:w-64">Intel</th><td>35件（21.5インチ・27インチ。iMac Pro 1件を含む）</td></tr>
                <tr><th className="w-48 md:w-64">新品と中古品の上限金額が異なる行</th><td>4件（24インチ Late 2024・M4・24GB・SSD 512GBの4色）</td></tr>
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs text-steel-500">
            出典：<a href={SRC_MKN_PRICE} className="underline" rel="nofollow noopener" target="_blank">Mac買取ネット「iMacの買取価格表」</a>（{CHECKED}確認・当サイト集計）。中古品の金額は<Link href="/kaitori/mac-kaitori-net/" className="underline">Mac買取ネット</Link>の状態ランク（N・S・A・B・C・J）で決まります。
          </p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-6">iMacを売る前に確認したいこと</h2>
          <div className="space-y-4">
            {steps.map((c, i) => (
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
            出典：<a href={SRC_ID} className="underline" rel="nofollow noopener" target="_blank">Apple サポート「iMacのモデルを識別する」</a>／<a href={SRC_MKN_RANK} className="underline" rel="nofollow noopener" target="_blank">Mac買取ネット「Macの状態ランクについて」</a>（{CHECKED}確認）
          </p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-6">Apple Trade Inで下取りに出す場合</h2>
          <div className="border-l-2 border-vermilion bg-chalk-card p-5">
            <p className="text-[13px] leading-loose text-steel-700">
              Apple Trade Inのページでは、Macの下取りで新しいMacが11,000円〜221,000円割引になると記載され、iMacの最大下取り額は65,000円と示されています。正確な下取り額の確認にはシリアル番号が必要で、見積もり額は概算です。検査後に最初の額より低い額が通知された場合は、承諾するか拒否するかを選べ、拒否するとデバイスは返却されます。
            </p>
            <p className="mt-2 text-xs text-steel-500">
              出典：<a href={SRC_TI} className="underline" rel="nofollow noopener" target="_blank">Apple Trade In</a>（{CHECKED}確認）。<Link href="/kaitori/apple-trade-in/" className="underline">Apple Trade Inの一次確認ページ</Link>もご参照ください。
            </p>
          </div>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-6">iMacの買取についてよくある質問</h2>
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
              { href: "/mac/", label: "Mac・MacBookの買取", desc: "売却前の判断ポイントと宅配買取サービスの条件" },
              { href: "/mac/macbook-air/", label: "MacBook Airの買取", desc: "IntelとApple siliconの見分け方と状態ランク" },
              { href: "/mac/mac-mini/", label: "Mac miniの買取", desc: "部品番号で確かめる年式と最終対応macOS" },
              { href: "/mac/mac-pro/", label: "Mac Proの買取", desc: "年式ごとの部品番号と最終対応macOS" },
              { href: "/mac/macbook-pro/", label: "MacBook Proの買取", desc: "Mac買取ネットの状態ランクと付属品の減額" },
              { href: "/kaitori/mac-kaitori-net/", label: "Mac買取ネットの一次確認情報", desc: "送料・返送料・入金・データ消去" },
              { href: "/guide/pc-storage-shokyo/", label: "パソコンのストレージ消去", desc: "売る前のデータ消去" },
              { href: "/compare/", label: "掲載サービスの統一比較表", desc: "送料・返送料・入金・データ消去" },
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
