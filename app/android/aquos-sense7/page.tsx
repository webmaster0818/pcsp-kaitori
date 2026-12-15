import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "AQUOS sense7の買取｜SH-M24・SH-53C・SHG10の価格の行と、sense7 plusとの見分け方【2026年12月6日確認】";
const DESC =
  "AQUOS sense7の買取について、ゲオの検索結果25件を型番別に集計しました。sense7の22件は販路を問わず128GBで同じ金額で、残り3件はsense7 plusでした。ドコモ版SH-53Cの仕様とアップデート、ネットオフ・にこスマ買取の条件も整理しています（2026年12月6日確認）。";
const PATH = "/android/aquos-sense7/";
const CHECKED = "2026年12月6日";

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
  datePublished: "2026-12-06",
  dateModified: "2026-12-06",
  mainEntityOfPage: `${SITE_URL}${PATH}`,
  author: { "@type": "Organization", name: OPERATOR.name },
  publisher: { "@type": "Organization", name: SITE_NAME },
};

const SRC: Record<string, { label: string; url: string }> = {
  "geo": {
    "label": "ゲオ「AQUOS sense7」の買取価格の検索結果（1〜2ページ）",
    "url": "https://buymobile.geo-online.co.jp/mitsumori/?search1=AQUOS+sense7"
  },
  "net": {
    "label": "ネットオフ「AQUOS sense7買取」",
    "url": "https://www.netoff.co.jp/mobilebuy/smartphone/aquos/aquossense7/aquossense7.html"
  },
  "nico": {
    "label": "にこスマ買取「AQUOS sense7の買取価格一覧」",
    "url": "https://www.nicosuma.com/sell/smartphone/aquos/aquos-sense7"
  },
  "spec": {
    "label": "NTTドコモ「AQUOS sense7 SH-53C サービス・機能とスペック」",
    "url": "https://www.docomo.ne.jp/support/product/sh53c/spec.html"
  },
  "upd": {
    "label": "NTTドコモ「AQUOS sense7 SH-53Cのソフトウェアアップデート」",
    "url": "https://www.docomo.ne.jp/support/product_update/sh53c/"
  }
};

type Table = { head: string[]; rows: string[][] };
type Card = { t: string; d: string; href?: string };
type Sec = { h: string; paras?: string[]; table?: Table; cards?: Card[]; numbered?: boolean; after?: string[]; src: string[] };

const sections: Sec[] = [
  {
    "h": "ゲオの「AQUOS sense7」の25件のうち、sense7は22件で、すべて同じ金額でした",
    "paras": [
      "ゲオで「AQUOS sense7」を検索すると25件が表示され、AQUOS sense7が22件、AQUOS sense7 plus（ソフトバンク版A208SH）が3件でした。sense7の22件はすべて128GBで、SIMフリー版・ドコモ版・au版・楽天モバイル版の金額は同じです。色や販売元（mineo版・イオンモバイル版）による金額の差もありません。",
      "sense7 plusの3件は、sense7とは別の金額で表示されていました。中古の金額は幅で表示され、下限はいずれも上限の80%でした。"
    ],
    "table": {
      "head": [
        "機種（ゲオの表記）",
        "型番",
        "件数",
        "販路"
      ],
      "rows": [
        [
          "AQUOS sense7",
          "SH-M24",
          "12件",
          "SIMフリー（mineo版・イオンモバイル版を含む）"
        ],
        [
          "AQUOS sense7",
          "SH-M24",
          "3件",
          "楽天モバイル"
        ],
        [
          "AQUOS sense7",
          "SH-53C",
          "4件",
          "docomo"
        ],
        [
          "AQUOS sense7",
          "SHG10",
          "3件",
          "au/UQ mobile"
        ],
        [
          "AQUOS sense7 plus",
          "A208SH",
          "3件",
          "SoftBank"
        ]
      ]
    },
    "after": [
      "検索結果にはsense7 plusも混ざって表示されます。申し込みの際は、端末の型番と行の型番を照合してください。"
    ],
    "src": [
      "geo"
    ]
  },
  {
    "h": "ドコモ版SH-53Cの仕様とアップデート",
    "paras": [
      "NTTドコモのスペック表では、SH-53Cの発売日は2022年11月11日、製造メーカーはシャープ株式会社です。OSバージョンアップは、2023年3月22日のAndroid 13への対応と、2024年3月25日のAndroid 14への対応が掲載されています。",
      "最新のソフトウェアアップデートは2026年3月11日に提供が始まり、セキュリティパッチレベルは2026年1月になります。"
    ],
    "table": {
      "head": [
        "項目",
        "ドコモの記載（SH-53C）"
      ],
      "rows": [
        [
          "発売日",
          "2022年11月11日"
        ],
        [
          "RAM／ROM",
          "6GB／128GB"
        ],
        [
          "外部メモリ",
          "microSDXC（最大1TB）"
        ],
        [
          "SIM",
          "nanoSIM／eSIM"
        ],
        [
          "防水",
          "IPX5／IPX8"
        ],
        [
          "バッテリー容量",
          "4570mAh"
        ],
        [
          "OSバージョンアップ",
          "Android 13（2023年3月22日）、Android 14（2024年3月25日）"
        ],
        [
          "最新のアップデート",
          "2026年3月11日（セキュリティパッチレベル2026年1月）"
        ]
      ]
    },
    "src": [
      "spec",
      "upd"
    ]
  },
  {
    "h": "AQUOS sense7の価格を掲載している買取の窓口",
    "cards": [
      {
        "t": "ゲオ",
        "d": "sense7の22件は、SIMフリー版・ドコモ版・au版・楽天モバイル版のいずれも128GBで同じ金額でした。未使用と中古で金額が分かれ、中古は上限と下限の幅で表示されています。",
        "href": "/kaitori/geo-kaitori/"
      },
      {
        "t": "ネットオフ",
        "d": "AQUOS sense7のページでは、docomo・au・楽天モバイル・Y!mobileの128GBから選ぶ形式です。状態は「未開封品」「美品 キズなし」「使用感小 画面キズなし」「キズあり」「目立つキズあり」の5段階で、カラーによる買取価格の違いはないと記載されています。",
        "href": "/kaitori/netoff/"
      },
      {
        "t": "にこスマ買取",
        "d": "128GBの1行で、Aグレード（良品）・Bグレード（本体割れ品）・Cグレード（機能不良品）の3段階の金額が表示されています。キャリアによる金額の変更はなく、付属品の有無でも金額は変わらないと記載されています。Aグレードの金額は、ゲオの中古の下限を下回っていました。",
        "href": "/kaitori/nicosuma-kaitori/"
      }
    ],
    "src": [
      "geo",
      "net",
      "nico"
    ]
  },
  {
    "h": "AQUOS sense7を売る前の手順",
    "numbered": true,
    "cards": [
      {
        "t": "型番でsense7かsense7 plusかを確かめる",
        "d": "sense7はSH-M24・SH-53C・SHG10、sense7 plusはA208SHです（ゲオの一覧の表記）。"
      },
      {
        "t": "ネットワーク利用制限の判定を確かめる",
        "d": "分割払いの残りがある場合は、購入したキャリアの確認サイトで判定を確かめます。にこスマ買取では、判定が「×」の端末はどのグレードにも当てはまりません。",
        "href": "/guide/docomo-sumaho/"
      },
      {
        "t": "eSIMの回線を移し、SIMカードとmicroSDカードを抜く",
        "d": "SH-53CはnanoSIMとeSIM、microSDXC（最大1TB）に対応しています。初期化の前に回線を移し、カードを取り出します。"
      },
      {
        "t": "Googleアカウントを削除してから初期化する",
        "d": "アカウントを残したまま初期化すると、次の利用者が使えない状態になることがあります。",
        "href": "/guide/google-account-android/"
      }
    ],
    "src": [
      "geo",
      "nico",
      "spec"
    ]
  }
];

const faqs = [
  {
    "q": "当サイトにAQUOS sense7の買取価格は掲載されていますか？",
    "a": "買取店の価格は掲載しておりません。状態で分かれ、日々更新されるためです。本ページでは、型番と販路による行の分かれ方と、各社の掲載状況を整理しています。"
  },
  {
    "q": "SIMフリー版とドコモ版で金額は変わりますか？",
    "a": "ゲオの一覧では、SIMフリー版（SH-M24）・ドコモ版（SH-53C）・au版（SHG10）・楽天モバイル版の22件がすべて同じ金額でした。にこスマ買取は、キャリアによる金額の変更はないとしています（2026年12月6日確認）。"
  },
  {
    "q": "AQUOS sense7 plusも同じ金額ですか？",
    "a": "ゲオの一覧では、sense7 plus（A208SH）の3件はsense7とは別の金額で表示されていました（2026年12月6日確認）。"
  },
  {
    "q": "AQUOS sense7はAndroid 15にアップデートできますか？",
    "a": "NTTドコモのソフトウェアアップデートのページに掲載されているOSバージョンアップは、2024年3月25日のAndroid 14への対応が最新です（2026年12月6日確認）。SIMフリー版・au版などは、各社の案内をご確認ください。"
  }
];

const related = [
  {
    "href": "/android/aquos/",
    "label": "AQUOSの買取",
    "desc": "シリーズごとの価格の行と販路の違い"
  },
  {
    "href": "/android/aquos-sense8/",
    "label": "AQUOS sense8の買取",
    "desc": "SH-M26・SH-54D・SHG11の価格の行"
  },
  {
    "href": "/android/aquos-sense6/",
    "label": "AQUOS sense6の買取",
    "desc": "sense6sとの型番の違いと64GB・128GB"
  },
  {
    "href": "/android/",
    "label": "Androidスマホの買取",
    "desc": "メーカーごとの準備と宅配買取サービスの条件"
  },
  {
    "href": "/guide/docomo-sumaho/",
    "label": "ドコモのスマホの買取",
    "desc": "ネットワーク利用制限とSIMロックの確認"
  },
  {
    "href": "/guide/google-account-android/",
    "label": "Googleアカウントの削除",
    "desc": "Androidを初期化する前の手順"
  },
  {
    "href": "/android/aquos-sense7-plus/",
    "label": "AQUOS sense7 plusの買取",
    "desc": "ソフトバンク版A208SHの価格の行と修理受付の終了予定"
  }
];

function Cards({ items, numbered }: { items: Card[]; numbered?: boolean }) {
  return (
    <div className="mt-4 space-y-4">
      {items.map((c, i) => (
        <div key={i} className="border border-chalk-line bg-chalk-card p-5">
          <h3 className="flex items-baseline gap-3 font-display text-base text-steel-900">
            {numbered ? <span className="font-display text-sm tracking-widest2 text-vermilion">{String(i + 1).padStart(2, "0")}</span> : null}
            {c.href ? <Link href={c.href} className="hover:text-vermilion">{c.t}</Link> : c.t}
          </h3>
          <p className="mt-2 text-[13px] leading-loose text-steel-700">{c.d}</p>
        </div>
      ))}
    </div>
  );
}

function Src({ keys }: { keys: string[] }) {
  return (
    <p className="mt-3 text-xs leading-loose text-steel-500">
      出典：
      {keys.map((k, i) => (
        <span key={k}>
          {i > 0 ? "／" : null}
          <a href={SRC[k].url} className="underline" rel="nofollow noopener" target="_blank">{SRC[k].label}</a>
        </span>
      ))}
      （{CHECKED}確認）
    </p>
  );
}

function TableBox({ t }: { t: Table }) {
  return (
    <div className="mt-4 overflow-x-auto border border-chalk-line">
      <table className="spec-table">
        <thead>
          <tr>{t.head.map((h) => <th key={h}>{h}</th>)}</tr>
        </thead>
        <tbody>
          {t.rows.map((r) => (
            <tr key={r.join("|")}>
              <th>{r[0]}</th>
              {r.slice(1).map((c, i) => <td key={i}>{c}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Body({ s }: { s: Sec }) {
  return (
    <>
      {(s.paras ?? []).map((t) => (
        <p key={t} className="mt-3 max-w-3xl text-sm leading-loose text-steel-800">{t}</p>
      ))}
      {s.table ? <TableBox t={s.table} /> : null}
      {s.cards ? <Cards items={s.cards} numbered={s.numbered} /> : null}
      {(s.after ?? []).map((t) => (
        <p key={t} className="mt-3 max-w-3xl text-sm leading-loose text-steel-800">{t}</p>
      ))}
      <Src keys={s.src} />
    </>
  );
}

export default function Page() {
  return (
    <>
      <JsonLd data={articleLd} />
      <JsonLd data={faqPageLd(faqs)} />
      <Breadcrumbs
        items={[
          { name: "ホーム", path: "/" },
          { name: "Androidスマホの買取", path: "/android/" },
          { name: "AQUOS sense7の買取", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">AQUOS sense7</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          AQUOS sense7の買取｜型番で分かれる価格の行と、sense7 plusとの見分け方
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          {"AQUOS sense7は、シャープのスマートフォンです。SIMフリー版（SH-M24）のほか、ドコモ（SH-53C）、au（SHG10）、楽天モバイルなどから販売されました。本ページでは、NTTドコモ、ゲオ、ネットオフ、にこスマ買取の公式ページを2026年12月6日に開いて確認した内容と、ゲオの検索結果25件を当サイトで集計した結果を整理しています。AQUOS sense7の買取店の金額は当サイトでは掲載しておりません。"}
        </p>

        {sections.map((s, i) =>
          i === 0 ? (
            <section key={s.h} className="mt-10 border-2 border-vermilion bg-chalk-warm p-6">
              <h2 className="font-display text-lg text-steel-900">{s.h}</h2>
              <Body s={s} />
            </section>
          ) : (
            <section key={s.h} className="mt-14">
              <h2 className="section-title mb-2">{s.h}</h2>
              <Body s={s} />
            </section>
          ),
        )}

        <section className="mt-14">
          <h2 className="section-title mb-6">AQUOS sense7の買取についてよくある質問</h2>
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
