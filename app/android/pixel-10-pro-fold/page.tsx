import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "Pixel 10 Pro Foldの買取｜256GB・512GBの確認と、9 Pro Foldとの違い【2026年12月23日確認】";
const DESC =
  "Pixel 10 Pro Foldの買取について、ドコモ版の容量（256GB・512GB）、外寸がほぼ同じ9 Pro Foldとの見分け方、防塵性能の違い、ドコモの修理受付と7年間のアップデートを公式ページで整理しました（2026年12月23日確認）。";
const PATH = "/android/pixel-10-pro-fold/";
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
    "label": "NTTドコモ「Google Pixel 10 Pro Fold」製品情報",
    "url": "https://www.docomo.ne.jp/product/pixel10profold/"
  },
  "gspec": {
    "label": "Google Pixel ヘルプ「Google Pixel のハードウェア仕様」",
    "url": "https://support.google.com/pixelphone/answer/7158570?hl=ja"
  },
  "gupd": {
    "label": "Google Pixel ヘルプ「Google Pixel にソフトウェア アップデートが提供されるタイミング」",
    "url": "https://support.google.com/pixelphone/answer/4457705?hl=ja"
  },
  "dsup": {
    "label": "NTTドコモ「Google Pixel 10 Pro Fold サポート情報」",
    "url": "https://www.docomo.ne.jp/support/product/pixel10profold/index.html"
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
    "h": "ドコモ版はMoonstoneの256GBと512GBです",
    "table": {
      "head": [
        "項目",
        "ドコモ版 Pixel 10 Pro Fold"
      ],
      "rows": [
        [
          "色",
          "Moonstone"
        ],
        [
          "RAM／ROM",
          "16GB／256GB・512GB"
        ],
        [
          "512GBの販売",
          "ドコモではオンラインショップのみ"
        ],
        [
          "外側の画面",
          "約6.4インチ（有機EL）"
        ],
        [
          "内側の画面",
          "約8.0インチ（有機EL）"
        ],
        [
          "重量",
          "約258g"
        ],
        [
          "バッテリー",
          "5015mAh"
        ],
        [
          "SIM",
          "nanoSIM／eSIM"
        ],
        [
          "おサイフケータイ",
          "FeliCa対応"
        ]
      ]
    },
    "after": [
      "Googleの仕様には、このほかに1TBのストレージと、Jadeの色が記載されています。ドコモの製品ページに1TBとJadeの記載はありませんでした。"
    ],
    "src": [
      "dprod",
      "gspec"
    ]
  },
  {
    "h": "9 Pro Foldとの違いは、色・外側の画面・防塵性能です",
    "table": {
      "head": [
        "項目（Googleの仕様）",
        "Pixel 10 Pro Fold",
        "Pixel 9 Pro Fold"
      ],
      "rows": [
        [
          "色",
          "Moonstone／Jade",
          "Obsidian／Porcelain"
        ],
        [
          "折りたたんだ状態",
          "155.2×76.3×10.8mm",
          "155.2×77.1×10.5mm"
        ],
        [
          "広げた状態",
          "155.2×150.4×5.2mm",
          "155.2×150.2×5.1mm"
        ],
        [
          "重量",
          "258g",
          "257g"
        ],
        [
          "外側の画面",
          "6.4インチ",
          "6.3インチ"
        ],
        [
          "内側の画面",
          "8インチ",
          "8インチ"
        ],
        [
          "防水・防塵",
          "IP68に準拠",
          "IPX8に準拠（防水のみ）"
        ],
        [
          "標準バッテリー容量",
          "5,015mAh",
          "4,650mAh"
        ],
        [
          "プロセッサ",
          "Google Tensor G5",
          "Google Tensor G4"
        ]
      ]
    },
    "after": [
      "2機種に共通する色はありません。背面がMoonstoneかJadeであれば10 Pro Fold、ObsidianかPorcelainであれば9 Pro Foldと判断できます。"
    ],
    "src": [
      "gspec"
    ]
  },
  {
    "h": "修理受付は可能ですが、バッテリー交換は預かりになります",
    "table": {
      "head": [
        "項目",
        "公式の記載"
      ],
      "rows": [
        [
          "ドコモの修理受付",
          "可能（終了予定日の記載はありません）"
        ],
        [
          "バッテリーの交換",
          "故障取扱拠点で本体を預かって交換"
        ],
        [
          "Androidリペアコーナー（即時修理）",
          "バッテリー交換を伴わない修理のみ受付"
        ],
        [
          "OS・セキュリティのアップデート",
          "米国のGoogle Storeでの販売開始日から7年間"
        ]
      ]
    },
    "after": [
      "折りたたみ端末は、外側と内側の2つの画面、開閉部と、確認する箇所が多くなります。不具合がある場合は、修理してから売るか、そのまま申し込むかを、見積もりと買取店の条件を比べて判断します。"
    ],
    "src": [
      "dsup",
      "rep",
      "gupd"
    ]
  },
  {
    "h": "2画面の端末を送る前の準備",
    "numbered": true,
    "cards": [
      {
        "t": "外側と内側の画面を順に確かめる",
        "d": "折りたたんだ状態と広げた状態のそれぞれで、表示とタッチ操作を確認します。"
      },
      {
        "t": "ストレージの容量を控える",
        "d": "ドコモ版は1色で、外観では256GBと512GBを区別できません。設定画面で確かめます。",
        "href": "/android/youryou-kakunin/"
      },
      {
        "t": "nanoSIMとeSIMの両方を外す",
        "d": "nanoSIMを1枚、eSIMを1回線使える仕様です。eSIMの回線は、新しい端末へ移してから初期化します。"
      },
      {
        "t": "アカウントを削除して初期化する",
        "d": "端末からGoogleアカウントを削除したあとに、出荷時の状態へ戻します。",
        "href": "/guide/google-account-android/"
      },
      {
        "t": "ケーブルとSIM取り出しツールをそろえる",
        "d": "ドコモ版では、USB-C - USB-CケーブルとSIM取り出しツールが試供品として同梱されています。"
      }
    ],
    "src": [
      "dprod",
      "gspec"
    ]
  }
];

const faqs = [
  {
    "q": "Pixel 10 Pro Foldの買取価格はどこで確認できますか？",
    "a": "本ページには買取店の金額を掲載しておりません。各社の公式の価格表で、機種名と容量が一致する行をご確認ください。"
  },
  {
    "q": "Pixel 10 Pro Foldは防塵に対応していますか？",
    "a": "Googleの仕様ではIP68に準拠し、ドコモの製品ページではIPX8・IP6Xと記載されています。Googleは、完全な防水・防塵ではなく、性能は使用や損傷によって低下すると注記しています。"
  },
  {
    "q": "ドコモ版に1TBのモデルはありますか？",
    "a": "ドコモの製品ページに記載されている容量は、256GBと512GBです（2026年12月23日確認）。"
  },
  {
    "q": "初代のPixel Foldとは価格の行が違いますか？",
    "a": "別の機種です。世代ごとの行の分かれ方は「Google Pixel Foldの買取」のページで整理しています。"
  }
];

const related = [
  {
    "href": "/android/pixel-9-pro-fold/",
    "label": "Pixel 9 Pro Foldの買取",
    "desc": "容量で2段の価格の行とドコモの修理受付の期限"
  },
  {
    "href": "/android/pixel-fold/",
    "label": "Google Pixel Foldの買取",
    "desc": "4世代の価格の行とアップデートの期間"
  },
  {
    "href": "/android/pixel-10-pro/",
    "label": "Pixel 10 Proの買取",
    "desc": "容量で2段に分かれる価格の行"
  },
  {
    "href": "/android/galaxy-z-fold7/",
    "label": "Galaxy Z Fold7の買取",
    "desc": "ドコモ版の仕様と確認の手順"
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
    "name": "Pixel 10 Pro Foldの買取",
    "path": "/android/pixel-10-pro-fold/"
  }
]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">PIXEL 10 PRO FOLD</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          Pixel 10 Pro Foldの買取｜容量の確認と、9 Pro Foldとの見分け方
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          {"Pixel 10 Pro Foldは、ドコモ版の場合、色はMoonstone、容量は256GBと512GBの2種類です。前の世代の9 Pro Foldとは外寸の差が1mm未満のため、大きさではなく、機種名と背面の色で区別します。ドコモでは2025年10月9日に発売され、修理受付は可能と案内されています。本ページは、GoogleとNTTドコモの公式ページを2026年12月23日に確認した内容で、買取店の金額は掲載していません。"}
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
          <h2 className="section-title mb-6">Pixel 10 Pro Foldの買取についてよくある質問</h2>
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
