import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "AQUOS R7の買取｜ドコモ版SH-52Cの修理受付は2027年3月末まで、R6・R8との違い【2026年12月23日確認】";
const DESC =
  "AQUOS R7の買取について、ドコモ版SH-52Cの修理受付の終了予定、即時修理を受け付ける3店舗、R6・R8との仕様の違い、型番の似たGalaxy S22 Ultra（SC-52C）との区別をNTTドコモの公式ページで整理しました（2026年12月23日確認）。";
const PATH = "/android/aquos-r7/";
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
    "label": "NTTドコモ「AQUOS R7 SH-52C サポート情報」",
    "url": "https://www.docomo.ne.jp/support/product/sh52c/index.html"
  },
  "dspec": {
    "label": "NTTドコモ「AQUOS R7 SH-52C サービス・機能とスペック」",
    "url": "https://www.docomo.ne.jp/support/product/sh52c/spec.html"
  },
  "dupd": {
    "label": "NTTドコモ「AQUOS R7 SH-52Cのソフトウェアアップデート情報」",
    "url": "https://www.docomo.ne.jp/support/product_update/sh52c/"
  },
  "r6sup": {
    "label": "NTTドコモ「AQUOS R6 SH-51B サポート情報」",
    "url": "https://www.docomo.ne.jp/support/product/sh51b/index.html"
  },
  "r6spec": {
    "label": "NTTドコモ「AQUOS R6 SH-51B サービス・機能とスペック」",
    "url": "https://www.docomo.ne.jp/support/product/sh51b/spec.html"
  },
  "r8sup": {
    "label": "NTTドコモ「AQUOS R8 SH-52D サポート情報」",
    "url": "https://www.docomo.ne.jp/support/product/sh52d/index.html"
  },
  "r8spec": {
    "label": "NTTドコモ「AQUOS R8 SH-52D サービス・機能とスペック」",
    "url": "https://www.docomo.ne.jp/support/product/sh52d/spec.html"
  },
  "r8psup": {
    "label": "NTTドコモ「AQUOS R8 pro SH-51D サポート情報」",
    "url": "https://www.docomo.ne.jp/support/product/sh51d/index.html"
  },
  "s22u": {
    "label": "NTTドコモ「Galaxy S22 Ultra SC-52C サポート情報」",
    "url": "https://www.docomo.ne.jp/support/product/sc52c/index.html"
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
    "h": "R7の修理受付は、R6より5か月早く終わる予定です",
    "table": {
      "head": [
        "機種（ドコモ版）",
        "発売日",
        "修理受付の終了予定"
      ],
      "rows": [
        [
          "AQUOS R6（SH-51B）",
          "2021年6月25日",
          "2027年8月末"
        ],
        [
          "AQUOS R7（SH-52C）",
          "2022年7月15日",
          "2027年3月末"
        ],
        [
          "AQUOS R8 pro（SH-51D）",
          "2023年7月20日",
          "2029年5月末"
        ],
        [
          "AQUOS R8（SH-52D）",
          "2023年8月10日",
          "2029年4月末"
        ]
      ]
    },
    "after": [
      "発売が新しい機種ほど長く修理できるとは限らず、R7はこの4機種のなかで最も早く受付が終わります。4機種とも生産は終了しています。期間の差は、ドコモの案内する終了予定の月から当サイトで計算しました。"
    ],
    "src": [
      "dsup",
      "r6sup",
      "r8sup",
      "r8psup"
    ]
  },
  {
    "h": "即時修理を受け付けるのは、ドコモショップ3店舗だけです",
    "paras": [
      "ドコモのAndroidリペアコーナーでは、SH-52Cの受付を、ドコモショップ田町店・吉祥寺店・ルミネ池袋店の3店舗に限っています。R8（SH-52D）には、店舗を限定する記載がありません。"
    ],
    "table": {
      "head": [
        "修理の方法",
        "SH-52Cについての記載"
      ],
      "rows": [
        [
          "Androidリペアコーナー",
          "田町店・吉祥寺店・ルミネ池袋店のみ"
        ],
        [
          "対応する故障の内容",
          "ディスプレイ・ケース・カメラの破損、バッテリー交換など"
        ],
        [
          "お預かり修理になる例",
          "電源が入らない、再起動する、圏外になる、フリーズする"
        ]
      ]
    },
    "after": [
      "故障の症状によっては店頭で直せず、預かり修理の案内になります。3店舗から離れた地域にお住まいの場合は、預かりの期間も見込んで売る時期を決めます。"
    ],
    "src": [
      "rep"
    ]
  },
  {
    "h": "R6・R7・R8の仕様の違い",
    "table": {
      "head": [
        "項目（ドコモ版）",
        "R6（SH-51B）",
        "R7（SH-52C）",
        "R8（SH-52D）"
      ],
      "rows": [
        [
          "ROM",
          "128GB",
          "256GB",
          "256GB"
        ],
        [
          "RAM",
          "12GB",
          "12GB",
          "8GB"
        ],
        [
          "ディスプレイ",
          "約6.6インチ",
          "約6.6インチ",
          "6.39インチ"
        ],
        [
          "高さ×幅×厚さ",
          "約162×74×9.5mm",
          "約161×77×9.3mm",
          "約159×74×8.7mm"
        ],
        [
          "重量",
          "約207g",
          "約208g",
          "約179g"
        ],
        [
          "標準カメラ",
          "約2020万画素",
          "約4720万画素",
          "約5030万画素"
        ],
        [
          "もう1つのカメラ",
          "ToF",
          "深度測位 約190万画素",
          "広角 約1300万画素"
        ],
        [
          "ワイヤレス充電（Qi）",
          "記載なし（「-」）",
          "対応",
          "記載なし（「-」）"
        ],
        [
          "SIM",
          "nanoSIM",
          "nanoSIM／eSIM",
          "nanoSIM／eSIM"
        ]
      ]
    },
    "after": [
      "3機種のうち、ワイヤレス充電に対応しているのはR7だけです。R6とは画面の大きさも重さもほぼ同じのため、容量か型番で区別します。"
    ],
    "src": [
      "dspec",
      "r6spec",
      "r8spec"
    ]
  },
  {
    "h": "OSの更新はAndroid 14までで、最新の配信は2026年3月です",
    "table": {
      "head": [
        "更新開始日",
        "SH-52Cの更新内容"
      ],
      "rows": [
        [
          "2023年3月27日",
          "Android 13に対応"
        ],
        [
          "2024年3月25日",
          "Android 14に対応"
        ],
        [
          "2025年9月25日",
          "品質改善・セキュリティパッチレベルが2025年8月に"
        ],
        [
          "2026年3月11日",
          "品質改善（最新）"
        ]
      ]
    },
    "after": [
      "ドコモの更新履歴に、Android 15以降への対応は記載されていません（2026年12月23日確認）。最新の更新の提供期間は「修理受付終了まで」とされているため、更新を済ませてから売る場合は2027年3月末が目安です。"
    ],
    "src": [
      "dupd"
    ]
  },
  {
    "h": "AQUOS R7を査定に出す前の確認",
    "numbered": true,
    "cards": [
      {
        "t": "SC-52Cと取り違えない",
        "d": "SC-52Cは、Galaxy S22 Ultraの型番です。R7はSH-52Cで、異なるのは2文字目だけです。端末の情報の画面で機種名も確かめます。",
        "href": "/android/galaxy-s22/"
      },
      {
        "t": "大きなカメラのガラスを点検する",
        "d": "1インチのセンサーを使う標準カメラを備えています。レンズの傷やひびは写真に影響するため、明るい場所で見てから、空や壁を写して確認します。"
      },
      {
        "t": "eSIMの契約を移す",
        "d": "物理のカードとは別に、eSIMにも回線を登録できます。初期化の前に、次の端末へ移したかを契約先の画面で確かめます。"
      },
      {
        "t": "microSDカードを抜く",
        "d": "最大1TBのmicroSDXCカードを使えます。本体の消去とは別に、カード側のデータも確認します。",
        "href": "/guide/data-shokyo/"
      }
    ],
    "src": [
      "dspec",
      "s22u"
    ]
  }
];

const faqs = [
  {
    "q": "AQUOS R7の修理はいつまで受け付けていますか？",
    "a": "ドコモ版SH-52Cは、2027年3月末で終了する予定です（2026年12月23日確認）。"
  },
  {
    "q": "AQUOS R7の容量は何GBですか？",
    "a": "ドコモの仕様表では、ROMが256GB、RAMが12GBです。"
  },
  {
    "q": "AQUOS R7はAndroid 15にできますか？",
    "a": "ドコモの更新履歴にあるOSの更新はAndroid 14までで、Android 15への対応は記載されていません。"
  },
  {
    "q": "R7とR8 proは、同じ店舗で修理できますか？",
    "a": "Androidリペアコーナーでは、R7（SH-52C）とR8 pro（SH-51D）の受付が、どちらも田町店・吉祥寺店・ルミネ池袋店に限られています。"
  }
];

const related = [
  {
    "href": "/android/aquos-r6/",
    "label": "AQUOS R6の買取",
    "desc": "3つの型番の価格の行と修理受付の終了日"
  },
  {
    "href": "/android/aquos-r8/",
    "label": "AQUOS R8・R8 proの買取",
    "desc": "型番5つの価格の行とAndroid 16対応"
  },
  {
    "href": "/android/aquos-r9/",
    "label": "AQUOS R9の買取",
    "desc": "型番と価格の行、R8・R10との価格差"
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
    "href": "/guide/sumaho-jumyou/",
    "label": "スマホ・タブレットの寿命",
    "desc": "平均使用年数と減価償却の年数"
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
    "name": "AQUOS R7の買取",
    "path": "/android/aquos-r7/"
  }
]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">AQUOS R7</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          AQUOS R7の買取｜2027年3月末に終わるSH-52Cの修理受付と、R6・R8との違い
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          {"ドコモ版のAQUOS R7（SH-52C）は、修理の受付が2027年3月末で終了する予定です。1つ前のR6（2027年8月末）よりも早く終わるため、画面やカメラに不具合がある端末は、修理してから売るか、そのまま売るかを早めに決めておく必要があります。容量は256GBで、カメラは約4720万画素です。NTTドコモの公式ページを2026年12月23日に確認してまとめました。買取店の金額は扱っていません。"}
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
          <h2 className="section-title mb-6">AQUOS R7の買取についてよくある質問</h2>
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
