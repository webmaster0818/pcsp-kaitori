import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "Apple製品の買取｜iPhone・iPad・Macを受け付ける窓口と、Apple Trade Inの14日の期限【2026年12月5日確認】";
const DESC =
  "iPhone・iPad・Macの買取・下取りについて、Apple Trade In・パソコン工房・ドスパラの公式ページで受付の範囲を確認しました。Macの対応macOSの条件と、Apple Trade Inの14日の期限などを整理しています（2026年12月5日確認）。";
const PATH = "/guide/apple-seihin/";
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
  apple: { label: "Apple「Apple Trade In」", url: "https://www.apple.com/jp/shop/trade-in" },
  pck: { label: "パソコン工房「宅配買取」", url: "https://www.pc-koubou.jp/kaitori/re/" },
  dp: { label: "ドスパラ「中古買取」", url: "https://www.dospara.co.jp/used-buy.html" },
};

const rows1: string[][] = [
  ["iPhone", "対象（スマートフォン）", "対象（携帯電話・スマートフォン）", "対象"],
  ["iPad", "対象（タブレット）", "対象（タブレット）", "対象（タブレット端末）"],
  ["Mac", "対象（コンピュータ）", "macOS 12以降を搭載した機種", "対象"],
  ["受け取り方", "購入代金からの割引、またはApple Gift Card", "買取代金", "買取代金"],
];

const rowsTi: string[][] = [
  ["下取りの期限", "新しいデバイスを受け取ってから14日以内に、下取りに出すデバイスがAppleのパートナー会社に届く必要がある"],
  ["かかる日数", "オンラインの下取りは通常、約2〜3週間"],
  ["正確な下取り額", "iPhone・iPad・Mac・Apple Watchはシリアル番号が必要"],
  ["刻印", "Appleが行った刻印は下取り額に影響しない。他社による刻印は影響する場合がある"],
  ["キャンセル", "発送前ならキャンセルできる。発送後は不可だが、検査後に下がった下取り額は拒否できる"],
  ["下取り額がつかない場合", "Apple製デバイスは無料でリサイクルできる"],
];

const steps: { t: string; d: string; href?: string }[] = [
  {
    t: "シリアル番号とモデルを確かめる",
    d: "Appleは、iPhone・iPadでは「設定」→「一般」→「情報」、Macではアップルメニューの「このMacについて」でシリアル番号を確かめる方法を案内しています。",
    href: "/iphone/kishu-kakunin/",
  },
  {
    t: "「探す」をオフにしてサインアウトする",
    d: "「探す」がオンのまま手放すと、アクティベーションロックが残り、次の利用者が使えなくなります。手順はアクティベーションロックのページで整理しています。",
    href: "/guide/activation-lock/",
  },
  {
    t: "バックアップを取ってからデータを消す",
    d: "Appleは、リサイクルに出す前にもデータのバックアップを取り、個人データをすべて削除するよう案内しています。",
    href: "/guide/data-shokyo/",
  },
];

const faqs = [
  {
    q: "当サイトにApple製品の買取価格は掲載されていますか？",
    a: "本ページには買取店の価格を掲載しておりません。機種と状態で分かれ、日々更新されるためです。iPhoneとiPadの一部の機種の買取価格は、「古本市場の買取価格表」と「iPadの買取価格のページ」などに掲載しています。Macの買取店の価格は、当サイトでは掲載しておりません。本ページでは、各社の受付の範囲と手続きの条件を整理しています。",
  },
  {
    q: "Apple Trade Inの下取り額はどのように受け取りますか？",
    a: "新しいデバイスの購入代金からの割引か、Apple Gift Cardでの受け取りです。Apple Trade Inのページに、現金で受け取る方法の案内はありませんでした（2026年12月5日確認）。",
  },
  {
    q: "古いMacはパソコン工房で売れますか？",
    a: "パソコン工房の買取商品一覧では、Appleパソコンの対象を「MacOS12以降搭載機種」としています（2026年12月5日確認）。お使いのMacが対応している最終のmacOSは、各Macのページでご確認ください。",
  },
  {
    q: "Apple Trade Inに送ったあとでキャンセルできますか？",
    a: "Appleは、発送済みの下取りはキャンセルできないとしています。ただし、検査後に最初の額より低い下取り額が通知された場合は、拒否できると案内しています（2026年12月5日確認）。",
  },
];

const related = [
  { href: "/iphone/", label: "iPhoneの買取", desc: "機種ごとのページと売却前の準備" },
  { href: "/tablet/", label: "タブレットの買取", desc: "iPad・Androidタブレットを売る前の確認" },
  { href: "/mac/", label: "Macの買取", desc: "モデルの特定と最終対応macOS" },
  { href: "/kaitori/apple-trade-in/", label: "Apple Trade In", desc: "下取りの条件と受け取り方" },
  { href: "/guide/shitadori-hikaku/", label: "下取りと買取の違い", desc: "キャリア下取り・Apple Trade In・買取店" },
  { href: "/guide/activation-lock/", label: "アクティベーションロックと「探す」の解除", desc: "売る前のサインアウト" },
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

export default function AppleSeihinPage() {
  return (
    <>
      <JsonLd data={articleLd} />
      <JsonLd data={faqPageLd(faqs)} />
      <Breadcrumbs
        items={[
          { name: "ホーム", path: "/" },
          { name: "Apple製品の買取", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">APPLE</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          Apple製品の買取｜iPhone・iPad・Macを受け付ける窓口と、Apple Trade Inの条件
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          Apple製品は、Apple自身の下取り（Apple Trade In）と、買取店の買取のどちらでも手放せます。本ページでは、Apple、パソコン工房、ドスパラの公式ページを{CHECKED}に開いて確認した受付の範囲と条件を整理しています。買取店の金額は本ページには掲載しておりません。
          iPhoneとiPadの一部の機種の買取価格は、
          <Link href="/kaitori/furuichi/" className="text-vermilion underline underline-offset-4">古本市場の買取価格表</Link>
          と
          <Link href="/tablet/kaitori-kakaku/" className="text-vermilion underline underline-offset-4">iPadの買取価格のページ</Link>
          などに掲載しています。Macの買取店の価格は、当サイトでは掲載しておりません。
        </p>

        <section className="mt-10 border-2 border-vermilion bg-chalk-warm p-6">
          <h2 className="font-display text-lg text-steel-900">iPhone・iPad・Macは3社とも受け付けています。Macは条件が分かれます</h2>
          <div className="mt-4 overflow-x-auto border border-chalk-line bg-chalk-card">
            <table className="spec-table">
              <thead>
                <tr><th>製品</th><th>Apple Trade In</th><th>パソコン工房</th><th>ドスパラ</th></tr>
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
          <p className="mt-3 text-sm leading-loose text-steel-800">
            各社の公式ページの記載を、当サイトで同じ項目にそろえました。Apple Trade Inのデバイスの選択肢は、スマートフォン・タブレット・コンピュータ・時計・その他のデバイスの5つでした。
          </p>
          <p className="mt-3 text-xs leading-loose text-steel-500">
            出典：<a href={SRC.apple.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.apple.label}</a>／<a href={SRC.pck.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.pck.label}</a>／<a href={SRC.dp.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.dp.label}</a>（{CHECKED}確認）
          </p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">Apple Trade Inには、届ける期限があります</h2>
          <p className="mt-3 max-w-3xl text-sm leading-loose text-steel-800">
            Apple Trade Inは、Appleのパートナー会社が提供する下取りサービスです。よくある質問に記載されている条件は次のとおりです。成年年齢に達している方のみが対象で、有効な身分証明書の提示が必要です。
          </p>
          <div className="mt-4 overflow-x-auto border border-chalk-line">
            <table className="spec-table">
              <thead>
                <tr><th>項目</th><th>Appleの案内</th></tr>
              </thead>
              <tbody>
                {rowsTi.map((r) => (
                  <tr key={r[0]}>
                    <th>{r[0]}</th><td>{r[1]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs leading-loose text-steel-500">
            出典：<a href={SRC.apple.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.apple.label}</a>（{CHECKED}確認）
          </p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">Apple製品を手放す前の手順</h2>
          <Cards items={steps} numbered />
          <p className="mt-3 text-xs leading-loose text-steel-500">
            出典：<a href={SRC.apple.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.apple.label}</a>（{CHECKED}確認）
          </p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-6">Apple製品の買取についてよくある質問</h2>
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
