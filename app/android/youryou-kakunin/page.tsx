import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "スマホの容量の確認方法とROM・RAMの違い｜Galaxy・AQUOS・XperiaなどAndroidの設定画面【2026年12月確認】";
const DESC =
  "スマホの容量（ROM）は写真やアプリを保存する場所、RAMはアプリを動かす作業場所です。Androidは「設定」→「ストレージ」、Galaxyは「バッテリーとデバイスケア」で確認します。Google・サムスン・シャープなどの公式ページをもとに整理しました（2026年12月16日確認）。";
const PATH = "/android/youryou-kakunin/";
const CHECKED = "2026年12月3日";
const RECHECKED = "2026年12月16日";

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
  dateModified: "2026-12-16",
  mainEntityOfPage: `${SITE_URL}${PATH}`,
  author: { "@type": "Organization", name: OPERATOR.name },
  publisher: { "@type": "Organization", name: SITE_NAME },
};

const SRC = {
  "g": {
    "label": "Android ヘルプ「Android デバイスの空き容量を増やす」",
    "url": "https://support.google.com/android/answer/7431795?hl=ja"
  },
  "sam": {
    "label": "Samsung Japan「携帯の容量を確認するには？」",
    "url": "https://www.samsung.com/jp/explore/special/smartphone-tips-04-storage/"
  },
  "ram": {
    "label": "Samsung Japan「スマホのメモリ（RAM）とは何？ROMとの違い」",
    "url": "https://www.samsung.com/jp/explore/special/smartphone-tips-69-ram/"
  },
  "au": {
    "label": "au オンラインマニュアル「ストレージの使用量を確認する」（Galaxy S24 SCG25）",
    "url": "https://www.au.com/online-manual/scg25/scg25_01/m_08_00_02.html"
  },
  "dcm": {
    "label": "ドコモ「空き容量の確認方法」",
    "url": "https://otasuke-robot.front.smt.docomo.ne.jp/android/space.html"
  },
  "shp": {
    "label": "シャープ COCORO STORE「RAM・ROMの選び方」",
    "url": "https://cocorostore.jp.sharp/smartdevice/article/ram-rom/"
  },
  "geo": {
    "label": "ゲオ「Galaxy S22」の買取価格の検索結果",
    "url": "https://buymobile.geo-online.co.jp/mitsumori/?search1=Galaxy%20S22"
  },
  "apple": {
    "label": "Apple サポート「売却、譲渡、下取りに出す前にやっておくべきこと」",
    "url": "https://support.apple.com/ja-jp/109511"
  },
  "net": {
    "label": "ネットオフ「買取基準と減額目安」",
    "url": "https://www.netoff.co.jp/mobilebuy/criteria/"
  }
};

const rows0: string[][] = [
  [
    "Google（Android ヘルプ）",
    "「設定」アプリ→「ストレージ」→カテゴリを選択"
  ],
  [
    "サムスン（Galaxy）",
    "「設定」→「バッテリーとデバイスケア」でストレージの使用状況を確認。端末によっては「設定」→「ストレージ」"
  ],
  [
    "au（Galaxy S24 SCG25）",
    "「設定」→「デバイスケア」→「ストレージ」。合計容量と空き容量を確認できると記載"
  ],
  [
    "ドコモ（Android 12・Xperia SO-41Bの画面例）",
    "アプリボタン→「設定」→「ストレージ」"
  ],
  [
    "シャープ（AQUOS）",
    "「設定」→「ストレージ」。使用量と、写真・動画・アプリなどの内訳が表示されると記載"
  ]
];
const rows1: string[][] = [
  [
    "ROM（ストレージ）",
    "写真・動画・アプリを保存する容量。電源を切ってもデータは残ります。シャープの例では128GB・256GB・512GB"
  ],
  [
    "RAM（メモリ）",
    "アプリを動かすためのメモリ。中のデータは一時的なもので、電源を切ると消えます。あとから増設はできません。シャープの例では4GB・6GB・8GB・12GB"
  ],
  [
    "microSDカード",
    "写真などの保存先を増やすもので、RAMの代わりにはならないとシャープが説明"
  ],
  [
    "表記どおりに使えない理由",
    "ROMの一部はシステムや初めから入っているアプリが使うため、128GBや256GBのすべてを写真や動画に使えるわけではないとシャープが説明"
  ]
];
const cards2: { t: string; d: string; href?: string }[] = [
  {
    "t": "Android 14以上では自動で空けられる設定があります",
    "d": "Androidヘルプには、「ストレージ」→「空き容量を増やす」のメニューの設定から「スマート ストレージ」をオンにすると、空き容量が少ないときにバックアップ済みの写真や動画を自動的に削除すると記載されています。手順の一部はAndroid 14以上でのみ動作すると注記されています。"
  },
  {
    "t": "「キャッシュを削除」と「ストレージを消去」は結果が異なります",
    "d": "キャッシュの削除は一時データのみですが、「ストレージを消去」はすべてのアプリデータを完全に削除します。ゲームなどは、アプリを削除するとアプリ内のデータも消えることがあるとシャープも案内しています。"
  },
  {
    "t": "移した写真は、開けることを確かめてから消します",
    "d": "シャープは、保存先で写真や動画を開けることを確かめてから本体のデータを削除するよう案内しています。保存先へコピーしただけでは、本体の空きは増えません。"
  }
];
const cards3: { t: string; d: string; href?: string }[] = [
  {
    "t": "買取で選ぶ容量はROMです",
    "d": "ゲオの「Galaxy S22」の検索結果では、商品名の角かっこに「256GB」のような本体容量が付き、RAMの表記はありません。同じ機種に複数の容量がある場合は、ストレージの画面の合計容量で確かめます。"
  },
  {
    "t": "microSDカードは本体の初期化とは別に取り出します",
    "d": "Appleの下取りでは、Androidを送る前に、データのバックアップ、アカウントからのサインアウト、消去に加えて、SIMカード・メモリカード・ケース・画面保護シートを取り外すよう案内されています。"
  },
  {
    "t": "初期化が終わっていない端末は対象外です",
    "d": "ネットオフは、初期化されずに送られたもの、アカウントやパスワードのロックが設定されているもの、おサイフケータイのメモリが残っているものを買取対象外としています。空き容量を増やすことではなく、初期化とアカウントの削除が必要です。"
  }
];

const faqs = [
  {
    "q": "スマホのROMとは何ですか？",
    "a": "写真・動画・アプリなどを保存する場所で、「ストレージ」や「本体の保存容量」とも呼ばれます。「128GB」「256GB」のように、スマホの容量として示される数字がROMです。"
  },
  {
    "q": "スマホのRAMとは何ですか？どこで確認できますか？",
    "a": "アプリを動かすときに使う、一時的な作業場所です。「設定」の中にあるメモリの項目を開くと使用量がわかるとサムスンが案内しています（2026年12月16日確認）。項目の場所は機種によって異なります。"
  },
  {
    "q": "Galaxy（サムスン）の容量はどこで確認できますか？",
    "a": "「設定」を開いて「バッテリーとデバイスケア」をタップすると、ストレージの使用状況が表示されます。端末によっては「設定」→「ストレージ」の場合もあるとサムスンが案内しています（2026年12月16日確認）。"
  },
  {
    "q": "Androidの空き容量はどこで確認できますか？",
    "a": "「設定」→「ストレージ」が基本です。Galaxyは「設定」の「バッテリーとデバイスケア」または「デバイスケア」の中にあります（Google・サムスン・auの公式ページ、2026年12月3日確認）。"
  },
  {
    "q": "合計容量が仕様より少なく見えるのはなぜですか？",
    "a": "シャープは、ROMの一部をシステムや初めから入っているアプリが使うため、表記のすべてを使えるわけではないと説明しています。"
  },
  {
    "q": "RAMが足りないときもストレージを空ければよいですか？",
    "a": "シャープは、保存する空きがなくなったときはROM、動きが重いときはRAMが関係すると説明しています。サムスンも、ストレージとメモリでは対処が異なると案内しています。"
  },
  {
    "q": "売る前に写真やアプリを消しておく必要はありますか？",
    "a": "バックアップを取り、Googleアカウントなどを削除してから初期化すれば、本体のデータはまとめて消去されます。1つずつ削除する必要はありません。microSDカードは別に取り出してください。"
  }
];

const related = [
  {
    "href": "/android/",
    "label": "Androidスマホの買取",
    "desc": "メーカーごとの準備と宅配買取サービスの条件"
  },
  {
    "href": "/android/redmi-note-11/",
    "label": "Redmi Note 11の買取",
    "desc": "64GBのNote 11と128GBのPro 5Gの見分け方"
  },
  {
    "href": "/android/kaitori-kakaku/",
    "label": "スマホの買取価格の調べ方",
    "desc": "Androidを含む4社の価格表示と減額の条件"
  },
  {
    "href": "/iphone/youryou-kakunin/",
    "label": "iPhoneの空き容量の確認",
    "desc": "本体容量・iCloudとの違いと機種別の容量"
  },
  {
    "href": "/guide/google-account-android/",
    "label": "Googleアカウントの削除",
    "desc": "Androidを初期化する前の手順"
  },
  {
    "href": "/guide/osaifu-keitai/",
    "label": "おサイフケータイの移行手順",
    "desc": "初期化前に済ませる手続き"
  },
  {
    "href": "/guide/data-shokyo/",
    "label": "売る前のデータ消去の手順",
    "desc": "初期化の順番"
  }
];

export default function AndroidYouryouPage() {
  return (
    <>
      <JsonLd data={articleLd} />
      <JsonLd data={faqPageLd(faqs)} />
      <Breadcrumbs
        items={[
          { name: "ホーム", path: "/" },
          { name: "Androidスマホの買取", path: "/android/" },
          { name: "Androidの容量の確認", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">ANDROID STORAGE</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          スマホの容量の確認方法とROM・RAMの違い｜Androidのメーカー別の設定画面
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          Androidスマホは、メーカーやOSのバージョンによって容量を確認する画面の名称が異なります。また、仕様に並ぶROMとRAMは役割が違い、買取の申し込みで選ぶ「容量」はROM（本体の保存容量）に当たります。本ページでは、Google・サムスン・シャープ・ドコモ・auの公式ページで確認した内容を整理しています。
        </p>

        <section className="mt-10 border-2 border-vermilion bg-chalk-warm p-6">
          <h2 className="font-display text-lg text-steel-900">基本は「設定」→「ストレージ」、Galaxyは「デバイスケア」の中にあります</h2>
          <p className="mt-3 max-w-3xl text-sm leading-loose text-steel-800">
            各社の公式ページに記載された手順です。機種やOSのバージョンによって表示は異なります。
          </p>
          <div className="mt-4 overflow-x-auto border border-chalk-line">
            <table className="spec-table">
              <thead><tr><th>案内元</th><th>手順</th></tr></thead>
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
            出典：<a href={SRC.g.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.g.label}</a>／<a href={SRC.sam.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.sam.label}</a>／<a href={SRC.au.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.au.label}</a>／<a href={SRC.dcm.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.dcm.label}</a>／<a href={SRC.shp.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.shp.label}</a>（{CHECKED}確認）
          </p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">スマホのROMとは・RAMとは：保存する場所と、作業する場所の違い</h2>
          <p className="mt-3 max-w-3xl text-sm leading-loose text-steel-800">
            シャープの案内では、仕様にあるROMは「ストレージ」「内部ストレージ」「本体の保存容量」とも呼ばれ、RAMとは役割が違うと説明されています。Googleも、ストレージはデータが保存される場所、メモリはアプリやシステムが実行される場所と区別しています。サムスンは、RAMを作業する机の広さ、ROMを道具をしまう引き出しに例えています。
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
            出典：<a href={SRC.shp.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.shp.label}</a>（{CHECKED}確認）／<a href={SRC.g.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.g.label}</a>／<a href={SRC.ram.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.ram.label}</a>（{RECHECKED}確認）
          </p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">空き容量を増やすときに気をつけたいこと</h2>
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
            出典：<a href={SRC.g.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.g.label}</a>／<a href={SRC.shp.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.shp.label}</a>（{CHECKED}確認）
          </p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">売却の前に、本体容量とmicroSDカードを確かめます</h2>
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
            出典：<a href={SRC.geo.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.geo.label}</a>／<a href={SRC.apple.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.apple.label}</a>／<a href={SRC.net.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.net.label}</a>（{CHECKED}確認）
          </p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-6">Androidの容量についてよくある質問</h2>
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
