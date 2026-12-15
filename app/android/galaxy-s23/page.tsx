import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "Galaxy S23の買取｜SC-51D・SCG19・SM-S911Cの価格の行と、S23 Ultra・S23 FEとの見分け方【2026年12月6日確認】";
const DESC =
  "Galaxy S23の買取について、ゲオの検索結果20件を機種別に集計しました。S23本体の8件はドコモ・au・楽天モバイルで同じ金額でした。S23 Ultra・S23 FEとの型番の違い、ドコモ版のAndroid 17対応、ネットオフ・にこスマ買取の条件も整理しています（2026年12月6日確認）。";
const PATH = "/android/galaxy-s23/";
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
    "label": "ゲオ「Galaxy S23」の買取価格の検索結果",
    "url": "https://buymobile.geo-online.co.jp/mitsumori/?search1=Galaxy+S23"
  },
  "net": {
    "label": "ネットオフ「Galaxy S23買取」",
    "url": "https://www.netoff.co.jp/mobilebuy/smartphone/galaxy/galaxys/galaxys23.html"
  },
  "nico": {
    "label": "にこスマ買取「Galaxy S23の買取価格一覧」",
    "url": "https://www.nicosuma.com/sell/smartphone/galaxy/galaxy-s23"
  },
  "spec": {
    "label": "NTTドコモ「Galaxy S23 SC-51D サービス・機能とスペック」",
    "url": "https://www.docomo.ne.jp/support/product/sc51d/spec.html"
  },
  "upd": {
    "label": "NTTドコモ「Galaxy S23 SC-51D 製品アップデート情報」",
    "url": "https://www.docomo.ne.jp/support/product_update/sc51d/"
  }
};

type Table = { head: string[]; rows: string[][] };
type Card = { t: string; d: string; href?: string };
type Sec = { h: string; paras?: string[]; table?: Table; cards?: Card[]; numbered?: boolean; after?: string[]; src: string[] };

const sections: Sec[] = [
  {
    "h": "ゲオの「Galaxy S23」の20件のうち、S23本体は8件で、3つの販路が同じ金額でした",
    "paras": [
      "ゲオで「Galaxy S23」を検索すると20件が表示され、S23 Ultraが9件、S23 FEが3件、S23本体が8件でした。S23本体の8件はすべて256GBで、ドコモ版・au版・楽天モバイル版の金額は同じです。色による金額の差もなく、中古の下限は上限の80%でした。"
    ],
    "table": {
      "head": [
        "機種（ゲオの表記）",
        "型番",
        "件数",
        "販路・色"
      ],
      "rows": [
        [
          "Galaxy S23",
          "SC-51D",
          "3件",
          "docomo（クリーム・ファントムブラック・ラベンダー）"
        ],
        [
          "Galaxy S23",
          "SCG19",
          "3件",
          "au/UQ mobile（クリーム・ファントムブラック・ラベンダー）"
        ],
        [
          "Galaxy S23",
          "SM-S911C",
          "2件",
          "楽天モバイル（クリーム・ファントムブラック）"
        ],
        [
          "Galaxy S23 Ultra",
          "SC-52D・SCG20・SM-S918Q",
          "9件",
          "docomo・au/UQ mobile・その他（SIMフリー）"
        ],
        [
          "Galaxy S23 FE",
          "SCG24",
          "3件",
          "au/UQ mobile"
        ]
      ]
    },
    "after": [
      "検索結果にはS23 UltraとS23 FEも混ざって表示されます。申し込みの際は、端末の型番と行の型番を照合してください。"
    ],
    "src": [
      "geo"
    ]
  },
  {
    "h": "ドコモ版SC-51Dの仕様とアップデート",
    "paras": [
      "NTTドコモのスペック表では、SC-51Dの発売日は2023年4月20日、製造メーカーはサムスン電子株式会社です。製品アップデート情報では、2026年11月24日にAndroid 17へのOSバージョンアップ、2026年12月2日に品質改善のアップデートが提供されています。"
    ],
    "table": {
      "head": [
        "項目",
        "ドコモの記載（SC-51D）"
      ],
      "rows": [
        [
          "発売日",
          "2023年4月20日"
        ],
        [
          "RAM／ROM",
          "8GB／256GB"
        ],
        [
          "外部メモリ",
          "microSD非対応"
        ],
        [
          "SIM",
          "nanoSIM×1、eSIM×1"
        ],
        [
          "防水",
          "IPX5／IPX8"
        ],
        [
          "OSバージョンアップ",
          "2026年11月24日 Android 17に対応"
        ],
        [
          "最新のアップデート",
          "2026年12月2日（品質改善・提供期間は修理受付終了まで）"
        ]
      ]
    },
    "src": [
      "spec",
      "upd"
    ]
  },
  {
    "h": "Galaxy S23の価格を掲載している買取の窓口",
    "cards": [
      {
        "t": "ゲオ",
        "d": "S23本体の8件は、ドコモ版・au版・楽天モバイル版のいずれも256GBで同じ金額でした。未使用と中古で金額が分かれ、中古は上限と下限の幅で表示されています。",
        "href": "/kaitori/geo-kaitori/"
      },
      {
        "t": "ネットオフ",
        "d": "Galaxy S23のページでは、docomo 256GBとau 256GBを選ぶ形式で、楽天モバイル版の選択肢はありませんでした。状態は「未開封品」「美品 キズなし」「使用感小 画面キズなし」「キズあり」「目立つキズあり」の5段階で、カラーによる買取金額の違いはないと記載されています。",
        "href": "/kaitori/netoff/"
      },
      {
        "t": "にこスマ買取",
        "d": "256GBの1行で、Aグレード（良品）・Bグレード（本体割れ品）・Cグレード（機能不良品）の3段階の金額が表示されています。キャリアによる金額の変更はないと記載されています。Aグレードの金額は、ゲオの中古の下限を下回っていました。",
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
    "h": "Galaxy S23を売る前の手順",
    "numbered": true,
    "cards": [
      {
        "t": "型番でS23本体かどうかを確かめる",
        "d": "S23本体はSC-51D・SCG19・SM-S911C、S23 UltraはSC-52D・SCG20・SM-S918Q、S23 FEはSCG24です（ゲオの一覧の表記）。",
        "href": "/android/galaxy-s23-ultra/"
      },
      {
        "t": "ネットワーク利用制限の判定を確かめる",
        "d": "分割払いの残りがある場合は、購入したキャリアの確認サイトで判定を確かめます。にこスマ買取では、判定が「×」の端末はどのグレードにも当てはまりません。",
        "href": "/guide/docomo-sumaho/"
      },
      {
        "t": "eSIMの回線を移し、SIMカードを抜く",
        "d": "SC-51DはnanoSIMとeSIMに対応しています。eSIMを使っている場合は、初期化の前に新しい端末へ回線を移します。"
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
    "q": "当サイトにGalaxy S23の買取価格は掲載されていますか？",
    "a": "買取店の価格は掲載しておりません。状態で分かれ、日々更新されるためです。本ページでは、型番と販路による行の分かれ方と、各社の掲載状況を整理しています。"
  },
  {
    "q": "ドコモ版とau版で金額は変わりますか？",
    "a": "ゲオの一覧では、ドコモ版（SC-51D）・au版（SCG19）・楽天モバイル版（SM-S911C）の8件がすべて同じ金額でした。にこスマ買取は、キャリアによる金額の変更はないとしています（2026年12月6日確認）。"
  },
  {
    "q": "Galaxy S23の512GBモデルはありますか？",
    "a": "ゲオの一覧のS23本体の8件と、ネットオフ・にこスマ買取の選択肢は、いずれも256GBでした。ドコモのSC-51DのROMも256GBです（2026年12月6日確認）。"
  },
  {
    "q": "Galaxy S23はAndroid 17にアップデートできますか？",
    "a": "NTTドコモの製品アップデート情報では、SC-51Dは2026年11月24日にAndroid 17に対応しています（2026年12月6日確認）。au版・楽天モバイル版は、各社の案内をご確認ください。"
  }
];

const related = [
  {
    "href": "/android/galaxy-s23-ultra/",
    "label": "Galaxy S23 Ultraの買取",
    "desc": "容量で分かれる価格の行とS23・S23 FEとの型番の違い"
  },
  {
    "href": "/android/galaxy-s23-fe/",
    "label": "Galaxy S23 FEの買取",
    "desc": "au版SCG24の価格の行と買取店ごとの掲載状況"
  },
  {
    "href": "/android/galaxy-s24/",
    "label": "Galaxy S24の買取",
    "desc": "SC-51E・SCG25・SM-S921Qで分かれる価格の行"
  },
  {
    "href": "/android/galaxy/",
    "label": "Galaxyの買取価格の調べ方",
    "desc": "価格一覧のシリーズ別・販路別の内訳"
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
          { name: "Galaxy S23の買取", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">Galaxy S23</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          Galaxy S23の買取｜3つの型番で分かれる価格の行と、S23 Ultra・S23 FEとの見分け方
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          {"Galaxy S23は、ドコモ（SC-51D）、au（SCG19）、楽天モバイル（SM-S911C）から販売されたサムスン電子のスマートフォンです。本ページでは、NTTドコモ、ゲオ、ネットオフ、にこスマ買取の公式ページを2026年12月6日に開いて確認した内容と、ゲオの検索結果20件を当サイトで集計した結果を整理しています。Galaxy S23の買取店の金額は当サイトでは掲載しておりません。"}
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
          <h2 className="section-title mb-6">Galaxy S23の買取についてよくある質問</h2>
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
