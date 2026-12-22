import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "Galaxy A23 5Gの買取｜ドコモ・au・楽天モバイル・J:COM版の11件の価格の行と、最後のアップデート【2026年12月7日確認】";
const DESC =
  "Galaxy A23 5Gの買取について、ゲオの検索結果11件（ドコモ版SC-56C・au版SCG18・楽天モバイル版SM-A233C・J:COM版、64GB）が同じ金額だったこと、にこスマ買取の掲載、ドコモ版の仕様とアップデートを整理しました（2026年12月7日確認）。";
const PATH = "/android/galaxy-a23/";
const CHECKED = "2026年12月7日";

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
  datePublished: "2026-12-07",
  dateModified: "2026-12-07",
  mainEntityOfPage: `${SITE_URL}${PATH}`,
  author: { "@type": "Organization", name: OPERATOR.name },
  publisher: { "@type": "Organization", name: SITE_NAME },
};

const SRC: Record<string, { label: string; url: string }> = {
  "geo": {
    "label": "ゲオ「Galaxy A23」の買取価格の検索結果",
    "url": "https://buymobile.geo-online.co.jp/mitsumori/?search1=Galaxy+A23"
  },
  "nico": {
    "label": "にこスマ買取「Galaxy A23 5Gの買取価格一覧」",
    "url": "https://www.nicosuma.com/sell/smartphone/galaxy/galaxy-a23-5g"
  },
  "spec": {
    "label": "NTTドコモ「Galaxy A23 5G SC-56C サービス・機能とスペック」",
    "url": "https://www.docomo.ne.jp/support/product/sc56c/spec.html"
  },
  "upd": {
    "label": "NTTドコモ「Galaxy A23 5G SC-56C 製品アップデート情報」",
    "url": "https://www.docomo.ne.jp/support/product_update/sc56c/"
  }
};

type Table = { head: string[]; rows: string[][] };
type Card = { t: string; d: string; href?: string };
type Sec = { h: string; paras?: string[]; table?: Table; cards?: Card[]; numbered?: boolean; after?: string[]; src: string[] };

const sections: Sec[] = [
  {
    "h": "ゲオの「Galaxy A23」の11件は、販路と色に関わらず同じ金額でした",
    "paras": [
      "ゲオで「Galaxy A23」を検索した結果は11件で、すべて64GBのGalaxy A23 5Gでした。ドコモ版・au版・楽天モバイル版・SIMフリーのJ:COM版のいずれも、未使用と中古の金額は同じで、色による差もありませんでした。中古の下限は上限の80%でした。"
    ],
    "table": {
      "head": [
        "販路（ゲオの表記）",
        "型番",
        "件数",
        "色"
      ],
      "rows": [
        [
          "docomo",
          "SC-56C",
          "3件",
          "ブラック・ホワイト・レッド"
        ],
        [
          "au/UQ mobile",
          "SCG18",
          "3件",
          "ブラック・ホワイト・レッド"
        ],
        [
          "楽天モバイル",
          "SM-A233C",
          "3件",
          "ブラック・ホワイト・レッド"
        ],
        [
          "その他（SIMフリー J:COM版）",
          "SCG18",
          "2件",
          "ブラック・ホワイト"
        ]
      ]
    },
    "after": [
      "J:COM版はau版と同じ型番SCG18の行で、ゲオの表記は「SIMフリー」です。"
    ],
    "src": [
      "geo"
    ]
  },
  {
    "h": "Galaxy A23 5Gの価格を掲載している買取の窓口",
    "cards": [
      {
        "t": "ゲオ",
        "d": "4つの販路の11件で、いずれも64GBです。未使用と中古で金額が分かれ、中古は上限と下限の幅で表示されています。",
        "href": "/kaitori/geo-kaitori/"
      },
      {
        "t": "にこスマ買取",
        "d": "64GBの1行で、Aグレード（良品）・Bグレード（本体割れ品）・Cグレード（機能不良品）の3段階の金額が表示されています。キャリアによる金額の変更はないと記載されています。Aグレードの金額は、ゲオの中古の下限の約10分の1でした。",
        "href": "/kaitori/nicosuma-kaitori/"
      }
    ],
    "src": [
      "geo",
      "nico"
    ]
  },
  {
    "h": "ドコモ版SC-56Cの仕様とアップデート",
    "paras": [
      "NTTドコモのスペック表では、SC-56Cの発売日は2022年10月27日、製造メーカーはサムスン電子株式会社です。RAMは4GB、ROMは64GBで、microSDXCは最大1TBまで対応しています。",
      "製品アップデート情報では、2024年2月21日にAndroid 14へのOSバージョンアップが提供され、確認時点で最新のアップデートは2025年1月22日の品質改善（セキュリティパッチレベル2024年12月）でした。本体での更新は自動更新に対応しておらず、手動で行います。"
    ],
    "table": {
      "head": [
        "項目",
        "ドコモの記載（SC-56C）"
      ],
      "rows": [
        [
          "発売日",
          "2022年10月27日"
        ],
        [
          "RAM／ROM",
          "4GB／64GB"
        ],
        [
          "外部メモリ",
          "microSD 2GB・microSDHC 32GB・microSDXC 1TBまで"
        ],
        [
          "SIM",
          "nanoSIM×1、eSIM×1"
        ],
        [
          "防水・防塵",
          "IPX5／IPX8・IP6X"
        ],
        [
          "重量",
          "約168g"
        ],
        [
          "OSバージョンアップ",
          "2024年2月21日 Android 14"
        ],
        [
          "最新のアップデート",
          "2025年1月22日（品質改善・セキュリティパッチレベル2024年12月）"
        ]
      ]
    },
    "src": [
      "spec",
      "upd"
    ]
  },
  {
    "h": "Galaxy A23 5Gを売る前の手順",
    "numbered": true,
    "cards": [
      {
        "t": "型番を確かめる",
        "d": "設定の端末情報で、型番がSC-56C（ドコモ版）、SCG18（au版・J:COM版）、SM-A233C（楽天モバイル版）のどれかを確かめます。"
      },
      {
        "t": "microSDカードを抜く",
        "d": "SC-56CはmicroSDカードに対応しています。写真などを保存したカードは、端末を送る前に抜いておきます。"
      },
      {
        "t": "Googleアカウントを削除して初期化する",
        "d": "初期化の前にGoogleアカウントを端末から削除しておくと、受け取った側で端末の保護が働くことを避けられます。",
        "href": "/guide/google-account-android/"
      },
      {
        "t": "画面と本体の状態を確かめる",
        "d": "にこスマ買取では、本体の割れがBグレード、電源が入らないなどの機能不良がCグレードです。",
        "href": "/situation/kowareta/"
      }
    ],
    "src": [
      "spec",
      "nico"
    ]
  }
];

const faqs = [
  {
    "q": "当サイトにGalaxy A23 5Gの買取価格は掲載されていますか？",
    "a": "買取店の金額は掲載しておりません。状態や在庫で日々変わるためです。本ページでは、各社の価格ページにどの型番・容量の行があるかと、金額の示し方を整理しています。"
  },
  {
    "q": "ドコモ版・au版・楽天モバイル版で買取の金額は違いますか？",
    "a": "ゲオの検索結果では、SC-56C（ドコモ版）、SCG18（au版・J:COM版）、SM-A233C（楽天モバイル版）の11件はすべて同じ金額でした。にこスマ買取は、キャリアによる金額の変更はないと記載しています（2026年12月7日確認）。"
  },
  {
    "q": "Galaxy A23 5Gのドコモ版はまだアップデートが提供されていますか？",
    "a": "NTTドコモの製品アップデート情報では、確認時点で最新のアップデートは2025年1月22日の品質改善で、提供期間は「修理受付終了まで」と記載されています（2026年12月7日確認）。"
  },
  {
    "q": "画面が割れたGalaxy A23 5Gも売れますか？",
    "a": "にこスマ買取は、本体が割れている端末をBグレード（本体割れ品）として金額を表示しています（2026年12月7日確認）。"
  }
];

const related = [
  { href: "/android/galaxy-a21/", label: "Galaxy A21の買取", desc: "ドコモ版SC-42Aの仕様とA20との違い" },
  {
    "href": "/android/galaxy/",
    "label": "Galaxyの買取価格の調べ方",
    "desc": "価格一覧のシリーズ別・販路別の内訳"
  },
  {
    "href": "/android/galaxy-z-fold4/",
    "label": "Galaxy Z Fold4の買取",
    "desc": "ドコモ版・au版の価格の行とAndroid 16対応"
  },
  {
    "href": "/android/galaxy-s23-fe/",
    "label": "Galaxy S23 FEの買取",
    "desc": "au版SCG24の価格の行と買取店ごとの掲載状況"
  },
  {
    "href": "/kaitori/nicosuma-kaitori/",
    "label": "にこスマ買取",
    "desc": "グレード別の査定と申し込みの条件"
  },
  {
    "href": "/guide/google-account-android/",
    "label": "Googleアカウントの削除",
    "desc": "Android端末を手放す前の手順"
  },
  {
    "href": "/situation/kowareta/",
    "label": "壊れた・起動しない端末の売り方",
    "desc": "画面割れ・起動しない端末の売り先"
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
          { name: "Galaxyの買取価格の調べ方", path: "/android/galaxy/" },
          { name: "Galaxy A23 5Gの買取", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">Galaxy A23 5G</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          Galaxy A23 5Gの買取｜4つの販路の価格の行と、売る前に確かめる仕様
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          {"Galaxy A23 5Gは、ドコモ版（SC-56C）、au版（SCG18）、楽天モバイル版（SM-A233C）などが販売された64GBのスマートフォンです。本ページでは、ゲオ・にこスマ買取の買取価格のページと、NTTドコモのスペック表・製品アップデート情報を2026年12月7日に開いて確認した内容を整理しています。Galaxy A23 5Gの買取店の金額は日々変わるため、当サイトでは掲載しておりません。"}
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
          <h2 className="section-title mb-6">Galaxy A23 5Gの買取についてよくある質問</h2>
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
