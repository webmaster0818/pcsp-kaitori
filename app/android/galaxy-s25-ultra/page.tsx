import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "Galaxy S25 Ultraの買取｜ドコモ版SC-52Fは容量3種類、修理受付は2029年12月末まで【2026年12月22日確認】";
const DESC =
  "Galaxy S25 Ultraの買取について、ドコモ版SC-52Fの容量3種類（256GB・512GB・1TB）、Android 17の配信、修理受付の終了予定、S24 Ultraとの違いをNTTドコモの公式ページで整理しました（2026年12月22日確認）。";
const PATH = "/android/galaxy-s25-ultra/";
const CHECKED = "2026年12月22日";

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
  datePublished: "2026-12-22",
  dateModified: "2026-12-22",
  mainEntityOfPage: `${SITE_URL}${PATH}`,
  author: { "@type": "Organization", name: OPERATOR.name },
  publisher: { "@type": "Organization", name: SITE_NAME },
};

const SRC: Record<string, { label: string; url: string }> = {
  "dsup": {
    "label": "NTTドコモ「Galaxy S25 Ultra SC-52F サポート情報」",
    "url": "https://www.docomo.ne.jp/support/product/sc52f/index.html"
  },
  "dspec": {
    "label": "NTTドコモ「Galaxy S25 Ultra SC-52F サービス・機能とスペック」",
    "url": "https://www.docomo.ne.jp/support/product/sc52f/spec.html"
  },
  "dupd": {
    "label": "NTTドコモ「Galaxy S25 Ultra SC-52Fのソフトウェアアップデート情報」",
    "url": "https://www.docomo.ne.jp/support/product_update/sc52f/"
  },
  "d17": {
    "label": "NTTドコモ「SC-52Fのソフトウェアアップデート情報（2026年10月14日）」",
    "url": "https://www.docomo.ne.jp/support/product_update/sc52f/20261014.html"
  },
  "espec": {
    "label": "NTTドコモ「Galaxy S24 Ultra SC-52E サービス・機能とスペック」",
    "url": "https://www.docomo.ne.jp/support/product/sc52e/spec.html"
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
    "h": "SC-52Fの容量は256GB・512GB・1TBで、RAMは12GBです",
    "table": {
      "head": [
        "項目",
        "Galaxy S25 Ultra SC-52F"
      ],
      "rows": [
        [
          "ROM",
          "256GB／512GB／1TB"
        ],
        [
          "RAM",
          "12GB"
        ],
        [
          "外部メモリ",
          "非対応（仕様表は「-」）"
        ],
        [
          "ディスプレイ",
          "約6.9インチ（有機EL・Quad HD+）"
        ],
        [
          "高さ×幅×厚さ",
          "約163×78×8.2mm"
        ],
        [
          "重量",
          "約218g"
        ],
        [
          "CPU",
          "Snapdragon 8 Elite for Galaxy"
        ],
        [
          "バッテリー",
          "5000mAh（着脱不可）"
        ],
        [
          "SIM",
          "nanoSIM／eSIM（eSIMを2つ使う設定にも対応）"
        ],
        [
          "防水・防塵",
          "IPX5／IPX8・IP6X"
        ]
      ]
    },
    "after": [
      "RAMはどの容量も12GBで、容量による違いはROMだけです。写真や動画は本体に保存されているため、初期化の前にパソコンやクラウドへ移しておきます。"
    ],
    "src": [
      "dspec"
    ]
  },
  {
    "h": "S24 Ultraより約15g軽く、超広角カメラの画素数が異なります",
    "table": {
      "head": [
        "項目（ドコモ版）",
        "S25 Ultra（SC-52F）",
        "S24 Ultra（SC-52E）"
      ],
      "rows": [
        [
          "ディスプレイ",
          "約6.9インチ",
          "約6.8インチ"
        ],
        [
          "高さ×幅×厚さ",
          "約163×78×8.2mm",
          "約162×79×8.6mm"
        ],
        [
          "重量",
          "約218g",
          "約233g"
        ],
        [
          "超広角カメラ",
          "約5000万画素",
          "約1200万画素"
        ],
        [
          "CPU",
          "Snapdragon 8 Elite for Galaxy",
          "Snapdragon 8 Gen 3 for Galaxy"
        ],
        [
          "ROM",
          "256GB／512GB／1TB",
          "256GB／512GB／1TB"
        ]
      ]
    },
    "after": [
      "2機種は容量の選択肢が同じです。容量だけを見て機種を選ぶと取り違えやすいため、端末情報の型番がSC-52Fかどうかを先に確かめます。"
    ],
    "src": [
      "dspec",
      "espec"
    ]
  },
  {
    "h": "Android 17は2026年10月14日から配信されています",
    "table": {
      "head": [
        "更新開始日",
        "内容"
      ],
      "rows": [
        [
          "2025年10月14日",
          "Android 16に対応"
        ],
        [
          "2026年10月14日",
          "Android 17に対応"
        ],
        [
          "2026年11月19日",
          "セキュリティパッチレベルが2026年10月に"
        ],
        [
          "2026年12月1日",
          "セキュリティパッチレベルが2026年11月に（最新）"
        ]
      ]
    },
    "after": [
      "12月1日の更新は、Android 17へのOSバージョンアップを済ませた端末が対象です。提供期間はいずれも修理受付の終了までで、自動更新には対応していません。"
    ],
    "src": [
      "dupd",
      "d17"
    ]
  },
  {
    "h": "修理受付は可能で、2029年12月末に終了する予定です",
    "paras": [
      "ドコモのサポート情報では、SC-52Fは修理受付可能（2029年12月末で終了予定）と表示されています。店頭で修理するAndroidリペアコーナーの対象機種にも掲載されており、国内販売のSIMフリーモデル（ドコモ以外のキャリア販売製品を除く）は指定の7店舗が窓口です。"
    ],
    "after": [
      "ドコモの補償サービスに加入している機種では、即時修理の修理代金の上限が月額料金の区分により4,400円または5,500円（税込）と案内されています。未加入の場合は見積りです。"
    ],
    "src": [
      "dsup",
      "rep"
    ]
  },
  {
    "h": "SC-52Fを手放す前の手順",
    "numbered": true,
    "cards": [
      {
        "t": "型番と容量を控える",
        "d": "設定の端末情報で型番を、ストレージの表示で容量を確かめます。",
        "href": "/android/youryou-kakunin/"
      },
      {
        "t": "本体のデータを移す",
        "d": "カードに逃がせない機種のため、大容量モデルほど移行に時間がかかります。",
        "href": "/guide/data-shokyo/"
      },
      {
        "t": "電子マネーを移す",
        "d": "おサイフケータイ対応のサービスは、初期化だけでは残高が移りません。サービスごとの手続きを先に済ませます。",
        "href": "/guide/osaifu-keitai/"
      },
      {
        "t": "Googleアカウントを削除する",
        "d": "削除してから初期化すると、受け取り側で以前のアカウントを求められるのを防げます。",
        "href": "/guide/google-account-android/"
      }
    ],
    "src": [
      "dspec"
    ]
  }
];

const faqs = [
  {
    "q": "Galaxy S25 Ultraの買取価格は載っていますか？",
    "a": "買取店の金額は掲載していません。各社の公式の価格表で、型番SC-52Fと容量が一致する行をご確認ください。"
  },
  {
    "q": "Galaxy S25 Ultraの容量は何種類ですか？",
    "a": "NTTドコモの仕様表では、256GB・512GB・1TBの3種類です（2026年12月22日確認）。"
  },
  {
    "q": "Galaxy S25 UltraにmicroSDカードは入りますか？",
    "a": "SC-52Fの仕様表では外部メモリの欄が「-」で、microSDカードには対応していません。"
  },
  {
    "q": "Galaxy S25とは型番が違いますか？",
    "a": "ドコモ版はGalaxy S25がSC-51F、Galaxy S25 UltraがSC-52Fです。"
  }
];

const related = [
  {
    "href": "/android/galaxy-s25/",
    "label": "Galaxy S25の買取",
    "desc": "4つの型番で3段階に分かれる価格の行"
  },
  {
    "href": "/android/galaxy-s24-ultra/",
    "label": "Galaxy S24 Ultraの買取",
    "desc": "ドコモ版SC-52EのOS更新の履歴と修理受付"
  },
  {
    "href": "/android/galaxy-s23-ultra/",
    "label": "Galaxy S23 Ultraの買取",
    "desc": "容量で分かれる価格の行"
  },
  {
    "href": "/android/galaxy/",
    "label": "Galaxyの買取価格の調べ方",
    "desc": "シリーズ別・販路別の件数とSamsung公式の買取り"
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
    "name": "Galaxy S25 Ultraの買取",
    "path": "/android/galaxy-s25-ultra/"
  }
]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">GALAXY S25 ULTRA</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          Galaxy S25 Ultraの買取｜SC-52Fの容量の確認と、S24 Ultraとの違い
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          {"Galaxy S25 Ultraのドコモ版は型番SC-52Fで、容量は256GB・512GB・1TBの3種類です。microSDカードには対応していないため、本体の容量がそのまま申し込みの区分になります。2025年2月14日に発売されて生産は終了しており、修理受付は2029年12月末で終了予定です。NTTドコモの公式ページを2026年12月22日に確認した内容で、買取店の金額は掲載していません。"}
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
          <h2 className="section-title mb-6">Galaxy S25 Ultraの買取についてよくある質問</h2>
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
