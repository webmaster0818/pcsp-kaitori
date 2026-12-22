import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "Pixel 9の買取｜9・9a・9 Pro・XL・Foldの見分け方と、価格一覧125件の内訳【2026年12月3日確認】";
const DESC =
  "Pixel 9は、ゲオの価格一覧で容量だけが金額を分け、キャリアの差はありませんでした。一方、Pixel 9aの128GBはキャリア区分で分かれます。シリーズ125件の内訳、ドコモの修理受付、Googleのアップデート期間を整理しています（2026年12月3日確認）。";
const PATH = "/android/pixel-9/";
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
    "label": "ゲオ「Pixel 9」の買取価格の検索結果",
    "url": "https://buymobile.geo-online.co.jp/mitsumori/?search1=Pixel+9"
  },
  "net": {
    "label": "ネットオフ「Google Pixel 9 買取」",
    "url": "https://www.netoff.co.jp/mobilebuy/smartphone/googlepixel/googlepixel9/googlepixel9.html"
  },
  "nico": {
    "label": "にこスマ買取「Pixel 9の買取価格一覧」",
    "url": "https://www.nicosuma.com/sell/smartphone/pixel/pixel-9"
  },
  "crit": {
    "label": "ネットオフ「買取基準と減額目安」",
    "url": "https://www.netoff.co.jp/mobilebuy/criteria/"
  },
  "dcm": {
    "label": "NTTドコモ「Google Pixel 9 サポート情報」",
    "url": "https://www.docomo.ne.jp/support/product/pixel9/"
  },
  "dcmp": {
    "label": "NTTドコモ「Google Pixel 9 Pro サポート情報」",
    "url": "https://www.docomo.ne.jp/support/product/pixel9pro/"
  },
  "dcma": {
    "label": "NTTドコモ「Google Pixel 9a サポート情報」",
    "url": "https://www.docomo.ne.jp/support/product/pixel9a/"
  },
  "spec": {
    "label": "Google Pixel ヘルプ（技術仕様）",
    "url": "https://support.google.com/pixelphone/answer/7158570?hl=ja"
  },
  "upd": {
    "label": "Google Pixel ヘルプ（アップデートの提供期間）",
    "url": "https://support.google.com/pixelphone/answer/4457705?hl=ja"
  },
  "rst": {
    "label": "Google Pixel ヘルプ「Google Pixel を出荷時の設定にリセットする方法」",
    "url": "https://support.google.com/pixelphone/answer/4596836?hl=ja"
  }
};

const rows0: string[][] = [
  [
    "Pixel 9",
    "26件",
    "容量（128GB・256GB）。docomo・au/UQ mobile・SoftBank/Y! mobile・その他の区分では同じ金額"
  ],
  [
    "Pixel 9a",
    "34件",
    "容量に加え、128GBのみ区分で分かれる（楽天モバイル・その他が、docomo・au・SoftBankより高い）"
  ],
  [
    "Pixel 9 Pro",
    "29件",
    "容量（128GB・256GB・512GB）"
  ],
  [
    "Pixel 9 Pro XL",
    "25件",
    "容量（128GB・256GB・512GB）"
  ],
  [
    "Pixel 9 Pro Fold",
    "11件",
    "容量（256GB・512GB）"
  ]
];
const rows1: string[][] = [
  [
    "ドコモ版Pixel 9",
    "2024年8月22日発売・生産終了。修理受付は2028年12月末で終了予定"
  ],
  [
    "ドコモ版Pixel 9 Pro",
    "2024年9月4日発売・生産終了。修理受付は2028年12月末で終了予定"
  ],
  [
    "ドコモ版Pixel 9a",
    "2025年4月16日発売。修理受付は2030年1月末で終了予定"
  ],
  [
    "アップデート",
    "Pixel 8以降は、米国のGoogle Storeでの販売開始日から7年間（Pixel 9・9a・9 Pro・9 Pro XL・9 Pro Foldが対象に記載）"
  ],
  [
    "Pixel 9のメモリ・容量",
    "12GB RAM／128GB・256GB"
  ],
  [
    "Pixel 9の画面・重量",
    "6.3インチ（1,080×2,424）／198g"
  ],
  [
    "Pixel 9のSIM",
    "nanoSIM 1枚とeSIM 1回線"
  ]
];
const cards2: { t: string; d: string; href?: string }[] = [
  {
    "t": "ネットオフ スマホ買取",
    "d": "docomo・au・SoftBankと、キャリア表示のない行のそれぞれについて、128GBと256GBから選ぶ形式です。「カラーによる買取価格の違いはございません」「最低保証対象」と表示されています。「買取基準と減額目安」の減額率は発売から1年以内のAndroid端末の目安のため、2024年発売のPixel 9の実際の減額は査定で決まります。",
    "href": "/kaitori/netoff/"
  },
  {
    "t": "にこスマ買取",
    "d": "A（良品）・B（本体割れ品）・C（機能不良品）の3グレードで金額が表示され、「キャリア（NTTドコモ、au、ソフトバンクなど）による金額の変更はありません」と明記されています。付属品の有無でも金額は変わらず、本体のみで送るよう案内されています。Pixel 9は128GBと256GBの2つの行で、Bグレードの金額はAグレードの30%、Cグレードは10%でした（当サイトで計算）。",
    "href": "/kaitori/nicosuma-kaitori/"
  }
];
const cards3: { t: string; d: string; href?: string }[] = [
  {
    "t": "設定画面で機種名と容量を確かめる",
    "d": "9・9a・9 Pro・9 Pro XL・9 Pro Foldのどれかを確認します。ゲオとにこスマ買取では、いずれも別の項目です。"
  },
  {
    "t": "nanoSIMを抜き、eSIMの回線を移す",
    "d": "Pixel 9はnanoSIMとeSIMの両方に対応しています。eSIMを使っている場合は、初期化の前に新しい端末へ回線を移します。"
  },
  {
    "t": "おサイフケータイの残高・サービスを移す",
    "d": "ネットオフは、おサイフケータイのメモリが残っている端末を買取の対象外としています。交通系ICや電子マネーの機種変更手続きを、初期化の前に済ませます。",
    "href": "/guide/osaifu-keitai/"
  },
  {
    "t": "Googleアカウントのユーザー名とパスワードを確認してから消去する",
    "d": "Googleは、出荷時の設定にリセットする準備として、端末に関連付けられたアカウントのユーザー名・パスワードと画面ロックの確認を案内しています。ネットオフは、アカウントやパスワードのロックが残った端末を買取の対象外としているため、アカウントを削除してから初期化します。",
    "href": "/guide/google-account-android/"
  }
];

const faqs = [
  {
    "q": "当サイトにPixel 9の買取価格は掲載されていますか？",
    "a": "買取店の価格は掲載しておりません。状態で分かれ、日々更新されるためです。本ページでは、価格の行の分かれ方と、各社の公式の条件を整理しています。"
  },
  {
    "q": "ドコモ版とSIMフリー版で、Pixel 9の金額は違いますか？",
    "a": "ゲオの26件では、同じ容量ならdocomo・au/UQ mobile・SoftBank/Y! mobile・その他のすべてで同じ金額でした。にこスマ買取もキャリアによる金額の変更はないとしています（2026年12月3日確認）。"
  },
  {
    "q": "Pixel 9aもキャリアの差はありませんか？",
    "a": "ゲオの34件のうち、256GBは区分による差がありませんでした。128GBは、楽天モバイルとその他の行が、docomo・au/UQ mobile・SoftBank/Y! mobileの行より高くなっていました（2026年12月3日確認）。"
  },
  {
    "q": "画面が割れたPixel 9も売れますか？",
    "a": "にこスマ買取では、ネットワーク利用制限が「×」でなければ、本体割れはBグレード、機能不良はCグレードとして金額が表示されています。"
  }
];

const related = [
  { href: "/android/pixel-9a/", label: "Pixel 9aの買取", desc: "128GB・256GBの確認とPixel 10aとの見分け方" },
  { href: "/android/pixel-9-pro-xl/", label: "Pixel 9 Pro XLの買取", desc: "25件が容量で3段に分かれる価格の行と9 Proとの差" },
  { href: "/android/pixel-9-pro-fold/", label: "Pixel 9 Pro Foldの買取", desc: "容量で2段の価格の行とドコモの修理受付の期限" },
  { href: "/android/pixel-10/", label: "Pixel 10の買取", desc: "楽天モバイル版・SIMフリー版とキャリア版の差" },
  { "href": "/android/pixel-7a/", "label": "Google Pixel 7aの買取", "desc": "キャリア版とSIMフリー版で分かれる価格の行" },
  { "href": "/android/pixel-fold/", "label": "Google Pixel Foldの買取", "desc": "初代と9・10・11 Pro Foldの価格の行とアップデートの提供期間" },
  {
    "href": "/android/galaxy-s24/",
    "label": "Galaxy S24の買取",
    "desc": "SIMフリー版だけ異なる価格の行"
  },
  {
    "href": "/android/aquos-sense9/",
    "label": "AQUOS sense9の買取",
    "desc": "5つの販路で同じ金額の行"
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

export default function Pixel9Page() {
  return (
    <>
      <JsonLd data={articleLd} />
      <JsonLd data={faqPageLd(faqs)} />
      <Breadcrumbs
        items={[
          { name: "ホーム", path: "/" },
          { name: "Androidスマホの買取", path: "/android/" },
          { name: "Pixel 9の買取", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">PIXEL 9</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          Pixel 9の買取｜シリーズ5機種の取り違えを防ぐ確認と、価格が分かれる条件
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          Pixel 9シリーズは、9・9a・9 Pro・9 Pro XL・9 Pro Foldと名称が似ており、買取店でも別の行になっています。本ページでは、GoogleとNTTドコモの公式ページ、ゲオ・ネットオフ・にこスマ買取の公式ページを{CHECKED}に開いて確認した内容と、ゲオの検索結果を当サイトで集計した結果を整理しています。Pixel 9の買取店の金額は当サイトでは掲載しておりません。
        </p>

        <section className="mt-10 border-2 border-vermilion bg-chalk-warm p-6">
          <h2 className="font-display text-lg text-steel-900">ゲオの検索結果では、Pixel 9の26件は容量だけで金額が分かれています</h2>
          <p className="mt-3 max-w-3xl text-sm leading-loose text-steel-800">
            「Pixel 9」の検索結果131件から、スマートウォッチ6件を除いた125件を当サイトで集計したものです。
          </p>
          <div className="mt-4 overflow-x-auto border border-chalk-line">
            <table className="spec-table">
              <thead>
                <tr><th>機種</th><th>件数</th><th>金額が分かれる条件</th></tr>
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
            125件のすべてで、中古の上限は未使用の約90.9%、中古の下限は上限の80%でした。
          </p>
          <p className="mt-3 text-xs leading-loose text-steel-500">
            出典：<a href={SRC.geo.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.geo.label}</a>（{CHECKED}確認）
          </p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">GoogleとNTTドコモの公式ページで確認できる仕様とサポート</h2>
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
          <p className="mt-3 max-w-3xl text-sm leading-loose text-steel-800">
            Pixel 9とPixel 9 Proは、Googleの仕様でどちらも6.3インチとされています。画面の大きさでは見分けられないため、設定画面の機種名で確認します。
          </p>
          <p className="mt-3 text-xs leading-loose text-steel-500">
            出典：<a href={SRC.dcm.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.dcm.label}</a>／<a href={SRC.dcmp.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.dcmp.label}</a>／<a href={SRC.dcma.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.dcma.label}</a>／<a href={SRC.upd.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.upd.label}</a>／<a href={SRC.spec.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.spec.label}</a>（{CHECKED}確認）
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
          <h2 className="section-title mb-2">Pixel 9を売る前の手順</h2>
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
            出典：<a href={SRC.geo.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.geo.label}</a>／<a href={SRC.nico.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.nico.label}</a>／<a href={SRC.spec.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.spec.label}</a>／<a href={SRC.rst.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.rst.label}</a>／<a href={SRC.crit.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.crit.label}</a>（{CHECKED}確認）
          </p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-6">Pixel 9の買取についてよくある質問</h2>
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
