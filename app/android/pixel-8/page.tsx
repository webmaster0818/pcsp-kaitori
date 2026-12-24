import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "Google Pixel 8の買取｜販路で差がなく容量で分かれた18件の価格の行と、7年間のアップデート【2026年12月8日確認】";
const DESC =
  "Google Pixel 8の買取について、ゲオの「Pixel 8」検索結果235件のうちPixel 8の18件（ドコモ・au・ソフトバンク・SIMフリー、128GB・256GB）の金額の分かれ方、にこスマ買取の掲載、Googleのアップデート提供期間と仕様を整理しました（2026年12月8日確認）。";
const PATH = "/android/pixel-8/";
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
    "label": "ゲオ「Pixel 8」の買取価格の検索結果（全235件・12ページ）",
    "url": "https://buymobile.geo-online.co.jp/mitsumori/?search1=Pixel+8"
  },
  "nico": {
    "label": "にこスマ買取「Pixel 8の買取価格一覧」",
    "url": "https://www.nicosuma.com/sell/smartphone/pixel/pixel-8"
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
    "h": "ゲオのPixel 8の18件は、容量だけで2つの金額に分かれていました",
    "paras": [
      "ゲオで「Pixel 8」を検索した結果は235件で、Pixel 10aやPixel 9など他の世代も含まれていました。そのうちPixel 8の行は18件、Pixel 8 Proは23件、Pixel 8aは16件です。Pixel 8の18件を当サイトで販路と容量ごとに集計すると、次のとおりです。"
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
          "docomo",
          "128GB",
          "3件",
          "128GBの4つの販路で同じ"
        ],
        [
          "au/UQ mobile",
          "128GB",
          "4件",
          "128GBの4つの販路で同じ"
        ],
        [
          "SoftBank",
          "128GB",
          "4件",
          "128GBの4つの販路で同じ"
        ],
        [
          "その他（SIMフリー）",
          "128GB",
          "4件",
          "128GBの4つの販路で同じ"
        ],
        [
          "au/UQ mobile",
          "256GB",
          "1件",
          "256GBの3つの販路で同じ（128GBより高い）"
        ],
        [
          "SoftBank",
          "256GB",
          "1件",
          "256GBの3つの販路で同じ（128GBより高い）"
        ],
        [
          "その他（SIMフリー）",
          "256GB",
          "1件",
          "256GBの3つの販路で同じ（128GBより高い）"
        ]
      ]
    },
    "after": [
      "販路や色による金額の差はなく、金額を分けていたのは容量だけでした。ドコモ版の行は128GBだけで、色はオブシディアン・ヘーゼル・ローズの3色です。au・ソフトバンク・SIMフリー版の128GBには、この3色にミントが加わります。256GBの行はどの販路もオブシディアンの1行でした。中古の下限は、どの行も上限の80%です。"
    ],
    "src": [
      "geo"
    ]
  },
  {
    "h": "Google Pixel 8の価格を掲載している買取の窓口",
    "cards": [
      {
        "t": "ゲオ",
        "d": "ドコモ・au・ソフトバンク・SIMフリーの4つの販路で18件です。未使用と中古で金額が分かれ、中古は上限と下限の幅で表示されています。",
        "href": "/kaitori/geo-kaitori/"
      },
      {
        "t": "にこスマ買取",
        "d": "128GBと256GBの2行で、それぞれAグレード（良品）・Bグレード（本体割れ品）・Cグレード（機能不良品）の3段階の金額が表示されています。キャリアによる金額の変更はなく、付属品の有無でも金額は変わらないと記載されています。",
        "href": "/kaitori/nicosuma-kaitori/"
      }
    ],
    "src": [
      "geo",
      "nico"
    ]
  },
  {
    "h": "アップデートの提供期間は、販売開始の2023年10月から7年間です",
    "paras": [
      "Google Pixel ヘルプでは、Google Pixel 8以降のスマートフォンにアップデートが提供される期間は、米国のGoogle Storeでのデバイス販売開始日から7年間と記載されています。OSとセキュリティのアップデートを含みます。販売開始日の一覧では、Pixel 8とPixel 8 Proは2023年10月です。",
      "1つ前の世代のPixel 7・7 Pro・7aは、同じヘルプで5年間と記載されています。2つ前のPixel 6・6 Proは、提供が終了しています（2026年12月24日確認）。Pixel 8は、提供期間が7年間になった最初の世代です。"
    ],
    "src": [
      "upd",
      "sale"
    ]
  },
  {
    "h": "Pixel 8とPixel 8 Proの仕様の違い",
    "paras": [
      "ゲオの検索結果では、Pixel 8とPixel 8 Proの行が同じ一覧に並びます。名前が近いPixel 8 Proの行を選ばないよう、Googleのハードウェア仕様で違いを確かめておきます。"
    ],
    "table": {
      "head": [
        "項目",
        "Pixel 8",
        "Pixel 8 Pro"
      ],
      "rows": [
        [
          "ディスプレイ",
          "6.2インチ",
          "6.7インチ"
        ],
        [
          "メモリ",
          "8GB",
          "12GB"
        ],
        [
          "ストレージ（米国）",
          "128GB／256GB",
          "128GB／256GB／512GB／1TB"
        ],
        [
          "重量",
          "187g",
          "213g"
        ],
        [
          "バッテリー（標準）",
          "4,575mAh",
          "5,050mAh"
        ],
        [
          "プロセッサ",
          "Google Tensor G3",
          "Google Tensor G3"
        ]
      ]
    },
    "after": [
      "Googleの仕様では、ストレージの提供状況は地域とチャネルによって異なる場合があると記載されています。ゲオのPixel 8の行は128GBと256GBの2つの容量でした。"
    ],
    "src": [
      "spec",
      "geo"
    ]
  },
  {
    "h": "Google Pixel 8を売る前の手順",
    "numbered": true,
    "cards": [
      {
        "t": "容量と色を確かめる",
        "d": "ゲオのPixel 8の行は容量で金額が分かれます。容量は設定のストレージで確かめます。256GBの行はオブシディアンだけでした。"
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
    "q": "当サイトにGoogle Pixel 8の買取価格は掲載されていますか？",
    "a": "買取店の金額は掲載しておりません。状態や在庫で日々変わるためです。本ページでは、各社の価格ページにどの販路・容量の行があるかと、金額の分かれ方を整理しています。"
  },
  {
    "q": "ドコモ版・au版・ソフトバンク版・SIMフリー版で金額は違いますか？",
    "a": "ゲオの検索結果では、同じ容量であれば4つの販路の金額はすべて同じでした。にこスマ買取は、キャリアによる金額の変更はないと記載しています（2026年12月8日確認）。"
  },
  {
    "q": "Pixel 8のアップデートはいつまで提供されますか？",
    "a": "Google Pixel ヘルプでは、米国のGoogle Storeでの販売開始日から7年間と記載されています。Pixel 8の販売開始日は2023年10月です（2026年12月8日確認）。"
  },
  {
    "q": "Pixel 8aやPixel 8 Proのページとは何が違いますか？",
    "a": "Pixel 8aとPixel 8 Proは別の機種で、ゲオの行も分かれています。Pixel 8 Proについては「Google Pixel 8 Proの買取」のページで整理しています。"
  }
];

const related = [
  {
    "href": "/android/pixel/",
    "label": "Google Pixelの買取価格の調べ方",
    "desc": "価格一覧554件の世代別内訳とアップデートの提供期間"
  },
  {
    "href": "/android/pixel-8-pro/",
    "label": "Google Pixel 8 Proの買取",
    "desc": "容量と販路で分かれる価格の行と7年間のアップデート"
  },
  {
    "href": "/android/pixel-7/",
    "label": "Google Pixel 7の買取",
    "desc": "販路と容量で分かれる価格の行と5年間のアップデート"
  },
  {
    "href": "/android/pixel-9/",
    "label": "Pixel 9の買取",
    "desc": "シリーズ5機種の見分け方と価格一覧125件の内訳"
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
          { name: "Google Pixel 8の買取", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">Google Pixel 8</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          Google Pixel 8の買取｜販路をまたいで同じ金額の価格の行と、アップデートの提供期間
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          {"Google Pixel 8は、ドコモ・au・ソフトバンクのほか、SIMフリー版も販売された128GB・256GBのスマートフォンです。本ページでは、ゲオ・にこスマ買取の買取価格のページと、Google Pixel ヘルプを2026年12月8日に開いて確認した内容と、ゲオの検索結果を当サイトで集計した結果を整理しています。Google Pixel 8の買取店の金額は日々変わるため、当サイトでは掲載しておりません。"}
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
          <h2 className="section-title mb-6">Google Pixel 8の買取についてよくある質問</h2>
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
