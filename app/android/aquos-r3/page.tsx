import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "AQUOS R3の買取｜ドコモ版SH-04Lは128GB・3色、R5Gとの違いと型番の似たGalaxy【2026年12月23日確認】";
const DESC =
  "AQUOS R3の買取について、ドコモ版SH-04Lの色・容量・カメラ、次の世代のAQUOS R5G（SH-51A）との違い、型番の数字が同じGalaxy S10+（SC-04L）との区別、修理受付の終了をNTTドコモの公式ページで整理しました（2026年12月23日確認）。";
const PATH = "/android/aquos-r3/";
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
  "dsup": {
    "label": "NTTドコモ「AQUOS R3 SH-04L サポート情報」",
    "url": "https://www.docomo.ne.jp/support/product/sh04l/index.html"
  },
  "dspec": {
    "label": "NTTドコモ「AQUOS R3 SH-04L サービス・機能とスペック」",
    "url": "https://www.docomo.ne.jp/support/product/sh04l/spec.html"
  },
  "r5sup": {
    "label": "NTTドコモ「AQUOS R5G SH-51A サポート情報」",
    "url": "https://www.docomo.ne.jp/support/product/sh51a/index.html"
  },
  "r5spec": {
    "label": "NTTドコモ「AQUOS R5G SH-51A サービス・機能とスペック」",
    "url": "https://www.docomo.ne.jp/support/product/sh51a/spec.html"
  },
  "s10p": {
    "label": "NTTドコモ「Galaxy S10+ SC-04L サポート情報」",
    "url": "https://www.docomo.ne.jp/support/product/sc04l/index.html"
  }
};

type Table = { head: string[]; rows: string[][] };
type Card = { t: string; d: string; href?: string };
type Sec = { h: string; paras?: string[]; table?: Table; cards?: Card[]; numbered?: boolean; after?: string[]; src: string[] };

const sections: Sec[] = [
  {
    "h": "SH-04Lは3色・128GBで、カメラの1つは動画専用です",
    "table": {
      "head": [
        "項目",
        "AQUOS R3 SH-04L"
      ],
      "rows": [
        [
          "色",
          "ラグジュアリーレッド／プラチナホワイト／プレミアムブラック"
        ],
        [
          "RAM／ROM",
          "6GB／128GB"
        ],
        [
          "ディスプレイ",
          "約6.2インチ（Pro IGZO・Quad HD+）"
        ],
        [
          "アウトカメラ",
          "標準 約1220万画素／動画専用 約2010万画素"
        ],
        [
          "インカメラ",
          "約1630万画素"
        ],
        [
          "生体認証",
          "指紋・顔"
        ],
        [
          "外部メモリ",
          "microSDXC（最大512GB）"
        ],
        [
          "防水・防塵",
          "IPX5／IPX8・IP6X"
        ],
        [
          "OS",
          "Android 9（Android 10対応）"
        ]
      ]
    },
    "after": [
      "アウトカメラは2つありますが、写真を撮るのは標準カメラです。もう1つは動画専用のため、動作の確認では写真と動画の両方を撮影します。OSの記載は、仕様表の2020年3月23日時点の情報です。"
    ],
    "src": [
      "dspec"
    ]
  },
  {
    "h": "R5Gと比べると小さく軽い一方で、容量は半分です",
    "table": {
      "head": [
        "項目（ドコモ版）",
        "AQUOS R3（SH-04L）",
        "AQUOS R5G（SH-51A）"
      ],
      "rows": [
        [
          "通信",
          "4Gまで（5Gの項目なし）",
          "5G対応"
        ],
        [
          "ROM",
          "128GB",
          "256GB"
        ],
        [
          "RAM",
          "6GB",
          "12GB"
        ],
        [
          "高さ×幅×厚さ",
          "約156×74×8.9mm",
          "約162×75×8.9mm"
        ],
        [
          "重量",
          "約185g",
          "約189g"
        ],
        [
          "バッテリー",
          "3200mAh",
          "3730mAh"
        ],
        [
          "ワイヤレス充電（Qi）",
          "対応",
          "対応の記載なし（「-」）"
        ],
        [
          "アウトカメラ",
          "2つ",
          "画素数の記載があるもの3つとToF"
        ],
        [
          "発売日",
          "2019年6月1日",
          "2020年3月25日"
        ]
      ]
    },
    "after": [
      "ワイヤレス充電は、新しいR5GではなくR3のほうが対応しています。充電器をお持ちであれば、査定の前にケーブルと充電台の両方で充電できるかを確かめます。"
    ],
    "src": [
      "dspec",
      "r5spec"
    ]
  },
  {
    "h": "SH-04LとSC-04Lは、発売日まで同じ別の機種です",
    "table": {
      "head": [
        "型番",
        "機種名",
        "メーカー",
        "発売日"
      ],
      "rows": [
        [
          "SH-04L",
          "AQUOS R3",
          "シャープ",
          "2019年6月1日"
        ],
        [
          "SC-04L",
          "Galaxy S10+",
          "サムスン電子",
          "2019年6月1日"
        ]
      ]
    },
    "after": [
      "型番だけを控えていると、入力の際に取り違えるおそれがあります。本体の「設定」にある端末の情報で、機種名と型番の両方を見てから申し込みます。S10+との違いは「Galaxy S10の買取」のページに掲載しています。"
    ],
    "src": [
      "dsup",
      "s10p"
    ]
  },
  {
    "h": "ドコモの修理とアップデートの提供は終了しています",
    "paras": [
      "NTTドコモは、SH-04Lの故障修理受付（オンライン修理を含む）と、ソフトウェアアップデートの配信等を終了したと案内しています。後継のR5G（SH-51A）も同じ扱いです。",
      "画面割れや電池の不具合をドコモで直すことはできないため、故障品を受け付ける買取店に、現状のまま相談する方法が中心になります。取扱説明書は、サポート情報のページから引き続きダウンロードできます。"
    ],
    "src": [
      "dsup",
      "r5sup"
    ]
  },
  {
    "h": "AQUOS R3を売る前に行うこと",
    "numbered": true,
    "cards": [
      {
        "t": "写真と動画を1回ずつ撮る",
        "d": "標準カメラと動画専用カメラは別の部品です。静止画がきれいに写っても、動画で曇りや乱れが出ないかを確かめます。"
      },
      {
        "t": "テレビアンテナケーブルSH01を探す",
        "d": "ワンセグとフルセグの視聴に使う同梱品です。SH-04Lは視聴だけに対応し、録画の欄は「-」のため、番組の保存を心配する必要はありません。"
      },
      {
        "t": "指紋と顔の登録を消し、アカウントを外す",
        "d": "画面ロックを解除できる状態で、Googleアカウントを端末から削除してから初期化します。",
        "href": "/guide/google-account-android/"
      },
      {
        "t": "おサイフケータイの中身を移す",
        "d": "FeliCaに対応した機種です。電子マネーや会員証の引き継ぎは、電源が入るうちに済ませます。",
        "href": "/guide/osaifu-keitai/"
      }
    ],
    "src": [
      "dspec"
    ]
  }
];

const faqs = [
  {
    "q": "AQUOS R3に64GBのモデルはありますか？",
    "a": "ドコモ版SH-04Lの仕様表に記載されているROMは128GBです。64GBは、前の世代のAQUOS R2（SH-03K）の容量です。"
  },
  {
    "q": "AQUOS R3は5Gに対応していますか？",
    "a": "ドコモの仕様表にあるのはPREMIUM 4G・LTE・3Gで、5Gの項目はありません。5Gに対応しているのは、次の世代のAQUOS R5G（SH-51A）です。"
  },
  {
    "q": "AQUOS R3はワイヤレス充電に対応していますか？",
    "a": "SH-04Lの仕様表では、ワイヤレス充電（Qi）は「〇」です（2026年12月23日確認）。"
  },
  {
    "q": "AQUOS R3の型番はどこで見分けますか？",
    "a": "ドコモ版はSH-04Lです。SC-04LはGalaxy S10+の型番のため、最初の2文字まで確認します。"
  }
];

const related = [
  {
    "href": "/android/aquos-r2/",
    "label": "AQUOS R2の買取",
    "desc": "ドコモ版SH-03Kの3色とR3との見分け方"
  },
  {
    "href": "/android/aquos-r5g/",
    "label": "AQUOS R5Gの買取",
    "desc": "ドコモ版SH-51Aの付属品とR6との違い"
  },
  {
    "href": "/android/galaxy-s10/",
    "label": "Galaxy S10の買取",
    "desc": "型番の価格の行とS10+との仕様の違い"
  },
  {
    "href": "/android/aquos/",
    "label": "AQUOSの買取",
    "desc": "シリーズ別・販路別の内訳と型番の見分け方"
  },
  {
    "href": "/situation/kowareta/",
    "label": "壊れた端末の売り方",
    "desc": "画面割れ・電源が入らない端末の受付条件"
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
  {
    "name": "ホーム",
    "path": "/"
  },
  {
    "name": "Androidスマホの買取",
    "path": "/android/"
  },
  {
    "name": "AQUOS R3の買取",
    "path": "/android/aquos-r3/"
  }
]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">AQUOS R3</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          AQUOS R3の買取｜SH-04Lの確認と、R5G・Galaxy S10+との取り違えを防ぐ見方
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          {"AQUOS R3は、ドコモが2019年6月1日に発売した128GBのスマートフォンで、型番はSH-04Lです。同じ日に発売されたGalaxy S10+の型番はSC-04Lで、違いは「SH」と「SC」の1文字だけです。申し込みの入力では、メーカー名もあわせて確認します。ドコモの修理受付は終了しています。記載内容はNTTドコモの公式ページを2026年12月23日に確認したもので、買取店の金額は扱っていません。"}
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
          <h2 className="section-title mb-6">AQUOS R3の買取についてよくある質問</h2>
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
