import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "Galaxy S23 Ultraの買取｜SC-52D・SCG20・SM-S918Qの容量別の価格の行とAndroid 17対応【2026年12月4日確認】";
const DESC =
  "Galaxy S23 Ultraは、ゲオの価格一覧9件で金額が容量だけで分かれ、ドコモ・au・SIMフリーの差はありませんでした。S23・S23 FEとの型番の違い、SC-52Dの修理受付とAndroid 17対応、各社の条件を整理しています（2026年12月4日確認）。";
const PATH = "/android/galaxy-s23-ultra/";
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
    "label": "ゲオ「Galaxy S23」の買取価格の検索結果",
    "url": "https://buymobile.geo-online.co.jp/mitsumori/?search1=Galaxy+S23"
  },
  "net": {
    "label": "ネットオフ「Galaxy S23 Ultra 買取」",
    "url": "https://www.netoff.co.jp/mobilebuy/smartphone/galaxy/galaxys/galaxys23ultra.html"
  },
  "nico": {
    "label": "にこスマ買取「Galaxy S23 Ultraの買取価格一覧」",
    "url": "https://www.nicosuma.com/sell/smartphone/galaxy/galaxy-s23-ultra"
  },
  "crit": {
    "label": "ネットオフ「買取基準と減額目安」",
    "url": "https://www.netoff.co.jp/mobilebuy/criteria/"
  },
  "dcm": {
    "label": "NTTドコモ「Galaxy S23 Ultra SC-52D サポート情報」",
    "url": "https://www.docomo.ne.jp/support/product/sc52d/"
  },
  "spec": {
    "label": "NTTドコモ「Galaxy S23 Ultra SC-52D サービス・機能とスペック」",
    "url": "https://www.docomo.ne.jp/support/product/sc52d/spec.html"
  },
  "upd": {
    "label": "NTTドコモ「Galaxy S23 Ultra SC-52D 製品アップデート情報」",
    "url": "https://www.docomo.ne.jp/support/product_update/sc52d/"
  }
};

const rows0: string[][] = [
  [
    "256GB",
    "SC-52D（2件）・SCG20（2件）",
    "4件とも同じ"
  ],
  [
    "512GB",
    "SC-52D（1件）・SCG20（1件）",
    "2件とも同じ。256GBより高い"
  ],
  [
    "1TB",
    "SCG20（1件）・SM-S918Q（2件）",
    "3件とも同じ。9件の中で最も高い"
  ]
];
const rows1: string[][] = [
  [
    "Galaxy S23 Ultra",
    "SC-52D",
    "SCG20",
    "SM-S918Q（SIMフリー）"
  ],
  [
    "Galaxy S23",
    "SC-51D",
    "SCG19",
    "SM-S911C（楽天モバイル）"
  ],
  [
    "Galaxy S23 FE",
    "掲載なし",
    "SCG24",
    "掲載なし"
  ]
];
const rows2: string[][] = [
  [
    "発売日",
    "2023年4月20日（生産終了）"
  ],
  [
    "修理受付",
    "2028年7月末で終了予定"
  ],
  [
    "OSバージョンアップ",
    "Android 17対応を2026年11月24日に提供開始"
  ],
  [
    "最新のアップデート",
    "2026年12月2日提供開始の品質改善（セキュリティパッチレベル2026年11月）。提供期間は修理受付終了まで"
  ],
  [
    "画面・重量",
    "約6.8インチ・約234g"
  ],
  [
    "メモリ",
    "RAM 12GB／ROM 256GB（グリーン・クリーム）、512GB（ファントムブラック）"
  ],
  [
    "外部メモリ",
    "microSDの対応の記載なし（「-」の表示）"
  ],
  [
    "SIM",
    "nanoSIM／eSIM（nanoSIM 1枚＋eSIM 1回線）"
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
    "t": "ネットオフ スマホ買取",
    "d": "選択肢はdocomo 256GB・512GBと、au 256GB・512GB・1TBの5つで、SIMフリー版を選ぶ項目はありませんでした。同じ容量ならdocomoとauの平均買取価格は同じです。「カラーによる買取価格の違いはございません」「最低保証対象」と表示されています。SM-S918Qを売る場合は、申し込みの前に対象かどうかをご確認ください。",
    "href": "/kaitori/netoff/"
  },
  {
    "t": "にこスマ買取",
    "d": "A（良品）・B（本体割れ品）・C（機能不良品）の3グレードで金額が表示され、「キャリア（NTTドコモ、au、ソフトバンクなど）による金額の変更はありません」と明記されています。付属品の有無でも金額は変わらず、本体のみで送るよう案内されています。Galaxy S23 Ultraは256GB・512GB・1TBの3つの行で、Bグレードの金額はAグレードの30%、Cグレードは10%でした（当サイトで計算）。",
    "href": "/kaitori/nicosuma-kaitori/"
  }
];
const cards4: { t: string; d: string; href?: string }[] = [
  {
    "t": "型番と容量を確かめる",
    "d": "ゲオ・にこスマ買取ともに容量で金額が分かれます。設定のストレージの表示で256GB・512GB・1TBのどれかを確認します。"
  },
  {
    "t": "SIMカードを抜き、eSIMの回線を移す",
    "d": "SC-52DはnanoSIMとeSIMに対応しています。eSIMを使っている場合は、初期化の前に回線を移します。"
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
    "q": "当サイトにGalaxy S23 Ultraの買取価格は掲載されていますか？",
    "a": "買取店の価格は掲載しておりません。状態で分かれ、日々更新されるためです。本ページでは、価格の行の分かれ方と、各社の公式の条件を整理しています。"
  },
  {
    "q": "ドコモ版とau版で金額は違いますか？",
    "a": "ゲオの9件では、同じ容量ならSC-52D・SCG20・SM-S918Qの金額は同じでした。ネットオフの平均買取価格も、同じ容量ならdocomoとauで同じです（2026年12月4日確認）。"
  },
  {
    "q": "SC-52DはAndroid 17に対応していますか？",
    "a": "NTTドコモの製品アップデート情報では、Android 17対応のOSバージョンアップが2026年11月24日に提供開始されています。"
  },
  {
    "q": "画面が割れたGalaxy S23 Ultraも売れますか？",
    "a": "にこスマ買取では、ネットワーク利用制限が「×」でなければ、本体割れはBグレード、機能不良はCグレードとして金額が表示されています。"
  }
];

const related = [
  { "href": "/android/galaxy-z-fold6/", "label": "Galaxy Z Fold6の買取", "desc": "容量・型番の価格の行と「画面割れ」の行" },
  {
    "href": "/android/galaxy-s24/",
    "label": "Galaxy S24の買取",
    "desc": "SC-51E・SCG25・SM-S921Qで分かれる価格の行"
  },
  {
    "href": "/android/galaxy-s23/",
    "label": "Galaxy S23の買取",
    "desc": "SC-51D・SCG19・SM-S911Cの価格の行とS23 FEとの見分け方"
  },
  {
    "href": "/android/galaxy-s22/",
    "label": "Galaxy S22の買取",
    "desc": "SC-51C・SCG13とS22 Ultraの見分け方"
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

export default function GalaxyS23UltraPage() {
  return (
    <>
      <JsonLd data={articleLd} />
      <JsonLd data={faqPageLd(faqs)} />
      <Breadcrumbs
        items={[
          { name: "ホーム", path: "/" },
          { name: "Androidスマホの買取", path: "/android/" },
          { name: "Galaxy S23 Ultraの買取", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">GALAXY S23 ULTRA</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          Galaxy S23 Ultraの買取｜容量で分かれる価格の行と、売る前に確かめる項目
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          Galaxy S23 Ultraは、ドコモ（SC-52D）・au（SCG20）・SIMフリー（SM-S918Q）の型番があり、容量は256GB・512GB・1TBの3種類です。本ページでは、NTTドコモの公式ページ、ゲオ・ネットオフ・にこスマ買取の公式ページを{CHECKED}に開いて確認した内容と、ゲオの検索結果を当サイトで集計した結果を整理しています。Galaxy S23 Ultraの買取店の金額は当サイトでは掲載しておりません。
        </p>

        <section className="mt-10 border-2 border-vermilion bg-chalk-warm p-6">
          <h2 className="font-display text-lg text-steel-900">ゲオの9件では、同じ容量ならキャリアによる差がありませんでした</h2>
          <p className="mt-3 max-w-3xl text-sm leading-loose text-steel-800">
            ゲオの「Galaxy S23」の検索結果20件のうち、Galaxy S23 Ultraの9件を当サイトで集計したものです。残りの11件は、Galaxy S23（8件）とS23 FE（3件）です。
          </p>
          <div className="mt-4 overflow-x-auto border border-chalk-line">
            <table className="spec-table">
              <thead>
                <tr><th>容量</th><th>型番（件数）</th><th>金額の関係</th></tr>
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
            ドコモ版に1TBの行はなく、SIMフリー版のSM-S918Qは1TBの行だけでした。中古の上限は未使用の約97〜98%、中古の下限は9件すべてで上限の80%です。
          </p>
          <p className="mt-3 text-xs leading-loose text-steel-500">
            出典：<a href={SRC.geo.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.geo.label}</a>（{CHECKED}確認）
          </p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">S23・S23 Ultra・S23 FEの型番の違い</h2>
          <p className="mt-3 max-w-3xl text-sm leading-loose text-steel-800">
            ゲオの検索結果20件に記載されている型番です。名称が似ているため、型番で申し込む機種を確認します。
          </p>
          <div className="mt-4 overflow-x-auto border border-chalk-line">
            <table className="spec-table">
              <thead>
                <tr><th>機種</th><th>docomo</th><th>au</th><th>その他</th></tr>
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
          <p className="mt-3 max-w-3xl text-sm leading-loose text-steel-800">
            にこスマ買取の一覧には、ほかに「Galaxy S23+」の項目もあります。S23 Ultraとは別の機種です。
          </p>
          <p className="mt-3 text-xs leading-loose text-steel-500">
            出典：<a href={SRC.geo.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.geo.label}</a>（{CHECKED}確認）
          </p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">NTTドコモの公式ページで確認できるSC-52Dの仕様とサポート</h2>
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
            出典：<a href={SRC.net.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.net.label}</a>／<a href={SRC.nico.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.nico.label}</a>（{CHECKED}確認）
          </p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">Galaxy S23 Ultraを売る前の手順</h2>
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
            出典：<a href={SRC.geo.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.geo.label}</a>／<a href={SRC.nico.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.nico.label}</a>／<a href={SRC.spec.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.spec.label}</a>／<a href={SRC.crit.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.crit.label}</a>（{CHECKED}確認）
          </p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-6">Galaxy S23 Ultraの買取についてよくある質問</h2>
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
