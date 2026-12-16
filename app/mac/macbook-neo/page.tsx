import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "MacBook Neoの買取｜部品番号8種と価格表の行、256GB・512GBの見分け方【2026年12月4日確認】";
const DESC =
  "MacBook Neoは、Mac買取ネットの価格表8件で色による違いがなく、256GBと512GBで金額が分かれていました。Touch IDの有無、部品番号、電源アダプタなどの付属品と状態ランク、Apple Trade Inの掲載状況を整理しています（2026年12月4日確認）。";
const PATH = "/mac/macbook-neo/";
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
  "mkn": {
    "label": "Mac買取ネット「MacBook Neoの買取価格表」",
    "url": "https://www.mac-kaitori.net/buy/macbook-neo-price"
  },
  "rank": {
    "label": "Mac買取ネット「Macの状態ランクについて」",
    "url": "https://www.mac-kaitori.net/rank"
  },
  "spec": {
    "label": "Apple「MacBook Neo - 仕様」",
    "url": "https://www.apple.com/jp/macbook-neo/specs/"
  },
  "cyc": {
    "label": "Apple サポート「Macノートブックのバッテリーの充放電回数を調べる」",
    "url": "https://support.apple.com/ja-jp/102888"
  },
  "ti": {
    "label": "Apple「Apple Trade In」（2026年12月16日確認）",
    "url": "https://www.apple.com/jp/shop/trade-in"
  },
  "geo": {
    "label": "ゲオ「MacBook Neo」の買取価格の検索結果",
    "url": "https://buymobile.geo-online.co.jp/mitsumori/?search1=MacBook+Neo"
  }
};

const rows0: string[][] = [
  [
    "シルバー",
    "MHFA4J/A",
    "MHFC4J/A"
  ],
  [
    "シトラス",
    "MHFD4J/A",
    "MHFE4J/A"
  ],
  [
    "インディゴ",
    "MHFF4J/A",
    "MHFG4J/A"
  ],
  [
    "ブラッシュ",
    "MHFH4J/A",
    "MHFJ4J/A"
  ]
];
const rows1: string[][] = [
  [
    "256GBのモデル",
    "Magic Keyboard（Touch IDは非対応）"
  ],
  [
    "512GBのモデル",
    "Touch ID搭載Magic Keyboard"
  ],
  [
    "チップ・メモリ",
    "A18 Pro（6コアCPU・5コアGPU）・8GB（2モデル共通）"
  ],
  [
    "画面・重量",
    "13.0インチ Liquid Retinaディスプレイ・1.23kg"
  ],
  [
    "端子",
    "USB 3（USB-C）1つ、USB 2（USB-C）1つ、3.5mmヘッドフォンジャック"
  ],
  [
    "電源の付属品",
    "20W USB-C電源アダプタ、USB-C充電ケーブル（1.5m）"
  ],
  [
    "バッテリーの充放電回数",
    "最大1000回（Appleのサポートページの記載）"
  ]
];
const cards2: { t: string; d: string; href?: string }[] = [
  {
    "t": "電源アダプターの欠品",
    "d": "ノートパソコンで減額対象となる付属品として、外箱と、電源アダプター・電源プラグ・電源コードが挙げられています。対象は新品購入時に標準付属していたもので、欠品しているものです。"
  },
  {
    "t": "付属品の欠品とランク",
    "d": "使用に支障のある付属品の欠品が1点以内ならAランクまたはBランクの範囲で、複数の欠品は美品でもBランク、すべて欠品している場合は本体の状態にかかわらずCランクとされています。"
  },
  {
    "t": "未開封と開封済み",
    "d": "外箱が未開封で付属品完備・未使用のものはNランク（新品）、開封されていて付属品完備・未使用のものはSランク（新中古）です。"
  },
  {
    "t": "へこみ・割れ・画面の異常",
    "d": "小さな凹みや2mm未満のヒビはCランク、2mm以上の割れ・かなり目立つ凹み・液晶の強い光漏れなどはJランク（故障品〜ジャンク品）に当たると記載されています。"
  }
];
const rows3: string[][] = [
  [
    "Mac買取ネット",
    "専用の価格表あり（8件）"
  ],
  [
    "Apple Trade In",
    "MacBook Neoの額の掲載なし。シリーズ別の最大額はMacBook Pro・MacBook Air・iMac・Mac miniの4つを掲載（2026年12月16日確認）"
  ],
  [
    "ゲオ スマホ・タブレット買取",
    "「MacBook Neo」の検索結果は0件"
  ]
];
const cards4: { t: string; d: string; href?: string }[] = [
  {
    "t": "容量と部品番号を確かめる",
    "d": "外箱の部品番号と、Touch IDの有無、ストレージの表示で256GBと512GBのどちらかを確認します。"
  },
  {
    "t": "電源アダプタ・ケーブル・外箱をそろえる",
    "d": "Appleの仕様では20W USB-C電源アダプタと1.5mの充電ケーブルが付属します。欠品の数で状態ランクが変わります。"
  },
  {
    "t": "アクティベーションロックを解除する",
    "d": "「Macを探す」をオフにし、Appleアカウントからサインアウトします。",
    "href": "/guide/activation-lock/"
  },
  {
    "t": "データをバックアップして消去する",
    "d": "Mac買取ネットは、送る前に必要なデータのバックアップを取るよう案内しています。バックアップの後に消去します。",
    "href": "/guide/pc-storage-shokyo/"
  }
];

const faqs = [
  {
    "q": "当サイトにMacBook Neoの買取価格は掲載されていますか？",
    "a": "買取店の価格は掲載しておりません。状態で分かれ、日々更新されるためです。本ページでは、価格の行の分かれ方と、各社の公式の条件を整理しています。"
  },
  {
    "q": "MacBook Neoは色で買取金額が変わりますか？",
    "a": "Mac買取ネットの価格表8件では、同じ容量なら4色とも上限金額が同じでした（2026年12月4日確認）。"
  },
  {
    "q": "256GBと512GBはどこで見分けられますか？",
    "a": "Appleの仕様では、512GBのモデルだけがTouch ID搭載Magic Keyboardです。外箱の部品番号とストレージの表示でも確認できます。"
  },
  {
    "q": "Apple Trade Inで下取りに出せますか？",
    "a": "2026年12月16日時点のApple Trade Inのページには、MacBook Neoの下取り額は載っていませんでした。対象かどうかは、Appleの見積もりでご確認ください。"
  }
];

const related = [
  {
    "href": "/mac/",
    "label": "Mac・MacBookの買取",
    "desc": "売却前の判断ポイントと宅配買取サービスの条件"
  },
  {
    "href": "/mac/macbook-air/",
    "label": "MacBook Airの買取",
    "desc": "IntelとApple siliconの見分け方と状態ランク"
  },
  {
    "href": "/mac/macbook-pro/",
    "label": "MacBook Proの買取",
    "desc": "状態ランクと付属品の減額"
  },
  {
    "href": "/kaitori/mac-kaitori-net/",
    "label": "Mac買取ネットの一次確認情報",
    "desc": "送料・返送料・入金・データ消去"
  },
  {
    "href": "/kaitori/apple-trade-in/",
    "label": "Apple Trade Inの一次確認情報",
    "desc": "見積もりから下取り完了までの条件"
  },
  {
    "href": "/guide/activation-lock/",
    "label": "アクティベーションロックの解除",
    "desc": "「探す」の解除の手順"
  }
];

export default function MacbookNeoPage() {
  return (
    <>
      <JsonLd data={articleLd} />
      <JsonLd data={faqPageLd(faqs)} />
      <Breadcrumbs
        items={[
          { name: "ホーム", path: "/" },
          { name: "Mac・MacBookの買取", path: "/mac/" },
          { name: "MacBook Neoの買取", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">MACBOOK NEO</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          MacBook Neoの買取｜部品番号と容量の見分け方、付属品と状態ランクの条件
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          MacBook Neoは、A18 Proチップと8GBメモリを搭載し、256GBと512GBの2つのモデルがあるMacです。本ページでは、Appleの仕様・サポートページと、Mac買取ネットの価格表・状態ランクのページを{CHECKED}に開いて確認した内容と、価格表8件を当サイトで集計した結果を整理しています。MacBook Neoの買取店の金額は当サイトでは掲載しておりません。
        </p>

        <section className="mt-10 border-2 border-vermilion bg-chalk-warm p-6">
          <h2 className="font-display text-lg text-steel-900">Mac買取ネットの8件は、色では分かれず容量で分かれていました</h2>
          <p className="mt-3 max-w-3xl text-sm leading-loose text-steel-800">
            Mac買取ネットのMacBook Neo価格表（全8件）を当サイトで整理したものです。すべて「13インチ（Early 2026）・A18 Pro 6コア・8GB」の行です。
          </p>
          <div className="mt-4 overflow-x-auto border border-chalk-line">
            <table className="spec-table">
              <thead>
                <tr><th>色</th><th>256GBの部品番号</th><th>512GBの部品番号</th></tr>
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
            中古品の上限金額は、256GBでは新品の約76%、512GBでは約89%でした。容量による差は、新品の上限では約13%、中古品の上限では約32%です（当サイトで計算）。開封した個体を売る場合は、容量の違いが金額に表れやすい価格表です。
          </p>
          <p className="mt-3 text-xs leading-loose text-steel-500">
            出典：<a href={SRC.mkn.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.mkn.label}</a>（{CHECKED}確認）
          </p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">256GBと512GBは、Touch IDの有無でも見分けられます</h2>
          <p className="mt-3 max-w-3xl text-sm leading-loose text-steel-800">
            Appleの仕様ページに記載された2つのモデルの違いと、共通する仕様です。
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
            出典：<a href={SRC.spec.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.spec.label}</a>／<a href={SRC.cyc.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.cyc.label}</a>（{CHECKED}確認）
          </p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">Mac買取ネットの状態ランクで、MacBook Neoに関わる条件</h2>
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
            出典：<a href={SRC.rank.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.rank.label}</a>（{CHECKED}確認）
          </p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">ほかの会社の掲載状況</h2>
          <p className="mt-3 max-w-3xl text-sm leading-loose text-steel-800">
            2026年12月4日（Apple Trade Inは2026年12月16日）に各社の公式ページを開いて確認した結果です。掲載がないことは、買取や下取りの対象外を意味するとは限りません。
          </p>
          <div className="mt-4 overflow-x-auto border border-chalk-line">
            <table className="spec-table">
              <thead>
                <tr><th>会社</th><th>MacBook Neoの掲載</th></tr>
              </thead>
              <tbody>
                {rows3.map((r) => (
                  <tr key={r.join("|")}>
                    <th>{r[0]}</th><td>{r[1]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs leading-loose text-steel-500">
            出典：<a href={SRC.mkn.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.mkn.label}</a>／<a href={SRC.ti.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.ti.label}</a>／<a href={SRC.geo.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.geo.label}</a>（{CHECKED}確認）
          </p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">MacBook Neoを売る前の手順</h2>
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
            出典：<a href={SRC.mkn.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.mkn.label}</a>／<a href={SRC.spec.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.spec.label}</a>／<a href={SRC.rank.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.rank.label}</a>（{CHECKED}確認）
          </p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-6">MacBook Neoの買取についてよくある質問</h2>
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
