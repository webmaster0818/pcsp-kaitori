import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "ZenFone（ゼンフォン）の買取｜価格一覧297件の世代別内訳と、型番で行を選ぶ方法【2026年12月6日確認】";
const DESC =
  "ZenFoneの買取について、ゲオの検索結果297件を当サイトで集計しました。Zenfone 9以降は35件、未使用の金額が1,100円以下の行は211件でした。楽天モバイル・UQモバイル版の扱い、ネットオフのシリーズ分類も整理しています（2026年12月6日確認）。";
const PATH = "/android/zenfone/";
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
    "label": "ゲオ「ZenFone」の買取価格の検索結果（1〜15ページ）",
    "url": "https://buymobile.geo-online.co.jp/mitsumori/?search1=ZenFone"
  },
  "net": {
    "label": "ネットオフ「ZenFone買取」",
    "url": "https://www.netoff.co.jp/mobilebuy/smartphone/zenfone/"
  },
  "asus": {
    "label": "ASUS「ASUSのスマートフォン - 全シリーズ」",
    "url": "https://www.asus.com/jp/mobile-handhelds/phones/all-series/"
  }
};

type Table = { head: string[]; rows: string[][] };
type Card = { t: string; d: string; href?: string };
type Sec = { h: string; paras?: string[]; table?: Table; cards?: Card[]; numbered?: boolean; after?: string[]; src: string[] };

const sections: Sec[] = [
  {
    "h": "ゲオの「ZenFone」の297件のうち、Zenfone 9以降は35件でした",
    "paras": [
      "ゲオで「ZenFone」を検索すると297件が表示されました（15ページ）。当サイトで機種名ごとに集計したところ、Zenfone 9が11件、Zenfone 10が12件、Zenfone 11 Ultraが6件、Zenfone12 Ultraが6件で、合計35件でした。",
      "未使用の金額が10,000円以上の行は60件で、すべてZenFone 6以降の機種でした。一方、未使用の金額が1,100円以下の行は211件で、全体の約7割を占めています。"
    ],
    "table": {
      "head": [
        "区分（当サイトの集計）",
        "件数"
      ],
      "rows": [
        [
          "Zenfone12 Ultra",
          "6件"
        ],
        [
          "Zenfone 11 Ultra",
          "6件"
        ],
        [
          "Zenfone 10",
          "12件"
        ],
        [
          "Zenfone 9",
          "11件"
        ],
        [
          "未使用の金額が10,000円以上の行（ZenFone 6〜Zenfone12 Ultra）",
          "60件"
        ],
        [
          "未使用の金額が1,100円以下の行",
          "211件"
        ],
        [
          "検索結果の全体",
          "297件"
        ]
      ]
    },
    "after": [
      "集計は、2026年12月6日にゲオの検索結果の1〜15ページを開き、各行の機種名と未使用の金額を数えたものです。金額は日々更新されるため、件数の内訳も変わることがあります。"
    ],
    "src": [
      "geo"
    ]
  },
  {
    "h": "297件のうち、キャリア版は楽天モバイル9件・UQモバイル2件でした",
    "paras": [
      "ゲオの一覧の販路の表記は、楽天モバイルが9件（ZenFone 3とZenFone 2 Laser）、au/UQ mobileが2件（ZenFone 3 ZE520KLのUQモバイル版）で、残りの286件は「その他」（SIMフリー版など）でした。「その他」の中には、mineo版と表記された行が13件あります。",
      "同じ世代でも、容量・メモリ・色ごとに行が分かれています。たとえばZenfone 10は、ZF10-BK8S256のような型番と、256GB／8GB、512GBの容量で行が分かれていました。"
    ],
    "table": {
      "head": [
        "販路の表記",
        "件数",
        "主な機種"
      ],
      "rows": [
        [
          "その他（SIMフリー版など）",
          "286件",
          "Zenfone12 Ultra〜ZenFone 2・ZenFone 5 2014など"
        ],
        [
          "楽天モバイル",
          "9件",
          "ZenFone 3 ZE520KL、ZenFone 2 Laser ZE500KL"
        ],
        [
          "au/UQ mobile",
          "2件",
          "ZenFone 3 ZE520KL（UQモバイル）"
        ]
      ]
    },
    "src": [
      "geo",
      "asus"
    ]
  },
  {
    "h": "ZenFoneの価格を掲載している買取の窓口",
    "cards": [
      {
        "t": "ゲオ",
        "d": "297件の行が、機種名・型番・容量・色ごとに掲載されています。未使用と中古で金額が分かれ、中古は上限と下限の幅で表示されています。",
        "href": "/kaitori/geo-kaitori/"
      },
      {
        "t": "ネットオフ",
        "d": "ZenFoneの買取ページは、Zenfone 12・ZenFone 11・ZenFone 10・ZenFone Live・ZenFone Max・Zenfone 9・Zenfone 8・ZenFone 7・ZenFone 6・ZenFone 5・ZenFone 4・ZenFone 3・Zenfone Zoomの13のシリーズに分かれています。",
        "href": "/kaitori/netoff/"
      }
    ],
    "src": [
      "geo",
      "net"
    ]
  },
  {
    "h": "ZenFoneを売る前の手順",
    "numbered": true,
    "cards": [
      {
        "t": "機種名と型番を確かめる",
        "d": "ゲオの一覧では、同じ世代でも型番・容量・色・販売元（mineo版など）で行が分かれています。端末の型番と行の型番を照合してください。"
      },
      {
        "t": "キャリア版はネットワーク利用制限を確かめる",
        "d": "楽天モバイル版・UQモバイル版は、分割払いの残りがある場合に、購入したキャリアの確認サイトで判定を確かめます。"
      },
      {
        "t": "SIMカードとmicroSDカードを抜く",
        "d": "カードを差したまま送らないよう、初期化の前に取り出します。"
      },
      {
        "t": "Googleアカウントを削除してから初期化する",
        "d": "アカウントを残したまま初期化すると、次の利用者が使えない状態になることがあります。",
        "href": "/guide/google-account-android/"
      }
    ],
    "src": [
      "geo"
    ]
  }
];

const faqs = [
  {
    "q": "当サイトにZenFoneの買取価格は掲載されていますか？",
    "a": "買取店の価格は掲載しておりません。状態で分かれ、日々更新されるためです。本ページでは、ゲオの検索結果297件の内訳と、各社の掲載状況を整理しています。"
  },
  {
    "q": "古いZenFoneでも価格の行はありますか？",
    "a": "ゲオの一覧には、ZenFone 5 2014やZenFone 4 2014などの行も掲載されていました。未使用の金額が1,100円以下の行は297件中211件です（2026年12月6日確認）。"
  },
  {
    "q": "ZenFoneはSIMフリー版とキャリア版で行が分かれますか？",
    "a": "ゲオの一覧では、楽天モバイル版9件とUQモバイル版2件が、SIMフリー版などの「その他」とは別の行で掲載されていました（2026年12月6日確認）。"
  },
  {
    "q": "ROG Phoneも同じページで調べられますか？",
    "a": "本ページはZenFone（Zenfone）シリーズの集計です。ASUSは公式サイトで、ZenfoneシリーズとROG Phoneシリーズを別のシリーズとして紹介しています（2026年12月6日確認）。"
  }
];

const related = [
  {
    "href": "/android/htc/",
    "label": "HTCスマホの買取",
    "desc": "価格一覧14件の機種別内訳とDesire 22 proの仕様"
  },
  {
    "href": "/pc/asus/",
    "label": "ASUS（エイスース）の買取",
    "desc": "ゲオの検索結果291件の内訳とパソコンの対象の記載"
  },
  {
    "href": "/android/",
    "label": "Androidスマホの買取",
    "desc": "メーカーごとの準備と宅配買取サービスの条件"
  },
  {
    "href": "/android/oppo/",
    "label": "OPPOの買取",
    "desc": "価格一覧165件のシリーズ別内訳とワイモバイル版の違い"
  },
  {
    "href": "/android/freetel/",
    "label": "FREETEL（フリーテル）の買取",
    "desc": "価格一覧38件の機種別内訳と型番で行を選ぶ方法"
  },
  {
    "href": "/android/kaitori-kakaku/",
    "label": "Androidスマホの買取価格の調べ方",
    "desc": "価格一覧の見方と各社の掲載形式"
  },
  {
    "href": "/guide/google-account-android/",
    "label": "Googleアカウントの削除",
    "desc": "Androidを初期化する前の手順"
  },
  {
    "href": "/kaitori/netoff/",
    "label": "ネットオフ",
    "desc": "宅配買取の条件と状態の区分"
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
          { name: "ZenFone（ゼンフォン）の買取", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">ZenFone</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          ZenFone（ゼンフォン）の買取｜価格一覧297件の世代別内訳と、型番で行を選ぶ方法
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          {"ZenFone（Zenfone）は、ASUSのスマートフォンのシリーズです。ASUSは公式サイトで、ZenfoneシリーズをSIMフリースマホとして紹介しています。本ページでは、ASUS、ゲオ、ネットオフの公式ページを2026年12月6日に開いて確認した内容と、ゲオの検索結果297件を当サイトで集計した結果を整理しています。ZenFoneの買取店の金額は当サイトでは掲載しておりません。"}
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
          <h2 className="section-title mb-6">ZenFoneの買取についてよくある質問</h2>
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
