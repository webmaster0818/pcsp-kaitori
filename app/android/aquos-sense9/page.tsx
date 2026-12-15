import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "AQUOS sense9の買取｜SH-M29・SH-53E・SHG14・A405SHの価格一覧41件と修理受付【2026年12月3日確認】";
const DESC =
  "AQUOS sense9は、ゲオの価格一覧41件で128GBの金額がすべての販路で同じでした。256GBがあるのはSIMフリーのSH-M29だけです。4つの型番、ドコモの修理受付、microSDの仕様、買取各社の条件を整理しています（2026年12月3日確認）。";
const PATH = "/android/aquos-sense9/";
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
    "label": "ゲオ「AQUOS sense9」の買取価格の検索結果",
    "url": "https://buymobile.geo-online.co.jp/mitsumori/?search1=AQUOS+sense9"
  },
  "net": {
    "label": "ネットオフ「AQUOS sense9 買取」",
    "url": "https://www.netoff.co.jp/mobilebuy/smartphone/aquos/aquossense9/"
  },
  "nico": {
    "label": "にこスマ買取「AQUOS sense9の買取価格一覧」",
    "url": "https://www.nicosuma.com/sell/smartphone/aquos/aquos-sense9"
  },
  "crit": {
    "label": "ネットオフ「買取基準と減額目安」",
    "url": "https://www.netoff.co.jp/mobilebuy/criteria/"
  },
  "sh": {
    "label": "シャープ ニュースリリース「SIMフリースマートフォン『AQUOS sense9』を発売」",
    "url": "https://corporate.jp.sharp/news/241029-a.html"
  },
  "shp": {
    "label": "シャープ「AQUOS sense9 SH-53E サポート情報」",
    "url": "https://k-tai.sharp.co.jp/support/d/sh53e/"
  },
  "dcm": {
    "label": "NTTドコモ「AQUOS sense9 SH-53E サポート情報」",
    "url": "https://www.docomo.ne.jp/support/product/sh53e/"
  },
  "dcp": {
    "label": "NTTドコモ「AQUOS sense9 SH-53E」",
    "url": "https://www.docomo.ne.jp/product/sh53e/"
  },
  "rak": {
    "label": "楽天モバイル「AQUOS sense9 スペック詳細」",
    "url": "https://network.mobile.rakuten.co.jp/product/smartphone/aquos-sense9/spec/"
  }
};

const rows0: string[][] = [
  [
    "その他（SH-M29・SIMフリー）",
    "256GB",
    "10件（5色 × 通常版／mineo版）"
  ],
  [
    "その他（SH-M29・SIMフリー）",
    "128GB",
    "8件（4色 × 通常版／mineo版）"
  ],
  [
    "楽天モバイル（SH-M29）",
    "128GB",
    "3件"
  ],
  [
    "docomo（SH-53E）",
    "128GB",
    "5件"
  ],
  [
    "au/UQ mobile（SHG14）",
    "128GB",
    "8件（au 5件・UQモバイル 3件）"
  ],
  [
    "SoftBank/Y! mobile（A405SH）",
    "128GB",
    "3件"
  ],
  [
    "その他（SHG14・JCOM版）",
    "128GB",
    "4件"
  ]
];
const rows1: string[][] = [
  [
    "SH-M29のモデル",
    "RAM 6GB／ROM 128GBと、RAM 8GB／ROM 256GBの2種類。2024年11月21日以降に順次発売"
  ],
  [
    "グレージュ",
    "SH-M29では、256GBモデルのみの色"
  ],
  [
    "SH-53Eの発売日",
    "2024年11月7日（ホワイト・ブラック・ブルー・グリーンは生産終了）"
  ],
  [
    "SH-53Eの修理受付",
    "2030年8月末で終了予定"
  ],
  [
    "OSアップデート",
    "SH-53EはAndroid 16対応のアップデートを公開済み。ドコモの製品ページには「最大3回のOSバージョンアップ」と記載"
  ],
  [
    "microSD",
    "対応（SH-M29。楽天モバイルの仕様ではmicroSDXC・最大1TB）"
  ],
  [
    "SIM",
    "nanoSIM／eSIM"
  ],
  [
    "おサイフケータイ",
    "対応"
  ]
];
const cards2: { t: string; d: string; href?: string }[] = [
  {
    "t": "ネットオフ スマホ買取",
    "d": "docomo・au・SoftBank・楽天モバイルの128GBと、キャリア表示のない128GB・256GBから選ぶ形式です。「カラーによる買取価格の違いはございません」「最低保証対象」と表示されています。「買取基準と減額目安」の減額率は発売から1年以内のAndroid端末の目安のため、実際の減額は査定で決まります。",
    "href": "/kaitori/netoff/"
  },
  {
    "t": "にこスマ買取",
    "d": "A（良品）・B（本体割れ品）・C（機能不良品）の3グレードで金額が表示され、「キャリア（NTTドコモ、au、ソフトバンクなど）による金額の変更はありません」と明記されています。付属品の有無でも金額は変わらず、本体のみで送るよう案内されています。AQUOS sense9は128GBと256GBの2つの行で、Bグレードの金額はAグレードの30%でした（当サイトで計算）。",
    "href": "/kaitori/nicosuma-kaitori/"
  }
];
const cards3: { t: string; d: string; href?: string }[] = [
  {
    "t": "型番と容量を確かめる",
    "d": "SH-M29は128GBと256GBの2種類があるため、容量の確認が必要です。ほかの型番は、ゲオの41件ではすべて128GBでした。"
  },
  {
    "t": "microSDカードとSIMカードを取り出す",
    "d": "写真や動画をmicroSDに保存している場合があります。eSIMを使っている場合は、初期化の前に回線を移します。"
  },
  {
    "t": "おサイフケータイの残高・サービスを移す",
    "d": "ネットオフは、おサイフケータイのメモリが残っている端末を買取の対象外としています。交通系ICや電子マネーの機種変更手続きを、初期化の前に済ませます。",
    "href": "/guide/osaifu-keitai/"
  },
  {
    "t": "Googleアカウントを削除してから初期化する",
    "d": "ネットオフは、初期化されていない端末と、アカウントやパスワードのロックが設定された端末を買取の対象外としています。",
    "href": "/guide/google-account-android/"
  }
];

const faqs = [
  {
    "q": "当サイトにAQUOS sense9の買取価格は掲載されていますか？",
    "a": "本ページには買取店の価格を掲載しておりません。状態で分かれ、日々更新されるためです。AQUOS sense9の新品の買取価格は、「大黒屋の買取価格表」に掲載しています。本ページでは、価格の行の分かれ方と、各社の公式の条件を整理しています。"
  },
  {
    "q": "SIMフリー版とキャリア版で金額は違いますか？",
    "a": "ゲオの41件では、128GBの31件が、SIMフリー・楽天モバイル・docomo・au/UQ mobile・SoftBank/Y! mobile・JCOM版のすべてで同じ金額でした（2026年12月3日確認）。"
  },
  {
    "q": "mineo版は別の扱いですか？",
    "a": "ゲオでは「mineo版」と書かれた別の行ですが、同じ容量の通常版と金額は同じでした（2026年12月3日確認）。"
  },
  {
    "q": "画面が割れたAQUOS sense9も売れますか？",
    "a": "にこスマ買取では、ネットワーク利用制限が「×」でなければ、本体割れはBグレード、機能不良はCグレードとして金額が表示されています。"
  }
];

const related = [
  {
    "href": "/android/aquos-sense8/",
    "label": "AQUOS sense8の買取",
    "desc": "3つの型番と修理受付・Android 16対応"
  },
  {
    "href": "/android/aquos-wish2/",
    "label": "AQUOS wish2の買取",
    "desc": "SH-51C・SHG08・A204SHの3型番"
  },
  {
    "href": "/android/pixel-9/",
    "label": "Pixel 9の買取",
    "desc": "シリーズ5機種の見分け方"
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

export default function AquosSense9Page() {
  return (
    <>
      <JsonLd data={articleLd} />
      <JsonLd data={faqPageLd(faqs)} />
      <Breadcrumbs
        items={[
          { name: "ホーム", path: "/" },
          { name: "Androidスマホの買取", path: "/android/" },
          { name: "AQUOS sense9の買取", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">AQUOS SENSE9</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          AQUOS sense9の買取｜4つの型番と容量の違い、売る前に確かめる項目
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          AQUOS sense9は、SIMフリー・楽天モバイル（SH-M29）、ドコモ（SH-53E）、au・UQモバイル（SHG14）、ソフトバンク系（A405SH）の型番がある機種です。本ページでは、シャープ・NTTドコモ・楽天モバイルの公式ページ、ゲオ・ネットオフ・にこスマ買取の公式ページを{CHECKED}に開いて確認した内容と、ゲオの検索結果41件を当サイトで集計した結果を整理しています。買取店の金額は本ページには掲載しておりません。
          AQUOS sense9の新品の買取価格は、
          <Link href="/kaitori/daikoku-mobile/" className="text-vermilion underline underline-offset-4">大黒屋の買取価格表</Link>
          に掲載しています。
        </p>

        <section className="mt-10 border-2 border-vermilion bg-chalk-warm p-6">
          <h2 className="font-display text-lg text-steel-900">ゲオの41件では、128GBの31件がすべて同じ金額でした</h2>
          <p className="mt-3 max-w-3xl text-sm leading-loose text-steel-800">
            ゲオで「AQUOS sense9」を検索した結果（41件）を当サイトで集計したものです。mineo版・JCOM版は別の行ですが、金額は通常の行と同じでした。
          </p>
          <div className="mt-4 overflow-x-auto border border-chalk-line">
            <table className="spec-table">
              <thead>
                <tr><th>区分（型番）</th><th>容量</th><th>件数</th></tr>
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
            256GBの10件も互いに同じ金額です。41件のすべてで、中古の上限は未使用の約90.9%、中古の下限は上限の80%でした。
          </p>
          <p className="mt-3 text-xs leading-loose text-steel-500">
            出典：<a href={SRC.geo.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.geo.label}</a>（{CHECKED}確認）
          </p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">シャープと通信事業者の公式ページで確認できる仕様とサポート</h2>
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
            出典：<a href={SRC.sh.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.sh.label}</a>／<a href={SRC.dcm.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.dcm.label}</a>／<a href={SRC.dcp.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.dcp.label}</a>／<a href={SRC.shp.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.shp.label}</a>／<a href={SRC.rak.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.rak.label}</a>（{CHECKED}確認）
          </p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">ネットオフ・にこスマ買取の価格の示し方</h2>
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
            出典：<a href={SRC.net.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.net.label}</a>／<a href={SRC.crit.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.crit.label}</a>／<a href={SRC.nico.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.nico.label}</a>（{CHECKED}確認）
          </p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">AQUOS sense9を売る前の手順</h2>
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
            出典：<a href={SRC.geo.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.geo.label}</a>／<a href={SRC.sh.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.sh.label}</a>／<a href={SRC.rak.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.rak.label}</a>／<a href={SRC.crit.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.crit.label}</a>（{CHECKED}確認）
          </p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-6">AQUOS sense9の買取についてよくある質問</h2>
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
