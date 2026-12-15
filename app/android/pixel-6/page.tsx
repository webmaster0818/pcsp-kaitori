import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "Google Pixel 6の買取｜au・ソフトバンク・SIMフリー版の15件の価格の行と、5年間のアップデート【2026年12月8日確認】";
const DESC =
  "Google Pixel 6の買取について、ゲオの検索結果294件のうちPixel 6の15件（au・ソフトバンク・SIMフリー）の容量別の金額の分かれ方、にこスマ買取の掲載、アップデートの提供期間とPixel 6a・6 Proとの仕様の違いを整理しました（2026年12月8日確認）。";
const PATH = "/android/pixel-6/";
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
    "label": "ゲオ「Pixel 6」の買取価格の検索結果（全294件・15ページ）",
    "url": "https://buymobile.geo-online.co.jp/mitsumori/?search1=Pixel+6"
  },
  "nico": {
    "label": "にこスマ買取「Pixel 6の買取価格一覧」",
    "url": "https://www.nicosuma.com/sell/smartphone/pixel/pixel-6"
  },
  "upd": {
    "label": "Google Pixel ヘルプ「Google Pixel にソフトウェア アップデートが提供されるタイミング」",
    "url": "https://support.google.com/pixelphone/answer/4457705?hl=ja"
  },
  "sale": {
    "label": "Google Pixel ヘルプ「お使いの Google Pixel の販売開始日を確認する」",
    "url": "https://support.google.com/pixelphone/answer/15738422?hl=ja"
  },
  "spec": {
    "label": "Google Pixel ヘルプ「Google Pixel のハードウェア仕様」",
    "url": "https://support.google.com/pixelphone/answer/7158570?hl=ja"
  }
};

type Table = { head: string[]; rows: string[][] };
type Card = { t: string; d: string; href?: string };
type Sec = { h: string; paras?: string[]; table?: Table; cards?: Card[]; numbered?: boolean; after?: string[]; src: string[] };

const sections: Sec[] = [
  {
    "h": "ゲオのPixel 6の15件は、容量が同じなら販路を問わず同じ金額でした",
    "paras": [
      "ゲオで「Pixel 6」を検索した結果は294件で、Pixel 11やPixel 10などの新しい世代、Pixel Watchも含まれていました。そのうちPixel 6の行は15件です。Pixel 6 Proは12件、Pixel 6aは9件で、名前が近い機種が同じ一覧に並びます。Pixel 6の15件を当サイトで販路と容量ごとに集計すると、次のとおりです。"
    ],
    "table": {
      "head": [
        "販路（ゲオの表記）",
        "容量",
        "件数",
        "金額の比較"
      ],
      "rows": [
        [
          "au/UQ mobile",
          "128GB",
          "3件",
          "ソフトバンク版・SIMフリー版の128GBと同じ"
        ],
        [
          "SoftBank/Y! mobile",
          "128GB",
          "3件",
          "au版・SIMフリー版の128GBと同じ"
        ],
        [
          "SoftBank/Y! mobile",
          "256GB",
          "3件",
          "SIMフリー版の256GBと同じ（128GBより高い）"
        ],
        [
          "その他（SIMフリー）",
          "128GB",
          "3件",
          "au版・ソフトバンク版の128GBと同じ"
        ],
        [
          "その他（SIMフリー）",
          "256GB",
          "3件",
          "ソフトバンク版の256GBと同じ（128GBより高い）"
        ]
      ]
    },
    "after": [
      "ドコモ版の行はなく、au版は128GBだけでした。色はカインダコーラル・ストーミーブラック・ソータシーフォームの3色で、色による金額の差はありません。256GBは128GBより、中古の上限で1割ほど高い金額でした。中古の下限は、どの行も上限の80%です。"
    ],
    "src": [
      "geo"
    ]
  },
  {
    "h": "Google Pixel 6の価格を掲載している買取の窓口",
    "cards": [
      {
        "t": "ゲオ",
        "d": "au・ソフトバンク・SIMフリーの3つの販路で15件です。未使用と中古で金額が分かれ、中古は上限と下限の幅で表示されています。",
        "href": "/kaitori/geo-kaitori/"
      },
      {
        "t": "にこスマ買取",
        "d": "128GBと256GBの2行で、それぞれAグレード（良品）・Bグレード（本体割れ品）・Cグレード（機能不良品）の3段階の金額が表示されています。Bグレードの金額は2つの容量で同じでした。キャリアによる金額の変更はなく、付属品の有無でも金額は変わらないと記載されています。",
        "href": "/kaitori/nicosuma-kaitori/"
      }
    ],
    "src": [
      "geo",
      "nico"
    ]
  },
  {
    "h": "アップデートの提供期間は、販売開始の2021年10月から5年間です",
    "paras": [
      "Google Pixel ヘルプでは、Pixel 6を含むPixel 6・7の世代とPixel Foldのアップデートの提供期間は、米国のGoogle Storeでのデバイス販売開始日から5年間と記載されています。OSとセキュリティのアップデートを含みます。販売開始日の一覧では、Pixel 6は2021年10月です。",
      "販売開始の2021年10月から数えると、確認日の2026年12月の時点で5年を過ぎています。提供の終了日そのものは、ヘルプには記載されていません。"
    ],
    "src": [
      "upd",
      "sale"
    ]
  },
  {
    "h": "Pixel 6とPixel 6a・Pixel 6 Proの仕様の違い",
    "paras": [
      "ゲオの一覧では、Pixel 6・Pixel 6a・Pixel 6 Proが同じ検索結果に並びます。行を選び間違えないよう、Googleのハードウェア仕様で違いを確かめておきます。3機種ともプロセッサはGoogle Tensorです。"
    ],
    "table": {
      "head": [
        "項目",
        "Pixel 6",
        "Pixel 6a",
        "Pixel 6 Pro"
      ],
      "rows": [
        [
          "ディスプレイ",
          "6.4インチ",
          "6.134インチ",
          "6.7インチ"
        ],
        [
          "メモリ",
          "8GB",
          "6GB",
          "12GB"
        ],
        [
          "ストレージ（日本）",
          "128GB／256GB",
          "128GB",
          "128GB／256GB"
        ],
        [
          "重量",
          "207g",
          "178g",
          "210g"
        ],
        [
          "バッテリー（標準）",
          "4,614mAh",
          "4,410mAh",
          "5,003mAh"
        ]
      ]
    },
    "after": [
      "Pixel 6aの日本向けストレージは128GBだけです。256GBの端末であれば、Pixel 6かPixel 6 Proのどちらかです。"
    ],
    "src": [
      "spec"
    ]
  },
  {
    "h": "Google Pixel 6を売る前の手順",
    "numbered": true,
    "cards": [
      {
        "t": "購入先と容量を確かめる",
        "d": "ゲオではau版・ソフトバンク版・SIMフリー版で行が分かれます。金額は同じでしたが、行を選ぶときに購入先が必要です。容量は設定のストレージで確かめます。"
      },
      {
        "t": "Googleアカウントを削除して初期化する",
        "d": "初期化の前にGoogleアカウントを端末から削除しておくと、受け取った側で端末の保護が働くことを避けられます。",
        "href": "/guide/google-account-android/"
      },
      {
        "t": "SIMカードを抜く",
        "d": "端末を送る前に、SIMカードを抜いておきます。"
      },
      {
        "t": "画面と本体の状態を確かめる",
        "d": "にこスマ買取では、本体の割れがBグレード、電源が入らないなどの機能不良がCグレードです。",
        "href": "/situation/kowareta/"
      }
    ],
    "src": [
      "geo",
      "nico"
    ]
  }
];

const faqs = [
  {
    "q": "当サイトにGoogle Pixel 6の買取価格は掲載されていますか？",
    "a": "買取店の金額は掲載しておりません。状態や在庫で日々変わるためです。本ページでは、各社の価格ページにどの販路・容量の行があるかと、金額の分かれ方を整理しています。"
  },
  {
    "q": "au版・ソフトバンク版・SIMフリー版で金額は違いますか？",
    "a": "ゲオの検索結果では、同じ容量であればau版・ソフトバンク版・SIMフリー版は同じ金額でした。にこスマ買取は、キャリアによる金額の変更はないと記載しています（2026年12月8日確認）。"
  },
  {
    "q": "Pixel 6のアップデートはまだ提供されていますか？",
    "a": "Google Pixel ヘルプでは、提供期間は米国のGoogle Storeでの販売開始日から5年間と記載されており、Pixel 6の販売開始日は2021年10月です。終了日そのものはヘルプに記載されていないため、端末の設定のシステムアップデートでご確認ください（2026年12月8日確認）。"
  },
  {
    "q": "ドコモ版のPixel 6はありますか？",
    "a": "2026年12月8日に確認したゲオの検索結果では、Pixel 6の行はau版・ソフトバンク版・SIMフリー版で、ドコモ版の行はありませんでした。"
  }
];

const related = [
  {
    "href": "/android/pixel/",
    "label": "Google Pixelの買取価格の調べ方",
    "desc": "価格一覧554件の世代別内訳とアップデートの提供期間"
  },
  {
    "href": "/android/pixel-6-pro/",
    "label": "Google Pixel 6 Proの買取",
    "desc": "ソフトバンク版とSIMフリー版の価格の行と5年間のアップデート"
  },
  {
    "href": "/android/pixel-6a/",
    "label": "Google Pixel 6aの買取",
    "desc": "au・ソフトバンク・SIMフリー版の価格の行とアップデートの提供期間"
  },
  {
    "href": "/android/pixel-7/",
    "label": "Google Pixel 7の買取",
    "desc": "販路と容量で分かれる価格の行と5年間のアップデート"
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
          { name: "Google Pixel 6の買取", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">Google Pixel 6</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          Google Pixel 6の買取｜販路と容量の価格の行と、アップデートの提供期間
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          {"Google Pixel 6は、Googleの販売開始日の一覧で2021年10月に販売が始まったスマートフォンで、ゲオの価格一覧にはau版・ソフトバンク版・SIMフリー版の128GB・256GBの行があります。本ページでは、ゲオ・にこスマ買取の買取価格のページと、Google Pixel ヘルプを2026年12月8日に開いて確認した内容と、ゲオの検索結果を当サイトで集計した結果を整理しています。Google Pixel 6の買取店の金額は日々変わるため、当サイトでは掲載しておりません。"}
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
          <h2 className="section-title mb-6">Google Pixel 6の買取についてよくある質問</h2>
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
