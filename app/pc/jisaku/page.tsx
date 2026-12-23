import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import DosparaStopNote from "@/components/DosparaStopNote";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "自作PCの買取｜3社の受付条件と、OSが「なし」扱いになるライセンスの種類【2026年12月5日確認】";
const DESC =
  "自作PC・BTOパソコンの買取について、ドスパラ・パソコン工房・パソコン買取.comの公式ページで受付条件を確認しました。主要パーツの欠品・オープンフレームケース・本格水冷が対象外になる条件と、DSP版・パッケージ版OSの扱いを整理しています（2026年12月5日確認）。";
const PATH = "/pc/jisaku/";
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
  dpDesk: { label: "ドスパラ「デスクトップパソコン買取」", url: "https://www.dospara.co.jp/used-buy/buy-desk.html" },
  dpTop: { label: "ドスパラ「中古買取」", url: "https://www.dospara.co.jp/used-buy.html" },
  pck: { label: "パソコン工房「BTO、自作PCの買取価格が今すぐわかるスペック査定」", url: "https://www.pc-koubou.jp/kaitori/re/zisakupcsatei.html" },
  pckTop: { label: "パソコン工房「宅配買取」", url: "https://www.pc-koubou.jp/kaitori/re/" },
  pasokai: { label: "パソコン買取.com", url: "https://www.pasokai.com/" },
};

const rows1: string[][] = [
  [
    "ドスパラ",
    "正常に起動する状態であれば、自作PC・BTOパソコンも買取対象（デスクトップパソコン買取のよくある質問）",
    "パーツ構成（CPU・OS・メモリ・グラフィックボード・SSD・HDD）を選んで参考買取価格を表示",
  ],
  [
    "パソコン工房",
    "買取商品一覧に「自作パソコン（部品買取）」と記載。自作PC・BTO用のスペック査定ページあり",
    "OS・CPU・グラフィックボード・メモリ・HDD・SSDを選んで買取上限価格を表示",
  ],
  [
    "パソコン買取.com",
    "「買取・引取できるもの」に「BTO・完全自作パソコン」を掲載。ノーブランドや自作PCも対応と記載",
    "専門スタッフが付属品や状態を見て査定し、電話またはメールで回答した金額を保証価格とする",
  ],
];

const ngDospara = [
  "オープンフレームケースを使用している",
  "本格水冷パーツを使用している",
  "主要パーツ（電源、マザーボード、CPU、CPUクーラー、メモリ、PCケース）のどれか1つでも欠品している",
  "Windows 11非対応（Intel第7世代以前のCPUを搭載）",
  "正常に起動しない、BIOSパスワードやセキュリティロックがかかっている",
];

const rowsOs: string[][] = [
  ["Windows 10からWindows 11へアップグレードした", "Windows 10を選ぶ", "パソコン工房"],
  ["ボリュームライセンス・パッケージ版のOSを使っている", "OSなしとして扱う", "パソコン工房"],
  ["DSP版のOSを使っていて、ライセンスキーがない", "OSなしを選ぶ（OSなしとして扱う）", "ドスパラ・パソコン工房"],
  ["アップグレード版のWindowsを使っている", "元のOSに当たるものを選ぶ", "ドスパラ"],
];

const steps: { t: string; d: string; href?: string }[] = [
  {
    t: "パーツ構成を書き出す",
    d: "ドスパラは、タスクマネージャーの「パフォーマンス」でCPU・メモリ・GPU・ストレージの型番や容量を確かめる方法を案内しています。パソコン工房は「dxdiag」（DirectX診断ツール）でCPU名・メモリ・グラフィックボードを確かめる方法を案内しています。メモリやSSDを複数枚載せている場合、ドスパラの査定画面では1枚ずつ追加して登録します。",
  },
  {
    t: "OSのライセンスの種類を確かめる",
    d: "自作PCで多いDSP版・パッケージ版のOSは、下の表のとおり、査定でOSなしとして扱われることがあります。",
  },
  {
    t: "主要パーツをそろえた状態で申し込む",
    d: "ドスパラは、電源・マザーボード・CPU・CPUクーラー・メモリ・PCケースのどれかが欠けている自作PCを対象外としています。パーツを抜いて別に売る予定がある場合は、PC本体として売るか、パーツとして売るかを先に決めます。",
  },
  {
    t: "データを消去する",
    d: "ストレージを載せたまま送る場合は、売る前に消去します。手順はPCのストレージ消去のページで整理しています。",
    href: "/guide/pc-storage-shokyo/",
  },
];

const faqs = [
  {
    q: "当サイトに自作PCの買取価格は掲載されていますか？",
    a: "買取店の価格は掲載しておりません。構成と状態で分かれ、日々更新されるためです。本ページでは、各社の受付条件と査定の方法を整理しています。",
  },
  {
    q: "グラフィックボードを抜いた自作PCも売れますか？",
    a: "ドスパラが欠品を対象外とする主要パーツは、電源・マザーボード・CPU・CPUクーラー・メモリ・PCケースです。グラフィックボードはこの一覧に含まれていません（2026年12月5日確認）。申し込みの際は、抜いた後の構成をそのまま入力します。",
  },
  {
    q: "ライセンスキーのないDSP版Windowsでも売れますか？",
    a: "ドスパラは「OSなし」を選ぶよう案内しており、パソコン工房もOSなしとして扱うと記載しています。OSの分だけ査定の前提が変わります。",
  },
  {
    q: "本格水冷の自作PCは売れますか？",
    a: "ドスパラは、本格水冷パーツを使っている自作PCを買取対象外としています。パーツ単体の買取でも、水冷式クーラーを搭載・接続したグラフィックボードは対象外です（2026年12月5日確認）。",
  },
];

const related = [
  { href: "/pc/", label: "Windows PC・ノートPCの買取", desc: "データ消去の責任と売却前の判断" },
  { href: "/pc/gaming/", label: "ゲーミングPCの買取", desc: "グラフィックボードで分かれる査定と周辺機器の条件" },
  { href: "/guide/pc-storage-shokyo/", label: "PCのストレージ消去", desc: "売却前のデータ消去の方法" },
  { href: "/situation/kowareta/", label: "壊れた・起動しない端末の売り方", desc: "起動しないPCのデータリスクと処分先" },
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

export default function JisakuPcPage() {
  return (
    <>
      <JsonLd data={articleLd} />
      <JsonLd data={faqPageLd(faqs)} />
      <Breadcrumbs
        items={[
          { name: "ホーム", path: "/" },
          { name: "Windows PC・ノートPCの買取", path: "/pc/" },
          { name: "自作PCの買取", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">CUSTOM-BUILT PC</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          自作PCの買取｜3社の受付条件と、OSが「なし」扱いになるライセンスの種類
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          自作PCは、メーカー製PCと違って型番では査定できないため、各社ともパーツ構成から査定します。本ページでは、ドスパラ、パソコン工房、パソコン買取.comの公式ページを{CHECKED}に開いて確認した受付条件と、査定でつまずきやすいOSのライセンスの扱いを整理しています。自作PCの買取店の金額は当サイトでは掲載しておりません。
        </p>
        <DosparaStopNote />

        <section className="mt-10 border-2 border-vermilion bg-chalk-warm p-6">
          <h2 className="font-display text-lg text-steel-900">3社とも、自作PCを買取の対象に含めています</h2>
          <div className="mt-4 overflow-x-auto border border-chalk-line bg-chalk-card">
            <table className="spec-table">
              <thead>
                <tr><th>会社</th><th>自作PCの扱い</th><th>査定の方法</th></tr>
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
          <p className="mt-3 text-xs leading-loose text-steel-500">
            出典：<a href={SRC.dpDesk.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.dpDesk.label}</a>／<a href={SRC.pckTop.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.pckTop.label}</a>／<a href={SRC.pck.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.pck.label}</a>／<a href={SRC.pasokai.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.pasokai.label}</a>（{CHECKED}確認）
          </p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">ドスパラでは、ケースや冷却の方式で対象外になる場合があります</h2>
          <p className="mt-3 max-w-3xl text-sm leading-loose text-steel-800">
            ドスパラのよくある質問では、自作PC・BTOパソコンについて、次の場合を買取対象外としています。メーカー製PCではあまり問題にならない、ケースの形や冷却の方式が条件に入っている点が自作PCに特有です。
          </p>
          <ul className="mt-4 max-w-3xl list-disc space-y-2 pl-6 text-sm leading-loose text-steel-800">
            {ngDospara.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
          <p className="mt-3 max-w-3xl text-sm leading-loose text-steel-800">
            パソコン工房は、すべての商品に共通して、正常に動作しないもの、修理跡のあるもの、改造されたものを取り扱わないとしています。
          </p>
          <p className="mt-3 text-xs leading-loose text-steel-500">
            出典：<a href={SRC.dpDesk.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.dpDesk.label}</a>／<a href={SRC.dpTop.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.dpTop.label}</a>／<a href={SRC.pckTop.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.pckTop.label}</a>（{CHECKED}確認）
          </p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">DSP版・パッケージ版のOSは「OSなし」として扱われることがあります</h2>
          <p className="mt-3 max-w-3xl text-sm leading-loose text-steel-800">
            ドスパラとパソコン工房の査定画面では、OSを選ぶ欄に次の注意書きがあります。当サイトで2社の記載を同じ項目にそろえました。
          </p>
          <div className="mt-4 overflow-x-auto border border-chalk-line">
            <table className="spec-table">
              <thead>
                <tr><th>使っているOS</th><th>査定での扱い</th><th>記載している会社</th></tr>
              </thead>
              <tbody>
                {rowsOs.map((r) => (
                  <tr key={r[0]}>
                    <th>{r[0]}</th><td>{r[1]}</td><td>{r[2]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs leading-loose text-steel-500">
            出典：<a href={SRC.pck.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.pck.label}</a>／<a href={SRC.dpDesk.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.dpDesk.label}</a>（{CHECKED}確認）
          </p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">自作PCを売る前の手順</h2>
          <Cards items={steps} numbered />
          <p className="mt-3 text-xs leading-loose text-steel-500">
            出典：<a href={SRC.dpDesk.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.dpDesk.label}</a>／<a href={SRC.pck.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.pck.label}</a>（{CHECKED}確認）
          </p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-6">自作PCの買取についてよくある質問</h2>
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
