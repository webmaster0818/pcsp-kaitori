import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "arrowsの買取｜ゲオの価格一覧139件のシリーズ別内訳と、同じ機種でも販路で分かれる行【2026年12月7日確認】";
const DESC =
  "arrowsの買取について、ゲオの「arrows」の検索結果139件をスマートフォン124件・タブレット10件・ケータイ5件に分け、Alpha・We・Beなどのシリーズ別と販路別に集計しました。にこスマ買取の掲載機種と、製造元FCNT合同会社のサポート窓口も掲載しています（2026年12月7日確認）。";
const PATH = "/android/arrows/";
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
    "label": "ゲオ「arrows」の買取価格の検索結果",
    "url": "https://buymobile.geo-online.co.jp/mitsumori/?search1=arrows"
  },
  "nico": {
    "label": "にこスマ買取「arrowsの買取価格」",
    "url": "https://www.nicosuma.com/sell/smartphone/arrows"
  },
  "about": {
    "label": "FCNT合同会社「会社概要」",
    "url": "https://www.fcnt.com/company/about/"
  },
  "hist": {
    "label": "FCNT合同会社「事業の歴史」",
    "url": "https://www.fcnt.com/company/history/"
  },
  "sup": {
    "label": "FCNT合同会社「サポート一覧」",
    "url": "https://www.fcnt.com/support/"
  }
};

type Table = { head: string[]; rows: string[][] };
type Card = { t: string; d: string; href?: string };
type Sec = { h: string; paras?: string[]; table?: Table; cards?: Card[]; numbered?: boolean; after?: string[]; src: string[] };

const sections: Sec[] = [
  {
    "h": "ゲオの「arrows」139件のうち、スマートフォンは124件でした",
    "paras": [
      "ゲオで「arrows」を検索した結果は139件で、スマートフォンが124件、arrows Tabなどのタブレットが10件、arrows ケータイが5件でした。スマートフォンではarrows Weの系統（We・We2・We2 Plus・We3）が51件で最も多く、arrows Alpha2が21件で続きます。"
    ],
    "table": {
      "head": [
        "シリーズ",
        "件数",
        "ゲオに行がある型番の例"
      ],
      "rows": [
        [
          "arrows Alpha2",
          "21件",
          "F-51G（ドコモ）・M10（楽天モバイル・SIMフリー）"
        ],
        [
          "arrows Alpha",
          "6件",
          "F-51F（ドコモ）・M08（楽天モバイル・SIMフリー）"
        ],
        [
          "arrows We3",
          "15件",
          "F-52G（ドコモ）・FCG04（au）・M09（楽天モバイル・SIMフリー）"
        ],
        [
          "arrows We2・We2 Plus",
          "26件",
          "F-52E・FCG02・A402FC・A402DC・M07・We2 Plus M06"
        ],
        [
          "arrows We",
          "10件",
          "F-51B・FCG01・A101FC"
        ],
        [
          "arrows Be系",
          "10件",
          "Be4 F-41A・Be4 Plus F-41B・Be3 F-02L"
        ],
        [
          "arrows N・NX・NX9・5G",
          "11件",
          "N F-51C・NX F-01J・NX9 F-52A・5G F-51A"
        ],
        [
          "arrows M01〜M05",
          "13件",
          "SIMフリー版"
        ],
        [
          "その他",
          "12件",
          "BZ01・BZ02・J 901FJ・U 801FJ・RX"
        ]
      ]
    },
    "after": [
      "販路の内訳（スマートフォン124件）は、docomoが40件、SIMフリー版を含む「その他」が39件、楽天モバイルが21件、SoftBank/Y!mobileが15件、au/UQ mobileが9件でした。",
      "同じ機種でも、販路で金額が分かれる場合があります。arrows We3の64GBでは、ドコモ版F-52Gの行がau版FCG04・楽天モバイル版M09の行より低い金額でした。一方、arrows Alpha2はドコモ版F-51Gと楽天モバイル版・SIMフリー版M10で、同じ容量なら同じ金額でした。"
    ],
    "src": [
      "geo"
    ]
  },
  {
    "h": "arrowsの価格を掲載している買取の窓口",
    "cards": [
      {
        "t": "ゲオ",
        "d": "型番・販路・容量・色ごとに行が分かれ、arrows Alpha2・Alpha・We3など新しい機種の行もあります。未使用の金額と中古の上限・下限が表示されています。",
        "href": "/kaitori/geo-kaitori/"
      },
      {
        "t": "にこスマ買取",
        "d": "arrowsのモデル一覧は、We2・We2 Plus・N・We・Be4 Plus・NX9・5G F-51Aなど19機種でした。確認時点では、arrows Alpha・Alpha2・We3の行は一覧にありませんでした。",
        "href": "/kaitori/nicosuma-kaitori/"
      }
    ],
    "src": [
      "geo",
      "nico"
    ]
  },
  {
    "h": "arrowsの製造元と、メーカーのサポート窓口",
    "paras": [
      "FCNT合同会社の事業の歴史では、2023年9月にLenovo Group Limitedの出資を受け、FCNT株式会社からFCNT合同会社として新たな体制で事業を始めたと記載されています。会社概要の設立は2023年9月で、事業内容には携帯端末機器の販売・保守・修理サポートが含まれています。",
      "FCNT合同会社のサポート一覧では、ドコモ・UQ mobile・SoftBank・Y!mobile・SIMフリーなどの販路ごとに、FAQ・取扱説明書・ソフトウェアアップデート・OSバージョンアップの情報を探せます。売る前にアップデートの状況を確かめる場合は、型番で機種を選びます。"
    ],
    "table": {
      "head": [
        "項目",
        "FCNT合同会社の記載"
      ],
      "rows": [
        [
          "社名",
          "FCNT合同会社"
        ],
        [
          "設立",
          "2023年9月"
        ],
        [
          "本社所在地",
          "神奈川県大和市中央林間7-10-1 三機大和ビル"
        ],
        [
          "事業内容",
          "携帯端末機器の企画、設計、開発、製造管理、販売、保守、修理サポートなど"
        ]
      ]
    },
    "src": [
      "about",
      "hist",
      "sup"
    ]
  },
  {
    "h": "arrowsを売る前の手順",
    "numbered": true,
    "cards": [
      {
        "t": "型番で販路を確かめる",
        "d": "ゲオでは、F-で始まる型番（F-52Gなど）はドコモ版、FCGで始まる型番（FCG04など）はau版、A402FCや901FJなどはソフトバンク・ワイモバイル版、M08〜M10は楽天モバイル版とSIMフリー版の行にあります。ゲオでは販路で金額が分かれる機種があるため、型番で行を選びます。"
      },
      {
        "t": "SIMロックとネットワーク利用制限を確かめる",
        "d": "キャリア版はSIMロックやネットワーク利用制限の状態を、各キャリアの案内で確かめておきます。",
        "href": "/guide/docomo-sumaho/"
      },
      {
        "t": "Googleアカウントを削除して初期化する",
        "d": "アカウントを端末に残したまま初期化すると、受け取った側で端末の保護が働きます。削除してから初期化します。",
        "href": "/guide/google-account-android/"
      },
      {
        "t": "SIMカードとmicroSDカードを抜く",
        "d": "端末を送る前に、SIMカードとmicroSDカードを抜いておきます。"
      }
    ],
    "src": [
      "geo",
      "sup"
    ]
  }
];

const faqs = [
  {
    "q": "当サイトにarrowsの買取価格は掲載されていますか？",
    "a": "本ページには買取店の金額を掲載しておりません。状態や在庫で日々変わるためです。arrows Weとarrows 5Gの新品の買取価格は、「大黒屋の買取価格表」に掲載しています。本ページでは、各社の価格ページにどのシリーズ・型番の行があるかを整理しています。"
  },
  {
    "q": "arrowsはドコモ版とSIMフリー版で金額が違いますか？",
    "a": "機種によって異なります。ゲオでは、arrows We3の64GBはドコモ版F-52Gの行がau版・楽天モバイル版の行より低い金額でしたが、arrows Alpha2はドコモ版と楽天モバイル版・SIMフリー版で同じ容量なら同じ金額でした（2026年12月7日確認）。"
  },
  {
    "q": "arrowsのメーカーは今もサポートを行っていますか？",
    "a": "FCNT合同会社の会社概要では、事業内容に携帯端末機器の保守・修理サポートが含まれています。サポート一覧では、販路ごとにFAQ・取扱説明書・ソフトウェアアップデートの情報を探せます（2026年12月7日確認）。"
  },
  {
    "q": "arrows ケータイやarrows Tabも売れますか？",
    "a": "ゲオの「arrows」の検索結果には、タブレットが10件、arrows ケータイが5件表示されていました（2026年12月7日確認）。"
  }
];

const related = [
  {
    "href": "/android/",
    "label": "Androidスマホの買取",
    "desc": "メーカー別の売却前の準備と条件比較"
  },
  {
    "href": "/android/aquos/",
    "label": "AQUOSの買取",
    "desc": "価格一覧575件のシリーズ別・販路別の内訳と型番の見分け方"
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
  },
  {
    "href": "/guide/google-account-android/",
    "label": "Googleアカウントの削除",
    "desc": "Android端末を手放す前の手順"
  },
  {
    "href": "/kaitori/nicosuma-kaitori/",
    "label": "にこスマ買取",
    "desc": "グレード別の査定と申し込みの条件"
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
          { name: "arrowsの買取", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">arrows</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          arrowsの買取｜価格一覧のシリーズ別内訳と、型番で行を選ぶ方法
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          {"arrowsはFCNT合同会社のスマートフォンで、ドコモ・au・ソフトバンク・楽天モバイル向けとSIMフリー版で型番が分かれます。本ページでは、ゲオ・にこスマ買取の買取価格のページと、FCNT合同会社の会社概要・事業の歴史・サポート一覧を2026年12月7日に開いて確認した内容を整理しています。買取店の金額は日々変わるため、本ページには掲載しておりません。"}
          arrows Weとarrows 5Gの新品の買取価格は、
          <Link href="/kaitori/daikoku-mobile/" className="text-vermilion underline underline-offset-4">大黒屋の買取価格表</Link>
          に掲載しています。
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
          <h2 className="section-title mb-6">arrowsの買取についてよくある質問</h2>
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
