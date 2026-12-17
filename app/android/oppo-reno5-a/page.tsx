import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import SoftbankStopNote from "@/components/SoftbankStopNote";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "OPPO Reno5 Aの買取｜ワイモバイル版A101OP・A103OPとSIMフリー版CPH2199で分かれる価格の行【2026年12月16日確認】";
const DESC =
  "OPPO Reno5 Aの買取について、パソコン工房の価格表8件を型番別に整理しました。ワイモバイル版が低い行になる点、eSIM対応版の見分け方、宅配の送料の扱いも掲載しています（2026年12月16日確認）。";
const PATH = "/android/oppo-reno5-a/";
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
  "kb": {
    "label": "パソコン工房「Androidスマートフォン 買取価格表」",
    "url": "https://www.pc-koubou.jp/kaitori/re/androidsmartphone_pricelist.html"
  },
  "note": {
    "label": "パソコン工房「タブレット端末・スマートフォンの買取に関する注意事項」",
    "url": "https://www.pc-koubou.jp/kaitori/re/tabletcheck.html"
  },
  "guide": {
    "label": "パソコン工房「買取のお申し込みについて」",
    "url": "https://www.pc-koubou.jp/kaitori/re/shop_guide_kaitori.html"
  },
  "sell": {
    "label": "パソコン工房「Android端末を売る前に、これだけはやっておこう」",
    "url": "https://www.pc-koubou.jp/kaitori/re/android_sell.html"
  },
  "ym": {
    "label": "ワイモバイル「OPPO Reno5 A」「OPPO Reno5 A（eSIM対応版）」製品ページ（リンクはトップページ）",
    "url": "https://www.ymobile.jp/"
  },
  "yu": {
    "label": "ワイモバイル「OPPO Reno5 A (eSIM)をご利用中のお客さまへ」2022年7月13日・2023年11月30日（リンクはトップページ）",
    "url": "https://www.ymobile.jp/"
  }
};

type Table = { head: string[]; rows: string[][] };
type Card = { t: string; d: string; href?: string };
type Sec = { h: string; paras?: string[]; table?: Table; cards?: Card[]; numbered?: boolean; after?: string[]; src: string[] };

const sections: Sec[] = [
  {
    "h": "Reno5 Aの8件は、ワイモバイル版かどうかで2段に分かれます",
    "table": {
      "head": [
        "型番",
        "販売元",
        "件数",
        "価格の行"
      ],
      "rows": [
        [
          "A101OP",
          "ワイモバイル",
          "2件",
          "低い行"
        ],
        [
          "A103OP（eSIM対応）",
          "ワイモバイル",
          "2件",
          "低い行（A101OPと同じ）"
        ],
        [
          "CPH2199",
          "楽天モバイル",
          "2件",
          "高い行"
        ],
        [
          "CPH2199",
          "国内版SIMフリー",
          "2件",
          "高い行（楽天モバイル版と同じ）"
        ]
      ]
    },
    "after": [
      "ワイモバイル版の上限価格は、CPH2199の約78%でした（当サイトで計算）。アイスブルーとシルバーブラックの2色で、色による差はありません。価格表では、CPH2199の4件に「SIMフリー」の表記があり、ワイモバイル版の4件にはありませんでした。"
    ],
    "src": [
      "kb"
    ]
  },
  {
    "h": "ワイモバイル版だけ低い行は、Reno7 Aからなくなります",
    "paras": [
      "同じ価格表で、Reno Aシリーズのワイモバイル版を世代ごとに比べました。販売元で差があるのは、Reno3 AとReno5 Aの2世代です。"
    ],
    "table": {
      "head": [
        "機種",
        "ワイモバイル版の型番",
        "ほかの版との差"
      ],
      "rows": [
        [
          "Reno3 A",
          "A002OP",
          "低い"
        ],
        [
          "Reno5 A",
          "A101OP・A103OP",
          "低い"
        ],
        [
          "Reno7 A",
          "A201OP",
          "なし"
        ],
        [
          "Reno9 A",
          "A301OP",
          "なし"
        ],
        [
          "Reno11 A",
          "A401OP",
          "なし"
        ],
        [
          "Reno13 A",
          "A501OP",
          "なし"
        ]
      ]
    },
    "after": [
      "Reno5 AのCPH2199は、Reno7 Aと同じ金額の行でした。世代が1つ新しくても、上限価格は変わらない組み合わせです。"
    ],
    "src": [
      "kb"
    ]
  },
  {
    "h": "A101OPとA103OPは、発売日とeSIMで区別します",
    "table": {
      "head": [
        "項目",
        "A101OP",
        "A103OP"
      ],
      "rows": [
        [
          "製品名",
          "OPPO Reno5 A",
          "OPPO Reno5 A（eSIM対応版）"
        ],
        [
          "発売日",
          "2021年6月3日",
          "2022年2月24日"
        ],
        [
          "画面",
          "約6.5インチ",
          "約6.5インチ"
        ],
        [
          "バッテリー容量",
          "4,000mAh",
          "4,000mAh"
        ],
        [
          "OSの記載",
          "Android 12",
          "Android 12"
        ],
        [
          "販売状況",
          "終了",
          "終了"
        ]
      ]
    },
    "after": [
      "画面とバッテリーの仕様は同じで、外見では判断しにくいため、設定画面の型番を確かめます。A103OPのビルド番号は「A103OP_11_C.42」のように、型番から始まります。ワイモバイルは、この番号のソフトウェアを2023年11月30日から配信しました。"
    ],
    "src": [
      "ym",
      "yu"
    ]
  },
  {
    "h": "宅配で送る場合は、送料の条件に注意が必要です",
    "paras": [
      "パソコン工房が送料を負担するのは、1点あたりの参考買取上限価格が12,000円以上で、指定の方法で送る場合です。Reno5 Aの8件は、いずれもこの金額に届いていませんでした。",
      "1台だけを送ると、送料の分だけ手元に残る金額が減ります。店舗へ持ち込む方法や、ほかの買取店の送料の条件と比べてから申し込みます。査定後にキャンセルした場合は、着払いでの返送になります。"
    ],
    "src": [
      "guide",
      "kb"
    ]
  },
  {
    "h": "Reno5 Aを手放す前の確認",
    "numbered": true,
    "cards": [
      {
        "t": "型番を読み取る",
        "d": "A101OP・A103OP・CPH2199のいずれかを確認します。Reno7 AやReno9 Aとは別の行です。"
      },
      {
        "t": "ネットワーク利用制限を調べる",
        "d": "ワイモバイル版はソフトバンク、楽天モバイル版は楽天モバイルの確認ページで調べます。パソコン工房では、判定が▲や×の端末は買取の対象外です。"
      },
      {
        "t": "おサイフケータイのデータを消す",
        "d": "Reno5 Aはおサイフケータイに対応しています。ICアプリの削除ができない端末は、買取を断られるか、大幅な減額になります。",
        "href": "/guide/osaifu-keitai/"
      },
      {
        "t": "充電してから初期化し、SIMカードを抜く",
        "d": "充電がなく動作を確認できない端末は買取の対象外です。SIMカードが入ったままの場合は、返却の手数料が差し引かれます。",
        "href": "/guide/google-account-android/"
      }
    ],
    "src": [
      "note",
      "sell",
      "ym"
    ]
  }
];

const faqs = [
  {
    "q": "ワイモバイルのReno5 AをSIMロック解除すれば、高い行になりますか？",
    "a": "パソコン工房の価格表では、A101OP・A103OPに解除済みの行は設けられていません。解除した端末の扱いは、申し込む前に買取店へご確認ください。"
  },
  {
    "q": "eSIM対応版のほうが高く売れますか？",
    "a": "価格表では、eSIM対応のA103OPとA101OPは同じ金額でした（2026年12月16日確認）。どちらもワイモバイル版で、パソコン工房では買取の受付が一時停止中です。"
  },
  {
    "q": "外箱がないと減額されますか？",
    "a": "パソコン工房の売却前の案内では、外箱・内箱の欠品による減額は行っていないとしています。充電器などの付属品の欠品は減額の対象です。"
  },
  {
    "q": "当サイトにReno5 Aの買取価格はありますか？",
    "a": "掲載しておりません。公式の価格表で、型番と販売元が一致する行をご確認ください。"
  }
];

const related = [
  { href: "/android/oppo-reno3-a/", label: "OPPO Reno3 Aの買取", desc: "ワイモバイル版だけ低い2段の価格の行と最後のアップデート" },
  {
    "href": "/android/oppo/",
    "label": "OPPOの買取",
    "desc": "シリーズ別の内訳とワイモバイル版の違い"
  },
  {
    "href": "/android/oppo-reno7-a/",
    "label": "OPPO Reno7 Aの買取",
    "desc": "型番の確認と買取店ごとの掲載状況"
  },
  {
    "href": "/android/oppo-reno9-a/",
    "label": "OPPO Reno9 Aの買取",
    "desc": "A301OPとCPH2523の違い"
  },
  {
    "href": "/android/oppo-a5-2020/",
    "label": "OPPO A5 2020の買取",
    "desc": "UQモバイル版だけ低い価格の行"
  },
  {
    "href": "/guide/softbank-sumaho/",
    "label": "ソフトバンクのスマホの買取",
    "desc": "SIMロック解除の条件とネットワーク利用制限"
  },
  {
    "href": "/kaitori/pc-koubou/",
    "label": "パソコン工房の買取",
    "desc": "手数料・送料と申し込みの条件"
  },
  {
    "href": "/android/kaitori-kakaku/",
    "label": "スマホの買取価格の調べ方",
    "desc": "各社の価格表示と減額の条件"
  },
  {
    "href": "/situation/kowareta/",
    "label": "壊れた端末の売り方",
    "desc": "画面割れ・電源が入らない端末の受付条件"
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
          { name: "OPPO Reno5 Aの買取", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">OPPO RENO5 A</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          OPPO Reno5 Aの買取｜3つの型番で変わる価格の行と、送る前の確認
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          {"OPPO Reno5 Aは、型番によって買取価格の行が2つに分かれます。パソコン工房の価格表では、ワイモバイル版のA101OP・A103OPが低い行、楽天モバイル版と国内版のCPH2199が高い行でした。eSIMに対応しているかどうかでは差がありません。本ページは、パソコン工房とワイモバイルの公式ページを2026年12月16日に開いて確認したもので、買取店の金額は掲載しておりません。"}
        </p>

        <SoftbankStopNote />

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
          <h2 className="section-title mb-6">OPPO Reno5 Aの買取についてよくある質問</h2>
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
