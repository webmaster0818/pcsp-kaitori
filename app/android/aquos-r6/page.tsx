import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "AQUOS R6の買取｜SH-51B・A101SH・SH-M22の価格の行と、3つの販路で異なる修理受付の終了日【2026年12月5日確認】";
const DESC =
  "AQUOS R6（ドコモ版SH-51B・ソフトバンク版A101SH・SIMフリー版SH-M22）の買取について、ゲオの価格一覧6件の行の分かれ方と、販路ごとに異なる修理受付の終了日、ドコモ版のOSバージョンアップの状況を整理しました（2026年12月5日確認）。";
const PATH = "/android/aquos-r6/";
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
  geo: { label: "ゲオ「AQUOS R6」の買取価格の検索結果", url: "https://buymobile.geo-online.co.jp/mitsumori/?search1=AQUOS+R6" },
  dcm: { label: "NTTドコモ「AQUOS R6 SH-51B サポート情報」", url: "https://www.docomo.ne.jp/support/product/sh51b/" },
  upd: { label: "NTTドコモ「AQUOS R6 SH-51B 製品アップデート情報」", url: "https://www.docomo.ne.jp/support/product_update/sh51b/" },
  sb: { label: "ソフトバンク「AQUOS R6」製品サポートページ", url: "https://www.softbank.jp/mobile/support/product/aquos-r6/" },
  end: { label: "シャープ「一部SIMフリー端末の修理サービス終了のお知らせ」", url: "https://k-tai.sharp.co.jp/support/info/info040.html" },
};

const rows0: string[][] = [
  ["docomo", "SH-51B", "2件（ブラック・ホワイト）。6件の中で最も高い"],
  ["SoftBank/Y! mobile", "A101SH", "2件（ブラック・ホワイト）"],
  ["その他（SIMフリー）", "SH-M22", "2件（ブラックの通常版・mineo版）。ソフトバンク版と同じ"],
];

const rows1: string[][] = [
  ["SH-51B（ドコモ版）", "2027年8月末で終了予定", "NTTドコモ"],
  ["SH-M22（SIMフリー版）", "2026年9月30日で終了", "シャープ"],
  ["A101SH（ソフトバンク版）", "2026年6月30日で受付終了", "ソフトバンク"],
];

const rows2: string[][] = [
  ["発売日", "2021年6月25日"],
  ["OSバージョンアップ", "Android 13に対応（2023年3月30日提供開始）"],
  ["最後に掲載されているアップデート", "2023年11月14日（品質改善。セキュリティパッチレベル2023年10月）"],
  ["バッテリー", "取り外し不可。交換は故障取扱拠点で本体を預かって行う"],
];

const cards3: { t: string; d: string; href?: string }[] = [
  {
    t: "本体の型番で、どの行かを確かめる",
    d: "ゲオの一覧は、SH-51B・A101SH・SH-M22の型番ごとに行が分かれ、すべて128GBでした。設定アプリの端末情報や箱の型番で、どの販路の端末かを確かめてください。",
    href: "/android/youryou-kakunin/",
  },
  {
    t: "画面割れなどは、修理せずに売るかを先に決める",
    d: "ソフトバンク版とSIMフリー版は、修理受付がすでに終わっています。ドコモ版も2027年8月末で終了予定です。故障のある端末の売り方は、壊れた端末のページで整理しています。",
    href: "/situation/kowareta/",
  },
  {
    t: "おサイフケータイの残高・サービスを移す",
    d: "交通系ICや電子マネーは、初期化の前に機種変更の手続きを済ませます。",
    href: "/guide/osaifu-keitai/",
  },
  {
    t: "Googleアカウントを削除してから初期化する",
    d: "アカウントを残したまま初期化すると、端末保護機能により次の利用者が使えない状態になることがあります。",
    href: "/guide/google-account-android/",
  },
];

const faqs = [
  {
    q: "当サイトにAQUOS R6の買取価格は掲載されていますか？",
    a: "買取店の価格は掲載しておりません。状態で分かれ、日々更新されるためです。本ページでは、型番による行の分かれ方と、修理受付・アップデートの情報を整理しています。",
  },
  {
    q: "AQUOS R6は、どの販路の端末が高く買い取られていますか？",
    a: "2026年12月5日に確認したゲオの一覧では、ドコモ版（SH-51B）の行が未使用・中古ともに最も高く、ソフトバンク版（A101SH）とSIMフリー版（SH-M22）は同じ金額でした。金額は日々更新されます。",
  },
  {
    q: "AQUOS R6の修理はまだ受け付けていますか？",
    a: "販路によって異なります。ドコモ版SH-51Bは修理受付可能で、2027年8月末で終了予定です。ソフトバンク版A101SHは2026年6月30日で受付を終了し、SIMフリー版SH-M22はシャープの修理サービスが2026年9月30日で終了しています（2026年12月5日確認）。",
  },
  {
    q: "中古の金額は、未使用と比べてどのくらい下がりますか？",
    a: "ゲオの6件すべてで、中古の上限は未使用の金額より低く、中古の下限は上限の80%でした（2026年12月5日確認）。",
  },
];

const related = [
  { href: "/android/aquos-r7/", label: "AQUOS R7の買取", desc: "ドコモ版SH-52Cの修理受付の期限とR6・R8との違い" },
  { href: "/android/aquos-r5g/", label: "AQUOS R5Gの買取", desc: "ドコモ版SH-51Aの付属品とR6との違い" },
  { href: "/android/aquos/", label: "AQUOSの買取", desc: "価格一覧のシリーズ別・販路別の内訳と型番の見分け方" },
  { href: "/android/aquos-r8/", label: "AQUOS R8・R8 proの買取", desc: "型番5つの価格の行とAndroid 16対応" },
  { href: "/android/aquos-sense6/", label: "AQUOS sense6の買取", desc: "sense6sとの見分け方" },
  { href: "/android/aquos-zero6/", label: "AQUOS zero6の買取", desc: "SHG04・A102SH・SH-RM18の価格の行と最後のアップデート" },
  { href: "/guide/docomo-sumaho/", label: "ドコモのスマホの買取", desc: "SIMロック・ネットワーク利用制限の確認" },
  { href: "/guide/softbank-sumaho/", label: "ソフトバンクのスマホの買取", desc: "SIMロック解除の条件とネットワーク利用制限" },
  { href: "/android/", label: "Androidスマホの買取", desc: "メーカーごとの準備と宅配買取サービスの条件" },
];

export default function AquosR6Page() {
  return (
    <>
      <JsonLd data={articleLd} />
      <JsonLd data={faqPageLd(faqs)} />
      <Breadcrumbs
        items={[
          { name: "ホーム", path: "/" },
          { name: "Androidスマホの買取", path: "/android/" },
          { name: "AQUOSの買取", path: "/android/aquos/" },
          { name: "AQUOS R6の買取", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">AQUOS R6</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          AQUOS R6の買取｜3つの型番の価格の行と、販路で異なる修理受付の終了日
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          AQUOS R6は、ドコモ（SH-51B）・ソフトバンク（A101SH）・SIMフリー（SH-M22）で販売され、買取店の一覧では型番ごとに行が分かれています。本ページでは、ゲオ・NTTドコモ・ソフトバンク・シャープの公式ページを{CHECKED}に開いて確認した内容を整理しています。AQUOS R6の買取店の金額は当サイトでは掲載しておりません。
        </p>

        <section className="mt-10 border-2 border-vermilion bg-chalk-warm p-6">
          <h2 className="font-display text-lg text-steel-900">ゲオの6件のうち、ドコモ版SH-51Bの行が最も高い金額でした</h2>
          <p className="mt-3 max-w-3xl text-sm leading-loose text-steel-800">
            ゲオで「AQUOS R6」を検索した結果（6件）を、型番ごとに当サイトで整理したものです。容量はすべて128GBでした。
          </p>
          <div className="mt-4 overflow-x-auto border border-chalk-line">
            <table className="spec-table">
              <thead>
                <tr><th>販路の区分</th><th>型番</th><th>行の数と金額の関係</th></tr>
              </thead>
              <tbody>
                {rows0.map((r) => (
                  <tr key={r[1]}>
                    <th>{r[0]}</th><td>{r[1]}</td><td>{r[2]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 max-w-3xl text-sm leading-loose text-steel-800">
            同じ型番では、色による金額の違いはありませんでした。SIMフリー版はmineo版も通常版と同じ金額です。
          </p>
          <p className="mt-3 text-xs leading-loose text-steel-500">
            出典：<a href={SRC.geo.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.geo.label}</a>（{CHECKED}確認）
          </p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">修理受付の終了日は、販路ごとに異なります</h2>
          <div className="mt-4 overflow-x-auto border border-chalk-line">
            <table className="spec-table">
              <thead>
                <tr><th>型番</th><th>修理受付</th><th>案内している会社</th></tr>
              </thead>
              <tbody>
                {rows1.map((r) => (
                  <tr key={r[0]}>
                    <th>{r[0]}</th><td>{r[1]}</td><td>{r[2]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 max-w-3xl text-sm leading-loose text-steel-800">
            ソフトバンクは、修理受付中であっても修理部品の不足などにより修理できない場合があるとしています。シャープは、今後機種によって修理期間が変更となる可能性があるとしています。
          </p>
          <p className="mt-3 text-xs leading-loose text-steel-500">
            出典：<a href={SRC.dcm.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.dcm.label}</a>／<a href={SRC.sb.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.sb.label}</a>／<a href={SRC.end.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.end.label}</a>（{CHECKED}確認）
          </p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">ドコモ版SH-51Bのアップデート情報に掲載されたOSバージョンアップは、Android 13が最新です</h2>
          <div className="mt-4 overflow-x-auto border border-chalk-line">
            <table className="spec-table">
              <thead>
                <tr><th>項目</th><th>NTTドコモの案内（SH-51B）</th></tr>
              </thead>
              <tbody>
                {rows2.map((r) => (
                  <tr key={r[0]}>
                    <th>{r[0]}</th><td>{r[1]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 max-w-3xl text-sm leading-loose text-steel-800">
            ドコモの製品アップデート情報には、Android 13へのOSバージョンアップ（2023年3月30日）の後、2023年11月14日までの品質改善が掲載されていました。売る前に、最新のソフトウェアに更新されているかを確認してください。
          </p>
          <p className="mt-3 text-xs leading-loose text-steel-500">
            出典：<a href={SRC.dcm.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.dcm.label}</a>／<a href={SRC.upd.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.upd.label}</a>（{CHECKED}確認）
          </p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">AQUOS R6を売る前の手順</h2>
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
          <h2 className="section-title mb-6">AQUOS R6の買取についてよくある質問</h2>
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
