import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "Galaxy Z Fold6の買取｜容量・型番の価格の行と「画面割れ」の行【2026年12月4日確認】";
const DESC =
  "Galaxy Z Fold6は、ゲオの価格一覧15件のうち3件が「画面割れ」専用の行で、容量・キャリアを問わず同じ金額でした。SC-55E・SCG28・SM-F956Qの違い、ドコモ版の修理受付とAndroid 17対応、各社の条件を整理しています（2026年12月4日確認）。";
const PATH = "/android/galaxy-z-fold6/";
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
    "label": "ゲオ「Galaxy Z Fold6」の買取価格の検索結果",
    "url": "https://buymobile.geo-online.co.jp/mitsumori/?search1=Galaxy+Z+Fold6"
  },
  "net": {
    "label": "ネットオフ「Galaxy Z Fold6 買取」",
    "url": "https://www.netoff.co.jp/mobilebuy/smartphone/galaxy/galaxyz/galaxyzfold6.html"
  },
  "nico": {
    "label": "にこスマ買取「Galaxy Z Fold6の買取価格一覧」",
    "url": "https://www.nicosuma.com/sell/smartphone/galaxy/galaxy-z-fold6"
  },
  "crit": {
    "label": "ネットオフ「買取基準と減額目安」",
    "url": "https://www.netoff.co.jp/mobilebuy/criteria/"
  },
  "dcm": {
    "label": "NTTドコモ「Galaxy Z Fold6 SC-55E サポート情報」",
    "url": "https://www.docomo.ne.jp/support/product/sc55e/"
  },
  "spec": {
    "label": "NTTドコモ「Galaxy Z Fold6 SC-55E サービス・機能とスペック」",
    "url": "https://www.docomo.ne.jp/support/product/sc55e/spec.html"
  },
  "upd": {
    "label": "NTTドコモ「Galaxy Z Fold6 SC-55E 製品アップデート情報」",
    "url": "https://www.docomo.ne.jp/support/product_update/sc55e/"
  }
};

const rows0: string[][] = [
  [
    "256GB",
    "SC-55E（1件）・SCG28（2件）・SM-F956Q（4件）",
    "SC-55EとSCG28は同じ。SIMフリーのSM-F956Qはそれより約6%高い"
  ],
  [
    "512GB",
    "SC-55E（1件）・SCG28（1件）・SM-F956Q（1件）",
    "SC-55EとSCG28は同じ。SM-F956Qはそれより約2.5%高い"
  ],
  [
    "1TB",
    "SCG28（1件）・SM-F956Q（1件）",
    "2件とも同じ"
  ],
  [
    "画面割れ（256GB・512GB・1TB）",
    "全キャリア共通（3件）",
    "3件とも同じ"
  ]
];
const cards1: { t: string; d: string; href?: string }[] = [
  {
    "t": "ネットオフ スマホ買取",
    "d": "256GBと512GBはdocomo・au・キャリア表示なしの3つ、1TBはau・キャリア表示なしの2つから選ぶ形式です。平均買取価格は容量で3段階に分かれ、同じ容量なら販路による違いはありませんでした。「最低保証対象」と表示されていますが、ヒビ・破損のある状態は最低保証の対象外です。",
    "href": "/kaitori/netoff/"
  },
  {
    "t": "にこスマ買取",
    "d": "256GB・512GB・1TBの3行です。A（良品）の金額は256GBと512GBで同じで、B（本体割れ品）とC（機能不良品）は容量ごとに分かれていました。BはAの約27〜29%、CはAの約8〜9%です（当サイトで計算）。「キャリア（NTTドコモ、au、ソフトバンクなど）による金額の変更はありません」と明記され、付属品の有無でも金額は変わらないため本体のみで送るよう案内されています。",
    "href": "/kaitori/nicosuma-kaitori/"
  }
];
const rows2: string[][] = [
  [
    "発売日",
    "2024年7月31日"
  ],
  [
    "修理受付",
    "2028年11月末で終了予定"
  ],
  [
    "OSバージョンアップ",
    "Android 15（2025年6月23日）・Android 16（2025年11月11日）・Android 17（2026年10月27日）"
  ],
  [
    "最新のアップデート",
    "2026年12月2日提供開始の品質改善（セキュリティパッチレベル2026年11月）。自動更新は非対応で、手動での更新"
  ],
  [
    "画面",
    "メイン約7.6インチ・サブ約6.3インチ"
  ],
  [
    "重量",
    "約239g"
  ],
  [
    "メモリ",
    "RAM 12GB／ROM 256GB・512GB"
  ],
  [
    "外部メモリ",
    "非対応"
  ],
  [
    "SIM",
    "nanoSIM／eSIM（eSIM 2回線の利用にも対応）"
  ],
  [
    "防水・防塵",
    "IPX8・IP4X"
  ],
  [
    "電池",
    "4400mAh・取り外しできない。交換は故障取扱拠点で本体を預かる"
  ],
  [
    "FeliCa",
    "対応"
  ]
];
const cards3: { t: string; d: string; href?: string }[] = [
  {
    "t": "型番と容量を確かめる",
    "d": "端末情報でSC-55E・SCG28・SM-F956Qと容量を確認します。ゲオでは256GBと512GBで、型番による差がありました。"
  },
  {
    "t": "内側と外側の画面、動作を確認する",
    "d": "ゲオでは画面割れが別の行になり、にこスマ買取では変色・光漏れやディスプレイの動作不良がある端末は機能不良（Cグレード）に当たります。2つの画面の表示とタッチの反応を、初期化の前に確認します。",
    "href": "/situation/kowareta/"
  },
  {
    "t": "データを移し、eSIMの回線を移す",
    "d": "SC-55EはmicroSDカードに対応していないため、写真などは本体の中にあります。別の端末やクラウドに保存し、eSIMの回線を移してから初期化します。"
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
    "q": "当サイトにGalaxy Z Fold6の買取価格は掲載されていますか？",
    "a": "買取店の価格は掲載しておりません。状態で分かれ、日々更新されるためです。本ページでは、容量・型番による行の分かれ方と、各社の公式の条件を整理しています。"
  },
  {
    "q": "画面が割れたGalaxy Z Fold6も売れますか？",
    "a": "ゲオには「画面割れ」の行が容量別に3件あり、全キャリア共通で同じ金額でした。にこスマ買取では、ネットワーク利用制限が「×」でなければ、本体割れはBグレードとして金額が表示されています（2026年12月4日確認）。"
  },
  {
    "q": "SIMフリー版とキャリア版で金額は違いますか？",
    "a": "ゲオでは256GBと512GBでSIMフリー版（SM-F956Q）が高く、1TBは同じ金額でした。ネットオフは同じ容量なら同じ平均買取価格で、にこスマ買取はキャリアによる金額の変更はないとしています（2026年12月4日確認）。"
  },
  {
    "q": "SC-55EはAndroid 17に対応していますか？",
    "a": "NTTドコモの製品アップデート情報では、Android 17対応のOSバージョンアップが2026年10月27日に提供開始されています。"
  }
];

const related = [
  { href: "/android/galaxy-z-flip6/", label: "Galaxy Z Flip6の買取", desc: "ドコモ版SC-54Eの修理受付の期限とFlip5との違い" },
  {
    "href": "/android/galaxy-z-fold7/",
    "label": "Galaxy Z Fold7の買取",
    "desc": "ドコモ版SC-56Fの容量3種類とFold6との違い"
  },
  {
    "href": "/android/galaxy-s24/",
    "label": "Galaxy S24の買取",
    "desc": "SC-51E・SCG25・SM-S921Qで分かれる価格の行"
  },
  {
    "href": "/android/galaxy-s23-ultra/",
    "label": "Galaxy S23 Ultraの買取",
    "desc": "容量で分かれる価格の行"
  },
  {
    "href": "/situation/kowareta/",
    "label": "壊れた・起動しない端末の売り方",
    "desc": "故障品の売り方と処分先"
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
  }
];

export default function GalaxyZFold6Page() {
  return (
    <>
      <JsonLd data={articleLd} />
      <JsonLd data={faqPageLd(faqs)} />
      <Breadcrumbs
        items={[
          { name: "ホーム", path: "/" },
          { name: "Androidスマホの買取", path: "/android/" },
          { name: "Galaxy Z Fold6の買取", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">GALAXY Z FOLD6</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          Galaxy Z Fold6の買取｜容量と型番で分かれる価格の行、画面割れの扱い
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          Galaxy Z Fold6は、折りたたむ内側の画面と外側の画面を持ち、256GB・512GB・1TBがある機種です。本ページでは、NTTドコモ、ゲオ、ネットオフ、にこスマ買取の公式ページを{CHECKED}に開いて確認した内容と、ゲオの検索結果15件を当サイトで集計した結果を整理しています。Galaxy Z Fold6の買取店の金額は当サイトでは掲載しておりません。
        </p>

        <section className="mt-10 border-2 border-vermilion bg-chalk-warm p-6">
          <h2 className="font-display text-lg text-steel-900">ゲオの15件のうち3件は「画面割れ」の行でした</h2>
          <p className="mt-3 max-w-3xl text-sm leading-loose text-steel-800">
            ゲオで「Galaxy Z Fold6」を検索した結果（15件）を当サイトで集計したものです。
          </p>
          <div className="mt-4 overflow-x-auto border border-chalk-line">
            <table className="spec-table">
              <thead>
                <tr><th>容量</th><th>型番（件数）</th><th>金額の分かれ方</th></tr>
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
            画面割れの行は、通常の行とは別に「全キャリア共通」として掲載され、容量による差も、中古の上限と下限の幅もありませんでした。金額は、通常の行の中古の上限に対して、SC-55E・SCG28の256GBで約10%、1TBで約8%です。通常の行では、中古の上限は未使用の約98%、中古の下限は上限の80%でした。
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
            出典：<a href={SRC.net.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.net.label}</a>／<a href={SRC.crit.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.crit.label}</a>／<a href={SRC.nico.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.nico.label}</a>（{CHECKED}確認）
          </p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">NTTドコモの公式ページで確認できるSC-55Eの仕様とサポート</h2>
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
          <h2 className="section-title mb-2">Galaxy Z Fold6を売る前の手順</h2>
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
          <h2 className="section-title mb-6">Galaxy Z Fold6の買取についてよくある質問</h2>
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
