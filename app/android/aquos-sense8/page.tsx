import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "AQUOS sense8の買取｜SH-M26・SH-54D・SHG11の価格一覧22件とAndroid 16対応【2026年12月4日確認】";
const DESC =
  "AQUOS sense8は、ゲオの価格一覧22件がすべて同じ金額で、販路や色による違いはありませんでした。3つの型番、ドコモ版SH-54Dの修理受付とAndroid 16対応、ネットオフ・にこスマ買取の条件、売る前の手順を整理しています（2026年12月4日確認）。";
const PATH = "/android/aquos-sense8/";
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
  "geo": {
    "label": "ゲオ「AQUOS sense8」の買取価格の検索結果",
    "url": "https://buymobile.geo-online.co.jp/mitsumori/?search1=AQUOS+sense8"
  },
  "net": {
    "label": "ネットオフ「AQUOS sense8 買取」",
    "url": "https://www.netoff.co.jp/mobilebuy/smartphone/aquos/aquossense8/aquossense8.html"
  },
  "nico": {
    "label": "にこスマ買取「AQUOS sense8の買取価格一覧」",
    "url": "https://www.nicosuma.com/sell/smartphone/aquos/aquos-sense8"
  },
  "crit": {
    "label": "ネットオフ「買取基準と減額目安」",
    "url": "https://www.netoff.co.jp/mobilebuy/criteria/"
  },
  "dcm": {
    "label": "NTTドコモ「AQUOS sense8 SH-54D サポート情報」",
    "url": "https://www.docomo.ne.jp/support/product/sh54d/"
  },
  "spec": {
    "label": "NTTドコモ「AQUOS sense8 SH-54D サービス・機能とスペック」",
    "url": "https://www.docomo.ne.jp/support/product/sh54d/spec.html"
  },
  "upd": {
    "label": "NTTドコモ「AQUOS sense8 SH-54D 製品アップデート情報」",
    "url": "https://www.docomo.ne.jp/support/product_update/sh54d/"
  }
};

const rows0: string[][] = [
  [
    "SIMフリー",
    "SH-M26",
    "9件（3色 × 通常版／mineo版／イオンモバイル版）"
  ],
  [
    "楽天モバイル",
    "SH-M26",
    "3件"
  ],
  [
    "docomo",
    "SH-54D",
    "4件（ほかの区分にないブルーを含む）"
  ],
  [
    "au",
    "SHG11",
    "3件"
  ],
  [
    "SIMフリー（JCOM版）",
    "SHG11",
    "3件"
  ]
];
const cards1: { t: string; d: string; href?: string }[] = [
  {
    "t": "ネットオフ スマホ買取",
    "d": "docomo・au・楽天モバイルの128GBと、キャリア表示のない128GB（SH-M26）から選ぶ形式で、掲載されている平均買取価格は4つとも同じでした。「カラーによる買取価格の違いはございません」「最低保証対象」と表示されています。",
    "href": "/kaitori/netoff/"
  },
  {
    "t": "にこスマ買取",
    "d": "A（良品）・B（本体割れ品）・C（機能不良品）の3グレードで金額が表示され、「キャリア（NTTドコモ、au、ソフトバンクなど）による金額の変更はありません」と明記されています。付属品の有無でも金額は変わらず、本体のみで送るよう案内されています。AQUOS sense8は128GBの1行で、Bグレードの金額はAグレードの30%、Cグレードは約5.7%でした（当サイトで計算）。",
    "href": "/kaitori/nicosuma-kaitori/"
  }
];
const rows2: string[][] = [
  [
    "発売日",
    "2023年11月9日（生産終了）"
  ],
  [
    "修理受付",
    "2029年10月末で終了予定"
  ],
  [
    "OSバージョンアップ",
    "Android 16対応を2026年3月10日に提供開始"
  ],
  [
    "最新のアップデート",
    "2026年9月24日提供開始の品質改善（セキュリティパッチレベル2026年8月）。提供期間は修理受付終了まで"
  ],
  [
    "電池の交換",
    "5000mAh・取り外しできない。交換は故障取扱拠点で本体を預かる"
  ],
  [
    "画面・重量",
    "約6.1インチ・約159g"
  ],
  [
    "メモリ",
    "RAM 6GB／ROM 128GB"
  ],
  [
    "外部メモリ",
    "microSD対応（microSDXCは最大1TB）"
  ],
  [
    "SIM",
    "nanoSIM／eSIM（nanoSIM 1枚＋eSIM 1回線）"
  ],
  [
    "FeliCa",
    "対応"
  ]
];
const cards3: { t: string; d: string; href?: string }[] = [
  {
    "t": "型番を確かめる",
    "d": "SH-M26・SH-54D・SHG11のどれかを端末情報で確認します。ゲオの金額は同じでも、申し込みの行は型番で分かれています。"
  },
  {
    "t": "SIMカード・microSDカードを抜き、eSIMの回線を移す",
    "d": "SH-54DはnanoSIMとeSIM、microSDに対応しています。eSIMを使っている場合は、初期化の前に回線を移します。"
  },
  {
    "t": "おサイフケータイの残高・サービスを移す",
    "d": "ネットオフは、おサイフケータイのメモリが残っている端末を買取の対象外としています。交通系ICや電子マネーの機種変更手続きを、初期化の前に済ませます。",
    "href": "/guide/osaifu-keitai/"
  },
  {
    "t": "Googleアカウントを削除してから初期化する",
    "d": "ネットオフは、初期化されていない端末と、各種アカウントやパスワードのロックが設定された端末を買取の対象外としています。",
    "href": "/guide/google-account-android/"
  }
];

const faqs = [
  {
    "q": "当サイトにAQUOS sense8の買取価格は掲載されていますか？",
    "a": "買取店の価格は掲載しておりません。状態で分かれ、日々更新されるためです。本ページでは、価格の行の分かれ方と、各社の公式の条件を整理しています。"
  },
  {
    "q": "SIMフリー版とキャリア版で金額は違いますか？",
    "a": "ゲオの22件はすべて同じ金額でした。ネットオフの平均買取価格も4つの区分で同じで、にこスマ買取はキャリアによる金額の変更はないとしています（2026年12月4日確認）。"
  },
  {
    "q": "SH-54DはAndroid 16に対応していますか？",
    "a": "NTTドコモの製品アップデート情報では、Android 16対応のOSバージョンアップが2026年3月10日に提供開始されています。"
  },
  {
    "q": "画面が割れたAQUOS sense8も売れますか？",
    "a": "にこスマ買取では、ネットワーク利用制限が「×」でなければ、本体割れはBグレード、機能不良はCグレードとして金額が表示されています。"
  }
];

const related = [
  { "href": "/android/aquos-r8/", "label": "AQUOS R8の買取", "desc": "SH-52D・SH-R80とR8 proで分かれる価格の行" },
  {
    "href": "/android/aquos-sense9/",
    "label": "AQUOS sense9の買取",
    "desc": "4つの型番と容量・修理受付の終了予定"
  },
  {
    "href": "/android/aquos-sense6/",
    "label": "AQUOS sense6の買取",
    "desc": "sense6sとの型番の違いと容量"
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
    "href": "/situation/kowareta/",
    "label": "壊れた・起動しない端末の売り方",
    "desc": "故障品の売り方と処分先"
  }
];

export default function AquosSense8Page() {
  return (
    <>
      <JsonLd data={articleLd} />
      <JsonLd data={faqPageLd(faqs)} />
      <Breadcrumbs
        items={[
          { name: "ホーム", path: "/" },
          { name: "Androidスマホの買取", path: "/android/" },
          { name: "AQUOS sense8の買取", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">AQUOS SENSE8</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          AQUOS sense8の買取｜3つの型番の価格の行と、売る前に確かめる項目
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          AQUOS sense8は、SIMフリー・楽天モバイル（SH-M26）、ドコモ（SH-54D）、au（SHG11）の型番がある機種です。本ページでは、NTTドコモの公式ページ、ゲオ・ネットオフ・にこスマ買取の公式ページを{CHECKED}に開いて確認した内容と、ゲオの検索結果22件を当サイトで集計した結果を整理しています。AQUOS sense8の買取店の金額は当サイトでは掲載しておりません。
        </p>

        <section className="mt-10 border-2 border-vermilion bg-chalk-warm p-6">
          <h2 className="font-display text-lg text-steel-900">ゲオの22件は、販路・型番・色を問わずすべて同じ金額でした</h2>
          <p className="mt-3 max-w-3xl text-sm leading-loose text-steel-800">
            ゲオで「AQUOS sense8」を検索した結果（22件）を当サイトで集計したものです。容量はすべて128GBで、mineo版・イオンモバイル版・JCOM版も通常版と同じ金額でした。
          </p>
          <div className="mt-4 overflow-x-auto border border-chalk-line">
            <table className="spec-table">
              <thead>
                <tr><th>区分</th><th>型番</th><th>件数</th></tr>
              </thead>
              <tbody>
                {rows0.map((r) => (
                  <tr key={r.join("|")}>
                    <th>{r[0]}</th><td>{r[1]}</td><td>{r[2]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 max-w-3xl text-sm leading-loose text-steel-800">
            中古の上限は未使用の約90.9%、中古の下限は上限の80%でした。型番による違いがないため、ゲオでは未使用か中古か、状態がどの段階かで金額が決まる形です。
          </p>
          <p className="mt-3 text-xs leading-loose text-steel-500">
            出典：<a href={SRC.geo.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.geo.label}</a>（{CHECKED}確認）
          </p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">ネットオフ・にこスマ買取の価格の示し方</h2>
          <div className="mt-4 space-y-4">
            {cards1.map((c, i) => (
              <div key={i} className="border border-chalk-line bg-chalk-card p-5">
                <h3 className="flex items-baseline gap-3 font-display text-base text-steel-900">
                  {c.href ? <Link href={c.href} className="hover:text-vermilion">{c.t}</Link> : c.t}
                </h3>
                <p className="mt-2 text-[13px] leading-loose text-steel-700">{c.d}</p>
              </div>
            ))}
          </div>
          <p className="mt-3 text-xs leading-loose text-steel-500">
            出典：<a href={SRC.net.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.net.label}</a>／<a href={SRC.nico.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.nico.label}</a>（{CHECKED}確認）
          </p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">NTTドコモの公式ページで確認できるSH-54Dの仕様とサポート</h2>
          <div className="mt-4 overflow-x-auto border border-chalk-line">
            <table className="spec-table">
              <tbody>
                {rows2.map((r) => (
                  <tr key={r.join("|")}>
                    <th className="w-48 md:w-64">{r[0]}</th><td>{r[1]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs leading-loose text-steel-500">
            出典：<a href={SRC.dcm.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.dcm.label}</a>／<a href={SRC.spec.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.spec.label}</a>／<a href={SRC.upd.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.upd.label}</a>（{CHECKED}確認）
          </p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">AQUOS sense8を売る前の手順</h2>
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
            出典：<a href={SRC.geo.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.geo.label}</a>／<a href={SRC.spec.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.spec.label}</a>／<a href={SRC.crit.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.crit.label}</a>（{CHECKED}確認）
          </p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-6">AQUOS sense8の買取についてよくある質問</h2>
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
