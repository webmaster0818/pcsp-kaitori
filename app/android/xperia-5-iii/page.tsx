import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "Xperia 5 IIIの買取｜SO-53B・SOG05・A103SOとSIMフリー版XQ-BQ42で分かれる価格の行【2026年12月6日確認】";
const DESC =
  "Xperia 5 IIIの買取について、ゲオの検索結果15件を型番別に集計しました。キャリア版3型番の12件は128GBで同じ金額、SIMフリー版XQ-BQ42は256GBで約1.7倍でした。ドコモ版SO-53Bの修理受付の終了予定と、にこスマ買取・ネットオフの容量の扱いも整理しています（2026年12月6日確認）。";
const PATH = "/android/xperia-5-iii/";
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
    "label": "ゲオ「Xperia 5 III」の買取価格の検索結果",
    "url": "https://buymobile.geo-online.co.jp/mitsumori/?search1=Xperia+5+III"
  },
  "nico": {
    "label": "にこスマ買取「Xperia 5 Ⅲの買取価格一覧」",
    "url": "https://www.nicosuma.com/sell/smartphone/xperia/xperia-5-iii"
  },
  "net": {
    "label": "ネットオフ「Xperia 5 III買取」",
    "url": "https://www.netoff.co.jp/mobilebuy/smartphone/xperia/xperia5/xperia5iii.html"
  },
  "prod": {
    "label": "NTTドコモ「Xperia 5 III SO-53B サポート情報」",
    "url": "https://www.docomo.ne.jp/support/product/so53b/"
  },
  "spec": {
    "label": "NTTドコモ「Xperia 5 III SO-53B サービス・機能とスペック」",
    "url": "https://www.docomo.ne.jp/support/product/so53b/spec.html"
  },
  "upd": {
    "label": "NTTドコモ「Xperia 5 III SO-53Bのソフトウェアアップデート情報」",
    "url": "https://www.docomo.ne.jp/support/product_update/so53b/"
  }
};

type Table = { head: string[]; rows: string[][] };
type Card = { t: string; d: string; href?: string };
type Sec = { h: string; paras?: string[]; table?: Table; cards?: Card[]; numbered?: boolean; after?: string[]; src: string[] };

const sections: Sec[] = [
  {
    "h": "ゲオのXperia 5 IIIは15件で、SIMフリー版の256GBだけ金額が分かれていました",
    "paras": [
      "ゲオで「Xperia 5 III」を検索すると全57件が表示され、そのうちXperia 5 IIIの行は15件でした（ほかはXperia 1 VIII・10 VIIIなど別の機種です）。ドコモ版（SO-53B）・au版（SOG05）・ソフトバンク版（A103SO）の12件はすべて128GBで、型番・色にかかわらず同じ金額でした。SIMフリー版（XQ-BQ42）の3件は256GBで、キャリア版の約1.7倍の金額でした。中古の金額は幅で表示され、下限は上限の80%でした。"
    ],
    "table": {
      "head": [
        "型番",
        "ゲオの販路の表記",
        "容量",
        "件数",
        "色"
      ],
      "rows": [
        [
          "SO-53B",
          "docomo",
          "128GB",
          "4件",
          "グリーン・ピンク・フロストシルバー・フロストブラック"
        ],
        [
          "SOG05",
          "au",
          "128GB",
          "4件",
          "グリーン・ピンク・フロストシルバー・フロストブラック"
        ],
        [
          "A103SO",
          "SoftBank",
          "128GB",
          "3件",
          "グリーン・フロストシルバー・フロストブラック"
        ],
        [
          "XQ-BQ42",
          "SIMフリー",
          "256GB",
          "3件",
          "グリーン・ピンク・ブラック"
        ]
      ]
    },
    "after": [
      "ネットオフのXperia 5 IIIのページでも、ストレージはSIMフリー版が256GB、ドコモ・au・ソフトバンク版が128GBと説明されています。色は、SIMフリー版がブラック・ピンク・グリーンの3色、ドコモ版とau版がフロストブラック・フロストシルバー・グリーン・ピンクの4色、ソフトバンク版がフロストブラック・フロストシルバー・グリーンの3色と記載されており、ゲオの一覧の色と一致していました。"
    ],
    "src": [
      "geo",
      "net"
    ]
  },
  {
    "h": "容量による金額の差は、買取店によって大きく異なります",
    "paras": [
      "にこスマ買取の一覧は128GBと256GBの2行で、キャリアによる金額の変更はないと記載されています。Aグレード（良品）で比べると、256GBの金額は128GBの約1.08倍で、ゲオのSIMフリー版とキャリア版の差（約1.7倍）より小さくなっていました。ネットオフの選択肢はdocomo・au・SoftBankの128GBの3つで、SIMフリー版の256GBは表示されませんでした。",
      "SIMフリー版をお持ちの場合は、256GBの行がある買取店どうしで金額を比べることをおすすめします。"
    ],
    "table": {
      "head": [
        "買取店",
        "行の分け方",
        "SIMフリー版（256GB）の扱い"
      ],
      "rows": [
        [
          "ゲオ",
          "型番・容量・色ごと（Xperia 5 IIIは15件）",
          "XQ-BQ42の行が3件。キャリア版128GBの約1.7倍"
        ],
        [
          "にこスマ買取",
          "容量（128GB・256GB）ごとに、A・B・Cの3グレード",
          "256GBの行あり。Aグレードは128GBの約1.08倍"
        ],
        [
          "ネットオフ",
          "販路と容量（docomo・au・SoftBankの128GB）と、状態の5段階",
          "選択肢に表示されず"
        ]
      ]
    },
    "after": [
      "倍率は、2026年12月6日に各社のページに表示されていた金額から当サイトで計算したものです。金額は日々更新されます。"
    ],
    "src": [
      "geo",
      "nico",
      "net"
    ]
  },
  {
    "h": "ドコモ版SO-53Bの仕様とアップデート、修理受付の終了予定",
    "paras": [
      "NTTドコモのサポート情報では、SO-53Bは生産終了（発売日：2021年11月12日）で、修理受付は2027年8月末で終了予定と掲載されています。ソフトウェアアップデートのページに掲載されているOSバージョンアップは、2023年1月30日のAndroid 13への対応です。",
      "最新のソフトウェアアップデートは2023年12月7日に提供が始まったセキュリティ更新で、セキュリティパッチレベルは2023年11月になります。提供期間は修理受付終了までと記載されています。"
    ],
    "table": {
      "head": [
        "項目",
        "ドコモの記載（SO-53B）"
      ],
      "rows": [
        [
          "発売日",
          "2021年11月12日"
        ],
        [
          "製造メーカー",
          "ソニー株式会社"
        ],
        [
          "RAM／ROM",
          "8GB／128GB"
        ],
        [
          "外部メモリ",
          "microSDXC（最大1TB）"
        ],
        [
          "SIM",
          "nanoUIM"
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
          "ディスプレイ",
          "約6.1インチ・有機EL"
        ],
        [
          "OSバージョンアップ",
          "Android 13（2023年1月30日）"
        ],
        [
          "最新のアップデート",
          "2023年12月7日（セキュリティパッチレベル2023年11月）"
        ],
        [
          "修理受付",
          "2027年8月末で終了予定"
        ]
      ]
    },
    "src": [
      "prod",
      "spec",
      "upd"
    ]
  },
  {
    "h": "Xperia 5 IIIを売る前の手順",
    "numbered": true,
    "cards": [
      {
        "t": "型番と容量で行を選ぶ",
        "d": "SO-53B・SOG05・A103SOはキャリア版の128GB、XQ-BQ42はSIMフリー版の256GBの行です（ゲオの一覧の表記）。申し込みの際は、端末の型番と行の型番を照合してください。",
        "href": "/android/youryou-kakunin/"
      },
      {
        "t": "ネットワーク利用制限の判定を確かめる",
        "d": "分割払いの残りがある場合は、購入したキャリアの確認サイトで判定を確かめます。にこスマ買取では、判定が「×」の端末はどのグレードにも当てはまりません。",
        "href": "/guide/docomo-sumaho/"
      },
      {
        "t": "SIMカードとmicroSDカードを抜く",
        "d": "SO-53BはnanoUIMとmicroSDXC（最大1TB）に対応しています。カードを差したまま送らないよう、初期化の前に取り出します。"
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
    "q": "当サイトにXperia 5 IIIの買取価格は掲載されていますか？",
    "a": "買取店の価格は掲載しておりません。状態で分かれ、日々更新されるためです。本ページでは、型番と容量による行の分かれ方と、各社の掲載状況を整理しています。"
  },
  {
    "q": "SIMフリー版とキャリア版で金額は変わりますか？",
    "a": "ゲオの一覧では、キャリア版3型番（128GB）の12件が同じ金額で、SIMフリー版XQ-BQ42（256GB）の3件はその約1.7倍でした。にこスマ買取はキャリアによる金額の変更はないとしており、容量の行で金額が分かれます（2026年12月6日確認）。"
  },
  {
    "q": "Xperia 5 IIIはAndroid 14にアップデートできますか？",
    "a": "NTTドコモのソフトウェアアップデートのページに掲載されているSO-53BのOSバージョンアップは、2023年1月30日のAndroid 13への対応です（2026年12月6日確認）。au版・ソフトバンク版・SIMフリー版は、各社の案内をご確認ください。"
  },
  {
    "q": "ドコモ版の修理はいつまで受け付けていますか？",
    "a": "NTTドコモのサポート情報では、SO-53Bの修理受付は2027年8月末で終了予定と掲載されています（2026年12月6日確認）。"
  }
];

const related = [
  {
    "href": "/android/xperia/",
    "label": "Xperiaの買取",
    "desc": "シリーズごとの価格の行と販路の違い"
  },
  {
    "href": "/android/xperia-5-iv/",
    "label": "Xperia 5 IVの買取",
    "desc": "同じ型番でも容量で分かれる価格の行"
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
          { name: "Xperia 5 IIIの買取", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">Xperia 5 III</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          Xperia 5 IIIの買取｜キャリア版3型番とSIMフリー版で分かれる価格の行と、ドコモ版の修理受付
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          {"Xperia 5 IIIは、ドコモ（SO-53B）、au（SOG05）、ソフトバンク（A103SO）と、SIMフリー版（XQ-BQ42）が販売されたソニーのスマートフォンです。本ページでは、NTTドコモ、ゲオ、にこスマ買取、ネットオフの公式ページを2026年12月6日に開いて確認した内容と、ゲオの検索結果を当サイトで集計した結果を整理しています。Xperia 5 IIIの買取店の金額は当サイトでは掲載しておりません。"}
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
          <h2 className="section-title mb-6">Xperia 5 IIIの買取についてよくある質問</h2>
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
