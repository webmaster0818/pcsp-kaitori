import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "FREETEL（フリーテル）の買取｜価格一覧38件の機種別内訳と、型番で行を選ぶ方法【2026年12月5日確認】";
const DESC =
  "FREETEL（フリーテル）のスマホの買取について、ゲオの価格一覧38件を機種別・型番別に集計しました。REI 2 Dual・SAMURAI・MUSASHI・雅・Priori・Nicoなど10機種の行の分かれ方と、パソコン工房のAndroid価格表に掲載がない点を整理しています（2026年12月5日確認）。";
const PATH = "/android/freetel/";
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
  geo: { label: "ゲオ「FREETEL」の買取価格の検索結果", url: "https://buymobile.geo-online.co.jp/mitsumori/?search1=FREETEL" },
  pck: { label: "パソコン工房「Androidスマートフォン 買取価格表」", url: "https://www.pc-koubou.jp/kaitori/re/androidsmartphone_pricelist.html" },
};

const rows1: string[][] = [
  ["Priori", "FT132A", "10件", "うち4件は機種名が「Freetel」と色のみ"],
  ["Nico", "FT141B", "6件", "型番の表記が2通り（FT141BSP〜・FT141BNico〜）"],
  ["SAMURAI REI（メタルを含む）", "FTJ161B", "5件", "—"],
  ["REI 2 Dual", "FTJ17A00", "3件", "ブラック・ブルー・ホワイト"],
  ["MUSASHI", "FTJ161A", "3件", "—"],
  ["SAMURAI KIWAMI", "FTJ152D", "3件", "ブラック・ホワイト・ワガラ"],
  ["雅（MIYABI）", "FTJ152C", "3件", "シャンパンゴールド・ブラック・ホワイト"],
  ["Priori2 3G", "FT142-Pr2", "2件", "8GB・マットブラックとパールホワイト"],
  ["LTE XM", "FT142D", "2件", "ブラック・ホワイト"],
  ["SAMURAI KIWAMI2", "FTJ162B", "1件", "シルバー"],
];

const cards3: { t: string; d: string; href?: string }[] = [
  {
    t: "本体の型番を確かめる",
    d: "ゲオの一覧では、機種名の表記が行によって違いました（「FreetelSAMURAIREI」「SIMフリー freetel FREETEL雅」など）。機種名で探すより、FTJ17A00・FTJ161Bのような型番で行を選ぶほうが確実です。",
  },
  {
    t: "同じ機種なら色で金額は変わらない",
    d: "38件を型番ごとに比べると、同じ型番の色違いの行は、未使用・中古とも同じ金額でした。金額が分かれていたのは機種（型番）の違いで、3つの段階に分かれていました。",
  },
  {
    t: "Googleアカウントを削除してから初期化する",
    d: "Androidは、Googleアカウントを残したまま初期化すると、次の利用者がアカウントの入力を求められることがあります。手順はGoogleアカウントの削除のページで整理しています。",
    href: "/guide/google-account-android/",
  },
];

const faqs = [
  {
    q: "当サイトにFREETELの買取価格は掲載されていますか？",
    a: "買取店の価格は掲載しておりません。状態で分かれ、日々更新されるためです。本ページでは、ゲオの一覧の構成を当サイトで集計した結果を整理しています。",
  },
  {
    q: "ゲオの一覧で、FREETELはキャリア版とSIMフリー版に分かれていますか？",
    a: "分かれていませんでした。38件すべてが、キャリアの区分で「その他」に入っていました（2026年12月5日確認）。",
  },
  {
    q: "パソコン工房でFREETELは売れますか？",
    a: "パソコン工房のAndroidスマートフォン買取価格表（AQUOS・ARROWS・BASIO・GALAXY・Xperia・ZenFone・その他の分類で1,481件）を確認したところ、FREETELの機種は掲載されていませんでした（2026年12月5日確認）。価格表にない機種は、店舗または問い合わせで確認します。",
  },
  {
    q: "一覧にない古いFREETELの機種はどうすればよいですか？",
    a: "ゲオの検索結果に表示されない機種は、買取の対象になるかを各社に問い合わせて確認します。",
  },
];

const related = [
  { href: "/android/", label: "Androidの買取", desc: "Googleアカウントの削除と売却前の判断" },
  { href: "/android/kaitori-kakaku/", label: "スマホの買取価格の調べ方", desc: "4社の価格表示と減額・買取対象外の条件" },
  { href: "/android/zenfone/", label: "ZenFone（ゼンフォン）の買取", desc: "価格一覧297件の世代別内訳と型番で行を選ぶ方法" },
  { href: "/guide/google-account-android/", label: "Googleアカウントの削除", desc: "Androidを初期化する前の手順" },
  { href: "/android/youryou-kakunin/", label: "Androidの容量を確認する方法", desc: "ROM・RAM・microSDの違い" },
  { href: "/kaitori/geo-kaitori/", label: "ゲオの買取", desc: "対象・送料・入金の条件" },
  { href: "/situation/kowareta/", label: "壊れた・起動しない端末の売り方", desc: "データリスクと処分先" },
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

export default function FreetelPage() {
  return (
    <>
      <JsonLd data={articleLd} />
      <JsonLd data={faqPageLd(faqs)} />
      <Breadcrumbs
        items={[
          { name: "ホーム", path: "/" },
          { name: "Androidの買取", path: "/android/" },
          { name: "FREETEL（フリーテル）の買取", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">FREETEL</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          FREETEL（フリーテル）の買取｜価格一覧の機種別内訳と、型番で行を選ぶ方法
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          FREETELのスマホは、買取店の価格表に載っているかどうかが会社によって分かれます。本ページでは、ゲオとパソコン工房の価格一覧を{CHECKED}に開いて確認し、ゲオの検索結果38件を当サイトで機種別に集計した結果を整理しています。FREETELの買取店の金額は当サイトでは掲載しておりません。
        </p>

        <section className="mt-10 border-2 border-vermilion bg-chalk-warm p-6">
          <h2 className="font-display text-lg text-steel-900">ゲオの一覧は38件で、10機種に分かれていました</h2>
          <p className="mt-3 text-sm leading-loose text-steel-800">
            ゲオで「FREETEL」を検索した結果（38件）を、型番から機種別に当サイトで集計したものです。1件は機種・型番・色の組み合わせです。
          </p>
          <div className="mt-4 overflow-x-auto border border-chalk-line bg-chalk-card">
            <table className="spec-table">
              <thead>
                <tr><th>機種</th><th>型番</th><th>件数</th><th>行の内訳</th></tr>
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
          <p className="mt-3 text-xs leading-loose text-steel-500">
            出典：<a href={SRC.geo.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.geo.label}</a>（{CHECKED}確認）
          </p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">パソコン工房のAndroid価格表には、FREETELの掲載がありませんでした</h2>
          <p className="mt-3 max-w-3xl text-sm leading-loose text-steel-800">
            パソコン工房のAndroidスマートフォン買取価格表は、AQUOS・ARROWS・BASIO・GALAXY・Xperia・ZenFone・その他に分かれ、1,481件が掲載されていました。機種名・型番を検索したところ、FREETELの機種（Priori・Nico・SAMURAI・MUSASHI・雅など）は見当たりませんでした。
          </p>
          <p className="mt-3 text-xs leading-loose text-steel-500">
            出典：<a href={SRC.pck.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.pck.label}</a>（{CHECKED}確認）
          </p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">FREETELのスマホを売る前の手順</h2>
          <Cards items={cards3} numbered />
          <p className="mt-3 text-xs leading-loose text-steel-500">
            出典：<a href={SRC.geo.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.geo.label}</a>（{CHECKED}確認）
          </p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-6">FREETELの買取についてよくある質問</h2>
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
