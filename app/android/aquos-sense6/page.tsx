import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "AQUOS sense6の買取｜sense6sとの見分け方と、64GB・128GBの価格一覧36件【2026年12月4日確認】";
const DESC =
  "AQUOS sense6は、ゲオの価格一覧36件のうち25件で、残りの11件はsense6sです。sense6とsense6sの金額の上下は、ゲオの販路とネットオフ・にこスマ買取で入れ替わっていました。型番の違い、SH-54Bのサポート終了、売る前の手順を整理しています（2026年12月4日確認）。";
const PATH = "/android/aquos-sense6/";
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
    "label": "ゲオ「AQUOS sense6」の買取価格の検索結果",
    "url": "https://buymobile.geo-online.co.jp/mitsumori/?search1=AQUOS+sense6"
  },
  "net": {
    "label": "ネットオフ「AQUOS sense6 買取」",
    "url": "https://www.netoff.co.jp/mobilebuy/smartphone/aquos/aquossense6/aquossense6.html"
  },
  "nico": {
    "label": "にこスマ買取「AQUOS sense6の買取価格一覧」",
    "url": "https://www.nicosuma.com/sell/smartphone/aquos/aquos-sense6"
  },
  "crit": {
    "label": "ネットオフ「買取基準と減額目安」",
    "url": "https://www.netoff.co.jp/mobilebuy/criteria/"
  },
  "dcm": {
    "label": "NTTドコモ「AQUOS sense6 SH-54B サポート情報」",
    "url": "https://www.docomo.ne.jp/support/product/sh54b/"
  },
  "spec": {
    "label": "NTTドコモ「AQUOS sense6 SH-54B サービス・機能とスペック」",
    "url": "https://www.docomo.ne.jp/support/product/sh54b/spec.html"
  },
  "net2": {
    "label": "ネットオフ「AQUOS sense6s 買取」",
    "url": "https://www.netoff.co.jp/mobilebuy/smartphone/aquos/aquossense6/aquossense6s.html"
  },
  "nico2": {
    "label": "にこスマ買取「AQUOS sense6sの買取価格一覧」",
    "url": "https://www.nicosuma.com/sell/smartphone/aquos/aquos-sense6s"
  }
};

const rows0: string[][] = [
  [
    "sense6 SIMフリー（SH-M19）",
    "128GB",
    "6件（通常版・mineo版）",
    "36件の中で最も高い行"
  ],
  [
    "sense6 SIMフリー（SH-M19）",
    "64GB",
    "9件（通常版・mineo版・イオンモバイル版）",
    "64GBのsense6はすべて同じ"
  ],
  [
    "sense6 docomo（SH-54B）",
    "64GB",
    "4件",
    "同上"
  ],
  [
    "sense6 au（SHG05）",
    "64GB",
    "3件",
    "同上"
  ],
  [
    "sense6 楽天モバイル（SH-RM19）",
    "64GB",
    "3件",
    "同上"
  ],
  [
    "sense6s au（SHG07）",
    "64GB",
    "3件",
    "sense6の64GBより低い"
  ],
  [
    "sense6s Y!mobile（SH-M19s）",
    "64GB",
    "3件",
    "sense6の64GBより低い"
  ],
  [
    "sense6s 楽天モバイル（SH-RM19s）",
    "64GB",
    "3件",
    "sense6の64GBより高い"
  ],
  [
    "sense6s JCOM版（SHG07）",
    "64GB",
    "2件",
    "sense6の64GBより高い"
  ]
];
const rows1: string[][] = [
  [
    "ゲオ（au・Y!mobile）",
    "低い"
  ],
  [
    "ゲオ（楽天モバイル・JCOM版）",
    "高い"
  ],
  [
    "ネットオフ（au・楽天モバイル）",
    "高い（平均買取価格で1.25倍）"
  ],
  [
    "にこスマ買取（キャリアによる違いなし）",
    "高い（Aグレードで約1.56倍。sense6の128GBよりも高い）"
  ]
];
const cards2: { t: string; d: string; href?: string }[] = [
  {
    "t": "ネットオフ スマホ買取",
    "d": "sense6はdocomo・au・楽天モバイルの64GBと、キャリア表示のない64GB・128GBから選ぶ形式です。sense6sの選択肢はauと楽天モバイルの2つでした。「カラーによる買取価格の違いはございません」「最低保証対象」と表示されています。",
    "href": "/kaitori/netoff/"
  },
  {
    "t": "にこスマ買取",
    "d": "A（良品）・B（本体割れ品）・C（機能不良品）の3グレードで金額が表示され、「キャリア（NTTドコモ、au、ソフトバンクなど）による金額の変更はありません」と明記されています。付属品の有無でも金額は変わらず、本体のみで送るよう案内されています。sense6のBグレードの金額はAグレードの約16%で、sense6sの約29%より低い割合でした。Cグレードは両機種ともAグレードの10%です（当サイトで計算）。",
    "href": "/kaitori/nicosuma-kaitori/"
  }
];
const rows3: string[][] = [
  [
    "発売日",
    "ブルーメタリックは2021年11月4日、ライトカッパー・シルバー・ブラックは2021年11月11日（生産終了）"
  ],
  [
    "修理受付",
    "終了（オンライン修理を含む）"
  ],
  [
    "OS",
    "スペック表の記載はAndroid 13"
  ],
  [
    "画面・重量",
    "約6.1インチ・約156g"
  ],
  [
    "メモリ",
    "RAM 4GB／ROM 64GB"
  ],
  [
    "外部メモリ",
    "microSD対応（microSDXCは最大1TB）"
  ],
  [
    "SIM",
    "nanoUIM"
  ],
  [
    "電池",
    "4570mAh・着脱不可"
  ],
  [
    "FeliCa",
    "対応"
  ]
];
const cards4: { t: string; d: string; href?: string }[] = [
  {
    "t": "型番と容量を確かめる",
    "d": "型番でsense6とsense6sを見分けます。SH-M19は64GBと128GBの2種類があるため、容量も確認します。"
  },
  {
    "t": "microSDカードとSIMカードを取り出す",
    "d": "SH-54BはmicroSDに対応しています。写真や動画をカードに保存している場合があります。"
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
    "q": "当サイトにAQUOS sense6の買取価格は掲載されていますか？",
    "a": "買取店の価格は掲載しておりません。状態で分かれ、日々更新されるためです。本ページでは、価格の行の分かれ方と、各社の公式の条件を整理しています。"
  },
  {
    "q": "AQUOS sense6とsense6sはどこで見分けられますか？",
    "a": "型番で見分けます。ゲオの36件では、sense6はSH-M19・SH-54B・SHG05・SH-RM19、sense6sはSH-M19s・SHG07・SH-RM19sでした（2026年12月4日確認）。"
  },
  {
    "q": "ドコモ版SH-54Bの修理はまだ受け付けていますか？",
    "a": "NTTドコモは、SH-54Bの故障修理受付（オンライン修理を含む）とソフトウェアアップデートの配信等を終了したと案内しています（2026年12月4日確認）。"
  },
  {
    "q": "128GBのAQUOS sense6は、どの型番ですか？",
    "a": "ゲオの36件では、128GBはSIMフリー版のSH-M19の6件だけでした。docomo・au・楽天モバイルの各版は64GBです。"
  }
];

const related = [
  {
    "href": "/android/aquos-sense4/",
    "label": "AQUOS sense4の買取価格",
    "desc": "型番で分かれる3社の金額と修理受付の状況"
  },
  {
    "href": "/android/aquos-sense8/",
    "label": "AQUOS sense8の買取",
    "desc": "販路で分かれない22件の価格と修理受付"
  },
  {
    "href": "/android/aquos-sense9/",
    "label": "AQUOS sense9の買取",
    "desc": "4つの型番と容量・修理受付の終了予定"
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

export default function AquosSense6Page() {
  return (
    <>
      <JsonLd data={articleLd} />
      <JsonLd data={faqPageLd(faqs)} />
      <Breadcrumbs
        items={[
          { name: "ホーム", path: "/" },
          { name: "Androidスマホの買取", path: "/android/" },
          { name: "AQUOS sense6の買取", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">AQUOS SENSE6</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          AQUOS sense6の買取｜sense6sとの型番の違いと、容量で分かれる価格の行
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          AQUOS sense6は、名称の似たAQUOS sense6sがあり、型番と容量で価格の行が分かれる機種です。本ページでは、NTTドコモの公式ページ、ゲオ・ネットオフ・にこスマ買取の公式ページを{CHECKED}に開いて確認した内容と、ゲオの検索結果36件を当サイトで集計した結果を整理しています。買取店の金額は当サイトでは掲載しておりません。
        </p>

        <section className="mt-10 border-2 border-vermilion bg-chalk-warm p-6">
          <h2 className="font-display text-lg text-steel-900">ゲオの36件は、sense6が25件、sense6sが11件でした</h2>
          <p className="mt-3 max-w-3xl text-sm leading-loose text-steel-800">
            ゲオで「AQUOS sense6」を検索した結果（36件）を当サイトで集計したものです。sense6の64GBは19件すべてが同じ金額で、128GBはその1.5倍でした。
          </p>
          <div className="mt-4 overflow-x-auto border border-chalk-line">
            <table className="spec-table">
              <thead>
                <tr><th>機種・区分（型番）</th><th>容量</th><th>件数</th><th>金額の関係</th></tr>
              </thead>
              <tbody>
                {rows0.map((r) => (
                  <tr key={r.join("|")}>
                    <th>{r[0]}</th><td>{r[1]}</td><td>{r[2]}</td><td>{r[3]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 max-w-3xl text-sm leading-loose text-steel-800">
            同じSHG07でも、au版の3件とJCOM版の2件は金額が異なります。中古の上限は36件すべてで未使用の約90.9%、中古の下限は上限の80%でした。
          </p>
          <p className="mt-3 text-xs leading-loose text-steel-500">
            出典：<a href={SRC.geo.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.geo.label}</a>（{CHECKED}確認）
          </p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">sense6とsense6sの金額の上下は、会社によって入れ替わります</h2>
          <p className="mt-3 max-w-3xl text-sm leading-loose text-steel-800">
            64GB同士を会社ごとに並べたものです。申し込む機種を取り違えないよう、型番の末尾の「s」と、auの場合はSHG05（sense6）・SHG07（sense6s）の違いを確認します。
          </p>
          <div className="mt-4 overflow-x-auto border border-chalk-line">
            <table className="spec-table">
              <thead>
                <tr><th>会社</th><th>sense6 64GBと比べたsense6s 64GB</th></tr>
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
          <p className="mt-3 text-xs leading-loose text-steel-500">
            出典：<a href={SRC.geo.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.geo.label}</a>／<a href={SRC.net.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.net.label}</a>／<a href={SRC.net2.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.net2.label}</a>／<a href={SRC.nico.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.nico.label}</a>／<a href={SRC.nico2.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.nico2.label}</a>（{CHECKED}確認）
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
            出典：<a href={SRC.net.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.net.label}</a>／<a href={SRC.net2.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.net2.label}</a>／<a href={SRC.nico.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.nico.label}</a>／<a href={SRC.nico2.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.nico2.label}</a>（{CHECKED}確認）
          </p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">NTTドコモの公式ページで確認できるSH-54Bの仕様とサポート</h2>
          <p className="mt-3 max-w-3xl text-sm leading-loose text-steel-800">
            NTTドコモは、SH-54Bの故障修理受付とソフトウェアアップデートの配信等を終了したと案内しています。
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
            出典：<a href={SRC.dcm.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.dcm.label}</a>／<a href={SRC.spec.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.spec.label}</a>（{CHECKED}確認）
          </p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">AQUOS sense6を売る前の手順</h2>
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
            出典：<a href={SRC.geo.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.geo.label}</a>／<a href={SRC.spec.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.spec.label}</a>／<a href={SRC.crit.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.crit.label}</a>（{CHECKED}確認）
          </p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-6">AQUOS sense6の買取についてよくある質問</h2>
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
