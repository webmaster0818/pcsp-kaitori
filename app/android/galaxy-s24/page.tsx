import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "Galaxy S24の買取｜SC-51E・SCG25・SM-S921Qの価格一覧10件と、修理受付の終了予定【2026年12月3日確認】";
const DESC =
  "Galaxy S24は、ゲオの価格一覧10件でSIMフリー版SM-S921Qだけがキャリア版より高い行でした。S24 Ultra・S24 FEとの型番の違い、ドコモの修理受付とアップデートの期間、ネットオフ・にこスマ買取の条件を整理しています（2026年12月3日確認）。";
const PATH = "/android/galaxy-s24/";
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
    "label": "ゲオ「Galaxy S24」の買取価格の検索結果",
    "url": "https://buymobile.geo-online.co.jp/mitsumori/?search1=Galaxy+S24"
  },
  "net": {
    "label": "ネットオフ「Galaxy S24 買取」",
    "url": "https://www.netoff.co.jp/mobilebuy/smartphone/galaxy/galaxys/galaxys24.html"
  },
  "nico": {
    "label": "にこスマ買取「Galaxy S24の買取価格一覧」",
    "url": "https://www.nicosuma.com/sell/smartphone/galaxy/galaxy-s24"
  },
  "crit": {
    "label": "ネットオフ「買取基準と減額目安」",
    "url": "https://www.netoff.co.jp/mobilebuy/criteria/"
  },
  "dcm": {
    "label": "NTTドコモ「Galaxy S24 SC-51E サポート情報」",
    "url": "https://www.docomo.ne.jp/support/product/sc51e/"
  },
  "spec": {
    "label": "NTTドコモ「Galaxy S24 SC-51E サービス・機能とスペック」",
    "url": "https://www.docomo.ne.jp/support/product/sc51e/spec.html"
  },
  "dcmu": {
    "label": "NTTドコモ「Galaxy S24 Ultra SC-52E サポート情報」",
    "url": "https://www.docomo.ne.jp/support/product/sc52e/"
  }
};

const rows0: string[][] = [
  [
    "docomo（SC-51E）",
    "256GB",
    "3件",
    "auの256GBと同じ"
  ],
  [
    "au/UQ mobile（SCG25）",
    "256GB",
    "2件",
    "ドコモの256GBと同じ"
  ],
  [
    "au/UQ mobile（SCG25）",
    "512GB",
    "1件",
    "SIMフリーの512GBより低い"
  ],
  [
    "その他（SM-S921Q・SIMフリー）",
    "256GB",
    "3件",
    "ドコモ・auの256GBより高い"
  ],
  [
    "その他（SM-S921Q・SIMフリー）",
    "512GB",
    "1件",
    "auの512GBより高い"
  ]
];
const rows1: string[][] = [
  [
    "Galaxy S24",
    "SC-51E",
    "SCG25",
    "SM-S921Q"
  ],
  [
    "Galaxy S24 Ultra",
    "SC-52E",
    "SCG26",
    "SM-S928Q"
  ],
  [
    "Galaxy S24 FE",
    "掲載なし",
    "SCG30",
    "SM-S721"
  ]
];
const rows2: string[][] = [
  [
    "SC-51Eの発売日",
    "2024年4月11日（生産終了）"
  ],
  [
    "SC-51Eの修理受付",
    "2029年1月末で終了予定（S24 Ultra SC-52Eは2028年12月末）"
  ],
  [
    "ソフトウェアアップデート",
    "SC-51Eは販売開始から7年の対応。一部の部品交換等による修理は、7年より早く終わる場合がある"
  ],
  [
    "画面・重量",
    "約6.2インチ・約167g"
  ],
  [
    "メモリ",
    "RAM 8GB／ROM 256GB"
  ],
  [
    "外部メモリ",
    "対応の記載なし（「-」の表示）"
  ],
  [
    "SIM",
    "nanoSIM／eSIM（nanoSIM 1枚＋eSIM 1回線、またはeSIM 2回線）"
  ],
  [
    "電池",
    "4000mAh・着脱不可"
  ]
];
const cards3: { t: string; d: string; href?: string }[] = [
  {
    "t": "ネットオフ スマホ買取",
    "d": "選択肢はdocomo 256GB、au 256GB、au 512GBの3つで、SIMフリー版を選ぶ項目はありませんでした。「カラーによる買取価格の違いはございません」「最低保証対象」と表示されています。SM-S921Qを売る場合は、申し込みの前に対象かどうかをご確認ください。",
    "href": "/kaitori/netoff/"
  },
  {
    "t": "にこスマ買取",
    "d": "A（良品）・B（本体割れ品）・C（機能不良品）の3グレードで金額が表示され、「キャリア（NTTドコモ、au、ソフトバンクなど）による金額の変更はありません」と明記されています。付属品の有無でも金額は変わらず、本体のみで送るよう案内されています。Galaxy S24は256GBと512GBの2つの行で、Bグレードの金額はAグレードの30%、Cグレードは10%でした（当サイトで計算）。",
    "href": "/kaitori/nicosuma-kaitori/"
  }
];
const cards4: { t: string; d: string; href?: string }[] = [
  {
    "t": "型番と容量を確かめる",
    "d": "SC-51E・SCG25・SM-S921Qのどれかを端末情報で確認します。ゲオでは型番と容量の両方で金額が分かれています。"
  },
  {
    "t": "SIMカードを抜き、eSIMの回線を移す",
    "d": "SC-51EはeSIMを2回線まで使える仕様です。eSIMを使っている場合は、初期化の前に回線を移します。"
  },
  {
    "t": "おサイフケータイの残高・サービスを移す",
    "d": "ネットオフは、おサイフケータイのメモリが残っている端末を買取の対象外としています。交通系ICや電子マネーの機種変更手続きを、初期化の前に済ませます。",
    "href": "/guide/osaifu-keitai/"
  },
  {
    "t": "アカウントを削除してから初期化する",
    "d": "ネットオフは、初期化されていない端末と、各種アカウントやパスワードのロックが設定された端末を買取の対象外としています。Googleアカウントのほか、Samsungアカウントを使っている場合はサインアウトしてから初期化します。",
    "href": "/guide/google-account-android/"
  }
];

const faqs = [
  {
    "q": "当サイトにGalaxy S24の買取価格は掲載されていますか？",
    "a": "本ページには買取店の価格を掲載しておりません。状態で分かれ、日々更新されるためです。Galaxy S24の新品の買取価格は、「大黒屋の買取価格表」に掲載しています。本ページでは、価格の行の分かれ方と、各社の公式の条件を整理しています。"
  },
  {
    "q": "SIMフリー版とドコモ版で金額は違いますか？",
    "a": "ゲオの10件では、SIMフリー版のSM-S921Qが、同じ容量のドコモ版・au版より高い行でした。にこスマ買取は、キャリアによる金額の変更はないとしています（2026年12月3日確認）。"
  },
  {
    "q": "microSDカードは使えますか？",
    "a": "NTTドコモのSC-51Eのスペック表では、外部メモリの最大対応容量は「-」の表示で、対応の記載がありません。"
  },
  {
    "q": "画面が割れたGalaxy S24も売れますか？",
    "a": "にこスマ買取では、ネットワーク利用制限が「×」でなければ、本体割れはBグレード、機能不良はCグレードとして金額が表示されています。"
  }
];

const related = [
  { href: "/android/galaxy-s24-ultra/", label: "Galaxy S24 Ultraの買取", desc: "ドコモ版SC-52EのOS更新と修理受付の終了予定" },
  { href: "/android/galaxy-s25/", label: "Galaxy S25の買取", desc: "4つの型番で3段階に分かれる価格の行" },
  { "href": "/android/galaxy-z-fold6/", "label": "Galaxy Z Fold6の買取", "desc": "容量・型番の価格の行と「画面割れ」の行" },
  {
    "href": "/android/galaxy-s23-ultra/",
    "label": "Galaxy S23 Ultraの買取",
    "desc": "容量で分かれる価格の行"
  },
  {
    "href": "/android/galaxy-s22/",
    "label": "Galaxy S22の買取",
    "desc": "SC-51C・SCG13とS22 Ultraの見分け方"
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

export default function GalaxyS24Page() {
  return (
    <>
      <JsonLd data={articleLd} />
      <JsonLd data={faqPageLd(faqs)} />
      <Breadcrumbs
        items={[
          { name: "ホーム", path: "/" },
          { name: "Androidスマホの買取", path: "/android/" },
          { name: "Galaxy S24の買取", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">GALAXY S24</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          Galaxy S24の買取｜型番と容量で分かれる価格の行と、売る前に確かめる項目
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          Galaxy S24は、ドコモ（SC-51E）・au（SCG25）・SIMフリー（SM-S921Q）の型番がある機種です。本ページでは、NTTドコモの公式ページ、ゲオ・ネットオフ・にこスマ買取の公式ページを{CHECKED}に開いて確認した内容と、ゲオの検索結果を当サイトで集計した結果を整理しています。買取店の金額は本ページには掲載しておりません。
          Galaxy S24の新品の買取価格は、
          <Link href="/kaitori/daikoku-mobile/" className="text-vermilion underline underline-offset-4">大黒屋の買取価格表</Link>
          に掲載しています。
        </p>

        <section className="mt-10 border-2 border-vermilion bg-chalk-warm p-6">
          <h2 className="font-display text-lg text-steel-900">ゲオの10件では、SIMフリー版がキャリア版より高い行でした</h2>
          <p className="mt-3 max-w-3xl text-sm leading-loose text-steel-800">
            ゲオの「Galaxy S24」の検索結果30件のうち、Galaxy S24の10件を当サイトで集計したものです。残りの20件は、S24 Ultra（13件）とS24 FE（7件）です。
          </p>
          <div className="mt-4 overflow-x-auto border border-chalk-line">
            <table className="spec-table">
              <thead>
                <tr><th>区分（型番）</th><th>容量</th><th>件数</th><th>同じ容量での金額の関係</th></tr>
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
            同じ型番・容量の中で色による違いはなく、中古の下限は10件すべてで上限の80%でした。
          </p>
          <p className="mt-3 text-xs leading-loose text-steel-500">
            出典：<a href={SRC.geo.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.geo.label}</a>（{CHECKED}確認）
          </p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">S24・S24 Ultra・S24 FEの型番の違い</h2>
          <p className="mt-3 max-w-3xl text-sm leading-loose text-steel-800">
            ゲオの検索結果30件に記載されている型番です。名称が似ているため、型番で申し込む機種を確認します。
          </p>
          <div className="mt-4 overflow-x-auto border border-chalk-line">
            <table className="spec-table">
              <thead>
                <tr><th>機種</th><th>docomo</th><th>au/UQ mobile</th><th>SIMフリー</th></tr>
              </thead>
              <tbody>
                {rows1.map((r) => (
                  <tr key={r.join("|")}>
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
          <h2 className="section-title mb-2">NTTドコモの公式ページで確認できる仕様とサポート</h2>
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
            出典：<a href={SRC.dcm.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.dcm.label}</a>／<a href={SRC.spec.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.spec.label}</a>／<a href={SRC.dcmu.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.dcmu.label}</a>（{CHECKED}確認）
          </p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">ネットオフ・にこスマ買取の価格の示し方</h2>
          <div className="mt-4 space-y-4">
            {cards3.map((c, i) => (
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
          <h2 className="section-title mb-2">Galaxy S24を売る前の手順</h2>
          <div className="mt-4 space-y-4">
            {cards4.map((c, i) => (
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
          <h2 className="section-title mb-6">Galaxy S24の買取についてよくある質問</h2>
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
