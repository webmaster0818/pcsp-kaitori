import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "Xperia 5 IVの買取｜同じ型番XQ-CQ44でも容量で分かれる価格一覧15件と、修理受付の終了予定【2026年12月3日確認】";
const DESC =
  "Xperia 5 IVは、ゲオの価格一覧15件で、SIMフリー版の256GBだけが別の金額でした。型番XQ-CQ44は楽天モバイル版128GBにも使われています。ドコモSO-54Cの修理受付の終了予定、ネットオフ・にこスマ買取の条件を整理しています（2026年12月3日確認）。";
const PATH = "/android/xperia-5-iv/";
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
    "label": "ゲオ「Xperia 5 IVの買取価格一覧」",
    "url": "https://buymobile.geo-online.co.jp/mitsumori/?model_name=Xperia+5+IV"
  },
  "net": {
    "label": "ネットオフ「Xperia 5 IV 買取」",
    "url": "https://www.netoff.co.jp/mobilebuy/smartphone/xperia/xperia5/xperia5iv.html"
  },
  "nico": {
    "label": "にこスマ買取「Xperia 5 Ⅳの買取価格一覧」",
    "url": "https://www.nicosuma.com/sell/smartphone/xperia/xperia-5-iv"
  },
  "crit": {
    "label": "ネットオフ「買取基準と減額目安」",
    "url": "https://www.netoff.co.jp/mobilebuy/criteria/"
  },
  "dcm": {
    "label": "NTTドコモ「Xperia 5 IV SO-54C サポート情報」",
    "url": "https://www.docomo.ne.jp/support/product/so54c/"
  },
  "spec": {
    "label": "NTTドコモ「Xperia 5 IV SO-54C サービス・機能とスペック」",
    "url": "https://www.docomo.ne.jp/support/product/so54c/spec.html"
  },
  "sony": {
    "label": "ソニー「Xperia 5 IV」",
    "url": "https://www.sony.jp/xperia/xperia/xperia5m4/"
  }
};

const rows0: string[][] = [
  [
    "docomo",
    "SO-54C",
    "128GB",
    "5件（ブラック・エクリュホワイト・グリーン・パープル・ブルー）"
  ],
  [
    "au",
    "SOG09",
    "128GB",
    "3件（ブラック・エクリュホワイト・グリーン）"
  ],
  [
    "SoftBank",
    "A204SO",
    "128GB",
    "2件（ブラック・エクリュホワイト）"
  ],
  [
    "楽天モバイル",
    "XQ-CQ44",
    "128GB",
    "2件（ブラック・エクリュホワイト）"
  ],
  [
    "SIMフリー",
    "XQ-CQ44",
    "256GB",
    "3件（ブラック・エクリュホワイト・グリーン）"
  ]
];
const rows1: string[][] = [
  [
    "発売日",
    "2022年10月21日（生産終了）"
  ],
  [
    "修理受付",
    "2027年3月末で終了予定"
  ],
  [
    "バッテリー",
    "5000mAh・取り外しできない。交換は故障取扱拠点で預かり"
  ],
  [
    "画面・メモリ",
    "約6.1インチ・RAM 8GB／ROM 128GB"
  ],
  [
    "外部メモリ",
    "microSD・microSDHC・microSDXC（最大1TB）"
  ],
  [
    "SIM",
    "nanoSIM×1、eSIM×1"
  ],
  [
    "FeliCa",
    "対応"
  ]
];
const cards2: { t: string; d: string; href?: string }[] = [
  {
    "t": "ネットオフ スマホ買取",
    "d": "選べるのはdocomo・au・SoftBank・楽天モバイルの128GBで、SIMフリー版の256GBの選択肢はありませんでした。256GBの端末は、申し込みの前に取り扱いをご確認ください。「カラーによる買取価格の違いはございません」「最低保証対象」の表示があります。",
    "href": "/kaitori/netoff/"
  },
  {
    "t": "にこスマ買取",
    "d": "「Xperia 5 Ⅳ」の名称で、128GBと256GBの2行があります。A（良品）・B（本体割れ品）・C（機能不良品）の3グレードで金額が表示され、「キャリア（NTTドコモ、au、ソフトバンクなど）による金額の変更はありません」と明記されています。付属品の有無で金額は変わらず、本体のみで送るよう案内されています。ネットワーク利用制限が「×」の端末は、どのグレードにも当たりません。",
    "href": "/kaitori/nicosuma-kaitori/"
  },
  {
    "t": "減額率の目安の対象期間",
    "d": "ネットオフの「買取基準と減額目安」は「発売から1年以内のAndroid端末」の目安とされています。2022年発売のXperia 5 IVは期間の外のため、実際の減額は査定で決まります。"
  }
];
const cards3: { t: string; d: string; href?: string }[] = [
  {
    "t": "型番と容量の両方を確かめる",
    "d": "XQ-CQ44は楽天モバイル版（128GB）とSIMフリー版（256GB）の両方に使われています。型番だけでは行が決まらないため、ストレージの容量も確認します。"
  },
  {
    "t": "Xperia 5 III・5 Vと取り違えない",
    "d": "各社の一覧では5 II・5 III・5 IV・5 Vが別の項目です。にこスマ買取では「Ⅳ」とローマ数字の1文字で表記されています。"
  },
  {
    "t": "SIMカード・microSDカードを抜き、eSIMを確認する",
    "d": "SO-54CはnanoSIMとeSIM、microSDに対応しています。カードを取り出し、eSIMを使っている場合は契約先の案内に沿って移行します。"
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
    "q": "当サイトにXperia 5 IVの買取価格は掲載されていますか？",
    "a": "買取店の価格は掲載しておりません。容量・状態で分かれ、日々更新されるためです。本ページでは、価格の行の分かれ方と、各社の公式の条件を整理しています。"
  },
  {
    "q": "ドコモ版とSIMフリー版では、どちらが高いですか？",
    "a": "ゲオの一覧では、SIMフリー版の256GBが、キャリア版の128GBより高く表示されていました。同じXQ-CQ44でも、楽天モバイル版の128GBはキャリア版と同じ金額でした（2026年12月3日確認）。"
  },
  {
    "q": "色によって買取価格は変わりますか？",
    "a": "ゲオの15件では、同じ容量なら色による差はありませんでした。ネットオフも色による違いはないと記載しています。"
  },
  {
    "q": "修理はいつまで受け付けられますか？",
    "a": "ドコモのSO-54Cは、2027年3月末で修理受付が終了する予定と記載されています。ほかのキャリア版・SIMフリー版は、購入元の案内をご確認ください。"
  }
];

const related = [
  { "href": "/android/xperia/", "label": "Xperiaの買取", "desc": "シリーズ別の価格一覧397件とドコモ版の修理受付" },
  { "href": "/android/xperia-1-v/", "label": "Xperia 1 Vの買取", "desc": "キャリア版256GBとSIMフリー版512GBの価格の行" },
  {
    "href": "/android/xperia-10-iv/",
    "label": "Xperia 10 IVの買取",
    "desc": "XQ-CC44とキャリア版で分かれる価格の行"
  },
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
    "href": "/android/galaxy-s22/",
    "label": "Galaxy S22の買取",
    "desc": "SC-51C・SCG13とS22 Ultraの見分け方"
  },
  {
    "href": "/situation/kowareta/",
    "label": "壊れた・起動しない端末の売り方",
    "desc": "故障品の売り方と処分先"
  }
];

export default function Xperia5ivPage() {
  return (
    <>
      <JsonLd data={articleLd} />
      <JsonLd data={faqPageLd(faqs)} />
      <Breadcrumbs
        items={[
          { name: "ホーム", path: "/" },
          { name: "Androidスマホの買取", path: "/android/" },
          { name: "Xperia 5 IVの買取", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">XPERIA 5 IV</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          Xperia 5 IVの買取｜SO-54C・SOG09・A204SO・XQ-CQ44の違いと、売る前の準備
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          Xperia 5 IVは、キャリア版の128GBとSIMフリー版の256GBがある機種です。本ページでは、NTTドコモの公式ページ、ゲオ・ネットオフ・にこスマ買取の公式ページを{CHECKED}に開いて確認した内容と、ゲオの価格一覧15件を当サイトで集計した結果を整理しています。Xperia 5 IVの買取店の金額は当サイトでは掲載しておりません。
        </p>

        <section className="mt-10 border-2 border-vermilion bg-chalk-warm p-6">
          <h2 className="font-display text-lg text-steel-900">ゲオの15件では、キャリアの違いではなく容量で金額が分かれていました</h2>
          <p className="mt-3 max-w-3xl text-sm leading-loose text-steel-800">
            ゲオの「Xperia 5 IVの買取価格一覧」（15件）を当サイトで集計した結果です。SIMフリー版と楽天モバイル版は、どちらも型番がXQ-CQ44です。
          </p>
          <div className="mt-4 overflow-x-auto border border-chalk-line">
            <table className="spec-table">
              <thead><tr><th>区分</th><th>型番</th><th>容量</th><th>件数・色</th></tr></thead>
              <tbody>
                {rows0.map((r) => (
                  <tr key={r.join("|")}>
                    {r.map((c, i) => <td key={i}>{c}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs leading-loose text-steel-500">
            出典：<a href={SRC.geo.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.geo.label}</a>（{CHECKED}確認・当サイト集計。金額は128GBの12件が同じ、256GBの3件が同じで、256GBのほうが高い。中古の下限は15件すべてで上限の80%）
          </p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">ドコモの公式ページで確認できるSO-54Cの仕様とサポート</h2>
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
            出典：<a href={SRC.dcm.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.dcm.label}</a>／<a href={SRC.spec.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.spec.label}</a>（{CHECKED}確認）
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
            出典：<a href={SRC.net.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.net.label}</a>／<a href={SRC.nico.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.nico.label}</a>／<a href={SRC.crit.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.crit.label}</a>（{CHECKED}確認）
          </p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">Xperia 5 IVを売る前の手順</h2>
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
            出典：<a href={SRC.geo.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.geo.label}</a>／<a href={SRC.spec.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.spec.label}</a>／<a href={SRC.nico.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.nico.label}</a>／<a href={SRC.crit.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.crit.label}</a>（{CHECKED}確認）
          </p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-6">Xperia 5 IVの買取についてよくある質問</h2>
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
