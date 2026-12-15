import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "Galaxy S23 FEの買取｜au版SCG24の価格の行と、買取店ごとの掲載状況【2026年12月6日確認】";
const DESC =
  "Galaxy S23 FEの買取について、ゲオの検索結果3件（すべてau版SCG24・256GB）を確認しました。auのカタログに記載された仕様、ネットオフの選択肢、にこスマ買取のGalaxy一覧に掲載がないことも整理しています（2026年12月6日確認）。";
const PATH = "/android/galaxy-s23-fe/";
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
    "label": "ゲオ「Galaxy S23 FE」の買取価格の検索結果",
    "url": "https://buymobile.geo-online.co.jp/mitsumori/?search1=Galaxy+S23+FE"
  },
  "net": {
    "label": "ネットオフ「Galaxy S23 FE買取」",
    "url": "https://www.netoff.co.jp/mobilebuy/smartphone/galaxy/galaxys/galaxys23fe.html"
  },
  "nico": {
    "label": "にこスマ買取「Galaxyの買取価格一覧」",
    "url": "https://www.nicosuma.com/sell/smartphone/galaxy"
  },
  "cat": {
    "label": "au「Galaxy S23 FE SCG24」カタログ（PDF）",
    "url": "https://www.au.com/content/dam/au-com/mobile/product/smartphone/scg24/pdf/scg24_catalog.pdf"
  }
};

type Table = { head: string[]; rows: string[][] };
type Card = { t: string; d: string; href?: string };
type Sec = { h: string; paras?: string[]; table?: Table; cards?: Card[]; numbered?: boolean; after?: string[]; src: string[] };

const sections: Sec[] = [
  {
    "h": "ゲオの「Galaxy S23 FE」は3件で、すべてau版SCG24の256GBでした",
    "paras": [
      "ゲオで「Galaxy S23 FE」を検索すると3件が表示され、すべてau/UQ mobileのSCG24・256GBでした。色はクリーム・グラファイト・ミントの3色で、色による金額の差はありません。中古の金額は幅で表示され、下限は上限の80%でした。"
    ],
    "table": {
      "head": [
        "項目",
        "ゲオの一覧"
      ],
      "rows": [
        [
          "件数",
          "3件"
        ],
        [
          "型番",
          "SCG24"
        ],
        [
          "販路の表記",
          "au/UQ mobile"
        ],
        [
          "容量",
          "256GB"
        ],
        [
          "色",
          "クリーム・グラファイト・ミント（色による金額の差なし）"
        ],
        [
          "中古の下限",
          "上限の80%"
        ]
      ]
    },
    "after": [
      "Galaxy S23（SC-51D・SCG19・SM-S911C）とは型番が異なります。申し込みの際は、端末の型番がSCG24であることを確かめてください。"
    ],
    "src": [
      "geo"
    ]
  },
  {
    "h": "auのカタログに記載されているSCG24の仕様",
    "paras": [
      "auが公開しているGalaxy S23 FE SCG24のカタログ（PDF）の主な仕様です。外部メモリの推奨最大容量の欄は「-」と記載されています。"
    ],
    "table": {
      "head": [
        "項目",
        "auのカタログの記載（SCG24）"
      ],
      "rows": [
        [
          "カラー",
          "ミント／クリーム／グラファイト"
        ],
        [
          "サイズ（幅×高さ×厚さ）",
          "約76×158×8.2mm"
        ],
        [
          "重量",
          "約209g"
        ],
        [
          "バッテリー容量",
          "4,500mAh"
        ],
        [
          "OS",
          "Android 14"
        ],
        [
          "CPU",
          "Snapdragon 8 Gen 1"
        ],
        [
          "内蔵メモリ（ROM／RAM）",
          "ROM 256GB／RAM 8GB"
        ],
        [
          "外部メモリ 推奨最大容量",
          "-"
        ],
        [
          "防水／防塵",
          "IPX5/IPX8／IP6X"
        ],
        [
          "おサイフケータイ",
          "〇"
        ],
        [
          "ワイヤレス充電",
          "〇"
        ]
      ]
    },
    "src": [
      "cat"
    ]
  },
  {
    "h": "Galaxy S23 FEの価格の掲載状況",
    "cards": [
      {
        "t": "ゲオ",
        "d": "au/UQ mobileのSCG24・256GBの3件が、同じ金額で掲載されています。未使用と中古で金額が分かれ、中古は上限と下限の幅で表示されています。",
        "href": "/kaitori/geo-kaitori/"
      },
      {
        "t": "ネットオフ",
        "d": "Galaxy S23 FEのページでは、選択肢はau 256GBの1つでした。状態は「未開封品」「美品 キズなし」「使用感小 画面キズなし」「キズあり」「目立つキズあり」の5段階で、カラーによる買取価格の違いはないと記載されています。未開封品の表示額は、ゲオの未使用の金額を下回っていました。",
        "href": "/kaitori/netoff/"
      },
      {
        "t": "にこスマ買取",
        "d": "Galaxyの買取価格一覧には、Galaxy S23・S23 Ultra・S23+・S24 FEは掲載されていますが、Galaxy S23 FEは掲載されていませんでした。",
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
    "h": "Galaxy S23 FEを売る前の手順",
    "numbered": true,
    "cards": [
      {
        "t": "型番がSCG24であることを確かめる",
        "d": "Galaxy S23やS23 Ultraとは型番が異なり、価格の行も別です。",
        "href": "/android/galaxy-s23/"
      },
      {
        "t": "ネットワーク利用制限の判定を確かめる",
        "d": "分割払いの残りがある場合は、auの確認サイトで判定を確かめます。",
        "href": "/guide/au-sumaho/"
      },
      {
        "t": "おサイフケータイのサービスを移す",
        "d": "SCG24はおサイフケータイに対応しています。電子マネーの残高やカードは、初期化の前に新しい端末へ移します。",
        "href": "/guide/osaifu-keitai/"
      },
      {
        "t": "Googleアカウントを削除してから初期化する",
        "d": "アカウントを残したまま初期化すると、次の利用者が使えない状態になることがあります。",
        "href": "/guide/google-account-android/"
      }
    ],
    "src": [
      "geo",
      "cat"
    ]
  }
];

const faqs = [
  {
    "q": "当サイトにGalaxy S23 FEの買取価格は掲載されていますか？",
    "a": "買取店の価格は掲載しておりません。状態で分かれ、日々更新されるためです。本ページでは、価格の行の分かれ方と、各社の掲載状況を整理しています。"
  },
  {
    "q": "Galaxy S23 FEにドコモ版はありますか？",
    "a": "ゲオの一覧に表示されたのはau/UQ mobileのSCG24のみで、ネットオフの選択肢もau 256GBのみでした（2026年12月6日確認）。"
  },
  {
    "q": "Galaxy S23 FEはmicroSDカードに対応していますか？",
    "a": "auのカタログでは、外部メモリの推奨最大容量の欄は「-」と記載されています（2026年12月6日確認）。"
  },
  {
    "q": "にこスマ買取でGalaxy S23 FEは売れますか？",
    "a": "にこスマ買取のGalaxyの買取価格一覧に、Galaxy S23 FEは掲載されていませんでした（2026年12月6日確認）。最新の対象機種は同社のページでご確認ください。"
  }
];

const related = [
  {
    "href": "/android/galaxy-s23/",
    "label": "Galaxy S23の買取",
    "desc": "SC-51D・SCG19・SM-S911Cの価格の行とS23 Ultra・S23 FEとの見分け方"
  },
  {
    "href": "/android/galaxy-s23-ultra/",
    "label": "Galaxy S23 Ultraの買取",
    "desc": "容量で分かれる価格の行とS23・S23 FEとの型番の違い"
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
    "href": "/guide/au-sumaho/",
    "label": "auのスマホの買取",
    "desc": "ネットワーク利用制限とSIMロックの確認"
  },
  {
    "href": "/guide/osaifu-keitai/",
    "label": "おサイフケータイ・電子マネーの移行手順",
    "desc": "売る前に行う残高とカードの移行"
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
          { name: "Galaxy S23 FEの買取", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">Galaxy S23 FE</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          Galaxy S23 FEの買取｜au版SCG24の価格の行と、各社の掲載状況
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          {"Galaxy S23 FEは、auとUQ mobileから型番SCG24で販売されたサムスン電子のスマートフォンです。本ページでは、au、ゲオ、ネットオフ、にこスマ買取の公式ページを2026年12月6日に開いて確認した内容を整理しています。Galaxy S23 FEの買取店の金額は当サイトでは掲載しておりません。"}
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
          <h2 className="section-title mb-6">Galaxy S23 FEの買取についてよくある質問</h2>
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
