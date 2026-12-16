import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "OPPO Reno7 Aの買取｜ゲオの一覧77件に行がない点と、キャリア版のSIMスロットの違い【2026年12月3日確認】";
const DESC =
  "OPPO Reno7 Aは、ゲオの「Reno」の検索結果77件に行がなく、にこスマ買取には128GBの行がありました。OPPO公式の仕様（CPH2353・SIMスロット・microSD・おサイフケータイ）と、ネットオフの買取対象外の条件を整理しています（2026年12月3日確認）。";
const PATH = "/android/oppo-reno7-a/";
const CHECKED = "2026年12月3日";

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
  datePublished: "2026-12-03",
  dateModified: "2026-12-03",
  mainEntityOfPage: `${SITE_URL}${PATH}`,
  author: { "@type": "Organization", name: OPERATOR.name },
  publisher: { "@type": "Organization", name: SITE_NAME },
};

const SRC = {
  "geo": {
    "label": "ゲオ「Reno」の買取価格の検索結果",
    "url": "https://buymobile.geo-online.co.jp/mitsumori/?search1=Reno"
  },
  "oppo": {
    "label": "OPPO「Reno7 A スペック」",
    "url": "https://www.oppo.com/jp/smartphones/series-reno/reno7-a/specs/"
  },
  "nico": {
    "label": "にこスマ買取「OPPO Reno7 Aの買取価格一覧」",
    "url": "https://www.nicosuma.com/sell/smartphone/oppo/oppo-reno7-a"
  },
  "net": {
    "label": "ネットオフ スマホ買取",
    "url": "https://www.netoff.co.jp/mobilebuy/smartphone/"
  },
  "crit": {
    "label": "ネットオフ「買取基準と減額目安」",
    "url": "https://www.netoff.co.jp/mobilebuy/criteria/"
  }
};

const rows0: string[][] = [
  [
    "Reno A・Reno3 A",
    "4件・10件"
  ],
  [
    "Reno5 A",
    "12件"
  ],
  [
    "Reno7 A",
    "0件"
  ],
  [
    "Reno9 A",
    "8件"
  ],
  [
    "Reno10 Pro 5G",
    "6件"
  ],
  [
    "Reno11 A",
    "6件"
  ],
  [
    "Reno13 A・Reno14 5G",
    "15件・2件"
  ],
  [
    "Reno15 A 5G・Reno16 5G",
    "10件・2件"
  ],
  [
    "Reno 10x Zoom",
    "2件"
  ]
];
const rows1: string[][] = [
  [
    "型番（SIMフリー版）",
    "CPH2353"
  ],
  [
    "カラー",
    "スターリーブラック・ドリームブルー"
  ],
  [
    "メモリ・ストレージ",
    "6GB RAM・128GB ROM"
  ],
  [
    "外部メモリ",
    "microSDXC（最大1TB）"
  ],
  [
    "SIM（SIMフリー版）",
    "nanoSIM＋eSIM。排他的デュアルSIMスロット（nanoSIM＋nanoSIM／microSD）"
  ],
  [
    "SIM（au・UQ mobile・ワイモバイル）",
    "シングルSIMスロット（nanoSIM＋microSD）"
  ],
  [
    "NFC",
    "おサイフケータイ対応"
  ],
  [
    "同梱物",
    "本体・SIM取出し用ピン・保護フィルム（貼付済み）・保護ケース・ガイド2点。ワイモバイルの取り扱い製品は保護ケースなし"
  ]
];
const cards2: { t: string; d: string; href?: string }[] = [
  {
    "t": "にこスマ買取",
    "d": "「OPPO Reno7 Aの買取価格一覧」は128GBの1行です。A（良品）・B（本体割れ品）・C（機能不良品）の3グレードで金額が表示され、「キャリア（NTTドコモ、au、ソフトバンクなど）による金額の変更はありません」と明記されています。付属品の有無で金額は変わらず、本体のみで送るよう案内されています。ネットワーク利用制限が「×」の端末は、どのグレードにも当たりません。",
    "href": "/kaitori/nicosuma-kaitori/"
  },
  {
    "t": "ネットオフ スマホ買取",
    "d": "スマートフォンのページの買取実績の欄に、「OPPO Reno7 A 128GB 国内版SIMフリー CPH2353」の行が掲載されています。箱・SIMピン・ガイドなど新品時の付属品がない場合は、若干の減額と記載されています。",
    "href": "/kaitori/netoff/"
  },
  {
    "t": "ゲオの買取（スマホ・タブレット）",
    "d": "Reno7 Aの行がないため、一覧からは申し込めません。店頭での取り扱いは一覧からは確認できないため、店舗にご確認ください。",
    "href": "/kaitori/geo-kaitori/"
  }
];
const cards3: { t: string; d: string; href?: string }[] = [
  {
    "t": "型番と購入元を確かめる",
    "d": "端末情報で型番を確認します。SIMフリー版はCPH2353です。Reno5 A・Reno9 Aと名称が似ているため、機種名も確認します。"
  },
  {
    "t": "microSDカードとSIMカードを取り出す",
    "d": "SIMフリー版は、2枚目のnanoSIMとmicroSDが同じ場所を使う構造です。どちらが入っているかを確認して取り出します。"
  },
  {
    "t": "付属品をそろえる",
    "d": "にこスマ買取は付属品の有無で金額が変わらず、ネットオフは付属品がない場合に若干の減額とされています。送る会社に合わせて準備します。ワイモバイル版は、購入時から保護ケースがありません。"
  },
  {
    "t": "おサイフケータイの残高・サービスを移す",
    "d": "ネットオフは、おサイフケータイのメモリが残っている端末を買取の対象外としています。電子マネーや交通系ICの機種変更手続きを、初期化の前に済ませます。"
  },
  {
    "t": "Googleアカウントを削除してから初期化する",
    "d": "アカウントを残したまま初期化すると、端末保護機能により次の利用者が使えない状態になります。ネットオフは、初期化されていないもの、アカウントやパスワードのロックが設定されているものを買取の対象外としています。"
  }
];

const faqs = [
  {
    "q": "当サイトにOPPO Reno7 Aの買取価格は掲載されていますか？",
    "a": "買取店の価格は掲載しておりません。状態で分かれ、日々更新されるためです。本ページでは、価格の行の分かれ方と、各社の公式の条件を整理しています。"
  },
  {
    "q": "ゲオではOPPO Reno7 Aを売れませんか？",
    "a": "ゲオの買取価格の検索結果には、Reno7 Aの行がありませんでした（2026年12月3日確認）。一覧は更新されるため、申し込みの前に最新の掲載をご確認ください。"
  },
  {
    "q": "ワイモバイル版は金額が下がりますか？",
    "a": "にこスマ買取は、キャリアによる金額の変更はないと明記しています。社によって扱いが異なるため、申し込む会社の条件をご確認ください。"
  },
  {
    "q": "画面が割れたReno7 Aも売れますか？",
    "a": "にこスマ買取では、ネットワーク利用制限が「×」でなければ、本体割れはBグレード、電源が入らないなどの機能不良はCグレードとして金額が表示されています（2026年12月3日確認）。"
  }
];

const related = [
  { href: "/android/oppo-reno5-a/", label: "OPPO Reno5 Aの買取", desc: "A101OP・A103OP・CPH2199で分かれる価格の行" },
  { href: "/android/oppo-a5-2020/", label: "OPPO A5 2020の買取", desc: "UQモバイル版だけ低い価格の行と窓口の選び方" },
  { "href": "/android/oppo/", "label": "OPPOの買取", "desc": "価格一覧165件のシリーズ別内訳とワイモバイル版の違い" },
  {
    "href": "/android/aquos-wish2/",
    "label": "AQUOS wish2の買取",
    "desc": "3つの型番と修理受付の終了予定"
  },
  {
    "href": "/android/",
    "label": "Androidスマホの買取",
    "desc": "メーカーごとの準備と宅配買取サービスの条件"
  },
  {
    "href": "/android/kaitori-kakaku/",
    "label": "スマホの買取価格の調べ方",
    "desc": "Androidを含む4社の価格表示と減額の条件"
  },
  {
    "href": "/guide/google-account-android/",
    "label": "Googleアカウントの削除",
    "desc": "Androidを初期化する前の手順"
  },
  {
    "href": "/guide/osaifu-keitai/",
    "label": "おサイフケータイ・電子マネーの移行手順",
    "desc": "初期化前に済ませる手続き"
  },
  {
    "href": "/android/oppo-reno9-a/",
    "label": "OPPO Reno9 Aの買取",
    "desc": "ワイモバイル版A301OPとSIMフリー版CPH2523の違い"
  },
  {
    "href": "/situation/kowareta/",
    "label": "壊れた・起動しない端末の売り方",
    "desc": "故障品の売り方と処分先"
  }
];

export default function OppoReno7aPage() {
  return (
    <>
      <JsonLd data={articleLd} />
      <JsonLd data={faqPageLd(faqs)} />
      <Breadcrumbs
        items={[
          { name: "ホーム", path: "/" },
          { name: "Androidスマホの買取", path: "/android/" },
          { name: "OPPO Reno7 Aの買取", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">OPPO RENO7 A</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          OPPO Reno7 Aの買取｜価格を掲載している会社と、SIMスロット・付属品の違い
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          OPPO Reno7 Aは、価格の一覧に載せている会社と載せていない会社が分かれる機種です。本ページでは、OPPOの公式の仕様ページ、ゲオ・にこスマ買取・ネットオフの公式ページを{CHECKED}に開いて確認した内容を整理しています。OPPO Reno7 Aの買取店の金額は当サイトでは掲載しておりません。
        </p>

        <section className="mt-10 border-2 border-vermilion bg-chalk-warm p-6">
          <h2 className="font-display text-lg text-steel-900">ゲオの「Reno」の77件に、Reno7 Aの行はありませんでした</h2>
          <p className="mt-3 max-w-3xl text-sm leading-loose text-steel-800">
            ゲオで「Reno」を検索した結果（全77件）を、当サイトで機種ごとに数えたものです。Reno5 AやReno9 Aの行はありますが、Reno7 Aの行はなく、「OPPO」の検索結果でも見つかりませんでした。
          </p>
          <div className="mt-4 overflow-x-auto border border-chalk-line">
            <table className="spec-table">
              
              <tbody>
                {rows0.map((r) => (
                  <tr key={r.join("|")}>
                    <th className="w-48 md:w-64">{r[0]}</th><td>{r[1]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs leading-loose text-steel-500">
            出典：<a href={SRC.geo.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.geo.label}</a>（{CHECKED}確認・当サイト集計）
          </p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">OPPOの公式の仕様（売却に関わる項目）</h2>
          <p className="mt-3 max-w-3xl text-sm leading-loose text-steel-800">
            仕様はSIMフリー版が基準です。au・UQ mobile・ワイモバイルの取り扱い製品は、SIMスロットの構成が異なると記載されています。
          </p>
          <div className="mt-4 overflow-x-auto border border-chalk-line">
            <table className="spec-table">
              
              <tbody>
                {rows1.map((r) => (
                  <tr key={r.join("|")}>
                    <th className="w-48 md:w-64">{r[0]}</th><td>{r[1]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs leading-loose text-steel-500">
            出典：<a href={SRC.oppo.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.oppo.label}</a>（{CHECKED}確認）
          </p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">価格や買取実績を掲載している会社</h2>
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
          <p className="mt-3 text-xs leading-loose text-steel-500">
            出典：<a href={SRC.nico.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.nico.label}</a>／<a href={SRC.net.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.net.label}</a>／<a href={SRC.crit.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.crit.label}</a>／<a href={SRC.geo.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.geo.label}</a>（{CHECKED}確認）
          </p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">OPPO Reno7 Aを売る前の手順</h2>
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
            出典：<a href={SRC.oppo.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.oppo.label}</a>／<a href={SRC.nico.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.nico.label}</a>／<a href={SRC.crit.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.crit.label}</a>（{CHECKED}確認）
          </p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-6">OPPO Reno7 Aの買取についてよくある質問</h2>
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
