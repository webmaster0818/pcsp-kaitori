import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "Galaxy S26の買取｜ドコモ版SC-51Gの色と容量の組み合わせ、S25との違い【2026年12月23日確認】";
const DESC =
  "Galaxy S26の買取について、ドコモ版SC-51Gの容量（256GB・512GB）と色の組み合わせ、S26+・S26 Ultraとの型番の違い、S25との仕様の比較、Android 17の配信をNTTドコモの公式ページで整理しました（2026年12月23日確認）。";
const PATH = "/android/galaxy-s26/";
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
    "label": "NTTドコモ「Samsung Galaxy S26 SC-51G」製品情報",
    "url": "https://www.docomo.ne.jp/product/sc51g/"
  },
  "dspec": {
    "label": "NTTドコモ「Samsung Galaxy S26 SC-51G スペック」",
    "url": "https://www.docomo.ne.jp/product/sc51g/spec.html"
  },
  "dsup": {
    "label": "NTTドコモ「Samsung Galaxy S26 SC-51G サポート情報」",
    "url": "https://www.docomo.ne.jp/support/product/sc51g/index.html"
  },
  "dupd": {
    "label": "NTTドコモ「Samsung Galaxy S26 SC-51Gのソフトウェアアップデート情報」",
    "url": "https://www.docomo.ne.jp/support/product_update/sc51g/"
  },
  "s25spec": {
    "label": "NTTドコモ「Galaxy S25 SC-51F スペック」",
    "url": "https://www.docomo.ne.jp/product/sc51f/spec.html"
  },
  "list": {
    "label": "NTTドコモ「製品別サポート情報（2026年発売機種一覧）」",
    "url": "https://www.docomo.ne.jp/support/product/search_result.html?series=2026"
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
    "h": "SC-51GはGalaxy S26、SC-52GはS26+、SC-53GはS26 Ultraです",
    "table": {
      "head": [
        "ドコモの型番",
        "機種名"
      ],
      "rows": [
        [
          "SC-51G",
          "Samsung Galaxy S26"
        ],
        [
          "SC-52G",
          "Samsung Galaxy S26+"
        ],
        [
          "SC-53G",
          "Samsung Galaxy S26 Ultra"
        ]
      ]
    },
    "after": [
      "前の世代のGalaxy S25はSC-51Fで、末尾のアルファベットだけが異なります。申し込みの際は、末尾のGまで含めて控えます。"
    ],
    "src": [
      "list",
      "s25spec"
    ]
  },
  {
    "h": "スカイブルーは256GBだけの取り扱いです",
    "paras": [
      "ドコモの製品ページには、色と容量について次の記載があります。"
    ],
    "table": {
      "head": [
        "色と容量",
        "ドコモでの取り扱い"
      ],
      "rows": [
        [
          "スカイブルー",
          "256GBのみ。オンラインショップ限定"
        ],
        [
          "コバルトバイオレットの512GB",
          "オンラインショップ限定"
        ],
        [
          "ホワイトの512GB",
          "オンラインショップ限定"
        ]
      ]
    },
    "after": [
      "スカイブルー以外は、外観から容量を判断できません。microSDカードにも対応していないため、買取価格の区分は本体の256GB・512GBで確かめます。"
    ],
    "src": [
      "dprod",
      "dspec"
    ]
  },
  {
    "h": "S25と比べて画面とバッテリーが大きくなり、重さは約5g増えています",
    "table": {
      "head": [
        "項目（ドコモ版）",
        "Galaxy S26（SC-51G）",
        "Galaxy S25（SC-51F）"
      ],
      "rows": [
        [
          "ディスプレイ",
          "約6.3インチ",
          "約6.2インチ"
        ],
        [
          "高さ×幅×厚さ",
          "約150×72×7.2mm",
          "約147×71×7.2mm"
        ],
        [
          "重量",
          "約167g",
          "約162g"
        ],
        [
          "バッテリー",
          "4300mAh",
          "4000mAh"
        ],
        [
          "CPU",
          "Snapdragon 8 Elite Gen 5 for Galaxy",
          "Snapdragon 8 Elite for Galaxy"
        ],
        [
          "RAM／ROM",
          "12GB／256GB・512GB",
          "12GB／256GB・512GB"
        ],
        [
          "アウトカメラ",
          "約1200万・約5000万・約1000万画素",
          "約1200万・約5000万・約1000万画素"
        ]
      ]
    },
    "after": [
      "RAM・ROMとカメラの画素数は2機種で同じです。仕様の一覧だけで機種を判断せず、端末情報の型番と照らし合わせます。"
    ],
    "src": [
      "dspec",
      "s25spec"
    ]
  },
  {
    "h": "Android 17への更新は2026年10月13日に始まりました",
    "table": {
      "head": [
        "更新開始日",
        "内容"
      ],
      "rows": [
        [
          "2026年3月26日",
          "「Quick Share」が「AirDrop」に対応"
        ],
        [
          "2026年10月13日",
          "Android 17に対応"
        ],
        [
          "2026年11月18日",
          "セキュリティパッチレベルが2026年10月に"
        ],
        [
          "2026年12月1日",
          "セキュリティパッチレベルが2026年11月に（最新）"
        ]
      ]
    },
    "after": [
      "最新の更新の提供期間は「修理受付終了まで」と記載されています。サポート情報の修理受付は「可能」で、終了予定日の記載はありません（2026年12月23日時点）。店頭で修理を受け付けるAndroidリペアコーナーの対象機種にも、SC-51Gが掲載されています。"
    ],
    "src": [
      "dupd",
      "dsup",
      "rep"
    ]
  },
  {
    "h": "Galaxy S26を手放す前に済ませること",
    "numbered": true,
    "cards": [
      {
        "t": "「端末情報」で型番を読む",
        "d": "「設定」の「端末情報」を開き、SC-51Gかどうかを確かめます。"
      },
      {
        "t": "2回線分のeSIMを確認する",
        "d": "SC-51Gは、nanoSIMとeSIMの組み合わせのほか、eSIMを2つ使う設定にも対応しています。カードを抜くだけでは回線が残る場合があるため、eSIMの移行も済ませます。"
      },
      {
        "t": "おサイフケータイのデータを移す",
        "d": "FeliCaに対応した機種です。電子マネーや定期券は、初期化の前に引き継ぎます。",
        "href": "/guide/osaifu-keitai/"
      },
      {
        "t": "アカウントを外して初期化する",
        "d": "GoogleアカウントとSamsungアカウントの両方からサインアウトします。",
        "href": "/guide/google-account-android/"
      }
    ],
    "src": [
      "dprod",
      "dspec"
    ]
  }
];

const faqs = [
  {
    "q": "Galaxy S26の買取価格は確認できますか？",
    "a": "本ページには買取店の金額を掲載しておりません。各社の公式の価格表で、型番SC-51Gと容量が一致する行をご確認ください。"
  },
  {
    "q": "ドコモ版のGalaxy S26はいつまで修理できますか？",
    "a": "サポート情報には修理受付可能と記載されており、終了予定日の記載はありません（2026年12月23日確認）。"
  },
  {
    "q": "Galaxy S26の同梱品は何ですか？",
    "a": "ドコモ版は、試供品としてSIM取り出しツールとUSBケーブル（CtoC）が同梱されています。充電器は別売りです。"
  },
  {
    "q": "Galaxy S26にmicroSDカードは使えますか？",
    "a": "仕様表の外部メモリの欄は「-」で、対応していません。"
  }
];

const related = [
  {
    "href": "/android/galaxy-s25/",
    "label": "Galaxy S25の買取",
    "desc": "4つの型番で3段階に分かれる価格の行"
  },
  {
    "href": "/android/galaxy-s25-ultra/",
    "label": "Galaxy S25 Ultraの買取",
    "desc": "ドコモ版SC-52Fの容量3種類と修理受付"
  },
  {
    "href": "/android/galaxy-s24/",
    "label": "Galaxy S24の買取",
    "desc": "SC-51E・SCG25・SM-S921Qで分かれる価格の行"
  },
  {
    "href": "/android/galaxy/",
    "label": "Galaxyの買取価格の調べ方",
    "desc": "シリーズ別・販路別の件数とSamsung公式の買取り"
  },
  {
    "href": "/android/youryou-kakunin/",
    "label": "Androidスマホの容量の確認",
    "desc": "設定画面での容量の見方"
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
    "name": "Galaxy S26の買取",
    "path": "/android/galaxy-s26/"
  }
]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">GALAXY S26</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          Galaxy S26の買取｜SC-51Gの容量の確認と、S26+・S26 Ultraとの見分け方
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          {"ドコモ版のGalaxy S26は型番がSC-51Gで、容量は256GBと512GBです。S26+はSC-52G、S26 UltraはSC-53Gのため、型番の数字を1つ読み違えると別の機種になります。発売日は2026年3月12日で、修理受付は可能と案内されています。本ページは、NTTドコモの公式ページを2026年12月23日に確認した内容で、買取店の金額は掲載していません。"}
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
          <h2 className="section-title mb-6">Galaxy S26の買取についてよくある質問</h2>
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
