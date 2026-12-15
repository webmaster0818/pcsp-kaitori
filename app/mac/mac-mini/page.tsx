import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "Mac miniの買取｜機種IDと最終対応macOS、価格表18件の部品番号の照合【2026年12月3日確認】";
const DESC =
  "Mac miniの年式・機種ID・部品番号（Apple公式）と、Mac買取ネットの価格表18件を照合しました。M6・M5 Proと一部のM4の部品番号は価格表に行がありません。ビンテージの扱い、Apple Trade Inの最大下取り額、付属品の条件も整理しています（2026年12月3日確認）。";
const PATH = "/mac/mac-mini/";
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
  "id": {
    "label": "Apple サポート「Mac miniのモデルを識別する」",
    "url": "https://support.apple.com/ja-jp/102852"
  },
  "mkn": {
    "label": "Mac買取ネット「Mac miniの買取価格表」",
    "url": "https://www.mac-kaitori.net/buy/mac-mini-price"
  },
  "rank": {
    "label": "Mac買取ネット「Macの状態ランクについて」",
    "url": "https://www.mac-kaitori.net/rank"
  },
  "ti": {
    "label": "Apple「Macの下取り額」",
    "url": "https://www.apple.com/jp/shop/browse/overlay/tradein_landing/mac_values"
  },
  "vin": {
    "label": "Apple サポート「保証期限の切れたApple製品の修理サービスを受ける」",
    "url": "https://support.apple.com/ja-jp/102772"
  }
};

const rows0: string[][] = [
  [
    "Mac mini（M6・2026年）",
    "Mac18,5",
    "macOS 27 Golden Gate",
    "行なし"
  ],
  [
    "Mac mini（M5 Pro・2026年）",
    "Mac17,16",
    "macOS 27 Golden Gate",
    "行なし"
  ],
  [
    "Mac mini（2024）",
    "Mac16,10／Mac16,11",
    "macOS 27 Golden Gate",
    "4件（MU9D3・MU9E3・MCYT4・MCX44）。MDAP4・MDAQ4・MDAY4は行なし"
  ],
  [
    "Mac mini（2023・M2）",
    "Mac14,3",
    "macOS 27 Golden Gate",
    "2件（MMFJ3・MMFK3）"
  ],
  [
    "Mac mini（2023・M2 Pro）",
    "Mac14,12",
    "macOS 27 Golden Gate",
    "1件（MNH73）"
  ],
  [
    "Mac mini（M1, 2020）",
    "Macmini9,1",
    "macOS 27 Golden Gate",
    "2件（MGNR3・MGNT3）"
  ],
  [
    "Mac mini（2018）",
    "Macmini8,1",
    "macOS Sequoia",
    "4件（MRTR2・MRTT2は「Late 2018」、MXNF2・MXNG2は「Early 2020」の表記）"
  ],
  [
    "Mac mini（Late 2014）",
    "Macmini7,1",
    "macOS Monterey",
    "3件（MGEM2・MGEN2・MGEQ2）"
  ],
  [
    "Mac mini（Late 2012）",
    "Macmini6,1／6,2",
    "macOS Catalina",
    "2件（MD388・MD389）。MD387は行なし"
  ]
];
const rows1: string[][] = [
  [
    "Mac mini（2018）の修理",
    "Appleの「全世界でのMacのビンテージ製品」に掲載"
  ],
  [
    "Mac mini（Late 2014）の修理",
    "同じくビンテージ製品に掲載"
  ],
  [
    "Mac mini（Late 2012）以前の修理",
    "オブソリート製品に掲載。Appleはオブソリート製品のハードウェア修理サービスを提供しないと説明"
  ],
  [
    "ビンテージの定義",
    "Appleが販売店への供給を停止した日から5年以上7年未満の製品"
  ]
];
const cards2: { t: string; d: string; href?: string }[] = [
  {
    "t": "電源ケーブルの欠品",
    "d": "減額対象となる付属品（使用に支障のある付属品）として、外箱、キーボード・マウス、デスクトップの場合は電源ケーブルが挙げられています。対象は新品購入時に標準付属していたもので、欠品しているものです。"
  },
  {
    "t": "付属品の欠品とランク",
    "d": "使用に支障のある付属品の欠品が1点以内ならAランクまたはBランクの範囲で、すべて欠品している場合は本体の状態にかかわらずCランクとされています。"
  },
  {
    "t": "ファンの音・異常発熱・認識しないメモリ",
    "d": "正常に動作しているように見えても、メモリやハードディスクの一部を認識していない、異常発熱する、ファンの音が異常に大きいといった異常があるものは、Jランク（故障品〜ジャンク品）に当たると記載されています。"
  },
  {
    "t": "ファームウェアパスワード",
    "d": "ファームウェアパスワードがかかっていて初期化できないなど、動作確認がとれないものもJランクの扱いです。"
  }
];
const rows3: string[][] = [
  [
    "Mac mini",
    "最大83,000円"
  ],
  [
    "iMac",
    "最大65,000円"
  ],
  [
    "Mac Studio",
    "最大211,000円"
  ]
];

const faqs = [
  {
    "q": "当サイトにMac miniの買取価格は掲載されていますか？",
    "a": "買取店の価格は掲載しておりません。構成と状態で分かれ、日々更新されるためです。Apple Trade Inの最大下取り額は、Appleの公式ページの掲載値です（2026年12月3日確認）。"
  },
  {
    "q": "M6やM5 ProのMac miniは買取に出せますか？",
    "a": "2026年12月3日時点のMac買取ネットのMac mini価格表には、M6とM5 Proの行がありませんでした。掲載のない構成の可否は、申し込み前に各社にご確認ください。"
  },
  {
    "q": "IntelのMac miniは、どのmacOSまで対応していますか？",
    "a": "Appleの識別ページでは、最終対応のオペレーティングシステムはMac mini（2018）がmacOS Sequoia、Mac mini（Late 2014）がmacOS Monterey、Mac mini（Late 2012）がmacOS Catalinaです（2026年12月3日確認）。"
  },
  {
    "q": "価格表にない部品番号のMac miniは売れませんか？",
    "a": "価格表に行がないことは、買取の対象外を意味するとは限りません。Mac買取ネットの案内メニューには「カスタマイズ品の買取」のページもあります。部品番号を控えて、対象かどうかをお問い合わせください。"
  }
];

const related = [
  {
    "href": "/mac/",
    "label": "Mac・MacBookの買取",
    "desc": "売却前の判断ポイントと宅配買取サービスの条件"
  },
  {
    "href": "/mac/imac/",
    "label": "iMacの買取",
    "desc": "年式ごとの最終対応macOSと付属品"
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
    "href": "/guide/pc-storage-shokyo/",
    "label": "パソコンのストレージ消去",
    "desc": "売る前のデータ消去"
  }
];

export default function MacMiniPage() {
  return (
    <>
      <JsonLd data={articleLd} />
      <JsonLd data={faqPageLd(faqs)} />
      <Breadcrumbs
        items={[
          { name: "ホーム", path: "/" },
          { name: "Mac・MacBookの買取", path: "/mac/" },
          { name: "Mac miniの買取", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">MAC MINI</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          Mac miniの買取｜部品番号で確かめる年式と、最終対応macOS・価格表の掲載範囲
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          Mac miniは外観が似た世代が多く、年式と構成は機種IDと部品番号で見分けます。本ページでは、Appleの識別ページに載っている部品番号とMac買取ネットのMac mini価格表18件を照合した結果と、状態ランク・付属品の条件、Apple Trade Inの扱いを、{CHECKED}に公式ページを開いて確認した内容で整理しています。Mac miniの買取店の金額は当サイトでは掲載しておりません。
          Appleの最大下取り額は、
          <Link href="/kaitori/apple-trade-in/" className="text-vermilion underline underline-offset-4">Apple Trade Inのページ</Link>
          に掲載しています。
        </p>

        <section className="mt-10 border-2 border-vermilion bg-chalk-warm p-6">
          <h2 className="font-display text-lg text-steel-900">2024年モデル7つの部品番号のうち、価格表に行があるのは4つでした</h2>
          <p className="mt-3 max-w-3xl text-sm leading-loose text-steel-800">
            Appleの識別ページの部品番号・最終対応のオペレーティングシステムと、Mac買取ネットの価格表（全18件）を当サイトで照合した表です。
          </p>
          <div className="mt-4 overflow-x-auto border border-chalk-line">
            <table className="spec-table">
              <thead><tr><th>Appleの名称</th><th>機種ID</th><th>最終対応のOS</th><th>価格表にある行</th></tr></thead>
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
            出典：<a href={SRC.id.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.id.label}</a>／<a href={SRC.mkn.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.mkn.label}</a>（{CHECKED}確認・当サイト照合）
          </p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">「Early 2020」と書かれたIntelモデルは、Appleの名称では「Mac mini（2018）」です</h2>
          <p className="mt-3 max-w-3xl text-sm leading-loose text-steel-800">
            Mac買取ネットの価格表でCore i3・Core i5の「Early 2020」と表記されているMXNF2J/A・MXNG2J/Aは、Appleの識別ページではMac mini（2018）の部品番号に含まれています。2020年の名が付くMac mini（M1, 2020）とはチップも最終対応のmacOSも異なるため、「このMacについて」のチップの表示で見分けてください。なお、18件のうち新品と中古品の上限金額が異なるのは2件で、いずれも2024年モデルのメモリ24GB（MCYT4・MCX44）でした。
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
            出典：<a href={SRC.id.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.id.label}</a>／<a href={SRC.mkn.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.mkn.label}</a>／<a href={SRC.vin.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.vin.label}</a>（{CHECKED}確認）
          </p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">Mac買取ネットの状態ランクで、Mac miniに関わる条件</h2>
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
          <h2 className="section-title mb-2">Apple Trade Inの最大下取り額は、Mac miniで83,000円と記載されています</h2>
          <p className="mt-3 max-w-3xl text-sm leading-loose text-steel-800">
            Appleの「Macの下取り額」の一覧では、Mac miniは最大83,000円、iMacは最大65,000円、Mac Studioは最大211,000円と記載されています。見積もり額は概算で、下取り額は新しいデバイスの購入が条件です。モデル別の内訳は一覧に示されていません。
          </p>
          <div className="mt-4 overflow-x-auto border border-chalk-line">
            <table className="spec-table">
              
              <tbody>
                {rows3.map((r) => (
                  <tr key={r.join("|")}>
                    <th className="w-48 md:w-64">{r[0]}</th><td>{r[1]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs leading-loose text-steel-500">
            出典：<a href={SRC.ti.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.ti.label}</a>（{CHECKED}確認）
          </p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-6">Mac miniの買取についてよくある質問</h2>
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
