import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "Galaxy Z Fold7の買取｜ドコモ版SC-56Fの容量3種類とFold6との違い、売る前の確認【2026年12月17日確認】";
const DESC =
  "Galaxy Z Fold7の買取について、ドコモ版SC-56Fの容量（256GB・512GB・1TB）とRAMの違い、Fold6（SC-55E）との厚さ・重量・画面の差、Android 17への対応と修理の受付状況を、NTTドコモの公式ページで整理しました（2026年12月17日確認）。";
const PATH = "/android/galaxy-z-fold7/";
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
  "dsup": {
    "label": "NTTドコモ「Samsung Galaxy Z Fold7 SC-56F サポート情報」",
    "url": "https://www.docomo.ne.jp/support/product/sc56f/"
  },
  "dspec": {
    "label": "NTTドコモ「Samsung Galaxy Z Fold7 SC-56F スペックとサービス・機能」",
    "url": "https://www.docomo.ne.jp/product/sc56f/spec.html"
  },
  "dupd": {
    "label": "NTTドコモ「Samsung Galaxy Z Fold7 SC-56Fのソフトウェアアップデート」",
    "url": "https://www.docomo.ne.jp/support/product_update/sc56f/index.html"
  },
  "f6sup": {
    "label": "NTTドコモ「Galaxy Z Fold6 SC-55E サポート情報」",
    "url": "https://www.docomo.ne.jp/support/product/sc55e/"
  },
  "f6spec": {
    "label": "NTTドコモ「Galaxy Z Fold6 SC-55E サービス・機能とスペック」",
    "url": "https://www.docomo.ne.jp/support/product/sc55e/spec.html"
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
    "h": "容量は3種類で、RAM 16GBは1TBのジェットブラックだけです",
    "table": {
      "head": [
        "項目",
        "Galaxy Z Fold7 SC-56F"
      ],
      "rows": [
        [
          "発売日",
          "2025年8月1日"
        ],
        [
          "ROM",
          "256GB／512GB／1TB"
        ],
        [
          "RAM",
          "12GB（1TBのジェットブラックは16GB）"
        ],
        [
          "外部メモリ",
          "非対応（仕様表の記載は「-」）"
        ],
        [
          "SIM",
          "nanoSIM×1とeSIM×1、またはeSIM×2"
        ],
        [
          "バッテリー",
          "4400mAh（着脱不可）"
        ],
        [
          "ワイヤレス充電",
          "対応（Qi）"
        ]
      ]
    },
    "after": [
      "同じFold7でも、容量とRAMの組み合わせで申し込みの項目が分かれる場合があります。1TBの端末は、ストレージの総容量とあわせて本体の色も確かめておきます。"
    ],
    "src": [
      "dspec"
    ]
  },
  {
    "h": "Fold6との違いは、厚さ・重量・画面の大きさに表れます",
    "table": {
      "head": [
        "項目",
        "Fold6（SC-55E）",
        "Fold7（SC-56F）"
      ],
      "rows": [
        [
          "発売日",
          "2024年7月31日",
          "2025年8月1日"
        ],
        [
          "メイン画面",
          "約7.6インチ",
          "約8.0インチ"
        ],
        [
          "サブ画面",
          "約6.3インチ",
          "約6.5インチ"
        ],
        [
          "厚さ（閉じた状態）",
          "約12.1mm",
          "約8.9mm"
        ],
        [
          "厚さ（開いた状態）",
          "約5.6mm",
          "約4.2mm"
        ],
        [
          "重量",
          "約239g",
          "約215g"
        ],
        [
          "ROM",
          "256GB／512GB",
          "256GB／512GB／1TB"
        ],
        [
          "ドコモの修理受付",
          "2028年11月末で終了予定",
          "受付可能（終了予定の記載なし）"
        ]
      ]
    },
    "after": [
      "バッテリー容量は、どちらも4400mAhです。名称が似ているため、型番がSC-55EかSC-56Fかで見分けるのが確実です。"
    ],
    "src": [
      "dspec",
      "f6spec",
      "f6sup",
      "dsup"
    ]
  },
  {
    "h": "Android 17に対応し、最新の更新は2026年11月30日からです",
    "table": {
      "head": [
        "更新開始日",
        "内容"
      ],
      "rows": [
        [
          "2026年10月14日",
          "Android 17へのOSバージョンアップ（セキュリティパッチレベル2026年9月）"
        ],
        [
          "2026年11月19日",
          "セキュリティ更新（パッチレベル2026年10月）"
        ],
        [
          "2026年11月30日",
          "セキュリティ更新（パッチレベル2026年11月）"
        ]
      ]
    },
    "after": [
      "2026年11月30日からの更新は、10月14日から提供されているOSバージョンアップを済ませた端末が対象です。この更新の提供期間は、修理受付の終了までとされています。"
    ],
    "src": [
      "dupd"
    ]
  },
  {
    "h": "店頭の即時修理の対象機種で、防塵の等級はIP4Xです",
    "paras": [
      "ドコモのAndroidリペアコーナーでは、ドコモで購入したFold7（Samsung直営店舗での購入を含む）がZシリーズの対象機種に掲載されています。国内販売のSIMフリーモデル（ドコモ以外のキャリア販売製品を除く）も、指定の7店舗で対象です。",
      "防塵の等級はIP4Xです。ドコモの仕様表では、ワイヤーなど1mm以上の固体に対する保護性能を示し、1mmより小さい塵や砂に対する防塵性能はないと注記されています。ヒンジの周辺に砂が入っていないかも、発送前に確かめておきます。"
    ],
    "src": [
      "rep",
      "dspec"
    ]
  },
  {
    "h": "Galaxy Z Fold7の発送前に済ませること",
    "numbered": true,
    "cards": [
      {
        "t": "容量と型番を確かめる",
        "d": "設定アプリで総容量と型番（SC-56F）を確認します。Fold6（SC-55E）の項目と取り違えないようにします。",
        "href": "/android/youryou-kakunin/"
      },
      {
        "t": "メイン画面とサブ画面の両方を点検する",
        "d": "開いた状態の約8.0インチと、閉じた状態の約6.5インチの2つの画面があります。表示のむらや傷を、両方の画面で確かめます。"
      },
      {
        "t": "eSIMの回線を移す",
        "d": "Fold7はeSIM×2の使い方にも対応しています。eSIMを使っている場合は、初期化の前に新しい端末へ回線を移します。"
      },
      {
        "t": "IMEIを控えてから初期化する",
        "d": "ネットワーク利用制限の確認で使う番号です。Googleアカウントを削除してから、出荷時の状態に戻します。",
        "href": "/guide/imei-shirabekata/"
      }
    ],
    "src": [
      "dspec"
    ]
  }
];

const faqs = [
  {
    "q": "当サイトにGalaxy Z Fold7の買取価格はありますか？",
    "a": "買取店の金額は掲載しておりません。各社の公式の価格表で、型番と容量が一致する行をご確認ください。"
  },
  {
    "q": "1TBのFold7だけ違うところはありますか？",
    "a": "ドコモ版の仕様では、RAM 16GBは1TBのジェットブラックだけに搭載されています。ほかの容量はRAM 12GBです（2026年12月17日確認）。"
  },
  {
    "q": "Fold6とFold7はどう見分けますか？",
    "a": "型番がSC-55EならFold6、SC-56FならFold7です。閉じた状態の厚さは、Fold6が約12.1mm、Fold7が約8.9mmです。"
  },
  {
    "q": "ドコモの修理受付の終了時期は決まっていますか？",
    "a": "2026年12月17日時点で、SC-56Fは「修理受付可能」と表示されており、終了予定の時期は記載されていません。Fold6（SC-55E）は2028年11月末で終了予定です。"
  }
];

const related = [
  {
    "href": "/android/galaxy-z-fold6/",
    "label": "Galaxy Z Fold6の買取",
    "desc": "容量・型番の価格の行と「画面割れ」の行"
  },
  {
    "href": "/android/galaxy-z-fold4/",
    "label": "Galaxy Z Fold4の買取",
    "desc": "ドコモ版SC-55C・au版SCG16の価格の行とAndroid 16対応"
  },
  {
    "href": "/android/galaxy/",
    "label": "Galaxyの買取価格の調べ方",
    "desc": "シリーズ別・販路別の件数とSamsung公式の買取り"
  },
  {
    "href": "/guide/imei-shirabekata/",
    "label": "IMEIの調べ方",
    "desc": "＊＃06＃・設定画面・SIMトレイ・外箱での確認"
  },
  {
    "href": "/guide/google-account-android/",
    "label": "売却前のGoogleアカウント削除",
    "desc": "ロックが残った端末の扱いと削除の手順"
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
    "name": "Galaxy Z Fold7の買取",
    "path": "/android/galaxy-z-fold7/"
  }
]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">GALAXY Z FOLD7</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          Galaxy Z Fold7の買取｜256GB・512GB・1TBの見分け方と、Fold6との違い
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          {"Galaxy Z Fold7を売る前に確かめるのは、型番（ドコモ版はSC-56F）と容量です。ドコモ版の容量は256GB・512GB・1TBの3種類で、RAM 16GBは1TBのジェットブラックだけに搭載されています。前の機種のFold6（SC-55E）とは、閉じた状態の厚さが約12.1mmから約8.9mmに、重量が約239gから約215gに変わっています。本ページは、NTTドコモの公式ページを2026年12月17日に開いて確認したもので、買取店の金額は掲載しておりません。"}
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
          <h2 className="section-title mb-6">Galaxy Z Fold7の買取についてよくある質問</h2>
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
