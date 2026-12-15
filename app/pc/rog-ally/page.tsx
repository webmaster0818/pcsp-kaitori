import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "ROG Allyの買取｜価格表に載る5つの型番と、リカバリーに外付けキーボードが要る理由【2026年12月5日確認】";
const DESC =
  "ROG Ally・ROG Ally X・ROG Xbox Allyの買取について、パソコン工房のポータブルゲーミングPC買取価格表59件の内訳とROG Allyの型番5種を確認しました。初期化に外付けキーボードが要る点も整理しています（2026年12月5日確認）。";
const PATH = "/pc/rog-ally/";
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
  pck: { label: "パソコン工房「ポータブルゲーミングPC 買取価格表」", url: "https://www.pc-koubou.jp/kaitori/re/portablegamingpc_pricelist.html" },
  asus: { label: "ASUS「MyASUS in WinRE での Cloud Recovery - イントロダクション」", url: "https://rog.asus.com/jp/support/faq/1047855/" },
};

const rowsModel: string[][] = [
  ["ROG Ally", "RC71L-Z1512", "型番の末尾が「Z1512」"],
  ["ROG Ally", "RC71L-Z1E512", "型番の末尾が「Z1E512」"],
  ["ROG Ally X", "RC72LA-Z1E24G1T", "型番が「RC72」で始まる"],
  ["ROG Xbox Ally（ホワイト）", "RC73YA-Z2A16G512", "型番が「RC73Y」で始まる"],
  ["ROG Xbox Ally X（ブラック）", "RC73XA-Z2E24G1T", "型番が「RC73X」で始まる"],
];

const rowsMaker: string[][] = [
  ["ONEXPLAYER（One-Netbook Technology）", "22件"],
  ["AYANEO", "15件"],
  ["GPD WIN（GPD）", "8件"],
  ["AOKZOE", "6件"],
  ["ROG Ally（ASUS）", "5件"],
  ["Claw（MSI）", "2件"],
  ["Legion Go（Lenovo）", "1件"],
];

const steps: { t: string; d: string; href?: string }[] = [
  {
    t: "本体の型番を確かめる",
    d: "パソコン工房の価格表は、ROG Allyを型番ごとに1行ずつ掲載しています。初代のROG Allyは、「RC71L-」のあとが「Z1512」か「Z1E512」かで行が分かれていました。",
  },
  {
    t: "外付けキーボードを用意する",
    d: "ASUSは、ROG Allyにはキーボードが搭載されていないため、USB Type-Cで接続できる外付けキーボードを用意する必要があると案内しています。Windows回復環境へは、起動時にF12キーを複数回押してアクセスします。",
  },
  {
    t: "データをバックアップしてから初期化する",
    d: "ASUSのクラウドリカバリーは、OSが保存されているストレージにOSを再インストールするため、ストレージ上のデータはすべて消去されると案内しています。Windowsが起動する場合は、先に外付けストレージなどへバックアップします。",
  },
  {
    t: "アカウントからサインアウトする",
    d: "Microsoftアカウントやゲームのランチャーのサインアウトなど、Windows PCに共通する手順はPCのストレージ消去のページで整理しています。",
    href: "/guide/pc-storage-shokyo/",
  },
];

const faqs = [
  {
    q: "当サイトにROG Allyの買取価格は掲載されていますか？",
    a: "買取店の価格は掲載しておりません。状態で分かれ、日々更新されるためです。本ページでは、価格表に掲載されている型番と、売る前の手順を整理しています。",
  },
  {
    q: "ROG Ally XとROG Xbox Ally Xは同じ行ですか？",
    a: "別の行です。パソコン工房の価格表では、ROG Ally XはRC72LA-Z1E24G1T、ROG Xbox Ally XはRC73XA-Z2E24G1Tとして掲載されていました（2026年12月5日確認）。",
  },
  {
    q: "Steam Deckもパソコン工房で売れますか？",
    a: "パソコン工房のポータブルゲーミングPC買取価格表には、Steam Deckの買取は行っていないと記載されています（2026年12月5日確認）。",
  },
  {
    q: "Windowsが起動しない場合はどうすればよいですか？",
    a: "ASUSは、Windowsが起動できず重要なデータにアクセス・バックアップできない場合は、ASUSサービスセンターへ連絡するよう案内しています。データを消去できないまま売ることは避けてください。",
  },
];

const related = [
  { href: "/pc/gaming/", label: "ゲーミングPCの買取", desc: "グラフィックボードで分かれる査定と周辺機器の条件" },
  { href: "/pc/", label: "Windows PC・ノートPCの買取", desc: "データ消去の責任と売却前の判断" },
  { href: "/pc/lenovo/", label: "Lenovo（レノボ）の買取", desc: "PCの受付状況とタブレットの価格一覧の内訳" },
  { href: "/guide/pc-storage-shokyo/", label: "PCのストレージ消去", desc: "売却前のデータ消去の方法" },
  { href: "/kaitori/pc-koubou/", label: "パソコン工房買取", desc: "対象・送料・入金の条件" },
  { href: "/situation/kowareta/", label: "壊れた・起動しない端末の売り方", desc: "起動しないPCのデータリスクと処分先" },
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

export default function RogAllyPage() {
  return (
    <>
      <JsonLd data={articleLd} />
      <JsonLd data={faqPageLd(faqs)} />
      <Breadcrumbs
        items={[
          { name: "ホーム", path: "/" },
          { name: "Windows PC・ノートPCの買取", path: "/pc/" },
          { name: "ROG Allyの買取", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">ROG ALLY</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          ROG Allyの買取｜価格表に載る5つの型番と、売る前の初期化の手順
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          ROG Allyは、ASUSの携帯型のゲーミングPCで、中身はWindows PCです。本ページでは、パソコン工房のポータブルゲーミングPC買取価格表と、ASUSのサポートページを{CHECKED}に開いて確認した内容を整理しています。ROG Allyの買取店の金額は当サイトでは掲載しておりません。
        </p>

        <section className="mt-10 border-2 border-vermilion bg-chalk-warm p-6">
          <h2 className="font-display text-lg text-steel-900">パソコン工房の価格表には、ROG Allyの型番が5つ掲載されています</h2>
          <div className="mt-4 overflow-x-auto border border-chalk-line bg-chalk-card">
            <table className="spec-table">
              <thead>
                <tr><th>機種</th><th>型番</th><th>見分け方</th></tr>
              </thead>
              <tbody>
                {rowsModel.map((r) => (
                  <tr key={r[1]}>
                    <th>{r[0]}</th><td>{r[1]}</td><td>{r[2]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-sm leading-loose text-steel-800">
            掲載されている金額は、すべて買取上限価格です。傷や付属品の欠品がある場合は減額されると記載されています。
          </p>
          <p className="mt-3 text-xs leading-loose text-steel-500">
            出典：<a href={SRC.pck.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.pck.label}</a>（{CHECKED}確認）
          </p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">価格表59件のうち、ROG Allyは5件でした</h2>
          <p className="mt-3 max-w-3xl text-sm leading-loose text-steel-800">
            パソコン工房のポータブルゲーミングPC買取価格表の行を、ブランド別に当サイトで数えた結果です。1件は価格表の1行（1つの型番）です。
          </p>
          <div className="mt-4 overflow-x-auto border border-chalk-line">
            <table className="spec-table">
              <thead>
                <tr><th>ブランド</th><th>件数</th></tr>
              </thead>
              <tbody>
                {rowsMaker.map((r) => (
                  <tr key={r[0]}>
                    <th>{r[0]}</th><td>{r[1]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 max-w-3xl text-sm leading-loose text-steel-800">
            同じ価格表には、Steam Deckの買取は行っていないとの記載がありました。
          </p>
          <p className="mt-3 text-xs leading-loose text-steel-500">
            出典：<a href={SRC.pck.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.pck.label}</a>（{CHECKED}確認）
          </p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">ROG Allyを売る前の手順</h2>
          <Cards items={steps} numbered />
          <p className="mt-3 text-xs leading-loose text-steel-500">
            出典：<a href={SRC.pck.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.pck.label}</a>／<a href={SRC.asus.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.asus.label}</a>（{CHECKED}確認）
          </p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-6">ROG Allyの買取についてよくある質問</h2>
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
