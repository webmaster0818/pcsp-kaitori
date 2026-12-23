import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "Google Pixel Foldの買取｜初代と9・10・11 Pro Foldの価格一覧39件の内訳と、アップデートの提供期間【2026年12月5日確認】";
const DESC =
  "Google Pixel Fold（初代）と9・10・11 Pro Foldの買取について、ゲオの価格一覧39件を世代・販路・容量で整理しました。初代だけSIMフリー版の金額が高い点と、Google公式のアップデート提供期間（初代は5年・9 Pro Fold以降は7年）も掲載しています（2026年12月5日確認）。";
const PATH = "/android/pixel-fold/";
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
  geo: { label: "ゲオ「Pixel Fold」の買取価格の検索結果", url: "https://buymobile.geo-online.co.jp/mitsumori/?search1=Pixel+Fold" },
  up: { label: "Google Pixel ヘルプ「Google Pixel にソフトウェア アップデートが提供されるタイミング」", url: "https://support.google.com/pixelphone/answer/4457705?hl=ja" },
  ld: { label: "Google Pixel ヘルプ「お使いの Google Pixel の販売開始日を確認する」", url: "https://support.google.com/pixelphone/answer/15738422?hl=ja" },
};

const rows0: string[][] = [
  ["Google Pixel 11 Pro Fold", "11件", "256GB・512GB", "4つの販路で同じ金額"],
  ["Google Pixel 10 Pro Fold", "11件", "256GB・512GB", "4つの販路で同じ金額"],
  ["Google Pixel 9 Pro Fold", "11件", "256GB・512GB", "4つの販路で同じ金額"],
  ["Google Pixel Fold（初代）", "6件", "256GB", "SIMフリー版が、docomo・au・SoftBank版より高い"],
];

const rows1: string[][] = [
  ["Google Pixel Fold（初代）", "2023年6月", "5年間", "2028年6月ごろ"],
  ["Google Pixel 9 Pro Fold", "2024年9月", "7年間", "2031年9月ごろ"],
  ["Google Pixel 10 Pro Fold", "2025年10月", "7年間", "2032年10月ごろ"],
  ["Google Pixel 11 Pro Fold", "2026年8月", "7年間", "2033年8月ごろ"],
];

const cards3: { t: string; d: string; href?: string }[] = [
  {
    t: "初代か、Pro Foldかを確かめる",
    d: "ゲオの一覧では、初代は「Google Pixel Fold」、2代目以降は「Google Pixel 9 Pro Fold」のように番号と「Pro」が付いた名前で行が分かれています。設定アプリの［デバイス情報］で機種名を確認してください。",
    href: "/android/youryou-kakunin/",
  },
  {
    t: "初代は、SIMフリー版か通信会社版かを確かめる",
    d: "初代のGoogle Pixel Foldだけは、SIMフリー版の行がdocomo・au・SoftBank版の行より高い金額でした。購入したのがGoogle ストアか通信会社かを確かめてから、行を選んでください。",
  },
  {
    t: "Googleアカウントを削除してから初期化する",
    d: "アカウントを残したまま初期化すると、端末保護機能により次の利用者が使えない状態になることがあります。",
    href: "/guide/google-account-android/",
  },
  {
    t: "おサイフケータイの残高・サービスを移す",
    d: "交通系ICや電子マネーは、初期化の前に機種変更の手続きを済ませます。",
    href: "/guide/osaifu-keitai/",
  },
];

const faqs = [
  {
    q: "当サイトにGoogle Pixel Foldの買取価格は掲載されていますか？",
    a: "買取店の価格は掲載しておりません。状態で分かれ、日々更新されるためです。本ページでは、世代・販路・容量による行の分かれ方と、アップデートの提供期間を整理しています。",
  },
  {
    q: "初代のPixel Foldは、いつまでアップデートが提供されますか？",
    a: "Googleは、Google Pixel Foldを含む機種へのアップデートの提供期間を、米国のGoogle ストアでの販売開始日から5年間としています。Pixel Foldの販売開始日は2023年6月のため、当サイトで計算すると2028年6月ごろまでです（2026年12月5日確認）。",
  },
  {
    q: "Pixel 9 Pro Fold以降は、アップデートの期間が違いますか？",
    a: "Googleは、Google Pixel 8以降の機種へのアップデートの提供期間を、米国のGoogle ストアでの販売開始日から7年間としており、Pixel 9 Pro Fold・10 Pro Fold・11 Pro Foldが対象に含まれています（2026年12月5日確認）。",
  },
  {
    q: "中古の金額は、未使用と比べてどのくらい下がりますか？",
    a: "ゲオの39件すべてで、中古の下限は上限の80%でした。未使用と中古の金額の差は世代と容量で異なります（2026年12月5日確認）。",
  },
];

const related = [
  { href: "/android/pixel-11-pro/", label: "Pixel 11 Proの買取", desc: "容量で変わるメモリとPro XL・10 Proとの違い" },
  { href: "/android/pixel-10-pro-fold/", label: "Pixel 10 Pro Foldの買取", desc: "256GB・512GBの確認と9 Pro Foldとの違い" },
  { href: "/android/pixel-9-pro-fold/", label: "Pixel 9 Pro Foldの買取", desc: "容量で2段の価格の行とドコモの修理受付の期限" },
  { href: "/android/pixel-9/", label: "Pixel 9の買取", desc: "9・9a・9 Pro・XL・Foldの見分け方と価格一覧の内訳" },
  { href: "/android/pixel-7a/", label: "Google Pixel 7aの買取", desc: "キャリア版とSIMフリー版で分かれる価格の行" },
  { href: "/android/galaxy/", label: "Galaxyの買取価格の調べ方", desc: "Z Fold・Z Flipを含むシリーズ別の件数" },
  { href: "/guide/au-sumaho/", label: "auのスマホの買取", desc: "SIMロック解除の設定変更とネットワーク利用制限" },
  { href: "/guide/softbank-sumaho/", label: "ソフトバンクのスマホの買取", desc: "SIMロック解除の条件とネットワーク利用制限" },
  { href: "/android/", label: "Androidスマホの買取", desc: "メーカーごとの準備と宅配買取サービスの条件" },
];

export default function PixelFoldPage() {
  return (
    <>
      <JsonLd data={articleLd} />
      <JsonLd data={faqPageLd(faqs)} />
      <Breadcrumbs
        items={[
          { name: "ホーム", path: "/" },
          { name: "Androidスマホの買取", path: "/android/" },
          { name: "Google Pixel Foldの買取", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">Pixel Fold</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          Google Pixel Foldの買取｜世代・販路・容量で分かれる価格の行と、アップデートの提供期間
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          Google Pixelの折りたたみモデルは、初代のGoogle Pixel Foldと、Pixel 9 Pro Fold・10 Pro Fold・11 Pro Foldの4世代があり、買取店の一覧では世代・販路・容量・色ごとに行が分かれています。本ページでは、ゲオとGoogleの公式ページを{CHECKED}に開いて確認した内容と、ゲオの検索結果39件を当サイトで整理した結果を掲載しています。Google Pixel Foldの買取店の金額は当サイトでは掲載しておりません。
        </p>

        <section className="mt-10 border-2 border-vermilion bg-chalk-warm p-6">
          <h2 className="font-display text-lg text-steel-900">ゲオの39件のうち、初代だけSIMフリー版の行が高い金額でした</h2>
          <p className="mt-3 max-w-3xl text-sm leading-loose text-steel-800">
            ゲオで「Pixel Fold」を検索した結果（39件）を、世代ごとに当サイトで整理したものです。1件は世代・販路・容量・色の組み合わせです。販路は、docomo・au/UQ mobile・SoftBank/Y! mobile・SIMフリー（その他）の4つです。
          </p>
          <div className="mt-4 overflow-x-auto border border-chalk-line">
            <table className="spec-table">
              <thead>
                <tr><th>世代</th><th>件数</th><th>容量</th><th>販路による金額の違い</th></tr>
              </thead>
              <tbody>
                {rows0.map((r) => (
                  <tr key={r[0]}>
                    <th>{r[0]}</th><td>{r[1]}</td><td>{r[2]}</td><td>{r[3]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 max-w-3xl text-sm leading-loose text-steel-800">
            9 Pro Fold以降は、同じ容量であれば販路と色で金額が変わりませんでした。初代は、docomo・au・SoftBank版の3販路が同じ金額で、SIMフリー版だけが高い金額でした。初代の行は256GBのみです。
          </p>
          <p className="mt-3 text-xs leading-loose text-steel-500">
            出典：<a href={SRC.geo.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.geo.label}</a>（{CHECKED}確認）
          </p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">アップデートの提供期間は、初代が5年、9 Pro Fold以降が7年です</h2>
          <div className="mt-4 overflow-x-auto border border-chalk-line">
            <table className="spec-table">
              <thead>
                <tr><th>機種</th><th>米国Google ストアでの販売開始</th><th>提供期間</th><th>期間の終わり（当サイトで計算）</th></tr>
              </thead>
              <tbody>
                {rows1.map((r) => (
                  <tr key={r[0]}>
                    <th>{r[0]}</th><td>{r[1]}</td><td>{r[2]}</td><td>{r[3]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 max-w-3xl text-sm leading-loose text-steel-800">
            Googleは、アップデートの提供期間を米国のGoogle ストアでのデバイス販売開始日から数えるとしており、期間にはOSとセキュリティのアップデートが含まれます。販売開始日は月までの掲載のため、終わりの時期は当サイトで月単位に計算した目安です。
          </p>
          <p className="mt-3 text-xs leading-loose text-steel-500">
            出典：<a href={SRC.up.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.up.label}</a>／<a href={SRC.ld.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.ld.label}</a>（{CHECKED}確認）
          </p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">Google Pixel Foldを売る前の手順</h2>
          <div className="mt-4 space-y-4">
            {cards3.map((c, i) => (
              <div key={i} className="border border-chalk-line bg-chalk-card p-5">
                <h3 className="flex items-baseline gap-3 font-display text-base text-steel-900">
                  <span className="font-display text-sm tracking-widest2 text-vermilion">{String(i + 1).padStart(2, "0")}</span>{c.href ? <Link href={c.href} className="hover:text-vermilion">{c.t}</Link> : c.t}
                </h3>
                <p className="mt-2 text-[13px] leading-loose text-steel-700">{c.d}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-6">Google Pixel Foldの買取についてよくある質問</h2>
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
