import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "Galaxy S25の買取｜SC-51F・SCG31・SM-S931Z・SM-S931Qで変わる価格の行とS25 Ultraとの違い【2026年12月16日確認】";
const DESC =
  "Galaxy S25の買取について、ゲオの27件が型番ごとに3段階に分かれる条件、512GBの行の有無、S25 Ultraとの仕様の違い、ドコモの修理受付の期限とAndroid 17への対応を整理しました（2026年12月16日確認）。";
const PATH = "/android/galaxy-s25/";
const CHECKED = "2026年12月16日";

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
  datePublished: "2026-12-16",
  dateModified: "2026-12-16",
  mainEntityOfPage: `${SITE_URL}${PATH}`,
  author: { "@type": "Organization", name: OPERATOR.name },
  publisher: { "@type": "Organization", name: SITE_NAME },
};

const SRC: Record<string, { label: string; url: string }> = {
  "geo": {
    "label": "ゲオ「Galaxy S25」の買取価格の検索結果",
    "url": "https://buymobile.geo-online.co.jp/mitsumori/?search1=Galaxy+S25"
  },
  "nico": {
    "label": "にこスマ買取「Galaxy S25の買取価格一覧」",
    "url": "https://www.nicosuma.com/sell/smartphone/galaxy/galaxy-s25"
  },
  "net": {
    "label": "ネットオフ「Galaxy S25 買取」",
    "url": "https://www.netoff.co.jp/mobilebuy/smartphone/galaxy/galaxys/galaxys25.html"
  },
  "crit": {
    "label": "ネットオフ「買取基準と減額目安」",
    "url": "https://www.netoff.co.jp/mobilebuy/criteria/"
  },
  "d": {
    "label": "NTTドコモ「Galaxy S25 SC-51F サポート情報」",
    "url": "https://www.docomo.ne.jp/support/product/sc51f/"
  },
  "ds": {
    "label": "NTTドコモ「Galaxy S25 SC-51F スペックとサービス・機能」",
    "url": "https://www.docomo.ne.jp/product/sc51f/spec.html"
  },
  "du": {
    "label": "NTTドコモ「Galaxy S25 SC-51Fのソフトウェアアップデート情報」",
    "url": "https://www.docomo.ne.jp/support/product_update/sc51f/"
  },
  "dl": {
    "label": "NTTドコモ「Galaxy S25 Ultra SC-52F サポート情報」",
    "url": "https://www.docomo.ne.jp/support/product/sc52f/"
  },
  "dls": {
    "label": "NTTドコモ「Galaxy S25 Ultra SC-52F サービス・機能とスペック」",
    "url": "https://www.docomo.ne.jp/support/product/sc52f/spec.html"
  }
};

type Table = { head: string[]; rows: string[][] };
type Card = { t: string; d: string; href?: string };
type Sec = { h: string; paras?: string[]; table?: Table; cards?: Card[]; numbered?: boolean; after?: string[]; src: string[] };

const sections: Sec[] = [
  {
    "h": "Galaxy S25の27件を、型番と容量で集計した結果",
    "table": {
      "head": [
        "型番",
        "256GB",
        "512GB",
        "金額の順位（同じ容量）"
      ],
      "rows": [
        [
          "SM-S931Q（SIMフリー）",
          "7件",
          "7件",
          "1番目"
        ],
        [
          "SC-51F（docomo）",
          "4件",
          "2件",
          "2番目"
        ],
        [
          "SCG31（au）",
          "2件",
          "1件",
          "2番目（SC-51Fと同額）"
        ],
        [
          "SM-S931Z（SoftBank）",
          "4件",
          "行なし",
          "3番目"
        ]
      ]
    },
    "after": [
      "同じ型番と容量なら、色による差はありませんでした。コーラルレッド・ピンクゴールド・ブルーブラックの行があるのは、SIMフリー版だけです。512GBはSIMフリー版とキャリア版の差が256GBより小さく、容量が大きいほど型番の影響は弱まっています。"
    ],
    "src": [
      "geo"
    ]
  },
  {
    "h": "S25 Ultraは、別の33件に分かれています",
    "paras": [
      "「Galaxy S25」の検索結果60件のうち、33件はS25 Ultraです。Ultraではドコモ・au・ソフトバンクの3社が同じ金額で、S25のようにソフトバンク版だけが低くなることはありません。"
    ],
    "table": {
      "head": [
        "項目（ドコモ版）",
        "Galaxy S25（SC-51F）",
        "Galaxy S25 Ultra（SC-52F）"
      ],
      "rows": [
        [
          "発売日",
          "2025年2月14日",
          "2025年2月14日"
        ],
        [
          "画面",
          "約6.2インチ",
          "約6.9インチ"
        ],
        [
          "高さ×幅",
          "約147mm×約71mm",
          "約163mm×約78mm"
        ],
        [
          "重量",
          "約162g",
          "約218g"
        ],
        [
          "ROM",
          "256GB・512GB",
          "256GB・512GB・1TB"
        ],
        [
          "バッテリー容量",
          "4000mAh",
          "5000mAh"
        ],
        [
          "修理受付の終了予定",
          "2030年1月末",
          "2029年12月末"
        ]
      ]
    },
    "src": [
      "geo",
      "d",
      "ds",
      "dl",
      "dls"
    ]
  },
  {
    "h": "ドコモ版は、Android 17への更新が提供されています",
    "paras": [
      "NTTドコモは、SC-51FのAndroid 17へのバージョンアップを2026年10月14日に、品質改善のアップデートを同年12月1日に開始しました。提供期間は、修理受付が終了するまでと記載されています。",
      "ドコモ版は、シルバーシャドウとネイビーが生産終了で、SC-51Fそのものは修理受付可能と表示されています。電池の交換は、端末を預けての修理になります。"
    ],
    "src": [
      "d",
      "du"
    ]
  },
  {
    "h": "型番による差がない窓口と、ある窓口",
    "table": {
      "head": [
        "窓口",
        "選ぶ項目",
        "確認した条件"
      ],
      "rows": [
        [
          "ゲオ",
          "型番・容量・色",
          "型番で金額が分かれる。中古の下限は上限の80%"
        ],
        [
          "ネットオフ",
          "docomo・au（256GB・512GB）、SoftBank（256GB）、会社名の表示なし（256GB・512GB）",
          "色による違いなし。最低保証の対象"
        ],
        [
          "にこスマ買取",
          "容量（256GB・512GB）",
          "キャリアによる変更なし。割れ・機能不良の有無で3グレード"
        ]
      ]
    },
    "after": [
      "2026年12月16日の表示では、中古の上限はどの型番もゲオがにこスマ買取のAグレードを上回っていました。ただし、にこスマ買取のグレードは割れと機能不良の有無で決まり、小さなキズは条件に含まれていません。キズが多い端末は、両方で見積もりを取る方法があります。"
    ],
    "src": [
      "geo",
      "net",
      "nico"
    ]
  },
  {
    "h": "Galaxy S25を査定に出す前の手順",
    "numbered": true,
    "cards": [
      {
        "t": "端末情報で型番を読む",
        "d": "SC-51F・SCG31・SM-S931Z・SM-S931Qのどれかを確かめます。SC-52F・SCG32・SM-S938Z・SM-S938QはS25 Ultraです。"
      },
      {
        "t": "nanoSIMとeSIMの両方を確認する",
        "d": "SC-51Fは、nanoSIMとeSIMを1回線ずつ使うほか、eSIMを2回線使うこともできます。外部メモリには対応していないため、写真はクラウドや新しい端末へ移します。"
      },
      {
        "t": "電子マネーを引き継ぐ",
        "d": "おサイフケータイのメモリが残る端末は、ネットオフでは買い取れません。初期化より先に、各サービスの機種変更の手続きを行います。",
        "href": "/guide/osaifu-keitai/"
      },
      {
        "t": "2つのアカウントからサインアウトする",
        "d": "GoogleアカウントとSamsungアカウントを外してから初期化します。",
        "href": "/guide/google-account-android/"
      }
    ],
    "src": [
      "geo",
      "ds",
      "crit"
    ]
  }
];

const faqs = [
  {
    "q": "ソフトバンク版のGalaxy S25は、なぜ金額が低いのですか？",
    "a": "ゲオの一覧に理由の記載はありません。SM-S931Zの256GBは、ドコモ版・au版より低い行でした。にこスマ買取は、キャリアによる金額の変更はないとしています。"
  },
  {
    "q": "Galaxy S25の新品の買取価格は、どこで確認できますか？",
    "a": "当サイトの大黒屋のページに、Galaxy S25の新品の買取価格を確認日とともに掲載しています。本ページには買取店の金額を掲載しておりません。"
  },
  {
    "q": "ドコモ版はいつまで修理できますか？",
    "a": "SC-51Fの修理受付は、2030年1月末で終了予定とされています。S25 Ultra（SC-52F）は2029年12月末です（2026年12月16日確認）。"
  }
];

const related = [
  { href: "/android/galaxy-s26/", label: "Galaxy S26の買取", desc: "ドコモ版SC-51Gの色・容量とS25との違い" },
  { href: "/android/galaxy-s25-ultra/", label: "Galaxy S25 Ultraの買取", desc: "ドコモ版SC-52Fの容量3種類とS24 Ultraとの違い" },
  {
    "href": "/android/galaxy/",
    "label": "Galaxyの買取価格の調べ方",
    "desc": "シリーズごとの価格の行と型番の見方"
  },
  {
    "href": "/android/galaxy-s24/",
    "label": "Galaxy S24の買取",
    "desc": "SC-51E・SCG25・SM-S921Qで分かれる価格の行"
  },
  {
    "href": "/android/galaxy-s23/",
    "label": "Galaxy S23の買取",
    "desc": "S23 Ultra・S23 FEとの見分け方"
  },
  {
    "href": "/android/galaxy-z-fold6/",
    "label": "Galaxy Z Fold6の買取",
    "desc": "容量・型番の価格の行と画面割れの行"
  },
  {
    "href": "/kaitori/daikoku-mobile/",
    "label": "大黒屋の買取価格表",
    "desc": "新品・中古のスマホの買取価格"
  },
  {
    "href": "/guide/softbank-sumaho/",
    "label": "ソフトバンクのスマホの買取",
    "desc": "利用制限とSIMロックの確認"
  },
  {
    "href": "/guide/data-shokyo/",
    "label": "売る前のデータ消去",
    "desc": "Androidの初期化の手順"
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
          { name: "Galaxy S25の買取", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">GALAXY S25</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          Galaxy S25の買取｜4つの型番で3段階に分かれる価格の行と、S25 Ultraとの見分け方
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          {"Galaxy S25の256GBは、ゲオの一覧で型番によって3段階の金額に分かれます。高い順に、SIMフリー版のSM-S931Q、ドコモ版SC-51Fとau版SCG31、ソフトバンク版SM-S931Zです。ドコモは、SC-51Fの修理受付を2030年1月末で終了する予定としています。本ページは、ゲオ・にこスマ買取・ネットオフ・NTTドコモの公式ページを2026年12月16日に開いて確認したもので、買取店の金額は掲載しておりません。"}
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
          <h2 className="section-title mb-6">Galaxy S25の買取についてよくある質問</h2>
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
