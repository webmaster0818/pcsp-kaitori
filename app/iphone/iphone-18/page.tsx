import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "iPhone 18の買取｜18 ProとPro Maxで異なる、未使用と中古の差【価格一覧160件・2026年12月3日確認】";
const DESC =
  "iPhone 18の買取の対象は、確認時点でiPhone 18 Proと18 Pro Maxの2機種です。ゲオの価格一覧160件から、容量ごとの未使用と中古の差を集計し、日本のモデル番号、ネットオフの条件、Apple Trade Inの扱いを整理しています（2026年12月3日確認）。";
const PATH = "/iphone/iphone-18/";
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
    "label": "ゲオ「iPhone18」の買取価格の検索結果",
    "url": "https://buymobile.geo-online.co.jp/mitsumori/?search1=iPhone18"
  },
  "net": {
    "label": "ネットオフ「iPhone 18 シリーズ」",
    "url": "https://www.netoff.co.jp/mobilebuy/smartphone/iphone/iphone18/"
  },
  "netp": {
    "label": "ネットオフ「iPhone 18 Pro 買取」",
    "url": "https://www.netoff.co.jp/mobilebuy/smartphone/iphone/iphone18/iphone18pro.html"
  },
  "crit": {
    "label": "ネットオフ「買取基準と減額目安」",
    "url": "https://www.netoff.co.jp/mobilebuy/criteria/"
  },
  "id": {
    "label": "Apple「iPhoneのモデルを識別する」",
    "url": "https://support.apple.com/ja-jp/108044"
  },
  "spec": {
    "label": "Apple「iPhone 18 ProとiPhone 18 Pro Max 仕様」",
    "url": "https://www.apple.com/jp/iphone-18-pro/specs/"
  },
  "before": {
    "label": "Apple「iPhoneやiPadを売却、譲渡、下取りに出す前にやっておくべきこと」",
    "url": "https://support.apple.com/ja-jp/109511"
  },
  "ti": {
    "label": "Apple「Apple Trade In」（2026年12月16日確認）",
    "url": "https://www.apple.com/jp/shop/trade-in"
  },
  "nico": {
    "label": "にこスマ買取「iPhoneの買取価格一覧」",
    "url": "https://www.nicosuma.com/sell/smartphone/iphone"
  }
};

const rows0: string[][] = [
  [
    "256GB",
    "約88.4%",
    "約79.5%"
  ],
  [
    "512GB",
    "約86.4%",
    "約82.4%"
  ],
  [
    "1TB",
    "約87.3%",
    "約83.9%"
  ],
  [
    "2TB",
    "約88.2%",
    "約93.1%"
  ]
];
const rows1: string[][] = [
  [
    "日本のモデル番号",
    "A3713",
    "A3716"
  ],
  [
    "容量",
    "256GB・512GB・1TB・2TB",
    "256GB・512GB・1TB・2TB"
  ],
  [
    "ディスプレイ",
    "6.3インチ",
    "6.9インチ"
  ],
  [
    "サイズ",
    "150.0×71.9×8.75mm",
    "163.4×78.0×8.75mm"
  ],
  [
    "重量",
    "211g",
    "249g"
  ],
  [
    "SIM",
    "デュアルeSIM（物理SIM非対応）",
    "デュアルeSIM（物理SIM非対応）"
  ],
  [
    "色",
    "ブラック・シルバー・グレイシャー・バーガンディ",
    "ブラック・シルバー・グレイシャー・バーガンディ"
  ]
];
const cards2: { t: string; d: string; href?: string }[] = [
  {
    "t": "ネットオフ スマホ買取",
    "d": "「iPhone 18 シリーズ」の一覧は、18 Pro Maxと18 Proの2機種です。容量と5段階の状態を選ぶ形式で、未開封品は外箱が未開封のものに限られ、購入時から外箱が開封されている商品、交換品、整備済み製品、刻印のあるものは未開封品の対象外です。同じ機種を複数台送る場合は、サイト記載の価格での買取が難しい場合があるとされています。",
    "href": "/kaitori/netoff/"
  },
  {
    "t": "Apple Trade In",
    "d": "公式ページに機種別の最大額が示されているのはiPhone 17 Pro Max・17 Pro・iPhone Air・17の4機種で、18 Pro・18 Pro Maxの額は載っていませんでした。"
  },
  {
    "t": "にこスマ買取",
    "d": "iPhoneの買取価格一覧に、18 Pro・18 Pro Maxの掲載は見当たりませんでした。",
    "href": "/kaitori/nicosuma-kaitori/"
  }
];
const cards3: { t: string; d: string; href?: string }[] = [
  {
    "t": "未開封のまま売るか、使ってから売るかを決める",
    "d": "ゲオの行では、未使用と中古の差が容量と機種で異なります。未使用で売る場合は、外箱を開けずに各社の「未使用」「未開封」の条件を先に確認します。ネットオフは、未開封・未使用品で入手経路を確認する場合があるとしています。"
  },
  {
    "t": "モデル番号と容量を控える",
    "d": "「設定」→「一般」→「情報」で、A3713（18 Pro）かA3716（18 Pro Max）かを確認します。"
  },
  {
    "t": "バッテリーの最大容量と外箱を確かめる",
    "d": "ネットオフの基準では、美品・使用感小・キズありの3段階でiPhoneの最大容量85%以上を条件の1つとしており、80%を下回る場合や劣化の表示がある場合は減額率60〜80%（最低保証の対象外）です。箱や充電ケーブルなど新品時の付属品がない場合は、若干の減額とされています。"
  },
  {
    "t": "通信事業者で買った場合は利用制限を確かめる",
    "d": "ネットオフはネットワーク利用制限が「×」の端末を買取の対象外としています。分割払いが残っている場合は、契約先のページでIMEIを入力して判定を確認します。"
  },
  {
    "t": "サインアウトし、eSIMごと消去する",
    "d": "Appleは売却・下取りの前に、バックアップ、iCloudとストアからのサインアウト、「すべてのコンテンツと設定を消去」を行うよう案内しています。eSIMを搭載したデバイスでは、デバイスとeSIMプロファイルを消去する選択肢を選びます。新しい端末への回線の移行を先に済ませておくと、通信が途切れる心配がありません。",
    "href": "/guide/data-shokyo/"
  }
];

const faqs = [
  {
    "q": "当サイトにiPhone 18 Proの買取価格は掲載されていますか？",
    "a": "本ページには買取店の価格を掲載しておりません。状態で分かれ、日々更新されるためです。iPhone 18 ProとiPhone 18 Pro Maxの買取価格は、「古本市場の買取価格表」と「大黒屋の買取価格表」に掲載しています。本ページでは、価格の行の分かれ方と、各社の公式の条件を整理しています。"
  },
  {
    "q": "標準のiPhone 18も買取の対象ですか？",
    "a": "2026年12月3日の時点では、Appleの識別ページ、ゲオの検索結果、ネットオフのiPhone 18シリーズの一覧のいずれにも、Pro・Pro Max以外のiPhone 18は掲載されていませんでした。"
  },
  {
    "q": "色やキャリアで金額は変わりますか？",
    "a": "ゲオの検索結果160件では、同じ機種・同じ容量なら、4色と5つのキャリア区分のすべてで同じ金額でした。ネットオフもカラーによる違いはないとしています（2026年12月3日確認）。"
  },
  {
    "q": "18 ProはApple Trade Inで下取りできますか？",
    "a": "2026年12月16日に確認したApple Trade Inのページには、18 Pro・18 Pro Maxの下取り額は載っていませんでした。対象かどうかはAppleの見積もり画面でご確認ください。"
  }
];

const related = [
  {
    "href": "/iphone/iphone-duo/",
    "label": "iPhone Duoの買取",
    "desc": "折りたたみ端末を売る前の確認"
  },
  {
    "href": "/iphone/iphone-17/",
    "label": "iPhone 17の買取",
    "desc": "17・17 Pro・17 Pro Max・17eの見分け方"
  },
  {
    "href": "/iphone/iphone-air/",
    "label": "iPhone Airの買取",
    "desc": "eSIMのみの端末を売る前の手順"
  },
  {
    "href": "/iphone/",
    "label": "iPhoneの買取",
    "desc": "売却前の準備と宅配買取サービスの条件"
  },
  {
    "href": "/iphone/kaitori-kakaku/",
    "label": "iPhoneの買取価格の調べ方",
    "desc": "6社の価格表示と状態ランク・バッテリーの条件"
  },
  {
    "href": "/guide/activation-lock/",
    "label": "アクティベーションロックの解除",
    "desc": "「探す」のオフと遠隔での解除"
  },
  {
    "href": "/situation/kowareta/",
    "label": "壊れた・起動しない端末の売り方",
    "desc": "故障品の売り方と処分先"
  }
];

export default function Iphone18Page() {
  return (
    <>
      <JsonLd data={articleLd} />
      <JsonLd data={faqPageLd(faqs)} />
      <Breadcrumbs
        items={[
          { name: "ホーム", path: "/" },
          { name: "iPhoneの買取", path: "/iphone/" },
          { name: "iPhone 18の買取", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">IPHONE 18 PRO</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          iPhone 18の買取｜18 Proと18 Pro Maxの見分け方と、開封前後で変わる価格の差
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          Appleの識別ページに掲載されているiPhone 18は、{CHECKED}の時点でiPhone 18 Proと18 Pro Maxの2機種で、「iPhone 18」という名称の機種の掲載はありませんでした。本ページでは、この2機種について、Apple・ゲオ・ネットオフ・にこスマ買取の公式ページで確認した内容と、ゲオの検索結果160件を当サイトで集計した結果を整理しています。買取店の金額は本ページには掲載しておりません。
          iPhone 18 ProとiPhone 18 Pro Maxの買取価格は、
          <Link href="/kaitori/furuichi/" className="text-vermilion underline underline-offset-4">古本市場の買取価格表</Link>
          と
          <Link href="/kaitori/daikoku-mobile/" className="text-vermilion underline underline-offset-4">大黒屋の買取価格表</Link>
          に掲載しています。
        </p>

        <section className="mt-10 border-2 border-vermilion bg-chalk-warm p-6">
          <h2 className="font-display text-lg text-steel-900">18 Pro Maxは、容量が小さいほど未使用と中古の差が大きくなっています</h2>
          <p className="mt-3 max-w-3xl text-sm leading-loose text-steel-800">
            ゲオで「iPhone18」を検索した結果（160件）を当サイトで集計しました。1つの容量につき20件（色4 × キャリア区分5）で、色とキャリア区分による金額の違いはありませんでした。数値は、未使用の金額に対する中古の上限の割合です。
          </p>
          <div className="mt-4 overflow-x-auto border border-chalk-line">
            <table className="spec-table">
              <thead>
                <tr><th>容量</th><th>iPhone 18 Pro</th><th>iPhone 18 Pro Max</th></tr>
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
            中古の下限は、160件すべてで上限の80%でした。18 Pro Maxの256GBは、開封や使用による差が最も大きい行です。
          </p>
          <p className="mt-3 text-xs leading-loose text-steel-500">
            出典：<a href={SRC.geo.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.geo.label}</a>（{CHECKED}確認）
          </p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">Appleの公式ページで確認できる2機種の違い</h2>
          <div className="mt-4 overflow-x-auto border border-chalk-line">
            <table className="spec-table">
              <thead>
                <tr><th>項目</th><th>iPhone 18 Pro</th><th>iPhone 18 Pro Max</th></tr>
              </thead>
              <tbody>
                {rows1.map((r) => (
                  <tr key={r.join("|")}>
                    <th>{r[0]}</th><td>{r[1]}</td><td>{r[2]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 max-w-3xl text-sm leading-loose text-steel-800">
            識別ページでは、日本のモデルにSIMトレイがない一方、「その他の国や地域」のモデルには左側面のSIMトレイがあると記載されています。海外で購入した端末は、モデル番号で確認します。
          </p>
          <p className="mt-3 text-xs leading-loose text-steel-500">
            出典：<a href={SRC.id.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.id.label}</a>／<a href={SRC.spec.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.spec.label}</a>（{CHECKED}確認）
          </p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">ネットオフ・Apple・にこスマ買取での扱い</h2>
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
            出典：<a href={SRC.net.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.net.label}</a>／<a href={SRC.netp.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.netp.label}</a>／<a href={SRC.crit.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.crit.label}</a>／<a href={SRC.ti.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.ti.label}</a>／<a href={SRC.nico.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.nico.label}</a>（{CHECKED}確認）
          </p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">iPhone 18 Pro・Pro Maxを売る前の手順</h2>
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
            出典：<a href={SRC.geo.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.geo.label}</a>／<a href={SRC.id.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.id.label}</a>／<a href={SRC.crit.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.crit.label}</a>／<a href={SRC.before.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.before.label}</a>（{CHECKED}確認）
          </p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-6">iPhone 18の買取についてよくある質問</h2>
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
