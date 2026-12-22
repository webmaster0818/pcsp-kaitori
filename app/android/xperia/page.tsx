import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "Xperiaの買取｜シリーズ別の価格一覧397件とドコモ版17機種の修理受付【2026年12月4日確認】";
const DESC =
  "Xperiaの買取について、ゲオの価格一覧397件をシリーズ別に集計し、SIMフリー版とキャリア版の金額が分かれる機種を整理しました。ドコモ版17機種の修理受付、ネットオフ35機種・にこスマ買取39機種の掲載状況も確認しています（2026年12月4日確認）。";
const PATH = "/android/xperia/";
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
    "label": "ネットオフ「Xperia 買取」の機種一覧",
    "url": "https://www.netoff.co.jp/mobilebuy/smartphone/xperia/"
  },
  "nico": {
    "label": "にこスマ買取「Xperiaの買取価格」",
    "url": "https://www.nicosuma.com/sell/smartphone/xperia"
  },
  "crit": {
    "label": "ネットオフ「買取基準と減額目安」",
    "url": "https://www.netoff.co.jp/mobilebuy/criteria/"
  },
  "d1": {
    "label": "NTTドコモ「Xperia 1 III SO-51B サポート情報」",
    "url": "https://www.docomo.ne.jp/support/product/so51b/"
  },
  "d2": {
    "label": "NTTドコモ「Xperia 1 IV SO-51C サポート情報」",
    "url": "https://www.docomo.ne.jp/support/product/so51c/"
  },
  "d3": {
    "label": "NTTドコモ「Xperia 1 VI SO-51E サポート情報」",
    "url": "https://www.docomo.ne.jp/support/product/so51e/"
  },
  "d4": {
    "label": "NTTドコモ「Xperia 10 VIII SO-52G サポート情報」",
    "url": "https://www.docomo.ne.jp/support/product/so52g/"
  }
};

const rows0: string[][] = [
  [
    "Xperia 1",
    "112件"
  ],
  [
    "Xperia 10",
    "112件"
  ],
  [
    "Xperia 5",
    "73件"
  ],
  [
    "Xperia Ace",
    "22件"
  ],
  [
    "Xperia 8",
    "16件"
  ],
  [
    "Xperia PRO",
    "2件"
  ],
  [
    "型番がSGPで始まる端末・Xperia Tablet",
    "33件"
  ],
  [
    "その他（Z5・XZ2 Compact・Z2など）",
    "27件"
  ]
];
const rows1: string[][] = [
  [
    "同じ容量で、キャリア版とSIMフリー版が同じ金額",
    "Xperia 1 VIII（256GB）・1 VI（256GB）・10 VIII・10 VII・10 II"
  ],
  [
    "同じ容量で、SIMフリー版のほうが高い",
    "Xperia 10 VI（楽天モバイル版はキャリア版と同じ）・10 V・10 IV（10 Vと10 IVは楽天モバイル版もSIMフリー版と同じ）"
  ],
  [
    "同じ容量で、au版だけ低い",
    "Xperia 1 VII（256GB。SIMフリー・docomo・SoftBankは同じ）"
  ],
  [
    "SIMフリー版は容量が大きく、金額も高い",
    "Xperia 1 V・1 IV・1 III（256GBと512GB）、5 V・5 IV・5 III・5 II・1 II（128GBと256GB）"
  ]
];
const rows2: string[][] = [
  [
    "Xperia 1 II（SO-51A）",
    "2020年6月18日",
    "終了"
  ],
  [
    "Xperia 5 II（SO-52A）",
    "2020年11月12日",
    "終了"
  ],
  [
    "Xperia 10 III（SO-52B）",
    "2021年6月18日",
    "終了"
  ],
  [
    "Xperia 1 III（SO-51B）",
    "2021年7月9日",
    "終了"
  ],
  [
    "Xperia 5 III（SO-53B）",
    "2021年11月12日",
    "2027年8月末で終了予定"
  ],
  [
    "Xperia 1 IV（SO-51C）",
    "2022年6月3日",
    "2027年3月末で終了予定"
  ],
  [
    "Xperia Ace III（SO-53C）",
    "2022年6月10日",
    "2028年3月末で終了予定"
  ],
  [
    "Xperia 10 IV（SO-52C）",
    "2022年7月8日",
    "2028年1月末で終了予定"
  ],
  [
    "Xperia 5 IV（SO-54C）",
    "2022年10月21日",
    "2027年3月末で終了予定"
  ],
  [
    "Xperia 1 V（SO-51D）",
    "2023年6月16日",
    "2028年9月末で終了予定"
  ],
  [
    "Xperia 10 V（SO-52D）",
    "2023年7月6日",
    "2028年3月末で終了予定"
  ],
  [
    "Xperia 5 V（SO-53D）",
    "2023年10月13日",
    "2028年7月末で終了予定"
  ],
  [
    "Xperia 1 VI（SO-51E）",
    "2024年6月7日",
    "2029年3月末で終了予定"
  ],
  [
    "Xperia 10 VI（SO-52E）",
    "2024年7月5日",
    "受付可能（終了予定の記載なし）"
  ],
  [
    "Xperia 1 VII（SO-51F）",
    "2025年6月5日",
    "受付可能（終了予定の記載なし）"
  ],
  [
    "Xperia 10 VII（SO-52F）",
    "2025年10月9日",
    "受付可能（終了予定の記載なし）"
  ],
  [
    "Xperia 1 VIII（SO-51G）",
    "2026年6月11日",
    "受付可能（終了予定の記載なし）"
  ]
];
const cards3: { t: string; d: string; href?: string }[] = [
  {
    "t": "ネットオフ スマホ買取",
    "d": "Xperiaの機種一覧から、1・10・5・8・Ace・PRO・XZの7シリーズ、35機種のページへ進めます。Xperia 1 VIIIと10 VIIIのページもあります。",
    "href": "/kaitori/netoff/"
  },
  {
    "t": "にこスマ買取",
    "d": "39機種が一覧に掲載され、最も新しい機種はXperia 10 VIIと1 VIIでした。1 VII・1 V・1 IVは、RAM 16GBの512GBモデルが別の機種として掲載されています。古い機種はXperia Z4まで金額の表示があります。",
    "href": "/kaitori/nicosuma-kaitori/"
  }
];
const cards4: { t: string; d: string; href?: string }[] = [
  {
    "t": "型番と容量を確かめる",
    "d": "端末情報で型番を確認します。近年の機種では、SO-はドコモ、SOGはau、A＋数字＋SOはソフトバンク、XQ-はSIMフリー・楽天モバイルの行に掲載されていました。"
  },
  {
    "t": "SIMカード・microSDカードを抜く",
    "d": "ネットオフは、SIMカードトレイなど本体の基本動作に必要な付属品の欠品を、60〜80%の減額の対象としています。カードを抜いた後、トレイは本体に戻します。"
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
    "q": "当サイトにXperiaの買取価格は掲載されていますか？",
    "a": "本ページには買取店の価格を掲載しておりません。状態で分かれ、日々更新されるためです。Xperia 1 VI・10 V・10 IVの新品の買取価格は、「大黒屋の買取価格表」に掲載しています。本ページでは、シリーズと販路による行の分かれ方と、各社の掲載状況を整理しています。"
  },
  {
    "q": "SIMフリー版のXperiaはキャリア版より高いですか？",
    "a": "機種によります。ゲオの一覧では、Xperia 10 VI・10 V・10 IVは同じ容量でもSIMフリー版が高く、Xperia 1 VIII・1 VI（256GB）・10 VIII・10 VIIは同じ金額でした（2026年12月4日確認）。"
  },
  {
    "q": "修理受付が終了したXperiaも売れますか？",
    "a": "ゲオとにこスマ買取の一覧には、ドコモが修理受付を終了したXperia 1 II・5 II・10 III・1 IIIの行があります（2026年12月4日確認）。"
  },
  {
    "q": "Xperia Tabletも売れますか？",
    "a": "ゲオの検索結果には、Xperia Tabletなど型番がSGPで始まる端末を含む33件がありました。"
  }
];

const related = [
  { href: "/android/xperia-1-vii/", label: "Xperia 1 VIIの買取", desc: "ドコモ版SO-51Fの無償交換の対象確認と仕様" },
  { href: "/android/xperia-1-vi/", label: "Xperia 1 VIの買取", desc: "メモリと容量で3段に分かれるXQ-EC44の価格の行" },
  { href: "/android/xperia-1/", label: "Xperia 1（初代）の買取", desc: "ドコモ版SO-03Lの仕様と修理受付の終了" },
  { href: "/android/xperia-10-ii/", label: "Xperia 10 IIの買取", desc: "ドコモ版SO-41Aの仕様と修理受付の終了" },
  { href: "/android/xperia-xz2/", label: "Xperia XZ2の買取", desc: "ドコモ版SO-03Kの4色の仕様と同梱品" },
  { href: "/android/xperia-10-iii/", label: "Xperia 10 IIIの買取", desc: "ドコモ版SO-52Bの5G対応の仕様と修理受付の終了" },
  { href: "/android/xperia-xz2-premium/", label: "Xperia XZ2 Premiumの買取", desc: "ドコモ版SO-04Kの4Kディスプレイと2色" },
  { href: "/android/xperia-xz2-compact/", label: "Xperia XZ2 Compactの買取", desc: "ドコモ版SO-05Kの約5.0インチの仕様と4色" },
  { href: "/android/xperia-xz1-compact/", label: "Xperia XZ1 Compactの買取", desc: "ドコモ版SO-02Kの約4.6インチの仕様" },
  { href: "/android/xperia-10-v/", label: "Xperia 10 Vの買取", desc: "4つの型番20件が同額の価格の行と前後の世代との差" },
  { href: "/android/xperia-10-vi/", label: "Xperia 10 VIの買取", desc: "同じXQ-ES44でも分かれる価格の行" },
  {
    "href": "/android/xperia-1-v/",
    "label": "Xperia 1 Vの買取",
    "desc": "キャリア版256GBとSIMフリー版512GBの価格の行"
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
    "href": "/android/xperia-5-iii/",
    "label": "Xperia 5 IIIの買取",
    "desc": "キャリア版とSIMフリー版XQ-BQ42で分かれる価格の行"
  },
  {
    "href": "/android/xperia-ace-iii/",
    "label": "Xperia Ace IIIの買取",
    "desc": "SO-53C・SOG08・A203SOの価格の行"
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

export default function XperiaPage() {
  return (
    <>
      <JsonLd data={articleLd} />
      <JsonLd data={faqPageLd(faqs)} />
      <Breadcrumbs
        items={[
          { name: "ホーム", path: "/" },
          { name: "Androidスマホの買取", path: "/android/" },
          { name: "Xperiaの買取", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">XPERIA</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          Xperiaの買取｜シリーズ・販路で分かれる価格の行と、修理受付の状況
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          Xperiaは、1・5・10・Aceなどのシリーズがあり、同じ機種でもキャリア版とSIMフリー版で型番と容量が異なります。本ページでは、ゲオ、ネットオフ、にこスマ買取、NTTドコモの公式ページを{CHECKED}に開いて確認した内容と、ゲオの検索結果397件を当サイトで集計した結果を整理しています。買取店の金額は本ページには掲載しておりません。
          Xperia 1 VI・10 V・10 IVの新品の買取価格は、
          <Link href="/kaitori/daikoku-mobile/" className="text-vermilion underline underline-offset-4">大黒屋の買取価格表</Link>
          に掲載しています。
        </p>

        <section className="mt-10 border-2 border-vermilion bg-chalk-warm p-6">
          <h2 className="font-display text-lg text-steel-900">ゲオの397件は、1シリーズと10シリーズで半数を超えます</h2>
          <p className="mt-3 max-w-3xl text-sm leading-loose text-steel-800">
            ゲオで「Xperia」を検索した結果（397件）を、機種名からシリーズ別に当サイトで集計したものです。1件は機種・販路・容量・色の組み合わせです。
          </p>
          <div className="mt-4 overflow-x-auto border border-chalk-line">
            <table className="spec-table">
              <thead>
                <tr><th>シリーズ</th><th>件数</th></tr>
              </thead>
              <tbody>
                {rows0.map((r) => (
                  <tr key={r.join("|")}>
                    <th>{r[0]}</th><td>{r[1]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 max-w-3xl text-sm leading-loose text-steel-800">
            区分の内訳は、docomo 87件、au/UQ mobile 75件、SoftBank/Y! mobile 58件、楽天モバイル 22件、その他（SIMフリーなど）155件でした。
          </p>
          <p className="mt-3 text-xs leading-loose text-steel-500">
            出典：<a href={SRC.geo.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.geo.label}</a>（{CHECKED}確認）
          </p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">SIMフリー版とキャリア版の金額が分かれる機種・分かれない機種</h2>
          <p className="mt-3 max-w-3xl text-sm leading-loose text-steel-800">
            Xperiaでは、SIMフリー版のほうが容量の大きい機種が多く、金額の差が容量によるのか販路によるのかは機種で異なります。ゲオの一覧で確認した結果です。
          </p>
          <div className="mt-4 overflow-x-auto border border-chalk-line">
            <table className="spec-table">
              <thead>
                <tr><th>分かれ方</th><th>機種</th></tr>
              </thead>
              <tbody>
                {rows1.map((r) => (
                  <tr key={r.join("|")}>
                    <th>{r[0]}</th><td>{r[1]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 max-w-3xl text-sm leading-loose text-steel-800">
            Xperia 5 Vと5 IVは、楽天モバイル版がSIMフリー版と同じ型番（XQ-DE44・XQ-CQ44）ですが、容量は128GBで、キャリア版と同じ金額でした。型番だけで行を選ばず、容量も合わせて確認する必要があります。
          </p>
          <p className="mt-3 text-xs leading-loose text-steel-500">
            出典：<a href={SRC.geo.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.geo.label}</a>（{CHECKED}確認）
          </p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">ドコモ版17機種の修理受付の状況</h2>
          <p className="mt-3 max-w-3xl text-sm leading-loose text-steel-800">
            NTTドコモの製品別サポート情報を1機種ずつ開いて確認した内容です。終了した機種では、故障修理の受付とソフトウェアアップデートの配信等を終了していると記載されています。
          </p>
          <div className="mt-4 overflow-x-auto border border-chalk-line">
            <table className="spec-table">
              <thead>
                <tr><th>機種（型番）</th><th>発売日</th><th>修理受付</th></tr>
              </thead>
              <tbody>
                {rows2.map((r) => (
                  <tr key={r.join("|")}>
                    <th>{r[0]}</th><td>{r[1]}</td><td>{r[2]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 max-w-3xl text-sm leading-loose text-steel-800">
            発売の順と終了の順は一致しません。2021年11月発売のXperia 5 IIIは2027年8月末までの予定で、2022年発売のXperia 1 IV・5 IV（2027年3月末）より後です。2026年10月8日発売のXperia 10 VIII（SO-52G）も受付可能でした。
          </p>
          <p className="mt-3 text-xs leading-loose text-steel-500">
            出典：<a href={SRC.d1.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.d1.label}</a>／<a href={SRC.d2.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.d2.label}</a>／<a href={SRC.d3.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.d3.label}</a>／<a href={SRC.d4.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.d4.label}</a>（{CHECKED}確認）
          </p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">ネットオフ・にこスマ買取の掲載状況</h2>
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
          <h2 className="section-title mb-2">Xperiaを売る前の手順</h2>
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
            出典：<a href={SRC.geo.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.geo.label}</a>／<a href={SRC.crit.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.crit.label}</a>（{CHECKED}確認）
          </p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-6">Xperiaの買取についてよくある質問</h2>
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
