import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "AQUOS R10の買取｜ドコモ版SH-51Fの仕様と、外寸が同じR9との見分け方【2026年12月23日確認】";
const DESC =
  "AQUOS R10の買取について、ドコモ版SH-51Fの容量と色、外寸とCPUが同じAQUOS R9（SH-51E）との見分け方、Android 16の配信、修理受付の状況をNTTドコモの公式ページで整理しました（2026年12月23日確認）。";
const PATH = "/android/aquos-r10/";
const CHECKED = "2026年12月23日";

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
  datePublished: "2026-12-23",
  dateModified: "2026-12-23",
  mainEntityOfPage: `${SITE_URL}${PATH}`,
  author: { "@type": "Organization", name: OPERATOR.name },
  publisher: { "@type": "Organization", name: SITE_NAME },
};

const SRC: Record<string, { label: string; url: string }> = {
  "dprod": {
    "label": "NTTドコモ「AQUOS R10 SH-51F」製品情報",
    "url": "https://www.docomo.ne.jp/product/sh51f/"
  },
  "dspec": {
    "label": "NTTドコモ「AQUOS R10 SH-51F スペック」",
    "url": "https://www.docomo.ne.jp/product/sh51f/spec.html"
  },
  "dsup": {
    "label": "NTTドコモ「AQUOS R10 SH-51F サポート情報」",
    "url": "https://www.docomo.ne.jp/support/product/sh51f/index.html"
  },
  "dupd": {
    "label": "NTTドコモ「AQUOS R10 SH-51Fのソフトウェアアップデート情報」",
    "url": "https://www.docomo.ne.jp/support/product_update/sh51f/"
  },
  "r9spec": {
    "label": "NTTドコモ「AQUOS R9 SH-51E サービス・機能とスペック」",
    "url": "https://www.docomo.ne.jp/support/product/sh51e/spec.html"
  },
  "r9sup": {
    "label": "NTTドコモ「AQUOS R9 SH-51E サポート情報」",
    "url": "https://www.docomo.ne.jp/support/product/sh51e/index.html"
  },
  "rep": {
    "label": "NTTドコモ「即時修理 Androidリペアコーナー」",
    "url": "https://www.docomo.ne.jp/support/repair_shop/repair_corner.html"
  }
};

type Table = { head: string[]; rows: string[][] };
type Card = { t: string; d: string; href?: string };
type Sec = { h: string; paras?: string[]; table?: Table; cards?: Card[]; numbered?: boolean; after?: string[]; src: string[] };

const sections: Sec[] = [
  {
    "h": "R10とR9は、外寸・CPU・容量が同じです",
    "table": {
      "head": [
        "項目（ドコモ版）",
        "AQUOS R10（SH-51F）",
        "AQUOS R9（SH-51E）"
      ],
      "rows": [
        [
          "高さ×幅×厚さ",
          "約156×75×8.9mm",
          "約156×75×8.9mm"
        ],
        [
          "重量",
          "約197g",
          "約195g"
        ],
        [
          "ディスプレイ",
          "約6.5インチ（Pro IGZO OLED）",
          "約6.5インチ（Pro IGZO OLED）"
        ],
        [
          "CPU",
          "Snapdragon 7+ Gen 3",
          "Snapdragon 7+ Gen 3"
        ],
        [
          "RAM／ROM",
          "12GB／256GB",
          "12GB／256GB"
        ],
        [
          "外部メモリ",
          "microSDXC（最大2TB）",
          "microSDXC（最大1TB）"
        ],
        [
          "バッテリー",
          "5000mAh",
          "5000mAh"
        ],
        [
          "発売日",
          "2025年7月10日",
          "2024年7月12日"
        ]
      ]
    },
    "after": [
      "表で差があるのは、重量・対応するmicroSDカードの容量・発売日です。買取の申し込みでは機種名だけでなく、「設定」の「デバイス情報」に表示される型番を添えます。"
    ],
    "src": [
      "dspec",
      "r9spec"
    ]
  },
  {
    "h": "SH-51Fの色は3色で、2色は生産を終了しています",
    "table": {
      "head": [
        "色",
        "ドコモの表示"
      ],
      "rows": [
        [
          "カシミヤホワイト",
          "生産終了"
        ],
        [
          "トレンチベージュ",
          "生産終了"
        ],
        [
          "チャコールブラック",
          "生産終了の記載なし"
        ]
      ]
    },
    "after": [
      "容量はどの色も256GBです。同梱品は、試供品のクイックスイッチアダプターだけで、充電器は別売りです。"
    ],
    "src": [
      "dprod",
      "dsup"
    ]
  },
  {
    "h": "Android 16への更新は2026年3月11日に始まりました",
    "table": {
      "head": [
        "更新開始日",
        "内容"
      ],
      "rows": [
        [
          "2025年7月30日・9月8日・11月20日",
          "カメラ機能の品質改善"
        ],
        [
          "2026年3月11日",
          "Android 16に対応"
        ],
        [
          "2026年7月13日",
          "セキュリティパッチレベルが2026年5月に"
        ],
        [
          "2026年9月28日",
          "セキュリティパッチレベルが2026年8月に（最新）"
        ]
      ]
    },
    "after": [
      "最新の更新は、Android 16へのバージョンアップを済ませた端末が対象です。更新は自動でダウンロードされ、午前2時から6時の間に書き換えが行われます。"
    ],
    "src": [
      "dupd"
    ]
  },
  {
    "h": "修理受付の終了予定は、R9だけに記載があります",
    "table": {
      "head": [
        "機種",
        "ドコモの修理受付"
      ],
      "rows": [
        [
          "AQUOS R10（SH-51F）",
          "可能（終了予定日の記載はありません）"
        ],
        [
          "AQUOS R9（SH-51E）",
          "可能（2030年8月末で終了予定）"
        ]
      ]
    },
    "after": [
      "R10のバッテリーは取り外しができず、交換は故障取扱拠点での預かりです。店頭で修理するAndroidリペアコーナーでは、SH-51Fはドコモショップルミネ池袋店のみの受付と案内されています。"
    ],
    "src": [
      "dsup",
      "r9sup",
      "rep"
    ]
  },
  {
    "h": "AQUOS R10を売る前の手順",
    "numbered": true,
    "cards": [
      {
        "t": "型番の末尾を確かめる",
        "d": "SH-51FがR10、SH-51EがR9です。書き間違えると、別の機種として査定されるおそれがあります。"
      },
      {
        "t": "microSDカードを抜く",
        "d": "写真の保存先をカードにしている場合は、本体から抜いて手元に残します。"
      },
      {
        "t": "FeliCaのサービスを引き継ぐ",
        "d": "SH-51Fはおサイフケータイに対応しています。残高や会員情報は、サービスごとの手順で移します。",
        "href": "/guide/osaifu-keitai/"
      },
      {
        "t": "初期化して動作を確かめる",
        "d": "Googleアカウントを削除してから初期化し、初期設定の画面が表示されることを確認します。",
        "href": "/guide/google-account-android/"
      }
    ],
    "src": [
      "dspec",
      "dprod"
    ]
  }
];

const faqs = [
  {
    "q": "AQUOS R10の買取価格は掲載されていますか？",
    "a": "本ページには買取店の金額を掲載しておりません。各社の公式の価格表で、型番SH-51Fの行をご確認ください。"
  },
  {
    "q": "ドコモ版のAQUOS R10に512GBはありますか？",
    "a": "ドコモの仕様表に記載されている容量は256GBだけです（2026年12月23日確認）。"
  },
  {
    "q": "AQUOS R10はワイヤレス充電に対応していますか？",
    "a": "SH-51Fの仕様表では、ワイヤレス充電（Qi）の欄は「-」です。"
  },
  {
    "q": "AQUOS R9 proとの違いは何ですか？",
    "a": "R9 proのドコモ版は型番がSH-54Eです。R9とR9 proの見分け方は「AQUOS R9の買取」のページで整理しています。"
  }
];

const related = [
  {
    "href": "/android/aquos-r9/",
    "label": "AQUOS R9の買取",
    "desc": "3つの型番6件が同額の価格の行とR9 proとの違い"
  },
  {
    "href": "/android/aquos-r8/",
    "label": "AQUOS R8・R8 proの買取",
    "desc": "型番5つの価格の行とAndroid 16対応"
  },
  {
    "href": "/android/aquos-sense9/",
    "label": "AQUOS sense9の買取",
    "desc": "5つの販路で同じ金額の行"
  },
  {
    "href": "/android/aquos/",
    "label": "AQUOSの買取",
    "desc": "シリーズ別・販路別の内訳と型番の見分け方"
  },
  {
    "href": "/guide/docomo-sumaho/",
    "label": "ドコモのスマホの買取",
    "desc": "SIMロック・ネットワーク利用制限の確認"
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
  {
    "name": "ホーム",
    "path": "/"
  },
  {
    "name": "Androidスマホの買取",
    "path": "/android/"
  },
  {
    "name": "AQUOS R10の買取",
    "path": "/android/aquos-r10/"
  }
]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">AQUOS R10</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          AQUOS R10の買取｜SH-51Fの確認と、R9（SH-51E）との違い
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          {"ドコモ版のAQUOS R10は型番がSH-51Fで、容量は256GBの1種類です。1世代前のR9（SH-51E）とは外寸もCPUも同じため、見た目や仕様表ではなく、型番の末尾がFかEかで区別します。発売日は2025年7月10日で、修理受付は可能と案内されています。本ページは、NTTドコモの公式ページを2026年12月23日に確認した内容で、買取店の金額は掲載していません。"}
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
          <h2 className="section-title mb-6">AQUOS R10の買取についてよくある質問</h2>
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
          <h2 className="section-title mb-6">出典一覧</h2>
          <ul className="space-y-2 text-xs leading-loose text-steel-600">
            {Object.values(SRC).map((s) => (
              <li key={s.url}>
                <a href={s.url} className="underline" rel="nofollow noopener" target="_blank">{s.label}</a>（{CHECKED}確認）
              </li>
            ))}
          </ul>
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
