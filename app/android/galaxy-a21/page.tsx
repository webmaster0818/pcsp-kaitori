import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "Galaxy A21の買取｜ドコモ版SC-42Aは64GB・4G対応、外寸が近いA20との見分け方【2026年12月23日確認】";
const DESC =
  "Galaxy A21の買取について、ドコモ版SC-42Aの仕様、画面の大きさとCPUが同じGalaxy A20（SC-02M）との見分け方、修理受付とアップデート配信の終了、売る前の確認をNTTドコモの公式ページで整理しました（2026年12月23日確認）。";
const PATH = "/android/galaxy-a21/";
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
    "label": "NTTドコモ「Galaxy A21 SC-42A サポート情報」",
    "url": "https://www.docomo.ne.jp/support/product/sc42a/index.html"
  },
  "dspec": {
    "label": "NTTドコモ「Galaxy A21 SC-42A サービス・機能とスペック」",
    "url": "https://www.docomo.ne.jp/support/product/sc42a/spec.html"
  },
  "a20sup": {
    "label": "NTTドコモ「Galaxy A20 SC-02M サポート情報」",
    "url": "https://www.docomo.ne.jp/support/product/sc02m/index.html"
  },
  "a20spec": {
    "label": "NTTドコモ「Galaxy A20 SC-02M サービス・機能とスペック」",
    "url": "https://www.docomo.ne.jp/support/product/sc02m/spec.html"
  },
  "list": {
    "label": "NTTドコモ「製品別サポート情報（2020年発売機種一覧）」",
    "url": "https://www.docomo.ne.jp/support/product/search_result.html?series=2020"
  }
};

type Table = { head: string[]; rows: string[][] };
type Card = { t: string; d: string; href?: string };
type Sec = { h: string; paras?: string[]; table?: Table; cards?: Card[]; numbered?: boolean; after?: string[]; src: string[] };

const sections: Sec[] = [
  {
    "h": "A20と見分けるポイントは、容量と型番です",
    "table": {
      "head": [
        "項目（ドコモ版）",
        "Galaxy A21（SC-42A）",
        "Galaxy A20（SC-02M）"
      ],
      "rows": [
        [
          "ROM",
          "64GB",
          "32GB"
        ],
        [
          "RAM",
          "3GB",
          "3GB"
        ],
        [
          "ディスプレイ",
          "約5.8インチ（TFT・HD+）",
          "約5.8インチ（TFT・HD+）"
        ],
        [
          "高さ×幅×厚さ",
          "約150×71×8.4mm",
          "約150×71×8.1mm"
        ],
        [
          "重量",
          "約159g",
          "約151g"
        ],
        [
          "CPU",
          "Exynos 7884B",
          "Exynos 7884B"
        ],
        [
          "バッテリー",
          "3600mAh",
          "3000mAh"
        ],
        [
          "アウトカメラ",
          "約1300万画素",
          "約800万画素"
        ],
        [
          "microSDXC",
          "最大1TB",
          "最大512GB"
        ],
        [
          "発売日",
          "2020年10月23日",
          "2019年11月1日"
        ]
      ]
    },
    "after": [
      "高さと幅は同じで、厚さの差も約0.3mmです。並べて比べても区別しにくいため、「設定」の「端末情報」で型番を確かめます。"
    ],
    "src": [
      "dspec",
      "a20spec"
    ]
  },
  {
    "h": "修理受付は終了し、OSはAndroid 11までの対応です",
    "table": {
      "head": [
        "項目",
        "Galaxy A21（SC-42A）",
        "Galaxy A20（SC-02M）"
      ],
      "rows": [
        [
          "生産",
          "終了",
          "終了"
        ],
        [
          "故障修理受付",
          "終了（オンライン修理を含む）",
          "終了（オンライン修理を含む）"
        ],
        [
          "ソフトウェアアップデート",
          "配信等を終了",
          "配信等を終了"
        ],
        [
          "仕様表のOS",
          "Android 10（Android 11対応）",
          "Android 9（Android 10対応）"
        ]
      ]
    },
    "after": [
      "ドコモは、終了した機種について、製品に関する問い合わせも原則として受け付けられないと案内しています。操作方法を確かめたい場合は、サポート情報のページから取扱説明書をダウンロードできます。"
    ],
    "src": [
      "dsup",
      "a20sup",
      "dspec",
      "a20spec"
    ]
  },
  {
    "h": "SC-42Aは5Gに対応していない4Gの機種です",
    "table": {
      "head": [
        "機能",
        "SC-42Aの対応"
      ],
      "rows": [
        [
          "5G",
          "非対応"
        ],
        [
          "4G（LTE）・VoLTE",
          "対応"
        ],
        [
          "FeliCa",
          "対応"
        ],
        [
          "生体認証",
          "顔認証のみ（指紋認証の記載なし）"
        ],
        [
          "イヤホンマイクジャック",
          "あり"
        ],
        [
          "ワイヤレス充電（Qi）",
          "非対応"
        ],
        [
          "防水・防塵",
          "IPX5／IPX8・IP6X"
        ]
      ]
    },
    "after": [
      "同じ2020年にドコモが発売したGalaxy Aシリーズには、A51 5G（SC-54A）とA41（SC-41A）もあります。SC-41AとSC-42Aは数字が1つ違うだけのため、申し込みの入力で取り違えないようにします。"
    ],
    "src": [
      "dspec",
      "list"
    ]
  },
  {
    "h": "Galaxy A21を売る前に済ませる4つの作業",
    "numbered": true,
    "cards": [
      {
        "t": "動作を確かめる",
        "d": "充電、通話、カメラ、画面のタッチを順に試します。ドコモで修理できない機種のため、不具合はそのまま申告します。"
      },
      {
        "t": "画面ロックを解除しておく",
        "d": "顔認証と画面ロックの設定を外し、初期化の途中で止まらないようにします。"
      },
      {
        "t": "保存先を本体とカードに分けて確認する",
        "d": "SC-42AはmicroSDカードを使えます。写真がどちらに保存されているかを確かめ、必要な分を移してからカードを抜きます。",
        "href": "/android/youryou-kakunin/"
      },
      {
        "t": "アカウントと電子マネーを整理する",
        "d": "FeliCaを使うサービスを移し、Googleアカウントを端末から削除したうえで初期化します。",
        "href": "/guide/google-account-android/"
      }
    ],
    "src": [
      "dspec",
      "dsup"
    ]
  }
];

const faqs = [
  {
    "q": "Galaxy A21の買取価格は掲載していますか？",
    "a": "買取店の金額は掲載しておりません。各社の公式の価格表で、型番SC-42Aの行があるかをご確認ください。"
  },
  {
    "q": "Galaxy A21は5Gに対応していますか？",
    "a": "対応していません。ドコモの仕様表では5Gの欄が「-」で、4G（LTE）に対応する機種です（2026年12月23日確認）。"
  },
  {
    "q": "Galaxy A21の電池はドコモで交換できますか？",
    "a": "SC-42Aの故障修理受付は終了しています。電池パックは取り外しできない構造です。"
  },
  {
    "q": "Galaxy A21とGalaxy A20は同じ価格で売れますか？",
    "a": "型番も容量も異なる別の機種です。価格は買取店ごとに異なるため、SC-42AとSC-02Mのどちらかを確かめてから、該当する行をご覧ください。"
  }
];

const related = [
  { href: "/android/galaxy-a20/", label: "Galaxy A20の買取", desc: "ドコモ版SC-02Mの32GBとA41との違い" },
  {
    "href": "/android/galaxy-a23/",
    "label": "Galaxy A23 5Gの買取",
    "desc": "4つの販路の価格の行と最後のアップデート"
  },
  {
    "href": "/android/galaxy-a51/",
    "label": "Galaxy A51 5Gの買取",
    "desc": "SC-54A・SCG07の価格の行と修理受付の終了"
  },
  {
    "href": "/android/galaxy-a25/",
    "label": "Galaxy A25 5Gの買取",
    "desc": "ドコモ版SC-53Fの見分け方"
  },
  {
    "href": "/android/galaxy/",
    "label": "Galaxyの買取価格の調べ方",
    "desc": "シリーズ別・販路別の件数とSamsung公式の買取り"
  },
  {
    "href": "/guide/sumaho-shobun/",
    "label": "スマホの処分方法",
    "desc": "無料回収・小型家電回収とデータ消去"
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
    "name": "Galaxy A21の買取",
    "path": "/android/galaxy-a21/"
  }
]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">GALAXY A21</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          Galaxy A21の買取｜SC-42Aの確認と、Galaxy A20（SC-02M）との違い
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          {"Galaxy A21は、ドコモが2020年10月23日に発売した4G対応のスマートフォンで、型番はSC-42Aです。1年前のGalaxy A20（SC-02M）と画面の大きさやCPUが同じですが、容量はA20の32GBに対して64GBあります。ドコモの修理受付とソフトウェアアップデートの配信などは終了しています。本ページは、NTTドコモの公式ページを2026年12月23日に確認した内容で、買取店の金額は掲載していません。"}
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
          <h2 className="section-title mb-6">Galaxy A21の買取についてよくある質問</h2>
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
