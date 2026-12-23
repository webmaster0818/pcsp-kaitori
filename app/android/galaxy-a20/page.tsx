import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "Galaxy A20の買取｜ドコモ版SC-02Mは32GB・顔認証のみ、A41との違いとSH-02Mとの混同【2026年12月23日確認】";
const DESC =
  "Galaxy A20の買取について、ドコモ版SC-02Mの容量と仕様、翌年のGalaxy A41（SC-41A）との違い、同じ日に発売されたAQUOS sense3（SH-02M）との型番の混同、修理受付の終了をNTTドコモの公式ページで整理しました（2026年12月23日確認）。";
const PATH = "/android/galaxy-a20/";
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
    "label": "NTTドコモ「Galaxy A20 SC-02M サポート情報」",
    "url": "https://www.docomo.ne.jp/support/product/sc02m/index.html"
  },
  "dspec": {
    "label": "NTTドコモ「Galaxy A20 SC-02M サービス・機能とスペック」",
    "url": "https://www.docomo.ne.jp/support/product/sc02m/spec.html"
  },
  "a41sup": {
    "label": "NTTドコモ「Galaxy A41 SC-41A サポート情報」",
    "url": "https://www.docomo.ne.jp/support/product/sc41a/index.html"
  },
  "a41spec": {
    "label": "NTTドコモ「Galaxy A41 SC-41A サービス・機能とスペック」",
    "url": "https://www.docomo.ne.jp/support/product/sc41a/spec.html"
  },
  "s3": {
    "label": "NTTドコモ「AQUOS sense3 SH-02M サポート情報」",
    "url": "https://www.docomo.ne.jp/support/product/sh02m/index.html"
  },
  "list": {
    "label": "NTTドコモ「製品別サポート情報（SAMSUNG製品一覧）」",
    "url": "https://www.docomo.ne.jp/support/product/search_result.html?maker=sc&category=android_smartphone"
  }
};

type Table = { head: string[]; rows: string[][] };
type Card = { t: string; d: string; href?: string };
type Sec = { h: string; paras?: string[]; table?: Table; cards?: Card[]; numbered?: boolean; after?: string[]; src: string[] };

const sections: Sec[] = [
  {
    "h": "SC-02Mの仕様は、32GB・約5.8インチ・カメラ1つです",
    "table": {
      "head": [
        "項目",
        "Galaxy A20 SC-02M"
      ],
      "rows": [
        [
          "RAM／ROM",
          "3GB／32GB"
        ],
        [
          "外部メモリ",
          "microSDXC（最大512GB）"
        ],
        [
          "ディスプレイ",
          "約5.8インチ（TFT・HD+）"
        ],
        [
          "アウトカメラ",
          "約800万画素（1つ）"
        ],
        [
          "インカメラ",
          "約500万画素"
        ],
        [
          "生体認証",
          "顔のみ"
        ],
        [
          "FeliCa",
          "対応"
        ],
        [
          "ワンセグ・フルセグ",
          "対応の記載なし（「-」）"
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
      "指紋認証には対応していません。画面ロックの解除に使っているPINやパターンを、手放す前に確かめておきます。"
    ],
    "src": [
      "dspec"
    ]
  },
  {
    "h": "SC-02MとSH-02Mは、同じ日に発売された別の機種です",
    "table": {
      "head": [
        "型番",
        "機種名",
        "発売日",
        "ドコモの修理受付"
      ],
      "rows": [
        [
          "SC-02M",
          "Galaxy A20",
          "2019年11月1日",
          "終了"
        ],
        [
          "SH-02M",
          "AQUOS sense3",
          "2019年11月1日",
          "終了"
        ]
      ]
    },
    "after": [
      "どちらも「02M」で終わり、発売日も同じです。購入時の書類や箱のラベルから型番を写すときは、最初の2文字がSCであることを確かめます。"
    ],
    "src": [
      "dsup",
      "s3"
    ]
  },
  {
    "h": "Galaxy A41とは、画面・カメラ・容量が異なります",
    "table": {
      "head": [
        "項目（ドコモ版）",
        "Galaxy A20（SC-02M）",
        "Galaxy A41（SC-41A）"
      ],
      "rows": [
        [
          "ROM",
          "32GB",
          "64GB"
        ],
        [
          "RAM",
          "3GB",
          "4GB"
        ],
        [
          "ディスプレイ",
          "約5.8インチ（TFT・HD+）",
          "約6.1インチ（有機EL・Full HD+）"
        ],
        [
          "アウトカメラ",
          "1つ（約800万画素）",
          "3つ（約4800万・約800万・約500万画素）"
        ],
        [
          "生体認証",
          "顔",
          "指紋"
        ],
        [
          "高さ×幅×厚さ",
          "約150×71×8.1mm",
          "約153×70×8.1mm"
        ],
        [
          "重量",
          "約151g",
          "約160g"
        ],
        [
          "バッテリー",
          "3000mAh",
          "3500mAh"
        ],
        [
          "発売日",
          "2019年11月1日",
          "2020年6月25日"
        ]
      ]
    },
    "after": [
      "背面のカメラが1つであればA20、3つ並んでいればA41です。カメラが1つのA21とは外観で区別しにくいため、「Galaxy A21の買取」のページにある容量と型番の違いを確認します。"
    ],
    "src": [
      "dspec",
      "a41spec"
    ]
  },
  {
    "h": "ドコモのGalaxy Aシリーズの型番と、A20の位置",
    "table": {
      "head": [
        "機種名",
        "型番"
      ],
      "rows": [
        [
          "Galaxy A20",
          "SC-02M"
        ],
        [
          "Galaxy A41",
          "SC-41A"
        ],
        [
          "Galaxy A21",
          "SC-42A"
        ],
        [
          "Galaxy A22 5G",
          "SC-56B"
        ],
        [
          "Galaxy A23 5G",
          "SC-56C"
        ],
        [
          "Galaxy A25 5G",
          "SC-53F"
        ]
      ]
    },
    "after": [
      "「A2」で始まる機種は5つあり、名前は1文字しか違いません。買取店の検索欄には、機種名より型番を入力するほうが確実です。表は当サイトが、ドコモの製品一覧から名前の近い機種を抜き出したものです。"
    ],
    "src": [
      "list"
    ]
  },
  {
    "h": "Galaxy A20を手放す前の手順",
    "numbered": true,
    "cards": [
      {
        "t": "本体とカードの空き容量を見る",
        "d": "32GBの機種では、写真の保存先をカードに変えていることがあります。どちらに何が入っているかを確認します。",
        "href": "/android/youryou-kakunin/"
      },
      {
        "t": "必要なデータを移し、カードを抜く",
        "d": "移し終えたmicroSDカードは送らずに手元で保管します。本体を初期化しても、カードのデータの扱いは別に確かめる必要があります。",
        "href": "/guide/data-shokyo/"
      },
      {
        "t": "電子マネーの登録を外す",
        "d": "FeliCaを使うサービスは、アプリごとに引き継ぎや退会の手続きが異なります。",
        "href": "/guide/osaifu-keitai/"
      },
      {
        "t": "買取の対象かどうかを調べる",
        "d": "発売から7年が過ぎています。価格表に載っていない場合は、回収に出す方法も検討します。",
        "href": "/guide/sumaho-shobun/"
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
    "q": "Galaxy A20に64GBのモデルはありますか？",
    "a": "ドコモ版SC-02Mの仕様表に記載されているROMは32GBです。64GBは、Galaxy A21（SC-42A）やA41（SC-41A）の容量です。"
  },
  {
    "q": "Galaxy A20はおサイフケータイを使えますか？",
    "a": "ドコモの仕様表では、SC-02MはFeliCaに対応しています。売る前に、登録したサービスの引き継ぎを済ませます。"
  },
  {
    "q": "Galaxy A20のAndroidはどこまで更新できますか？",
    "a": "仕様表には、2020年11月1日時点の情報として、Android 10対応と記載されています。ソフトウェアアップデートの配信等は終了しています。"
  },
  {
    "q": "電池が弱ったGalaxy A20を、ドコモで交換できますか？",
    "a": "電池は取り外せない構造で、故障修理の受付も終了しています（2026年12月23日確認）。状態を伝えたうえで、現状のまま査定を受けることになります。"
  }
];

const related = [
  {
    "href": "/android/galaxy-a21/",
    "label": "Galaxy A21の買取",
    "desc": "ドコモ版SC-42Aの仕様とA20との見分け方"
  },
  {
    "href": "/android/aquos-sense3/",
    "label": "AQUOS sense3の買取",
    "desc": "ドコモ版SH-02Mの仕様と修理受付の終了"
  },
  {
    "href": "/android/galaxy-a23/",
    "label": "Galaxy A23 5Gの買取",
    "desc": "4つの販路の価格の行と最後のアップデート"
  },
  {
    "href": "/android/galaxy/",
    "label": "Galaxyの買取価格の調べ方",
    "desc": "シリーズ別・販路別の件数とSamsung公式の買取り"
  },
  {
    "href": "/android/youryou-kakunin/",
    "label": "スマホの容量の確認方法",
    "desc": "Androidの設定画面とROM・RAMの違い"
  },
  {
    "href": "/guide/sumaho-shobun/",
    "label": "スマホの処分方法",
    "desc": "無料回収・小型家電回収とデータ消去"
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
    "name": "Galaxy A20の買取",
    "path": "/android/galaxy-a20/"
  }
]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">GALAXY A20</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          Galaxy A20の買取｜SC-02Mの32GBと保存先の確認、A41との違い
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          {"Galaxy A20のドコモ版（SC-02M）は、本体の容量が32GBのモデルだけです。写真やアプリのデータをmicroSDカードに分けて保存している場合があるため、売る前には本体とカードの両方を見ます。発売日は2019年11月1日で、ドコモの修理受付とソフトウェアアップデートの配信などは終了しています。買取店の金額は扱わず、NTTドコモの公式ページで2026年12月23日に確認した内容を掲載しています。"}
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
          <h2 className="section-title mb-6">Galaxy A20の買取についてよくある質問</h2>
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
