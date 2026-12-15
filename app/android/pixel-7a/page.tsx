import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "Google Pixel 7aの買取｜キャリア版とSIMフリー版で分かれる価格の行と、128GBのみの仕様【2026年12月4日確認】";
const DESC =
  "Google Pixel 7aの買取について、ゲオの価格一覧16件を販路別に集計し、ドコモ・au・ソフトバンク版とSIMフリー版の扱いの違いを整理しました。Google公式の仕様（128GB・nanoSIM＋eSIM）とアップデート期間、にこスマ買取の条件も確認しています（2026年12月4日確認）。";
const PATH = "/android/pixel-7a/";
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
  geo: { label: "ゲオ「Pixel 7a」の買取価格の検索結果", url: "https://buymobile.geo-online.co.jp/mitsumori/?search1=Pixel%207a" },
  nico: { label: "にこスマ買取「Pixel 7aの買取価格一覧」", url: "https://www.nicosuma.com/sell/smartphone/pixel/pixel-7a" },
  spec: { label: "Google Pixel ヘルプ「Google Pixel のハードウェア仕様」", url: "https://support.google.com/pixelphone/answer/7158570?hl=ja" },
  upd: { label: "Google Pixel ヘルプ「Android のアップデートを確認して適用する」", url: "https://support.google.com/pixelphone/answer/4457705?hl=ja" },
};

const rows0: string[][] = [
  ["docomo", "4件", "コーラル・シー・スノウ・チャコール", "キャリア版3社と同じ金額"],
  ["au/UQ mobile", "4件", "コーラル・シー・スノウ・チャコール", "キャリア版3社と同じ金額"],
  ["SoftBank/Y! mobile", "4件", "コーラル・シー・スノウ・チャコール", "キャリア版3社と同じ金額"],
  ["その他（SIMフリー）", "4件", "コーラル・シー・スノウ・チャコール", "キャリア版より高い金額"],
];

const rows1: string[][] = [
  ["ストレージ", "128GB（UFS 3.1）のみ"],
  ["メモリ", "8GB"],
  ["プロセッサ", "Google Tensor G2"],
  ["発売時のOS", "Android 13"],
  ["SIM", "デュアルSIM（nanoSIM×1とeSIM）"],
  ["日本のモデル番号", "G82U8"],
];

const cards2: { t: string; d: string; href?: string }[] = [
  {
    t: "ゲオ",
    d: "16件すべてが128GBで、色はコーラル・シー・スノウ・チャコールの4色です。同じ販路の中では色による金額の差はありませんでした。docomo・au・SoftBankの3つの販路は同じ金額で、SIMフリー版だけが高い金額です。中古の下限は、どの行も上限の80%でした。",
    href: "/kaitori/geo-kaitori/",
  },
  {
    t: "にこスマ買取",
    d: "128GBの1行で、Aグレード（良品）・Bグレード（本体割れ品）・Cグレード（機能不良品）の3段階の金額が表示されています。キャリア（NTTドコモ、au、ソフトバンクなど）による金額の変更はないと記載されています。付属品の有無でも金額は変わらず、本体のみを送る方式です。",
    href: "/kaitori/nicosuma-kaitori/",
  },
];

const cards3: { t: string; d: string; href?: string }[] = [
  {
    t: "購入した販路を確かめる",
    d: "ゲオではSIMフリー版とキャリア版で行が分かれ、金額も異なります。Google ストアや家電量販店で購入した端末はSIMフリー版、ドコモ・au・ソフトバンクで購入した端末はキャリア版の行を選びます。",
  },
  {
    t: "ネットワーク利用制限の判定を確かめる",
    d: "にこスマ買取では、ネットワーク利用制限が「×」の端末はどのグレードにも当てはまりません。分割払いの残りがある場合は、購入したキャリアの確認サイトで判定を確かめます。",
    href: "/guide/docomo-sumaho/",
  },
  {
    t: "eSIMの回線を移し、SIMカードを抜く",
    d: "Pixel 7aはnanoSIMとeSIMのデュアルSIMです。eSIMを使っている場合は、初期化の前に新しい端末へ回線を移します。",
  },
  {
    t: "Googleアカウントを削除してから初期化する",
    d: "アカウントを残したまま初期化すると、端末保護機能により次の利用者が使えない状態になることがあります。にこスマ買取の基準では、ロックが解除できない状態は機能不良（Cグレード）の扱いです。",
    href: "/guide/google-account-android/",
  },
];

const faqs = [
  {
    q: "当サイトにPixel 7aの買取価格は掲載されていますか？",
    a: "買取店の価格は掲載しておりません。状態で分かれ、日々更新されるためです。本ページでは、販路による行の分かれ方と、各社の掲載状況を整理しています。",
  },
  {
    q: "ドコモで買ったPixel 7aとSIMフリー版で金額は変わりますか？",
    a: "ゲオの一覧では、docomo・au・SoftBankの3つの販路が同じ金額で、SIMフリー版より低い金額でした。にこスマ買取は、キャリアによる金額の変更はないとしています（2026年12月4日確認）。",
  },
  {
    q: "Pixel 7aの256GBモデルはありますか？",
    a: "Googleのハードウェア仕様では、ストレージは128GBのみです。ゲオとにこスマ買取の一覧も、128GBの行だけでした（2026年12月4日確認）。",
  },
  {
    q: "Pixel 7aのアップデートはいつまで提供されますか？",
    a: "Googleのヘルプでは、Pixel 7aを含む機種へのアップデートの提供期間は、米国の Google Store でのデバイス販売開始日から5年間とされています。",
  },
];

const related = [
  { href: "/android/pixel-7/", label: "Google Pixel 7の買取", desc: "販路と容量で分かれる価格の行と5年間のアップデート" },
  { href: "/android/pixel-9/", label: "Pixel 9の買取", desc: "9・9a・9 Pro・XL・Foldの見分け方" },
  { href: "/android/pixel-6a/", label: "Google Pixel 6aの買取", desc: "au・ソフトバンク・SIMフリー版の価格の行とアップデートの提供期間" },
  { href: "/android/", label: "Androidスマホの買取", desc: "メーカーごとの準備と宅配買取サービスの条件" },
  { href: "/android/kaitori-kakaku/", label: "スマホの買取価格の調べ方", desc: "Androidを含む4社の価格表示と減額の条件" },
  { href: "/guide/docomo-sumaho/", label: "ドコモのスマホの買取", desc: "ネットワーク利用制限とSIMロックの確認" },
  { href: "/android/pixel-fold/", label: "Google Pixel Foldの買取", desc: "初代と9・10・11 Pro Foldの価格の行とアップデートの提供期間" },
  { href: "/guide/google-account-android/", label: "Googleアカウントの削除", desc: "Androidを初期化する前の手順" },
  { href: "/situation/kowareta/", label: "壊れた・起動しない端末の売り方", desc: "故障品の売り方と処分先" },
];

export default function Pixel7aPage() {
  return (
    <>
      <JsonLd data={articleLd} />
      <JsonLd data={faqPageLd(faqs)} />
      <Breadcrumbs
        items={[
          { name: "ホーム", path: "/" },
          { name: "Androidスマホの買取", path: "/android/" },
          { name: "Google Pixel 7aの買取", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">Google Pixel 7a</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          Google Pixel 7aの買取｜キャリア版とSIMフリー版で分かれる価格の行
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          Pixel 7aは、ドコモ・au・ソフトバンクのほか、SIMフリー版も販売されています。本ページでは、Google、ゲオ、にこスマ買取の公式ページを{CHECKED}に開いて確認した内容と、ゲオの検索結果16件を当サイトで集計した結果を整理しています。Pixel 7aの買取店の金額は当サイトでは掲載しておりません。
        </p>

        <section className="mt-10 border-2 border-vermilion bg-chalk-warm p-6">
          <h2 className="font-display text-lg text-steel-900">ゲオの16件は、4つの販路×4色で、SIMフリー版だけ金額が高い構成でした</h2>
          <p className="mt-3 max-w-3xl text-sm leading-loose text-steel-800">
            ゲオで「Pixel 7a」を検索した結果（16件）を、販路別に当サイトで集計したものです。1件は販路・容量・色の組み合わせです。
          </p>
          <div className="mt-4 overflow-x-auto border border-chalk-line">
            <table className="spec-table">
              <thead>
                <tr><th>販路の区分</th><th>件数</th><th>色</th><th>金額の扱い</th></tr>
              </thead>
              <tbody>
                {rows0.map((r) => (
                  <tr key={r.join("|")}>
                    <th>{r[0]}</th><td>{r[1]}</td><td>{r[2]}</td><td>{r[3]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 max-w-3xl text-sm leading-loose text-steel-800">
            16件すべてが128GBでした。同じ販路の中では、色による金額の差はありません。
          </p>
          <p className="mt-3 text-xs leading-loose text-steel-500">
            出典：<a href={SRC.geo.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.geo.label}</a>（{CHECKED}確認）
          </p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">ゲオとにこスマ買取では、キャリア版の扱いが異なります</h2>
          <div className="mt-4 space-y-4">
            {cards2.map((c, i) => (
              <div key={i} className="border border-chalk-line bg-chalk-card p-5">
                <h3 className="flex items-baseline gap-3 font-display text-base text-steel-900">
                  {c.href ? <Link href={c.href} className="hover:text-vermilion">{c.t}</Link> : c.t}
                </h3>
                <p className="mt-2 text-[13px] leading-loose text-steel-700">{c.d}</p>
              </div>
            ))}
          </div>
          <p className="mt-3 max-w-3xl text-sm leading-loose text-steel-800">
            キャリア版をお持ちの場合は、キャリアで金額を分けない会社の条件もあわせて確認すると、比べる対象が増えます。
          </p>
          <p className="mt-3 text-xs leading-loose text-steel-500">
            出典：<a href={SRC.geo.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.geo.label}</a>／<a href={SRC.nico.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.nico.label}</a>（{CHECKED}確認）
          </p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">Google公式の仕様で、売却の前に確認する項目</h2>
          <div className="mt-4 overflow-x-auto border border-chalk-line">
            <table className="spec-table">
              <thead>
                <tr><th>項目</th><th>Pixel 7a</th></tr>
              </thead>
              <tbody>
                {rows1.map((r) => (
                  <tr key={r.join("|")}>
                    <th>{r[0]}</th><td>{r[1]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 max-w-3xl text-sm leading-loose text-steel-800">
            Googleのヘルプでは、Pixel 7aはPixel 7・7 Pro・6a・6・6 Pro・Foldとあわせて、アップデートの提供期間が米国の Google Store でのデバイス販売開始日から5年間とされています。容量は1種類のため、買取の申し込みでは販路と状態の選び方が主な確認事項になります。
          </p>
          <p className="mt-3 text-xs leading-loose text-steel-500">
            出典：<a href={SRC.spec.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.spec.label}</a>／<a href={SRC.upd.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.upd.label}</a>（{CHECKED}確認）
          </p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">Pixel 7aを売る前の手順</h2>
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
          <p className="mt-3 text-xs leading-loose text-steel-500">
            出典：<a href={SRC.geo.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.geo.label}</a>／<a href={SRC.nico.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.nico.label}</a>／<a href={SRC.spec.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.spec.label}</a>（{CHECKED}確認）
          </p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-6">Pixel 7aの買取についてよくある質問</h2>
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
