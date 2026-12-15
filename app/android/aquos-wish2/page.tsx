import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "AQUOS wish2の買取｜SH-51C・SHG08・A204SHの価格一覧14件と、修理受付の終了予定【2026年12月3日確認】";
const DESC =
  "AQUOS wish2は、ゲオの価格一覧14件でドコモ・au・ワイモバイルの金額がすべて同じでした。ドコモSH-51Cの修理受付の終了予定、microSD・SIMの仕様、ネットオフ・にこスマ買取の条件を整理しています（2026年12月3日確認）。";
const PATH = "/android/aquos-wish2/";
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
    "label": "ゲオ「wish2」の買取価格の検索結果",
    "url": "https://buymobile.geo-online.co.jp/mitsumori/?search1=wish2"
  },
  "net": {
    "label": "ネットオフ「AQUOS wish2 買取」",
    "url": "https://www.netoff.co.jp/mobilebuy/smartphone/aquos/aquoswish/aquoswish2.html"
  },
  "nico": {
    "label": "にこスマ買取「AQUOS wish2の買取価格一覧」",
    "url": "https://www.nicosuma.com/sell/smartphone/aquos/aquos-wish2"
  },
  "crit": {
    "label": "ネットオフ「買取基準と減額目安」",
    "url": "https://www.netoff.co.jp/mobilebuy/criteria/"
  },
  "dcm": {
    "label": "NTTドコモ「AQUOS wish2 SH-51C サポート情報」",
    "url": "https://www.docomo.ne.jp/support/product/sh51c/"
  },
  "spec": {
    "label": "NTTドコモ「AQUOS wish2 SH-51C サービス・機能とスペック」",
    "url": "https://www.docomo.ne.jp/support/product/sh51c/spec.html"
  },
  "shp": {
    "label": "シャープ「AQUOS wish2 SHG08 サポート情報」",
    "url": "https://k-tai.sharp.co.jp/support/a/shg08/"
  },
  "sh": {
    "label": "シャープ「AQUOS wish2の特長」",
    "url": "https://jp.sharp/products/aquos-wish2/"
  }
};

const rows0: string[][] = [
  [
    "docomo（SH-51C）",
    "8件（ブルー・ホワイト・コーラル・チャコールの4色 × 通常版／ahamo版）"
  ],
  [
    "au/UQ mobile（SHG08）",
    "3件（アイボリー・オリーブグリーン・チャコール）"
  ],
  [
    "SoftBank/Y! mobile（A204SH）",
    "3件（アイボリー・オリーブグリーン・チャコール。Y!mobile版）"
  ],
  [
    "容量",
    "すべて64GB"
  ],
  [
    "金額",
    "未使用・中古とも、14件すべて同じ"
  ],
  [
    "中古の下限",
    "14件すべてで上限の80%"
  ]
];
const rows1: string[][] = [
  [
    "SH-51Cの発売日",
    "2022年6月24日（生産終了）"
  ],
  [
    "SH-51Cの修理受付",
    "2027年7月末で終了予定"
  ],
  [
    "バッテリー",
    "取り外しできない。交換は故障取扱拠点で預かり"
  ],
  [
    "画面・メモリ",
    "約5.7インチ・RAM 4GB／ROM 64GB（SH-51C）"
  ],
  [
    "外部メモリ",
    "microSD・microSDHC・microSDXC（最大1TB・SH-51C）"
  ],
  [
    "SIM",
    "nanoSIM。デュアルSIMは非対応（SH-51C）"
  ],
  [
    "FeliCa",
    "対応（SH-51C）"
  ],
  [
    "OSアップデート",
    "SHG08はAndroid 14対応のアップデートを公開済み。特長ページには「2年間最大2回のOSバージョンアップ対応」と記載"
  ]
];
const cards2: { t: string; d: string; href?: string }[] = [
  {
    "t": "ネットオフ スマホ買取",
    "d": "docomo・au・Y!mobileの64GBから選ぶ形式で、「カラーによる買取価格の違いはございません」「最低保証対象」の表示があります。「買取基準と減額目安」の減額率は「発売から1年以内のAndroid端末」の目安のため、2022年発売のAQUOS wish2の実際の減額は査定で決まります。",
    "href": "/kaitori/netoff/"
  },
  {
    "t": "にこスマ買取",
    "d": "A（良品）・B（本体割れ品）・C（機能不良品）の3グレードで金額が表示され、「キャリア（NTTドコモ、au、ソフトバンクなど）による金額の変更はありません」と明記されています。付属品の有無で金額は変わらず、本体のみで送るよう案内されています。ネットワーク利用制限が「×」の端末は、どのグレードにも当たりません。AQUOS wish2は64GBの1行です。",
    "href": "/kaitori/nicosuma-kaitori/"
  }
];
const cards3: { t: string; d: string; href?: string }[] = [
  {
    "t": "wish・wish2・wish3を取り違えないよう型番を確かめる",
    "d": "端末情報で型番を確認します。wish2はSH-51C・SHG08・A204SHです。ネットオフの一覧では、AQUOS wishからwish6まで別の項目に分かれています。"
  },
  {
    "t": "microSDカードとSIMカードを取り出す",
    "d": "内蔵の容量が64GBのため、写真などをmicroSDに保存している場合があります。カードを抜き忘れないようにします。"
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
    "q": "当サイトにAQUOS wish2の買取価格は掲載されていますか？",
    "a": "本ページには買取店の価格を掲載しておりません。状態で分かれ、日々更新されるためです。AQUOS wish2の新品の買取価格は、「大黒屋の買取価格表」に掲載しています。本ページでは、価格の行の分かれ方と、各社の公式の条件を整理しています。"
  },
  {
    "q": "ドコモ版とワイモバイル版で金額は違いますか？",
    "a": "ゲオの検索結果14件では、SH-51C・SHG08・A204SHのすべてが同じ金額でした。にこスマ買取も、キャリアによる金額の変更はないとしています（2026年12月3日確認）。"
  },
  {
    "q": "ahamo版は別の扱いですか？",
    "a": "ゲオでは「ahamo版」と書かれた別の行ですが、金額は通常版と同じでした（2026年12月3日確認）。"
  },
  {
    "q": "画面が割れたAQUOS wish2も売れますか？",
    "a": "にこスマ買取では、ネットワーク利用制限が「×」でなければ、本体割れはBグレード、電源が入らないなどの機能不良はCグレードとして金額が表示されています。"
  }
];

const related = [
  { href: "/android/aquos-wish4/", label: "AQUOS wish4の買取", desc: "5つの型番の価格の行と修理受付の期限" },
  {
    "href": "/android/xperia-5-iv/",
    "label": "Xperia 5 IVの買取",
    "desc": "同じ型番XQ-CQ44でも容量で分かれる価格の行"
  },
  {
    "href": "/android/aquos-sense9/",
    "label": "AQUOS sense9の買取",
    "desc": "4つの型番と容量の違い"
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
    "href": "/android/youryou-kakunin/",
    "label": "Androidの容量を確認する方法",
    "desc": "ROM・RAM・microSDの違い"
  },
  {
    "href": "/situation/kowareta/",
    "label": "壊れた・起動しない端末の売り方",
    "desc": "故障品の売り方と処分先"
  }
];

export default function AquosWish2Page() {
  return (
    <>
      <JsonLd data={articleLd} />
      <JsonLd data={faqPageLd(faqs)} />
      <Breadcrumbs
        items={[
          { name: "ホーム", path: "/" },
          { name: "Androidスマホの買取", path: "/android/" },
          { name: "AQUOS wish2の買取", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">AQUOS WISH2</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          AQUOS wish2の買取｜3つの型番と、売る前に確かめる修理受付・microSD・初期化
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          AQUOS wish2は、ドコモ（SH-51C）・au（SHG08）・ワイモバイル（A204SH）の型番がある機種です。本ページでは、NTTドコモとシャープの公式ページ、ゲオ・ネットオフ・にこスマ買取の公式ページを{CHECKED}に開いて確認した内容と、ゲオの検索結果14件を当サイトで集計した結果を整理しています。買取店の金額は本ページには掲載しておりません。
          AQUOS wish2の新品の買取価格は、
          <Link href="/kaitori/daikoku-mobile/" className="text-vermilion underline underline-offset-4">大黒屋の買取価格表</Link>
          に掲載しています。
        </p>

        <section className="mt-10 border-2 border-vermilion bg-chalk-warm p-6">
          <h2 className="font-display text-lg text-steel-900">ゲオの14件では、型番・色・ahamo版の違いによる金額の差がありませんでした</h2>
          <p className="mt-3 max-w-3xl text-sm leading-loose text-steel-800">
            ゲオで「wish2」を検索した結果（14件）を当サイトで集計したものです。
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
            出典：<a href={SRC.geo.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.geo.label}</a>（{CHECKED}確認）
          </p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">ドコモ・シャープの公式ページで確認できる仕様とサポート</h2>
          <p className="mt-3 max-w-3xl text-sm leading-loose text-steel-800">
            ドコモのSH-51Cは、修理受付の終了予定が公表されています。売却の時期を決めるときの確認材料になります。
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
            出典：<a href={SRC.dcm.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.dcm.label}</a>／<a href={SRC.spec.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.spec.label}</a>／<a href={SRC.shp.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.shp.label}</a>／<a href={SRC.sh.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.sh.label}</a>（{CHECKED}確認）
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
          <h2 className="section-title mb-2">AQUOS wish2を売る前の手順</h2>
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
          <h2 className="section-title mb-6">AQUOS wish2の買取についてよくある質問</h2>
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
