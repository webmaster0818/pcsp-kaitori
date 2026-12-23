import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import DosparaStopNote from "@/components/DosparaStopNote";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "ゲーミングPCの買取｜グラフィックボード127種から選ぶスペック査定と、モニター・キーボードの条件【2026年12月5日確認】";
const DESC =
  "ゲーミングPCの買取について、パソコン工房とドスパラの公式ページでスペック査定の入力項目と買取対象外の条件を確認しました。グラフィックボードの選択肢（GeForce 65種・Radeon 62種）、GALLERIAの扱い、一緒に売れるモニター・キーボード・マウスの条件を整理しています（2026年12月5日確認）。";
const PATH = "/pc/gaming/";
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
  pck: { label: "パソコン工房「ゲーミングPCの買取価格が今すぐわかるスペック査定」", url: "https://www.pc-koubou.jp/kaitori/re/gamepcsatei.html" },
  pckTop: { label: "パソコン工房「宅配買取」", url: "https://www.pc-koubou.jp/kaitori/re/" },
  dpDesk: { label: "ドスパラ「デスクトップパソコン買取」", url: "https://www.dospara.co.jp/used-buy/buy-desk.html" },
  dpTop: { label: "ドスパラ「中古買取」", url: "https://www.dospara.co.jp/used-buy.html" },
};

const rows1: string[][] = [
  ["OS", "Windows 10・11（Home／Pro）またはOSなし", "パソコンの種類（GALLERIAかその他か）、OS"],
  ["CPU", "Intel・AMDから型番を選ぶ", "Intel・AMDから型番を選ぶ"],
  ["グラフィックボード", "GeForce 65種・Radeon 62種から選ぶ。選ぶ欄が2つある", "GeForce・RADEONから型番を選び、2枚目以降は「追加する」で登録"],
  ["メモリ・ストレージ", "メモリ・HDD・SSDの容量を選ぶ", "メモリ・SSD・HDDを1枚（1台）ずつ登録"],
  ["表示される金額", "買取上限価格", "参考買取価格"],
];

const ngRows: string[][] = [
  ["Windows 11非対応（Intel第7世代以前のCPU）", "対象外", "—"],
  ["正常に起動しない", "対象外", "正常動作しないものは対象外"],
  ["オープンフレームケース・本格水冷パーツを使用", "対象外", "—"],
  ["主要パーツ（電源・マザーボード・CPU・CPUクーラー・メモリ・PCケース）の欠品", "対象外", "—"],
  ["改造されたもの・修理跡のあるもの", "—", "取り扱わない（全商品共通）"],
];

const cards3: { t: string; d: string; href?: string }[] = [
  {
    t: "グラフィックボードの型番を確かめる",
    d: "パソコン工房は、Windowsキー＋Rで「dxdiag」と入力し、DirectX診断ツールの「ディスプレイ」タブの「名前」でグラフィックボードを確かめる方法を案内しています。2枚載せている場合は2枚とも書き出します。",
  },
  {
    t: "メーカー製かどうかを確かめる",
    d: "ドスパラの査定画面では、パソコンの種類で「GALLERIA」を選ぶと参考買取価格に5%アップが反映されると表示されていました。BTOで買ったPCは、購入時の明細などでブランド名を確かめます。",
  },
  {
    t: "一緒に売る周辺機器を決める",
    d: "ドスパラは、モニターは製造から5年以内でスタンド付きのもの（32インチ以上は元箱がある場合のみ）、キーボード・マウスはゲーミング製品のみ買取可能としています。",
  },
  {
    t: "データとアカウントを整理する",
    d: "ゲームのランチャーやMicrosoftアカウントからサインアウトし、ストレージを消去してから送ります。手順はPCのストレージ消去のページで整理しています。",
    href: "/guide/pc-storage-shokyo/",
  },
];

const faqs = [
  {
    q: "当サイトにゲーミングPCの買取価格は掲載されていますか？",
    a: "買取店の価格は掲載しておりません。構成と状態で分かれ、日々更新されるためです。本ページでは、各社の査定の入力項目と対象外の条件を整理しています。",
  },
  {
    q: "グラフィックボードを2枚載せたPCも査定できますか？",
    a: "パソコン工房のゲーミングPCのスペック査定には、グラフィックボードを選ぶ欄が2つあります。ドスパラの査定画面では、「グラフィックボードを追加する」から2枚目を登録します（2026年12月5日確認）。",
  },
  {
    q: "ゲーミングノートPCも同じページで査定できますか？",
    a: "ドスパラは、デスクトップとノートパソコンで買取価格を調べるページが分かれています。パソコン工房も、ゲーミングPCのスペック査定とは別に、ノートパソコンを性能から査定する買取ページを設けています。",
  },
  {
    q: "ROG AllyやLegion Goのような携帯型のゲーミングPCはどこで売れますか？",
    a: "パソコン工房には、ポータブルゲーミングPCの買取価格表があります。ROG Allyの型番ごとの掲載はROG Allyの買取のページで整理しています。",
  },
];

const related = [
  { href: "/pc/", label: "Windows PC・ノートPCの買取", desc: "データ消去の責任と売却前の判断" },
  { href: "/pc/jisaku/", label: "自作PCの買取", desc: "3社の受付条件とOSのライセンスの扱い" },
  { href: "/pc/rog-ally/", label: "ROG Allyの買取", desc: "型番5種の掲載とリカバリーの注意" },
  { href: "/guide/pc-storage-shokyo/", label: "PCのストレージ消去", desc: "売却前のデータ消去の方法" },
  { href: "/kaitori/dospara-kaitori/", label: "ドスパラ中古買取", desc: "対象・送料・入金の条件" },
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

export default function GamingPcPage() {
  return (
    <>
      <JsonLd data={articleLd} />
      <JsonLd data={faqPageLd(faqs)} />
      <Breadcrumbs
        items={[
          { name: "ホーム", path: "/" },
          { name: "Windows PC・ノートPCの買取", path: "/pc/" },
          { name: "ゲーミングPCの買取", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">GAMING PC</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          ゲーミングPCの買取｜グラフィックボードから選ぶスペック査定と、周辺機器の条件
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          ゲーミングPCは、同じメーカーの同じ型番でも構成が異なることが多く、パソコン工房とドスパラはパーツのスペックを選んで金額の目安を出す形をとっています。本ページでは、2社の公式ページを{CHECKED}に開いて確認した入力項目と、買取対象外になる条件を整理しています。ゲーミングPCの買取店の金額は当サイトでは掲載しておりません。
        </p>
        <DosparaStopNote />

        <section className="mt-10 border-2 border-vermilion bg-chalk-warm p-6">
          <h2 className="font-display text-lg text-steel-900">2社とも、グラフィックボードの型番を選んで査定します</h2>
          <div className="mt-4 overflow-x-auto border border-chalk-line bg-chalk-card">
            <table className="spec-table">
              <thead>
                <tr><th>入力する項目</th><th>パソコン工房</th><th>ドスパラ</th></tr>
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
          <p className="mt-3 text-sm leading-loose text-steel-800">
            パソコン工房のグラフィックボードの件数は、1つ目の選択欄の型番を当サイトで数えたものです。GeForceはGT 1030からRTX 5090までの型番が並んでいました。
          </p>
          <p className="mt-3 text-xs leading-loose text-steel-500">
            出典：<a href={SRC.pck.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.pck.label}</a>／<a href={SRC.dpDesk.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.dpDesk.label}</a>（{CHECKED}確認）
          </p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">買取対象外になる条件は、2社で書き方が違います</h2>
          <p className="mt-3 max-w-3xl text-sm leading-loose text-steel-800">
            2社の公式ページの記載を、当サイトで同じ項目にそろえました。「—」は、その会社のページに同じ項目の記載がなかったものです。
          </p>
          <div className="mt-4 overflow-x-auto border border-chalk-line">
            <table className="spec-table">
              <thead>
                <tr><th>条件</th><th>ドスパラ</th><th>パソコン工房</th></tr>
              </thead>
              <tbody>
                {ngRows.map((r) => (
                  <tr key={r[0]}>
                    <th>{r[0]}</th><td>{r[1]}</td><td>{r[2]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 max-w-3xl text-sm leading-loose text-steel-800">
            パソコン工房は、Windows 10からWindows 11へアップグレードしたPCではWindows 10を選ぶよう案内しています。ボリュームライセンスやパッケージ版のOS、ライセンスキーのないDSP版のOSは、OSなしとして扱うとしています。
          </p>
          <p className="mt-3 text-xs leading-loose text-steel-500">
            出典：<a href={SRC.dpDesk.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.dpDesk.label}</a>／<a href={SRC.dpTop.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.dpTop.label}</a>／<a href={SRC.pck.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.pck.label}</a>／<a href={SRC.pckTop.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.pckTop.label}</a>（{CHECKED}確認）
          </p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">ゲーミングPCを売る前の手順</h2>
          <Cards items={cards3} numbered />
          <p className="mt-3 text-xs leading-loose text-steel-500">
            出典：<a href={SRC.pck.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.pck.label}</a>／<a href={SRC.dpDesk.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.dpDesk.label}</a>（{CHECKED}確認）
          </p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-6">ゲーミングPCの買取についてよくある質問</h2>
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
