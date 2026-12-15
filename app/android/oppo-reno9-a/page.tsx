import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "OPPO Reno9 Aの買取｜ワイモバイル版A301OPとSIMフリー版CPH2523の違いと、売る前の準備【2026年12月2日確認】";
const DESC =
  "OPPO Reno9 Aは、ゲオの価格一覧でワイモバイル版（A301OP）と楽天モバイル・SIMフリー版（CPH2523）が別の行でした。OPPO公式の仕様（SIMスロット・microSD・おサイフケータイ）、にこスマ買取の3グレード、ネットオフの買取対象外の条件を整理しました（2026年12月2日確認）。";
const PATH = "/android/oppo-reno9-a/";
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

const SRC_SPEC = "https://www.oppo.com/jp/smartphones/series-reno/reno9-a/specs/";
const SRC_GEO = "https://buymobile.geo-online.co.jp/mitsumori/?search1=Reno9";
const SRC_NICO = "https://www.nicosuma.com/sell/smartphone/oppo/oppo-reno9-a";
const SRC_NETOFF_CRITERIA = "https://www.netoff.co.jp/mobilebuy/criteria/";

const spec = [
  { k: "型番（SIMフリーモデル）", v: "CPH2523" },
  { k: "カラー", v: "ムーンホワイト・ナイトブラック" },
  { k: "メモリ・ストレージ", v: "8GB RAM・128GB ROM" },
  { k: "外部メモリ", v: "microSDXC（最大1TB）" },
  { k: "SIM", v: "nanoSIM＋eSIM。SIMフリーモデルは排他的デュアルSIMスロット（nanoSIM×2／microSD）。ワイモバイルの取り扱い製品はシングルSIMスロット（nanoSIM＋microSD）" },
  { k: "NFC", v: "おサイフケータイ対応" },
  { k: "OS（発売時の表記）", v: "ColorOS 13 based on Android 13" },
];

const geoRows = [
  { k: "掲載件数", v: "8件（「Reno9」で検索）" },
  { k: "Y!mobile（SoftBank/Y! mobile区分）", v: "型番A301OP・2件（2色）" },
  { k: "楽天モバイル", v: "型番CPH2523・2件（2色）" },
  { k: "その他（SIMフリー）", v: "型番CPH2523・4件（2色 × 通常版／mineo版）" },
  { k: "容量", v: "すべて128GB" },
  { k: "金額の分かれ方", v: "楽天モバイル版・SIMフリー版・mineo版の6件は同じ金額。Y!mobile版A301OPの2件は、未使用・中古とも6件より低く表示" },
];

const companies = [
  {
    name: "ゲオの買取（スマホ・タブレット）",
    slug: "geo-kaitori",
    d: "機種名で検索すると、OPPO Reno9 Aは型番ごとに行が分かれて表示されます。各行は「未使用」の金額と「中古」の上限〜下限の幅で、8件とも中古の下限は上限の80%でした。Y!mobileの端末は「SoftBank/Y! mobile」の区分に掲載されています。",
    src: [{ label: "ゲオ「Reno9」の買取価格の検索結果", url: SRC_GEO }],
  },
  {
    name: "にこスマ買取",
    slug: "nicosuma-kaitori",
    d: "「OPPO Reno9 Aの買取価格一覧」は128GBの1行で、A（良品）・B（本体割れ品）・C（機能不良品）の3グレードの金額が表示されます。「キャリア（NTTドコモ、au、ソフトバンクなど）による金額の変更はありません」と明記され、付属品の有無で金額は変わらないため本体のみで送るよう案内されています。",
    src: [{ label: "にこスマ買取「OPPO Reno9 Aの買取価格一覧」", url: SRC_NICO }],
  },
  {
    name: "ネットオフ スマホ買取",
    slug: "netoff",
    d: "「買取基準と減額目安」の減額率は「発売から1年以内のAndroid端末」の目安とされています。「おサイフケータイのメモリが残っているもの」「各種アカウント・パスワードロックが設定されているもの」「初期化（リセット）をされずに送られたもの」は買取対象外と記載されています。",
    src: [{ label: "ネットオフ「買取基準と減額目安」", url: SRC_NETOFF_CRITERIA }],
  },
];

const steps = [
  {
    t: "型番を確かめる（A301OPかCPH2523か）",
    d: "「設定」の端末情報で型番を確認します。ゲオの一覧では、Y!mobile版はA301OP、楽天モバイル版とSIMフリー版はCPH2523として別の行に掲載され、金額も分かれていました。申し込みの際は、型番が一致する行を選びます。",
  },
  {
    t: "microSDカードとSIMカードを取り出す",
    d: "OPPOの仕様では、Reno9 AはmicroSDXC（最大1TB）に対応し、SIMスロットにmicroSDを入れて使う構造です。写真などをmicroSDに保存している場合は、カードを抜き忘れないようにします。",
  },
  {
    t: "おサイフケータイの残高・サービスを移す",
    d: "Reno9 Aはおサイフケータイに対応しています。ネットオフは、おサイフケータイのメモリが残っている端末を買取対象外としています。電子マネーや交通系ICの機種変更手続きを、初期化の前に済ませます。",
  },
  {
    t: "Googleアカウントを削除してから初期化する",
    d: "アカウントを残したまま初期化すると、端末保護機能により次の利用者が使えない状態になります。eSIMを使っている場合は、eSIMの扱いを契約先の案内で確認してから初期化します。",
  },
];

const faqs = [
  {
    q: "当サイトにOPPO Reno9 Aの買取価格は掲載されていますか？",
    a: "各社の買取価格は掲載しておりません。日々更新され、型番・状態でも変わるためです。本ページでは、型番による行の分かれ方と、各社の価格の示し方・条件を整理しています。",
  },
  {
    q: "ワイモバイルで買ったReno9 Aは、SIMフリー版と同じ価格ですか？",
    a: "ゲオの一覧では、Y!mobile版（A301OP）は楽天モバイル版・SIMフリー版（CPH2523）とは別の行で、未使用・中古とも低い金額で表示されていました（2026年12月2日確認）。一方、にこスマ買取はキャリアによる金額の変更はないと明記しています。社によって扱いが異なります。",
  },
  {
    q: "ワイモバイル版とSIMフリー版は、見た目で区別できますか？",
    a: "OPPOの仕様ページでは、ワイモバイルの取り扱い製品はシングルSIMスロット（nanoSIM＋microSD）と記載されています。確実な見分け方は、端末情報に表示される型番（A301OP／CPH2523）です。",
  },
  {
    q: "画面が割れたReno9 Aも売れますか？",
    a: "にこスマ買取では、ネットワーク利用制限が「×」でなければ、本体割れはBグレード、電源が入らないなどの機能不良はCグレードとして金額が表示されています（2026年12月2日確認）。",
  },
];

export default function OppoReno9aPage() {
  return (
    <>
      <JsonLd data={articleLd} />
      <JsonLd data={faqPageLd(faqs)} />
      <Breadcrumbs
        items={[
          { name: "ホーム", path: "/" },
          { name: "Androidスマホの買取", path: "/android/" },
          { name: "OPPO Reno9 Aの買取", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">OPPO RENO9 A</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          OPPO Reno9 Aの買取｜型番A301OPとCPH2523の違いと、売る前の準備
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          OPPO Reno9 Aは、ゲオの買取価格の一覧にY!mobile・楽天モバイル・SIMフリー（mineo版を含む）の行がある機種です。同じ機種名でも型番が2つあり、買取店の一覧では型番ごとに行が分かれています。本ページでは、OPPOの公式の仕様ページ、ゲオ・にこスマ買取・ネットオフの公式ページを{CHECKED}に開いて確認した内容と、ゲオの検索結果8件を当サイトで集計した結果をもとに整理しています。
        </p>

        <section className="mt-10 border-2 border-vermilion bg-chalk-warm p-6">
          <h2 className="font-display text-lg text-steel-900">ゲオの8件では、Y!mobile版A301OPだけが別の金額でした</h2>
          <div className="mt-4 overflow-x-auto border border-chalk-line">
            <table className="spec-table">
              <tbody>
                {geoRows.map((r) => (
                  <tr key={r.k}>
                    <th className="w-48 md:w-72">{r.k}</th>
                    <td>{r.v}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs text-steel-500">
            出典：<a href={SRC_GEO} className="underline" rel="nofollow noopener" target="_blank">ゲオ「Reno9」の買取価格の検索結果</a>（{CHECKED}確認・当サイト集計）
          </p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">OPPOの公式の仕様（売却に関わる項目）</h2>
          <div className="mt-4 overflow-x-auto border border-chalk-line">
            <table className="spec-table">
              <tbody>
                {spec.map((r) => (
                  <tr key={r.k}>
                    <th className="w-48 md:w-64">{r.k}</th>
                    <td>{r.v}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs text-steel-500">
            出典：<a href={SRC_SPEC} className="underline" rel="nofollow noopener" target="_blank">OPPO「Reno9 A スペック」</a>（スペックはSIMフリーモデル基準と記載・{CHECKED}確認）
          </p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">各社の公式の価格の示し方と条件</h2>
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
          <h2 className="section-title mb-6">OPPO Reno9 Aを売る前の手順</h2>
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
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-6">OPPO Reno9 Aの買取についてよくある質問</h2>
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
              { "href": "/android/oppo/", "label": "OPPOの買取", "desc": "価格一覧165件のシリーズ別内訳とワイモバイル版の違い" },
              { href: "/android/", label: "Androidスマホの買取", desc: "メーカーごとの準備と宅配買取サービスの条件" },
              { href: "/android/kaitori-kakaku/", label: "スマホの買取価格の調べ方", desc: "Androidを含む4社の価格表示と減額の条件" },
              { href: "/android/galaxy-s22/", label: "Galaxy S22の買取", desc: "SC-51C・SCG13の型番と各社の価格の示し方" },
              { href: "/android/oppo-reno7-a/", label: "OPPO Reno7 Aの買取", desc: "価格を掲載している会社とSIMスロットの違い" },
              { href: "/android/oppo-reno10-pro/", label: "OPPO Reno10 Pro 5Gの買取", desc: "A302OP・CPH2541の価格の行と行がない窓口" },
              { href: "/android/redmi-note-11/", label: "Redmi Note 11の買取", desc: "Pro 5Gとの型番の違いと修理受付の終了" },
              { href: "/guide/google-account-android/", label: "Googleアカウントの削除", desc: "Androidを初期化する前の手順" },
              { href: "/guide/osaifu-keitai/", label: "おサイフケータイ・電子マネーの移行手順", desc: "初期化前に済ませる手続き" },
              { href: "/situation/kowareta/", label: "壊れた・起動しない端末の売り方", desc: "故障品の売り方と処分先" },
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
