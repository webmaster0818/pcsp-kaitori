import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "Xperia Ace IIIの買取｜SO-53C・SOG08・A203SOの価格の行と、Android 14までのアップデート【2026年12月6日確認】";
const DESC =
  "Xperia Ace IIIの買取について、ゲオの検索結果8件を型番別に集計しました。ドコモ・au・ワイモバイルの8件はすべて64GBで、同じ金額でした。ドコモ版SO-53Cの仕様とアップデート、ネットオフ・にこスマ買取の条件も整理しています（2026年12月6日確認）。";
const PATH = "/android/xperia-ace-iii/";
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
    "label": "ゲオ「Xperia Ace III」の買取価格の検索結果",
    "url": "https://buymobile.geo-online.co.jp/mitsumori/?search1=Xperia+Ace+III"
  },
  "net": {
    "label": "ネットオフ「Xperia Ace III買取」",
    "url": "https://www.netoff.co.jp/mobilebuy/smartphone/xperia/xperiaace/xperiaaceiii.html"
  },
  "nico": {
    "label": "にこスマ買取「Xperia Ace IIIの買取価格一覧」",
    "url": "https://www.nicosuma.com/sell/smartphone/xperia/xperia-ace-iii"
  },
  "spec": {
    "label": "NTTドコモ「Xperia Ace III SO-53C サービス・機能とスペック」",
    "url": "https://www.docomo.ne.jp/support/product/so53c/spec.html"
  },
  "upd": {
    "label": "NTTドコモ「Xperia Ace III SO-53Cのソフトウェアアップデート」",
    "url": "https://www.docomo.ne.jp/support/product_update/so53c/"
  }
};

type Table = { head: string[]; rows: string[][] };
type Card = { t: string; d: string; href?: string };
type Sec = { h: string; paras?: string[]; table?: Table; cards?: Card[]; numbered?: boolean; after?: string[]; src: string[] };

const sections: Sec[] = [
  {
    "h": "ゲオの「Xperia Ace III」は8件で、3つの型番がすべて同じ金額でした",
    "paras": [
      "ゲオで「Xperia Ace III」を検索すると8件が表示され、ドコモ版（SO-53C）が3件、au版（SOG08）が2件、ワイモバイル版（A203SO）が3件でした。8件はすべて64GBで、型番・色による金額の差はありません。中古の金額は幅で表示され、下限は上限の96%でした。"
    ],
    "table": {
      "head": [
        "型番",
        "ゲオの販路の表記",
        "件数",
        "色"
      ],
      "rows": [
        [
          "SO-53C",
          "docomo",
          "3件",
          "グレー・ブラック・ブリックオレンジ"
        ],
        [
          "SOG08",
          "au/UQ mobile",
          "2件",
          "グレー・ブルー"
        ],
        [
          "A203SO",
          "SoftBank/Y! mobile（Y!mobile）",
          "3件",
          "ブラック・ブリックオレンジ・ブルー"
        ]
      ]
    },
    "after": [
      "検索結果の絞り込みに表示されたキャリアは、docomo・au/UQ mobile・SoftBank/Y! mobileの3つで、SIMフリー版の行は表示されませんでした。"
    ],
    "src": [
      "geo"
    ]
  },
  {
    "h": "ドコモ版SO-53Cの仕様とアップデート",
    "paras": [
      "NTTドコモのスペック表では、SO-53Cの発売日は2022年6月10日、製造メーカーはソニー株式会社です。OSバージョンアップは、2023年3月22日のAndroid 13への対応と、2024年3月21日のAndroid 14への対応が掲載されています。",
      "最新のソフトウェアアップデートは2025年7月22日に提供が始まった品質改善で、セキュリティパッチレベルは2025年6月になります。提供期間は修理受付終了までと記載されています。"
    ],
    "table": {
      "head": [
        "項目",
        "ドコモの記載（SO-53C）"
      ],
      "rows": [
        [
          "発売日",
          "2022年6月10日"
        ],
        [
          "RAM／ROM",
          "4GB／64GB"
        ],
        [
          "外部メモリ",
          "microSDXC（最大1TB）"
        ],
        [
          "SIM",
          "nanoSIM"
        ],
        [
          "防水",
          "IPX5／IPX8"
        ],
        [
          "バッテリー容量",
          "4500mAh"
        ],
        [
          "OSバージョンアップ",
          "Android 13（2023年3月22日）、Android 14（2024年3月21日）"
        ],
        [
          "最新のアップデート",
          "2025年7月22日（品質改善・セキュリティパッチレベル2025年6月）"
        ]
      ]
    },
    "src": [
      "spec",
      "upd"
    ]
  },
  {
    "h": "Xperia Ace IIIの価格を掲載している買取の窓口",
    "cards": [
      {
        "t": "ゲオ",
        "d": "ドコモ版・au版・ワイモバイル版の8件が、いずれも64GBで同じ金額でした。未使用と中古で金額が分かれ、中古は上限と下限の幅で表示されています。",
        "href": "/kaitori/geo-kaitori/"
      },
      {
        "t": "ネットオフ",
        "d": "Xperia Ace IIIのページでは、docomo 64GB・au 64GB・Y!mobile 64GBの3つから選ぶ形式です。状態は「未開封品」「美品 キズなし」「使用感小 画面キズなし」「キズあり」「目立つキズあり」の5段階で、カラーによる買取価格の違いはないと記載されています。",
        "href": "/kaitori/netoff/"
      },
      {
        "t": "にこスマ買取",
        "d": "64GBの1行で、Aグレード（良品）・Bグレード（本体割れ品）・Cグレード（機能不良品）の3段階の金額が表示されています。キャリアによる金額の変更はなく、付属品の有無でも金額は変わらないと記載されています。Aグレードの金額は、ゲオの中古の下限を下回っていました。",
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
    "h": "Xperia Ace IIIを売る前の手順",
    "numbered": true,
    "cards": [
      {
        "t": "型番で販路を確かめる",
        "d": "SO-53Cはドコモ版、SOG08はau版、A203SOはワイモバイル版の行です（ゲオの一覧の表記）。申し込みの際は、端末の型番と行の型番を照合してください。"
      },
      {
        "t": "ネットワーク利用制限の判定を確かめる",
        "d": "分割払いの残りがある場合は、購入したキャリアの確認サイトで判定を確かめます。にこスマ買取では、判定が「×」の端末はどのグレードにも当てはまりません。",
        "href": "/guide/docomo-sumaho/"
      },
      {
        "t": "SIMカードとmicroSDカードを抜く",
        "d": "SO-53CはnanoSIMとmicroSDXC（最大1TB）に対応しています。カードを差したまま送らないよう、初期化の前に取り出します。"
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
    "q": "当サイトにXperia Ace IIIの買取価格は掲載されていますか？",
    "a": "買取店の価格は掲載しておりません。状態で分かれ、日々更新されるためです。本ページでは、型番と販路による行の分かれ方と、各社の掲載状況を整理しています。"
  },
  {
    "q": "ドコモ版とワイモバイル版で金額は変わりますか？",
    "a": "ゲオの一覧では、ドコモ版（SO-53C）・au版（SOG08）・ワイモバイル版（A203SO）の8件がすべて同じ金額でした。にこスマ買取は、キャリアによる金額の変更はないとしています（2026年12月6日確認）。"
  },
  {
    "q": "Xperia Ace IIIに64GB以外の容量はありますか？",
    "a": "ゲオの一覧の8件と、ネットオフ・にこスマ買取の選択肢は、いずれも64GBでした。ドコモのSO-53CのROMも64GBです（2026年12月6日確認）。"
  },
  {
    "q": "Xperia Ace IIIはAndroid 15にアップデートできますか？",
    "a": "NTTドコモのソフトウェアアップデートのページに掲載されているOSバージョンアップは、2024年3月21日のAndroid 14への対応が最新です（2026年12月6日確認）。au版・ワイモバイル版は、各社の案内をご確認ください。"
  }
];

const related = [
  {
    "href": "/android/xperia/",
    "label": "Xperiaの買取",
    "desc": "シリーズごとの価格の行と販路の違い"
  },
  {
    "href": "/android/xperia-10-iv/",
    "label": "Xperia 10 IVの買取",
    "desc": "XQ-CC44とキャリア版で分かれる価格の行"
  },
  {
    "href": "/android/xperia-5-iv/",
    "label": "Xperia 5 IVの買取",
    "desc": "同じ型番でも容量で分かれる価格の行"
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
          { name: "Xperia Ace IIIの買取", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">Xperia Ace III</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          Xperia Ace IIIの買取｜3つの型番で分かれる価格の行と、ドコモ版のアップデート
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          {"Xperia Ace IIIは、ドコモ（SO-53C）、au（SOG08）、ワイモバイル（A203SO）から販売されたソニーのスマートフォンです。本ページでは、NTTドコモ、ゲオ、ネットオフ、にこスマ買取の公式ページを2026年12月6日に開いて確認した内容と、ゲオの検索結果8件を当サイトで集計した結果を整理しています。Xperia Ace IIIの買取店の金額は当サイトでは掲載しておりません。"}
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
          <h2 className="section-title mb-6">Xperia Ace IIIの買取についてよくある質問</h2>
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
