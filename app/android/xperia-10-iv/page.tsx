import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "Xperia 10 IVの買取｜XQ-CC44・SO-52C・SOG07・A202SOの価格一覧19件と修理受付【2026年12月4日確認】";
const DESC =
  "Xperia 10 IVは、ゲオの価格一覧19件でXQ-CC44（SIMフリー・楽天モバイル）がキャリア版より高い行でした。ネットオフとにこスマ買取は販路で金額が分かれません。修理受付の終了予定、SIMの仕様、売る前の手順を整理しています（2026年12月4日確認）。";
const PATH = "/android/xperia-10-iv/";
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
    "label": "ゲオ「Xperia 10 IV」の買取価格の検索結果",
    "url": "https://buymobile.geo-online.co.jp/mitsumori/?search1=Xperia+10+IV"
  },
  "net": {
    "label": "ネットオフ「Xperia 10 IV 買取」",
    "url": "https://www.netoff.co.jp/mobilebuy/smartphone/xperia/xperia10/xperia10iv.html"
  },
  "nico": {
    "label": "にこスマ買取「Xperia 10 Ⅳの買取価格一覧」",
    "url": "https://www.nicosuma.com/sell/smartphone/xperia/xperia-10-iv"
  },
  "crit": {
    "label": "ネットオフ「買取基準と減額目安」",
    "url": "https://www.netoff.co.jp/mobilebuy/criteria/"
  },
  "dcm": {
    "label": "NTTドコモ「Xperia 10 IV SO-52C サポート情報」",
    "url": "https://www.docomo.ne.jp/support/product/so52c/"
  },
  "spec": {
    "label": "NTTドコモ「Xperia 10 IV SO-52C サービス・機能とスペック」",
    "url": "https://www.docomo.ne.jp/support/product/so52c/spec.html"
  },
  "upd": {
    "label": "NTTドコモ「Xperia 10 IV SO-52C 製品アップデート情報」",
    "url": "https://www.docomo.ne.jp/support/product_update/so52c/"
  }
};

const rows0: string[][] = [
  [
    "SIMフリー",
    "XQ-CC44",
    "4件（ブラック・ホワイトの通常版とmineo版）",
    "楽天モバイルと同じ"
  ],
  [
    "楽天モバイル",
    "XQ-CC44",
    "4件（ブラック・ホワイト・ミント・ラベンダー）",
    "SIMフリーと同じ"
  ],
  [
    "docomo",
    "SO-52C",
    "4件（ブラック・ホワイト・ミント・ラベンダー）",
    "XQ-CC44より低い"
  ],
  [
    "au",
    "SOG07",
    "4件（ブラック・ホワイト・ミント・ラベンダー）",
    "docomoと同じ"
  ],
  [
    "SoftBank",
    "A202SO",
    "3件（ブラック・ホワイト・ミント）",
    "docomoと同じ"
  ]
];
const cards1: { t: string; d: string; href?: string }[] = [
  {
    "t": "ネットオフ スマホ買取",
    "d": "docomo・au・SoftBank・SIMフリーの128GBから選ぶ形式で、掲載されている平均買取価格は4つとも同じでした。「カラーによる買取価格の違いはございません」「最低保証対象」と表示されています。楽天モバイルを選ぶ項目はありません。",
    "href": "/kaitori/netoff/"
  },
  {
    "t": "にこスマ買取",
    "d": "A（良品）・B（本体割れ品）・C（機能不良品）の3グレードで金額が表示され、「キャリア（NTTドコモ、au、ソフトバンクなど）による金額の変更はありません」と明記されています。付属品の有無でも金額は変わらず、本体のみで送るよう案内されています。Xperia 10 IVは128GBの1行で、Bグレードの金額はAグレードの30%、Cグレードは10%でした（当サイトで計算）。",
    "href": "/kaitori/nicosuma-kaitori/"
  }
];
const rows2: string[][] = [
  [
    "発売日",
    "2022年7月8日（生産終了）"
  ],
  [
    "修理受付",
    "2028年1月末で終了予定"
  ],
  [
    "OS",
    "スペック表の記載はAndroid 14。Android 14へのOSバージョンアップは2024年3月21日に提供開始"
  ],
  [
    "最新のアップデート",
    "2025年7月30日提供開始の品質改善（セキュリティパッチレベル2025年7月）。提供期間は修理受付終了まで"
  ],
  [
    "画面・重量",
    "約6.0インチ・約161g"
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
    "nanoSIM（eSIMの記載なし）"
  ],
  [
    "電池",
    "5000mAh・着脱不可"
  ],
  [
    "FeliCa",
    "対応"
  ]
];
const cards3: { t: string; d: string; href?: string }[] = [
  {
    "t": "型番を確かめる",
    "d": "XQ-CC44・SO-52C・SOG07・A202SOのどれかを端末情報で確認します。ゲオでは型番で金額の行が分かれます。"
  },
  {
    "t": "SIMカードとmicroSDカードを取り出す",
    "d": "SO-52CはmicroSDに対応しています。写真や動画をカードに保存している場合があります。ネットオフは、SIMカードトレイの欠品を、減額率60〜80%の状態の例に挙げています。"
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
    "q": "当サイトにXperia 10 IVの買取価格は掲載されていますか？",
    "a": "本ページには買取店の価格を掲載しておりません。状態で分かれ、日々更新されるためです。Xperia 10 IV（国内版）の新品の買取価格は、「大黒屋の買取価格表」に掲載しています。本ページでは、価格の行の分かれ方と、各社の公式の条件を整理しています。"
  },
  {
    "q": "SIMフリー版とキャリア版で金額は違いますか？",
    "a": "ゲオの19件では、XQ-CC44（SIMフリー・楽天モバイル）がdocomo・au・SoftBankの各版より高い行でした。ネットオフの平均買取価格は4つの区分とも同じで、にこスマ買取はキャリアによる金額の変更はないとしています（2026年12月4日確認）。"
  },
  {
    "q": "SO-52Cの修理はいつまで受け付けていますか？",
    "a": "NTTドコモは、SO-52Cの修理受付を2028年1月末で終了予定としています（2026年12月4日確認）。"
  },
  {
    "q": "画面が割れたXperia 10 IVも売れますか？",
    "a": "にこスマ買取では、ネットワーク利用制限が「×」でなければ、本体割れはBグレード、機能不良はCグレードとして金額が表示されています。"
  }
];

const related = [
  { href: "/android/xperia-10-ii/", label: "Xperia 10 IIの買取", desc: "ドコモ版SO-41Aの仕様と修理受付の終了" },
  { href: "/android/xperia-10-v/", label: "Xperia 10 Vの買取", desc: "4つの型番20件が同額の価格の行と前後の世代との差" },
  { href: "/android/xperia-10-vi/", label: "Xperia 10 VIの買取", desc: "同じXQ-ES44でも分かれる価格の行" },
  { "href": "/android/xperia/", "label": "Xperiaの買取", "desc": "シリーズ別の価格一覧397件とドコモ版の修理受付" },
  {
    "href": "/android/xperia-5-iv/",
    "label": "Xperia 5 IVの買取",
    "desc": "同じ型番XQ-CQ44でも容量で分かれる価格の行"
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

export default function Xperia10IvPage() {
  return (
    <>
      <JsonLd data={articleLd} />
      <JsonLd data={faqPageLd(faqs)} />
      <Breadcrumbs
        items={[
          { name: "ホーム", path: "/" },
          { name: "Androidスマホの買取", path: "/android/" },
          { name: "Xperia 10 IVの買取", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">XPERIA 10 IV</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          Xperia 10 IVの買取｜型番で分かれる価格の行と、売る前に確かめる項目
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          Xperia 10 IVは、SIMフリー・楽天モバイル（XQ-CC44）、ドコモ（SO-52C）、au（SOG07）、ソフトバンク（A202SO）の型番がある機種です。本ページでは、NTTドコモの公式ページ、ゲオ・ネットオフ・にこスマ買取の公式ページを{CHECKED}に開いて確認した内容と、ゲオの検索結果19件を当サイトで集計した結果を整理しています。買取店の金額は本ページには掲載しておりません。
          Xperia 10 IV（国内版）の新品の買取価格は、
          <Link href="/kaitori/daikoku-mobile/" className="text-vermilion underline underline-offset-4">大黒屋の買取価格表</Link>
          に掲載しています。
        </p>

        <section className="mt-10 border-2 border-vermilion bg-chalk-warm p-6">
          <h2 className="font-display text-lg text-steel-900">ゲオの19件では、XQ-CC44の8件がキャリア版の11件より高い行でした</h2>
          <p className="mt-3 max-w-3xl text-sm leading-loose text-steel-800">
            ゲオで「Xperia 10 IV」を検索した結果（19件）を当サイトで集計したものです。容量はすべて128GBです。
          </p>
          <div className="mt-4 overflow-x-auto border border-chalk-line">
            <table className="spec-table">
              <thead>
                <tr><th>区分</th><th>型番</th><th>件数</th><th>金額の関係</th></tr>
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
            キャリア版の中古の上限は、XQ-CC44の約78%でした。同じ型番の中で色による違いはなく、中古の下限は19件すべてで上限の80%です。mineo版も通常版と同じ金額でした。
          </p>
          <p className="mt-3 text-xs leading-loose text-steel-500">
            出典：<a href={SRC.geo.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.geo.label}</a>（{CHECKED}確認）
          </p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">ネットオフとにこスマ買取は、販路で金額が分かれていません</h2>
          <p className="mt-3 max-w-3xl text-sm leading-loose text-steel-800">
            ゲオではXQ-CC44とキャリア版で行が分かれるため、XQ-CC44を売る場合とキャリア版を売る場合では、比較する会社の条件が変わります。
          </p>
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
          <h2 className="section-title mb-2">NTTドコモの公式ページで確認できるSO-52Cの仕様とサポート</h2>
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
          <h2 className="section-title mb-2">Xperia 10 IVを売る前の手順</h2>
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
            出典：<a href={SRC.spec.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.spec.label}</a>／<a href={SRC.geo.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.geo.label}</a>／<a href={SRC.crit.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.crit.label}</a>（{CHECKED}確認）
          </p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-6">Xperia 10 IVの買取についてよくある質問</h2>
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
