import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "Xperia 1 Vの買取｜SO-51D・SOG10・A301SO・XQ-DQ44の価格の行と修理受付【2026年12月4日確認】";
const DESC =
  "Xperia 1 Vは、ゲオの価格一覧10件で、キャリア版256GBとSIMフリー版512GBの2通りの金額に分かれていました。4つの型番、ドコモ版SO-51Dの修理受付とOS更新、ネットオフ・にこスマ買取の条件を整理しています（2026年12月4日確認）。";
const PATH = "/android/xperia-1-v/";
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
    "label": "ゲオ「Xperia」の買取価格の検索結果",
    "url": "https://buymobile.geo-online.co.jp/mitsumori/?search1=Xperia"
  },
  "net": {
    "label": "ネットオフ「Xperia 1 V 買取」",
    "url": "https://www.netoff.co.jp/mobilebuy/smartphone/xperia/xperia1/xperia1v.html"
  },
  "nico": {
    "label": "にこスマ買取「Xperiaの買取価格」",
    "url": "https://www.nicosuma.com/sell/smartphone/xperia"
  },
  "n1": {
    "label": "にこスマ買取「Xperia 1 Vの買取価格一覧」",
    "url": "https://www.nicosuma.com/sell/smartphone/xperia/xperia-1-v"
  },
  "crit": {
    "label": "ネットオフ「買取基準と減額目安」",
    "url": "https://www.netoff.co.jp/mobilebuy/criteria/"
  },
  "dcm": {
    "label": "NTTドコモ「Xperia 1 V SO-51D サポート情報」",
    "url": "https://www.docomo.ne.jp/support/product/so51d/"
  },
  "spec": {
    "label": "NTTドコモ「Xperia 1 V SO-51D サービス・機能とスペック」",
    "url": "https://www.docomo.ne.jp/support/product/so51d/spec.html"
  },
  "upd": {
    "label": "NTTドコモ「Xperia 1 V SO-51D 製品アップデート情報」",
    "url": "https://www.docomo.ne.jp/support/product_update/so51d/"
  }
};

const rows0: string[][] = [
  [
    "docomo",
    "SO-51D・256GB",
    "2件（ブラック・プラチナシルバー）"
  ],
  [
    "au",
    "SOG10・256GB",
    "2件（ブラック・プラチナシルバー）"
  ],
  [
    "SoftBank",
    "A301SO・256GB",
    "2件（ブラック・プラチナシルバー）"
  ],
  [
    "SIMフリー",
    "XQ-DQ44・512GB",
    "3件（ブラック・プラチナシルバー・カーキグリーン）"
  ],
  [
    "SIMフリー 原神モデル",
    "XQ-DQ44GI2・512GB",
    "1件"
  ]
];
const cards1: { t: string; d: string; href?: string }[] = [
  {
    "t": "ネットオフ スマホ買取",
    "d": "docomo・au・SoftBankの256GBと、SIMフリーの512GBから選ぶ形式です。キャリア版3つの平均買取価格は同じで、SIMフリーの512GBがそれより高い金額でした。「カラーによる買取価格の違いはございません」「最低保証対象」と表示されています。",
    "href": "/kaitori/netoff/"
  },
  {
    "t": "にこスマ買取",
    "d": "「Xperia 1 V」は256GB、「Xperia 1 V (RAM 16GB)」は512GBとして、2つの機種に分けて掲載されています。256GBのページでは、B（本体割れ品）はA（良品）の30%、C（機能不良品）はAの10%でした（当サイトで計算）。「キャリア（NTTドコモ、au、ソフトバンクなど）による金額の変更はありません」と明記され、付属品の有無でも金額は変わらないため本体のみで送るよう案内されています。",
    "href": "/kaitori/nicosuma-kaitori/"
  }
];
const rows2: string[][] = [
  [
    "発売日",
    "2023年6月16日"
  ],
  [
    "修理受付",
    "2028年9月末で終了予定"
  ],
  [
    "OSバージョンアップ",
    "Android 14（2024年1月23日）とAndroid 15（2025年2月12日）の2回が掲載。Android 16対応の掲載はありませんでした"
  ],
  [
    "最新のアップデート",
    "2026年7月6日提供開始の品質改善（セキュリティパッチレベル2026年6月）"
  ],
  [
    "メモリ",
    "RAM 12GB／ROM 256GB"
  ],
  [
    "外部メモリ",
    "microSDXC 最大1TB"
  ],
  [
    "SIM",
    "nanoSIM／eSIM（nanoSIM 1枚＋eSIM 1回線）"
  ],
  [
    "画面・重量",
    "約6.5インチ・約187g"
  ],
  [
    "電池",
    "5000mAh・取り外しできない。交換は故障取扱拠点で本体を預かる"
  ],
  [
    "FeliCa",
    "対応"
  ]
];
const cards3: { t: string; d: string; href?: string }[] = [
  {
    "t": "型番と容量を確かめる",
    "d": "端末情報でSO-51D・SOG10・A301SO・XQ-DQ44のどれかを確認します。にこスマ買取に512GBを申し込む場合は「Xperia 1 V (RAM 16GB)」を選びます。"
  },
  {
    "t": "SIMカード・microSDカードを抜き、eSIMの回線を移す",
    "d": "SO-51DはmicroSDカードとeSIMに対応しています。撮影データをmicroSDに保存している場合は、カードを抜き忘れないようにします。SIMトレイは取り付けたまま送ります。ネットオフは、SIMカードトレイなど本体の基本動作に必要な付属品の欠品を、60〜80%の減額の対象としています。"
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
    "q": "当サイトにXperia 1 Vの買取価格は掲載されていますか？",
    "a": "買取店の価格は掲載しておりません。状態で分かれ、日々更新されるためです。本ページでは、型番と容量による行の分かれ方と、各社の公式の条件を整理しています。"
  },
  {
    "q": "SIMフリー版とキャリア版で金額は違いますか？",
    "a": "ゲオとネットオフではSIMフリー版が512GB、キャリア版が256GBで、SIMフリー版が高い金額でした。同じ容量どうしの差ではなく、容量の違いを含む差です（2026年12月4日確認）。"
  },
  {
    "q": "原神モデルは高く売れますか？",
    "a": "ゲオの一覧では、原神モデル（XQ-DQ44GI2）は通常のSIMフリー版と同じ金額でした（2026年12月4日確認）。"
  },
  {
    "q": "SO-51DはAndroid 16に対応していますか？",
    "a": "NTTドコモの製品アップデート情報に掲載されているOSバージョンアップは、Android 14とAndroid 15の2回でした（2026年12月4日確認）。"
  }
];

const related = [
  { href: "/android/xperia-1/", label: "Xperia 1（初代）の買取", desc: "ドコモ版SO-03Lの仕様と修理受付の終了" },
  { href: "/android/xperia-1-vi/", label: "Xperia 1 VIの買取", desc: "メモリと容量で3段に分かれるXQ-EC44の価格の行" },
  {
    "href": "/android/xperia/",
    "label": "Xperiaの買取",
    "desc": "シリーズ別の価格一覧397件とドコモ版の修理受付"
  },
  {
    "href": "/android/xperia-5-iv/",
    "label": "Xperia 5 IVの買取",
    "desc": "同じ型番でも容量で分かれる価格の行"
  },
  {
    "href": "/android/xperia-10-iv/",
    "label": "Xperia 10 IVの買取",
    "desc": "XQ-CC44とキャリア版で分かれる価格の行"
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

export default function Xperia1VPage() {
  return (
    <>
      <JsonLd data={articleLd} />
      <JsonLd data={faqPageLd(faqs)} />
      <Breadcrumbs
        items={[
          { name: "ホーム", path: "/" },
          { name: "Androidスマホの買取", path: "/android/" },
          { name: "Xperia 1 Vの買取", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">XPERIA 1 V</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          Xperia 1 Vの買取｜型番と容量で分かれる価格の行
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          Xperia 1 Vは、ドコモ・au・ソフトバンクの256GBと、SIMフリーの512GBがある機種です。本ページでは、NTTドコモ、ゲオ、ネットオフ、にこスマ買取の公式ページを{CHECKED}に開いて確認した内容と、ゲオの検索結果のうちXperia 1 Vの10件を当サイトで集計した結果を整理しています。Xperia 1 Vの買取店の金額は当サイトでは掲載しておりません。
        </p>

        <section className="mt-10 border-2 border-vermilion bg-chalk-warm p-6">
          <h2 className="font-display text-lg text-steel-900">ゲオの10件は、256GBと512GBの2通りの金額でした</h2>
          <p className="mt-3 max-w-3xl text-sm leading-loose text-steel-800">
            ゲオで「Xperia」を検索した結果（397件）から、Xperia 1 Vの10件を当サイトで集計したものです。
          </p>
          <div className="mt-4 overflow-x-auto border border-chalk-line">
            <table className="spec-table">
              <thead>
                <tr><th>区分</th><th>型番・容量</th><th>件数</th></tr>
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
            キャリア版の6件はすべて同じ金額で、SIMフリー版の4件も原神モデルを含めて同じ金額でした。キャリア版は、SIMフリー版の75%です。中古の上限は未使用の約90.9%、中古の下限は上限の80%でした。「Xperia 1 V」で検索すると、Xperia 1 VI・1 VIIなども表示され187件になるため、型番で行を選ぶ必要があります。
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
            出典：<a href={SRC.net.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.net.label}</a>／<a href={SRC.nico.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.nico.label}</a>／<a href={SRC.n1.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.n1.label}</a>（{CHECKED}確認）
          </p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">NTTドコモの公式ページで確認できるSO-51Dの仕様とサポート</h2>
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
          <h2 className="section-title mb-2">Xperia 1 Vを売る前の手順</h2>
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
            出典：<a href={SRC.geo.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.geo.label}</a>／<a href={SRC.nico.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.nico.label}</a>／<a href={SRC.spec.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.spec.label}</a>／<a href={SRC.crit.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.crit.label}</a>（{CHECKED}確認）
          </p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-6">Xperia 1 Vの買取についてよくある質問</h2>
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
