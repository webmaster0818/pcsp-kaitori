import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import SoftbankStopNote from "@/components/SoftbankStopNote";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "AQUOS R9の買取｜SH-51E・A401SH・SH-M28の6件が同額、R8・R10との価格差【2026年12月17日確認】";
const DESC =
  "AQUOS R9の買取について、パソコン工房の価格表6件の型番・色、R7からR10までの価格の段差、R9 proとの違い、ドコモ版のAndroid 16対応と2030年8月末までの修理受付を整理しました（2026年12月17日確認）。";
const PATH = "/android/aquos-r9/";
const CHECKED = "2026年12月17日";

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
  datePublished: "2026-12-17",
  dateModified: "2026-12-17",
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
  "d": {
    "label": "NTTドコモ「AQUOS R9 SH-51E サポート情報」",
    "url": "https://www.docomo.ne.jp/support/product/sh51e/"
  },
  "ds": {
    "label": "NTTドコモ「AQUOS R9 SH-51E サービス・機能とスペック」",
    "url": "https://www.docomo.ne.jp/support/product/sh51e/spec.html"
  },
  "du": {
    "label": "NTTドコモ「AQUOS R9 SH-51Eのソフトウェアアップデート情報」",
    "url": "https://www.docomo.ne.jp/support/product_update/sh51e/"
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
    "h": "AQUOS R9の6件は、型番と色にかかわらず同額です",
    "table": {
      "head": [
        "型番",
        "販売元",
        "色",
        "価格の行"
      ],
      "rows": [
        [
          "SH-51E",
          "docomo",
          "ホワイト・グリーン",
          "同じ"
        ],
        [
          "A401SH",
          "SoftBank",
          "ホワイト・グリーン",
          "同じ"
        ],
        [
          "SH-M28",
          "国内版SIMフリー",
          "ホワイト・グリーン",
          "同じ"
        ]
      ]
    },
    "after": [
      "構成はすべて12GB／256GBです。au版と楽天モバイル版の行はありませんでした。3つの型番とも、価格表では「SIMフリー」と記載されています。"
    ],
    "src": [
      "kb"
    ]
  },
  {
    "h": "AQUOS Rシリーズの世代による価格の段差",
    "paras": [
      "R9の上限価格を1として、同じ価格表のRシリーズと比べました。"
    ],
    "table": {
      "head": [
        "機種",
        "R9を1とした上限価格",
        "メモリ／容量の表記"
      ],
      "rows": [
        [
          "AQUOS R6",
          "0.25",
          "なし"
        ],
        [
          "AQUOS R7",
          "約0.45",
          "12GB／256GB"
        ],
        [
          "AQUOS R8",
          "約0.66",
          "8GB／256GB"
        ],
        [
          "AQUOS R8 pro",
          "0.75",
          "なし"
        ],
        [
          "AQUOS R9",
          "1",
          "12GB／256GB"
        ],
        [
          "AQUOS R10（256GB）",
          "約1.18",
          "12GB／256GB"
        ],
        [
          "AQUOS R10（512GB）",
          "約1.3",
          "12GB／512GB"
        ],
        [
          "AQUOS R9 pro",
          "約1.89",
          "12GB／512GB"
        ]
      ]
    },
    "after": [
      "R9からR8へ1世代さかのぼると約3分の1低くなり、R7との差は半分以上に広がります。R9 proは、1世代新しいR10より高い行でした。数値は、2026年12月17日の上限価格から当サイトで計算しています。"
    ],
    "src": [
      "kb"
    ]
  },
  {
    "h": "R9 proとは、型番の末尾で見分けます",
    "table": {
      "head": [
        "販売元",
        "AQUOS R9",
        "AQUOS R9 pro"
      ],
      "rows": [
        [
          "docomo",
          "SH-51E",
          "SH-54E"
        ],
        [
          "SoftBank",
          "A401SH",
          "価格表に行なし"
        ],
        [
          "国内版SIMフリー",
          "SH-M28",
          "SH-M30"
        ]
      ]
    },
    "after": [
      "R9 proの行は512GBだけです。R9とR9 proで迷う場合は、容量でも区別できます。"
    ],
    "src": [
      "kb"
    ]
  },
  {
    "h": "ドコモ版SH-51Eは、Android 16と2030年までの修理に対応しています",
    "table": {
      "head": [
        "項目",
        "内容"
      ],
      "rows": [
        [
          "発売日",
          "2024年7月12日（生産終了）"
        ],
        [
          "修理受付",
          "受付可能（2030年8月末で終了予定）"
        ],
        [
          "OSバージョンアップ",
          "2025年6月5日にAndroid 15、2026年3月9日にAndroid 16"
        ],
        [
          "最新のアップデート",
          "2026年12月9日に開始（セキュリティパッチレベルは2026年9月）"
        ],
        [
          "最新のビルド番号",
          "03.00.06"
        ],
        [
          "アップデートの提供期間",
          "修理受付終了まで"
        ]
      ]
    },
    "after": [
      "最新の更新は、Android 16へのバージョンアップを済ませた端末が対象です。店頭での即時修理は、ドコモショップルミネ池袋店のみの受付と案内されています。"
    ],
    "src": [
      "d",
      "du",
      "rep"
    ]
  },
  {
    "h": "SH-51Eの仕様",
    "table": {
      "head": [
        "項目",
        "内容"
      ],
      "rows": [
        [
          "サイズ",
          "約156×75×8.9mm"
        ],
        [
          "重量",
          "約195g"
        ],
        [
          "画面",
          "約6.5インチ・Pro IGZO OLED・Full HD+"
        ],
        [
          "電池",
          "5,000mAh・着脱不可"
        ],
        [
          "外部メモリ",
          "microSDXC 最大1TB"
        ],
        [
          "SIM",
          "nanoSIM 1枚とeSIM 1回線"
        ],
        [
          "防水・防塵",
          "IPX5／IPX8・IP6X"
        ],
        [
          "ワイヤレス充電",
          "非対応"
        ],
        [
          "FeliCa",
          "対応"
        ]
      ]
    },
    "src": [
      "ds"
    ]
  },
  {
    "h": "AQUOS R9を手放す前に行うこと",
    "numbered": true,
    "cards": [
      {
        "t": "「デバイス情報」で型番を控える",
        "d": "ホーム画面の「設定」から「デバイス情報」を開きます。SH-51EとSH-54Eのように、数字の違いまで確かめます。"
      },
      {
        "t": "microSDカードの写真を移す",
        "d": "最大1TBのカードに対応しています。メモリーカードは純正の付属品ではないため、本体から抜いて手元に残します。"
      },
      {
        "t": "おサイフケータイのデータを消す",
        "d": "ICアプリが残っている端末は、買取を断られるか、大幅な減額になります。",
        "href": "/guide/osaifu-keitai/"
      },
      {
        "t": "回線と端末代金を確認する",
        "d": "eSIMの移行と、分割払いの残りを確認します。残債がある端末は、パソコン工房では買取の対象外です。",
        "href": "/guide/docomo-sumaho/"
      },
      {
        "t": "暗証番号を解除して初期化する",
        "d": "暗証番号は初期設定に戻すか「0000」に変更するよう案内されています。",
        "href": "/guide/google-account-android/"
      }
    ],
    "src": [
      "du",
      "ds",
      "note",
      "guide"
    ]
  }
];

const faqs = [
  {
    "q": "ソフトバンク版のA401SHは安くなりますか？",
    "a": "パソコン工房の価格表では、SH-51E・SH-M28と同じ金額でした（2026年12月17日確認）。ただし、ソフトバンク版は買取の受付が一時停止中のため、再開まで申し込めません。"
  },
  {
    "q": "AQUOS R9をAndroid 16に更新してから売るべきですか？",
    "a": "パソコン工房の注意事項に、OSのバージョンによる減額の記載はありませんでした。更新を買取の条件とする記載もないため、初期化と動作の確認を優先します。"
  },
  {
    "q": "宅配の送料は無料ですか？",
    "a": "参考買取上限価格が1点12,000円以上で、指定の方法で送る場合は、パソコン工房が送料を負担します。R9の6件はこの条件に該当していました。"
  },
  {
    "q": "当サイトにAQUOS R9の買取価格はありますか？",
    "a": "本ページには掲載しておりません。公式の価格表で、R9とR9 proの行を区別してご確認ください。"
  }
];

const related = [
  { href: "/android/aquos-r10/", label: "AQUOS R10の買取", desc: "ドコモ版SH-51Fと外寸が同じR9との見分け方" },
  {
    "href": "/android/aquos/",
    "label": "AQUOSの買取",
    "desc": "シリーズ別・販路別の内訳と型番の見分け方"
  },
  {
    "href": "/android/aquos-r8/",
    "label": "AQUOS R8・R8 proの買取",
    "desc": "型番5つの価格の行とAndroid 16対応"
  },
  {
    "href": "/android/aquos-r6/",
    "label": "AQUOS R6の買取",
    "desc": "3つの販路で異なる修理受付の終了日"
  },
  {
    "href": "/android/aquos-sense9/",
    "label": "AQUOS sense9の買取",
    "desc": "5つの販路で同じ金額の行"
  },
  {
    "href": "/guide/softbank-sumaho/",
    "label": "ソフトバンクのスマホの買取",
    "desc": "ネットワーク利用制限の確認"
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
          { name: "AQUOS R9の買取", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">AQUOS R9</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          AQUOS R9の買取｜3つの型番で変わらない価格の行と、R9 proとの違い
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          {"AQUOS R9は、ドコモ版・ソフトバンク版・SIMフリー版のどれを売っても、パソコン工房の価格表では同じ金額です。注意が必要なのは名称の近いAQUOS R9 proで、上限価格は約1.9倍でした。ドコモ版は2030年8月末まで修理を受け付ける予定です。本ページは、パソコン工房とNTTドコモの公式ページを2026年12月17日に開いて確認したもので、買取店の金額は掲載しておりません。"}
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
          <h2 className="section-title mb-6">AQUOS R9の買取についてよくある質問</h2>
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
