import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "AQUOS R2の買取｜ドコモ版SH-03Kの3色と64GBの仕様、外寸がほぼ同じR3との見分け方【2026年12月23日確認】";
const DESC =
  "AQUOS R2の買取について、ドコモ版SH-03Kの色と容量、高さと幅が同じAQUOS R3（SH-04L）との見分け方、テレビの録画データの扱い、修理受付の終了をNTTドコモの公式ページで整理しました（2026年12月23日確認）。";
const PATH = "/android/aquos-r2/";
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
    "label": "NTTドコモ「AQUOS R2 SH-03K サポート情報」",
    "url": "https://www.docomo.ne.jp/support/product/sh03k/index.html"
  },
  "dspec": {
    "label": "NTTドコモ「AQUOS R2 SH-03K サービス・機能とスペック」",
    "url": "https://www.docomo.ne.jp/support/product/sh03k/spec.html"
  },
  "r3sup": {
    "label": "NTTドコモ「AQUOS R3 SH-04L サポート情報」",
    "url": "https://www.docomo.ne.jp/support/product/sh04l/index.html"
  },
  "r3spec": {
    "label": "NTTドコモ「AQUOS R3 SH-04L サービス・機能とスペック」",
    "url": "https://www.docomo.ne.jp/support/product/sh04l/spec.html"
  },
  "list": {
    "label": "NTTドコモ「製品別サポート情報（SHARP製品一覧）」",
    "url": "https://www.docomo.ne.jp/support/product/search_result.html?maker=sh&category=android_smartphone"
  }
};

type Table = { head: string[]; rows: string[][] };
type Card = { t: string; d: string; href?: string };
type Sec = { h: string; paras?: string[]; table?: Table; cards?: Card[]; numbered?: boolean; after?: string[]; src: string[] };

const sections: Sec[] = [
  {
    "h": "R3とは高さと幅が同じで、容量と画面の大きさが異なります",
    "table": {
      "head": [
        "項目（ドコモ版）",
        "AQUOS R2（SH-03K）",
        "AQUOS R3（SH-04L）"
      ],
      "rows": [
        [
          "色",
          "Platinum White／Premium Black／Coral Pink",
          "ラグジュアリーレッド／プラチナホワイト／プレミアムブラック"
        ],
        [
          "高さ×幅×厚さ",
          "約156×74×9mm",
          "約156×74×8.9mm"
        ],
        [
          "重量",
          "約181g",
          "約185g"
        ],
        [
          "ディスプレイ",
          "約6.0インチ",
          "約6.2インチ"
        ],
        [
          "RAM／ROM",
          "4GB／64GB",
          "6GB／128GB"
        ],
        [
          "バッテリー",
          "3130mAh",
          "3200mAh"
        ],
        [
          "ワイヤレス充電（Qi）",
          "非対応",
          "対応"
        ],
        [
          "発売日",
          "2018年6月8日",
          "2019年6月1日"
        ]
      ]
    },
    "after": [
      "白と黒は両方の機種にあるため、色だけでは判断できない場合があります。Coral PinkであればR2、ラグジュアリーレッドであればR3です。"
    ],
    "src": [
      "dspec",
      "r3spec"
    ]
  },
  {
    "h": "ドコモのAQUOS Rシリーズの型番",
    "table": {
      "head": [
        "型番",
        "機種名"
      ],
      "rows": [
        [
          "SH-03J",
          "AQUOS R"
        ],
        [
          "SH-03K",
          "AQUOS R2"
        ],
        [
          "SH-04L",
          "AQUOS R3"
        ],
        [
          "SH-51A",
          "AQUOS R5G"
        ],
        [
          "SH-51B",
          "AQUOS R6"
        ],
        [
          "SH-52C",
          "AQUOS R7"
        ]
      ]
    },
    "after": [
      "SH-03JとSH-03Kは、末尾の1文字だけが異なります。名前の似たAQUOS R2 compactは、ドコモの製品一覧には掲載されていません。"
    ],
    "src": [
      "list"
    ]
  },
  {
    "h": "修理受付とアップデートの配信は、R2・R3ともに終了しています",
    "paras": [
      "NTTドコモは、SH-03KとSH-04Lの両方について、故障修理受付（オンライン修理を含む）とソフトウェアアップデートの配信等を終了したと案内しています。"
    ],
    "table": {
      "head": [
        "項目",
        "AQUOS R2（SH-03K）"
      ],
      "rows": [
        [
          "OS",
          "Android 9（Android 10対応）"
        ],
        [
          "CPU",
          "SDM845"
        ],
        [
          "外部メモリ",
          "microSDXC（最大512GB）"
        ],
        [
          "アウトカメラ",
          "約2260万画素・約1630万画素"
        ],
        [
          "防水・防塵",
          "IPX5／IPX8・IP6X"
        ],
        [
          "電池パックの取り外し",
          "不可"
        ]
      ]
    },
    "after": [
      "発売から8年が過ぎた機種です。買取の対象から外れている場合や、価格表に行がない場合もあるため、申し込む前に取り扱いの有無を確認します。買取の対象にならないときは、携帯電話会社のショップなどでの回収も選択肢になります。"
    ],
    "src": [
      "dsup",
      "r3sup",
      "dspec"
    ]
  },
  {
    "h": "AQUOS R2を手放す前の手順",
    "numbered": true,
    "cards": [
      {
        "t": "テレビの録画を確認する",
        "d": "SH-03Kはワンセグとフルセグの録画に対応しています。保存先は、ワンセグが本体のみ、フルセグが本体と外部メモリです。残したい番組がないかを、初期化の前に見ておきます。"
      },
      {
        "t": "microSDカードとnanoSIMカードを取り出す",
        "d": "外部メモリに保存した写真や録画は、本体の初期化とは別に扱います。カードは送らずに手元に残します。"
      },
      {
        "t": "テレビアンテナケーブルを探す",
        "d": "視聴に必要なテレビアンテナケーブルSH01が同梱されていた機種です。残っていれば、付属品として本体と一緒にそろえます。"
      },
      {
        "t": "電子マネーの残高を移す",
        "d": "おサイフケータイに対応しています。使わなくなった端末にも残高や会員情報が残っていることがあるため、電源が入るうちに確かめます。",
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
    "q": "AQUOS R2の買取価格は載っていますか？",
    "a": "本ページには買取店の金額を掲載しておりません。取り扱いのある買取店の公式の価格表で、型番SH-03Kの行をご確認ください。"
  },
  {
    "q": "AQUOS R2の容量に128GBはありますか？",
    "a": "ドコモ版SH-03Kの仕様表に記載されているROMは64GBです。128GBはAQUOS R3（SH-04L）の容量です（2026年12月23日確認）。"
  },
  {
    "q": "AQUOS R2は5Gで使えますか？",
    "a": "ドコモの仕様表に記載されている通信方式はLTE・PREMIUM 4Gと3Gで、5Gの項目はありません。"
  },
  {
    "q": "買い取ってもらえなかったAQUOS R2はどう処分しますか？",
    "a": "携帯電話会社のショップでの回収や、市区町村の小型家電回収などの方法があります。「スマホの処分方法」のページで、出す前のデータ消去とあわせて説明しています。"
  }
];

const related = [
  { href: "/android/aquos-r3/", label: "AQUOS R3の買取", desc: "ドコモ版SH-04Lの仕様とR5Gとの違い" },
  {
    "href": "/android/aquos-r5g/",
    "label": "AQUOS R5Gの買取",
    "desc": "ドコモ版SH-51Aの付属品とR6との違い"
  },
  {
    "href": "/android/aquos-r6/",
    "label": "AQUOS R6の買取",
    "desc": "3つの型番の価格の行と修理受付の終了日"
  },
  {
    "href": "/android/aquos-sense2/",
    "label": "AQUOS sense2の買取",
    "desc": "ドコモ版SH-01Lの仕様と4色・Android 10対応"
  },
  {
    "href": "/android/aquos/",
    "label": "AQUOSの買取",
    "desc": "シリーズ別・販路別の内訳と型番の見分け方"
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
    "name": "AQUOS R2の買取",
    "path": "/android/aquos-r2/"
  }
]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">AQUOS R2</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          AQUOS R2の買取｜SH-03KとR3（SH-04L）の見分け方、録画データの確認
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          {"ドコモ版のAQUOS R2は型番がSH-03Kで、2018年6月8日に発売されました。色は3色、容量は64GBの1種類です。翌年のAQUOS R3（SH-04L）とは高さと幅が同じため、大きさではなく型番と色の名前で区別します。故障修理の受付とソフトウェアアップデートの配信などは終了しています。本ページは、NTTドコモの公式ページを2026年12月23日に確認した内容で、買取店の金額は掲載していません。"}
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
          <h2 className="section-title mb-6">AQUOS R2の買取についてよくある質問</h2>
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
