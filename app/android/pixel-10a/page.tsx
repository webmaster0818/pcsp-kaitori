import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "Pixel 10aの買取｜色で決まる容量（128GB・256GB）と、Pixel 9aとの見分け方【2026年12月23日確認】";
const DESC =
  "Pixel 10aの買取について、ドコモ版の色ごとの容量（Berryは128GB、Isai Blueは256GBのみ）、Pixel 9aとの仕様の違い、7年間のアップデート、ドコモの修理受付の範囲を公式ページで整理しました（2026年12月23日確認）。";
const PATH = "/android/pixel-10a/";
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
    "label": "NTTドコモ「Google Pixel 10a」製品情報",
    "url": "https://www.docomo.ne.jp/product/pixel10a/"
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
    "label": "NTTドコモ「Google Pixel 10a サポート情報」",
    "url": "https://www.docomo.ne.jp/support/product/pixel10a/"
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
    "h": "ドコモ版Pixel 10aは、色によって選べる容量が異なります",
    "table": {
      "head": [
        "色",
        "128GB",
        "256GB"
      ],
      "rows": [
        [
          "Lavender",
          "あり",
          "あり"
        ],
        [
          "Fog",
          "あり",
          "あり"
        ],
        [
          "Obsidian",
          "あり",
          "あり"
        ],
        [
          "Berry",
          "あり",
          "なし"
        ],
        [
          "Isai Blue",
          "なし",
          "あり"
        ]
      ]
    },
    "after": [
      "Isai Blueは日本限定モデルで、ドコモでは2026年5月20日に発売されました。Lavender・Fog・Obsidianの3色は、色だけでは容量を判断できないため、設定画面のストレージの表示で確かめます。この表はドコモの取り扱いで、ほかの販売経路の組み合わせは含みません。"
    ],
    "src": [
      "dprod"
    ]
  },
  {
    "h": "Pixel 9aとの違いは、画面の明るさとカバーガラスに表れます",
    "table": {
      "head": [
        "項目（Googleの仕様）",
        "Pixel 10a",
        "Pixel 9a"
      ],
      "rows": [
        [
          "高さ×幅×厚さ",
          "153.9×73.0×9.0mm",
          "154.7×73.3×8.9mm"
        ],
        [
          "重量",
          "183g",
          "185.9g"
        ],
        [
          "ディスプレイ",
          "6.3インチ（1,080×2,424）",
          "6.3インチ（1,080×2,424）"
        ],
        [
          "ピーク輝度",
          "3,000ニト",
          "2,700ニト"
        ],
        [
          "カバーガラス",
          "Gorilla Glass 7i",
          "Gorilla Glass 3"
        ],
        [
          "プロセッサ",
          "Google Tensor G4",
          "Google Tensor G4"
        ],
        [
          "メモリ",
          "8GB",
          "8GB"
        ],
        [
          "ストレージ",
          "128GB／256GB",
          "128GB／256GB"
        ]
      ]
    },
    "after": [
      "プロセッサ・メモリ・容量は共通です。仕様表の数字だけでは取り違えやすいため、申込書には設定画面に表示される機種名を書き写します。"
    ],
    "src": [
      "gspec"
    ]
  },
  {
    "h": "アップデートは7年間、ドコモの店頭修理はバッテリー交換を伴わないものが対象です",
    "table": {
      "head": [
        "項目",
        "公式の記載"
      ],
      "rows": [
        [
          "OS・セキュリティのアップデート",
          "米国のGoogle Storeでの販売開始日から7年間"
        ],
        [
          "ドコモでの発売日",
          "2026年4月14日（Isai Blueは5月20日）"
        ],
        [
          "ドコモの修理受付",
          "可能（終了予定日の記載はありません）"
        ],
        [
          "Androidリペアコーナー（即時修理）",
          "バッテリー交換を伴わない修理のみ受付"
        ],
        [
          "防水・防塵",
          "IPX8・IP6X（ドコモの表記）"
        ]
      ]
    },
    "after": [
      "リペアコーナーのページでは、バッテリー交換を伴わない場合でも、修理箇所によっては預かり修理になることがあると案内されています。"
    ],
    "src": [
      "gupd",
      "dprod",
      "dsup",
      "rep"
    ]
  },
  {
    "h": "Pixel 10aを査定に出す前の確認",
    "numbered": true,
    "cards": [
      {
        "t": "色と容量の組み合わせを控える",
        "d": "ドコモ版のBerryなら128GB、Isai Blueなら256GBです。そのほかの色は、ストレージの表示で確かめます。",
        "href": "/android/youryou-kakunin/"
      },
      {
        "t": "Isai Blueは限定のケースなどの有無を確かめる",
        "d": "ドコモの製品ページでは、Isai Blueの購入者限定で、限定のバンパーケースやステッカーなどを利用できると案内されています。付属品としての扱いは、買取店の条件をご確認ください。"
      },
      {
        "t": "FeliCaの残高と定期券を移す",
        "d": "Pixel 10aのドコモ版はおサイフケータイ（FeliCa）に対応しています。サービスごとに機種変更の手続きを済ませます。",
        "href": "/guide/osaifu-keitai/"
      },
      {
        "t": "付属のケーブルをそろえる",
        "d": "ドコモ版の同梱品は、SIM取り出しツールとUSB-C - USB-Cケーブルです。充電器は含まれていません。"
      }
    ],
    "src": [
      "dprod"
    ]
  }
];

const faqs = [
  {
    "q": "Pixel 10aの買取価格は載っていますか？",
    "a": "買取店の金額は掲載しておりません。各社の公式の価格表で、Pixel 10aの容量が一致する行をご確認ください。"
  },
  {
    "q": "Pixel 10aに512GBのモデルはありますか？",
    "a": "Googleの仕様に記載されているストレージは、128GBと256GBの2種類です（2026年12月23日確認）。"
  },
  {
    "q": "Isai BlueのPixel 10aは何GBですか？",
    "a": "ドコモの製品ページでは、Isai BlueはROM 256GBのみの提供とされています。"
  },
  {
    "q": "Pixel 10とPixel 10aは同じ機種ですか？",
    "a": "別の機種です。Pixel 10シリーズの見分け方は「Pixel 10の買取」のページで整理しています。"
  }
];

const related = [
  { href: "/android/pixel-11/", label: "Pixel 11の買取", desc: "寸法が同じPixel 10との見分け方とモデル番号GUJ0N" },
  {
    "href": "/android/pixel-10/",
    "label": "Pixel 10の買取",
    "desc": "購入した会社で分かれる価格の行と10a・10 Proとの違い"
  },
  {
    "href": "/android/pixel-9a/",
    "label": "Pixel 9aの買取",
    "desc": "容量・色とドコモの修理受付の終了予定"
  },
  {
    "href": "/android/pixel-10-pro/",
    "label": "Pixel 10 Proの買取",
    "desc": "容量で2段に分かれる価格の行"
  },
  {
    "href": "/android/pixel/",
    "label": "Google Pixelの買取価格の調べ方",
    "desc": "世代別の件数とアップデート期間の区分"
  },
  {
    "href": "/guide/docomo-sumaho/",
    "label": "ドコモのスマホの買取",
    "desc": "SIMロック・ネットワーク利用制限の確認"
  },
  {
    "href": "/guide/google-account-android/",
    "label": "Googleアカウントの削除",
    "desc": "Android端末を手放す前の手順"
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
    "name": "Pixel 10aの買取",
    "path": "/android/pixel-10a/"
  }
]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">PIXEL 10A</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          Pixel 10aの買取｜色ごとの容量の確認と、Pixel 9aとの違い
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          {"Pixel 10aの容量は128GBと256GBの2種類です。ドコモ版は、Berryが128GBだけ、Isai Blueが256GBだけの取り扱いで、色から容量を判断できる組み合わせがあります。ドコモでは2026年4月14日に発売され、修理受付は可能と案内されています。本ページは、GoogleとNTTドコモの公式ページを2026年12月23日に確認した内容です。買取店の金額は掲載していません。"}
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
          <h2 className="section-title mb-6">Pixel 10aの買取についてよくある質問</h2>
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
