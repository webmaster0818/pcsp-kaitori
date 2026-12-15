import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "Galaxy A54 5Gの買取｜ドコモ版SC-53D・au版SCG21の価格の行と、Android 17への対応【2026年12月8日確認】";
const DESC =
  "Galaxy A54 5Gの買取について、ゲオの「Galaxy A54」検索結果5件（ドコモ版SC-53D・au版SCG21）の金額の分かれ方、にこスマ買取の掲載、NTTドコモのスペック表と製品アップデート情報を整理しました（2026年12月8日確認）。";
const PATH = "/android/galaxy-a54/";
const CHECKED = "2026年12月8日";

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
  datePublished: "2026-12-08",
  dateModified: "2026-12-08",
  mainEntityOfPage: `${SITE_URL}${PATH}`,
  author: { "@type": "Organization", name: OPERATOR.name },
  publisher: { "@type": "Organization", name: SITE_NAME },
};

const SRC: Record<string, { label: string; url: string }> = {
  "geo": {
    "label": "ゲオ「Galaxy A54」の買取価格の検索結果",
    "url": "https://buymobile.geo-online.co.jp/mitsumori/?search1=Galaxy+A54"
  },
  "nico": {
    "label": "にこスマ買取「Galaxy A54 5Gの買取価格一覧」",
    "url": "https://www.nicosuma.com/sell/smartphone/galaxy/galaxy-a54-5g"
  },
  "spec": {
    "label": "NTTドコモ「Galaxy A54 5G SC-53D サービス・機能とスペック」",
    "url": "https://www.docomo.ne.jp/support/product/sc53d/spec.html"
  },
  "upd": {
    "label": "NTTドコモ「Galaxy A54 5G SC-53D 製品アップデート情報」",
    "url": "https://www.docomo.ne.jp/support/product_update/sc53d/"
  }
};

type Table = { head: string[]; rows: string[][] };
type Card = { t: string; d: string; href?: string };
type Sec = { h: string; paras?: string[]; table?: Table; cards?: Card[]; numbered?: boolean; after?: string[]; src: string[] };

const sections: Sec[] = [
  {
    "h": "ゲオの「Galaxy A54」の5件は、ドコモ版とau版で同じ金額でした",
    "paras": [
      "ゲオで「Galaxy A54」を検索した結果は5件で、すべて128GBのGalaxy A54 5Gでした。ドコモ版とau版の未使用と中古の金額はすべての行で同じで、色による差もありませんでした。中古の下限は上限の80%です。"
    ],
    "table": {
      "head": [
        "ゲオの表記",
        "型番",
        "件数",
        "色"
      ],
      "rows": [
        [
          "docomo",
          "SC-53D",
          "3件",
          "オーサムグラファイト・オーサムバイオレット・オーサムホワイト"
        ],
        [
          "au",
          "SCG21",
          "2件",
          "オーサムグラファイト・オーサムバイオレット"
        ]
      ]
    },
    "after": [
      "オーサムホワイトの行はドコモ版だけにありました。"
    ],
    "src": [
      "geo"
    ]
  },
  {
    "h": "Galaxy A54 5Gの価格を掲載している買取の窓口",
    "cards": [
      {
        "t": "ゲオ",
        "d": "ドコモ版とau版の5件で、いずれも128GBです。未使用と中古で金額が分かれ、中古は上限と下限の幅で表示されています。",
        "href": "/kaitori/geo-kaitori/"
      },
      {
        "t": "にこスマ買取",
        "d": "128GBの1行で、Aグレード（良品）・Bグレード（本体割れ品）・Cグレード（機能不良品）の3段階の金額が表示されています。キャリアによる金額の変更はなく、付属品の有無でも金額は変わらないと記載されています。",
        "href": "/kaitori/nicosuma-kaitori/"
      }
    ],
    "src": [
      "geo",
      "nico"
    ]
  },
  {
    "h": "ドコモ版SC-53Dの仕様とアップデート",
    "paras": [
      "NTTドコモのスペック表では、SC-53Dの発売日は2023年5月25日、製造メーカーはサムスン電子株式会社です。RAMは6GB、ROMは128GBで、SIMはnanoSIMとeSIMに対応しています（デュアルSIMはnanoSIM×1・eSIM×1）。",
      "製品アップデート情報では、2026年11月24日にAndroid 17への対応（セキュリティパッチレベル2026年10月）が提供されています。確認時点で最新のアップデートは2026年12月2日の品質改善（セキュリティパッチレベル2026年11月）で、提供期間は「修理受付終了まで」と記載されています。自動更新には対応しておらず、手動で更新します。"
    ],
    "table": {
      "head": [
        "項目",
        "SC-53D（Galaxy A54 5G）"
      ],
      "rows": [
        [
          "発売日",
          "2023年5月25日"
        ],
        [
          "CPU",
          "Exynos 1380"
        ],
        [
          "RAM／ROM",
          "6GB／128GB"
        ],
        [
          "ディスプレイ",
          "約6.4インチ（Super AMOLED）"
        ],
        [
          "重量",
          "約201g"
        ],
        [
          "バッテリー容量",
          "5000mAh"
        ],
        [
          "防水・防塵",
          "IPX5／IPX8・IP6X"
        ]
      ]
    },
    "src": [
      "spec",
      "upd"
    ]
  },
  {
    "h": "Galaxy A54 5Gを売る前の手順",
    "numbered": true,
    "cards": [
      {
        "t": "型番を確かめる",
        "d": "設定の端末情報で、型番がSC-53D（ドコモ版）かSCG21（au版）かを確かめます。ゲオでは型番ごとに行が分かれています。"
      },
      {
        "t": "ソフトウェアを更新する",
        "d": "SC-53Dは自動更新に対応しておらず、「設定」→「ソフトウェア更新」→「更新を確認」から手動で更新します。"
      },
      {
        "t": "eSIMの扱いを確かめる",
        "d": "SC-53DはeSIMに対応しています。eSIMを使っていた場合は、端末を初期化する前に、契約先での手続きや移し替えの方法を確かめます。"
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
      "upd",
      "nico"
    ]
  }
];

const faqs = [
  {
    "q": "当サイトにGalaxy A54 5Gの買取価格は掲載されていますか？",
    "a": "買取店の金額は掲載しておりません。状態や在庫で日々変わるためです。本ページでは、各社の価格ページにどの型番・容量の行があるかと、金額の示し方を整理しています。"
  },
  {
    "q": "ドコモ版とau版で買取の金額は違いますか？",
    "a": "ゲオの検索結果では、SC-53D（ドコモ版）とSCG21（au版）の5件はすべて同じ金額でした。にこスマ買取は、キャリアによる金額の変更はないと記載しています（2026年12月8日確認）。"
  },
  {
    "q": "Galaxy A54 5GのドコモはAndroid 17にできますか？",
    "a": "NTTドコモの製品アップデート情報では、SC-53Dは2026年11月24日からAndroid 17への対応が提供されています（2026年12月8日確認）。"
  },
  {
    "q": "Galaxy A54 5Gのアップデートはいつまで提供されますか？",
    "a": "NTTドコモの製品アップデート情報では、2026年12月2日のアップデートの提供期間は「修理受付終了まで」と記載されています。修理受付の終了日は、このページには記載されていません（2026年12月8日確認）。"
  }
];

const related = [
  {
    "href": "/android/galaxy/",
    "label": "Galaxyの買取価格の調べ方",
    "desc": "価格一覧のシリーズ別・販路別の内訳"
  },
  {
    "href": "/android/galaxy-a55/",
    "label": "Galaxy A55 5Gの買取",
    "desc": "ドコモ版SC-53E・au版SCG27の価格の行とAndroid 17対応"
  },
  {
    "href": "/android/galaxy-a53/",
    "label": "Galaxy A53 5Gの買取",
    "desc": "3つの型番の価格の行とAndroid 16対応"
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
    "href": "/guide/docomo-sumaho/",
    "label": "ドコモのスマホの買取",
    "desc": "SIMロック・ネットワーク利用制限の確認"
  },
  {
    "href": "/guide/au-sumaho/",
    "label": "auのスマホの買取",
    "desc": "SIMロック解除の設定変更とネットワーク利用制限"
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
          { name: "Galaxy A54 5Gの買取", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">Galaxy A54 5G</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          Galaxy A54 5Gの買取｜2つの型番の価格の行と、Android 17への対応
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          {"Galaxy A54 5Gは、ドコモ版（SC-53D）とau版（SCG21）が販売された128GBのスマートフォンです。本ページでは、ゲオ・にこスマ買取の買取価格のページと、NTTドコモのスペック表・製品アップデート情報を2026年12月8日に開いて確認した内容と、ゲオの検索結果を当サイトで集計した結果を整理しています。Galaxy A54 5Gの買取店の金額は日々変わるため、当サイトでは掲載しておりません。"}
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
          <h2 className="section-title mb-6">Galaxy A54 5Gの買取についてよくある質問</h2>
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
