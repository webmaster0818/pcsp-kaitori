import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "Redmi Note 11の買取｜検索33件のうち本機は9件、Pro 5Gとの型番の違いと修理受付の終了【2026年12月15日確認】";
const DESC =
  "Redmi Note 11の買取について、ゲオの検索結果33件の内訳（Note 11・Note 11 Pro 5G・Note 10T）と型番2201117TL・2201116SRの違い、Xiaomi公式の仕様、修理受付の終了日、売る前の手順を整理しました（2026年12月15日確認）。";
const PATH = "/android/redmi-note-11/";
const CHECKED = "2026年12月15日";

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
  datePublished: "2026-12-15",
  dateModified: "2026-12-15",
  mainEntityOfPage: `${SITE_URL}${PATH}`,
  author: { "@type": "Organization", name: OPERATOR.name },
  publisher: { "@type": "Organization", name: SITE_NAME },
};

const SRC: Record<string, { label: string; url: string }> = {
  "geo": {
    "label": "ゲオ「Redmi Note 11」の買取価格の検索結果（全33件）",
    "url": "https://buymobile.geo-online.co.jp/mitsumori/?search1=Redmi+Note+11"
  },
  "m1": {
    "label": "Xiaomi「Redmi Note 11 仕様」",
    "url": "https://www.mi.com/jp/product/redmi-note-11/specs/"
  },
  "m2": {
    "label": "Xiaomi「Redmi Note 11 Pro 5G 仕様」",
    "url": "https://www.mi.com/jp/product/redmi-note-11-pro-5g/specs/"
  },
  "m3": {
    "label": "Xiaomi「修理受付終了製品のご案内」",
    "url": "https://www.mi.com/jp/support/guidance/eos-product/"
  }
};

type Table = { head: string[]; rows: string[][] };
type Card = { t: string; d: string; href?: string };
type Sec = { h: string; paras?: string[]; table?: Table; cards?: Card[]; numbered?: boolean; after?: string[]; src: string[] };

const sections: Sec[] = [
  {
    "h": "ゲオの33件のうち、Redmi Note 11は9件でした",
    "table": {
      "head": [
        "機種（ゲオの表記）",
        "型番・容量",
        "件数",
        "販路",
        "金額の比較"
      ],
      "rows": [
        [
          "Redmi Note 11",
          "2201117TL・64GB",
          "9件",
          "SIMフリー・mineo版・イオンモバイル版（各3色）",
          "9件とも同じ金額"
        ],
        [
          "Redmi Note 11 Pro 5G",
          "2201116SR・128GB",
          "15件",
          "SIMフリー・mineo版・イオンモバイル版・ソフトバンク・楽天モバイル（各3色）",
          "15件とも同じ金額。Note 11より高い"
        ],
        [
          "Redmi Note 10T",
          "22021119KR・64GB",
          "9件",
          "SIMフリー・mineo版・イオンモバイル版（各3色）",
          "9件とも同じ金額。Note 11と同額"
        ]
      ]
    },
    "after": [
      "どの行も「未使用」の金額と「中古」の上限・下限の幅で表示され、中古の下限は上限の80%でした。Redmi Note 11は、SIMフリー版でも格安SIMの版でも、色が違っても金額は同じです。迷いやすいのは色や購入先ではなく、Pro 5Gとの取り違えです。"
    ],
    "src": [
      "geo"
    ]
  },
  {
    "h": "Redmi Note 11とRedmi Note 11 Pro 5Gの見分け方",
    "table": {
      "head": [
        "項目",
        "Redmi Note 11",
        "Redmi Note 11 Pro 5G"
      ],
      "rows": [
        [
          "型番（ゲオの表記）",
          "2201117TL",
          "2201116SR"
        ],
        [
          "メモリ／ストレージ",
          "4GB／64GB",
          "6GB／128GB"
        ],
        [
          "通信",
          "4Gまで（仕様に5Gの記載なし）",
          "5G（Sub6）対応"
        ],
        [
          "SIM",
          "デュアルnanoSIM＋microSDカード",
          "nanoSIM＋eSIM"
        ],
        [
          "おサイフケータイ",
          "仕様に記載なし",
          "FeliCa／おサイフケータイ対応"
        ],
        [
          "ディスプレイ",
          "6.43インチ・最大90Hz",
          "約6.67インチ・最大120Hz"
        ],
        [
          "重さ",
          "179g",
          "202g"
        ],
        [
          "急速充電",
          "33W",
          "67W"
        ]
      ]
    },
    "after": [
      "ストレージの容量が64GBならNote 11、128GBならNote 11 Pro 5Gです。日本向けの仕様は容量が1種類ずつのため、容量でも見分けられます。"
    ],
    "src": [
      "m1",
      "m2",
      "geo"
    ]
  },
  {
    "h": "Xiaomiの修理受付は2025年11月17日で終了しています",
    "paras": [
      "Xiaomiの「修理受付終了製品のご案内」には、Redmi Note 11の修理受付の終了日が2025年11月17日と記載されています。保守期間を過ぎた製品は、保守サービスの提供、交換部品の供給、修理対応が行えないとしています。"
    ],
    "table": {
      "head": [
        "機種",
        "修理受付の終了日"
      ],
      "rows": [
        [
          "Redmi Note 11",
          "2025年11月17日"
        ],
        [
          "Redmi Note 11 Pro 5G",
          "2026年3月9日"
        ],
        [
          "Redmi Note 10T",
          "2025年11月17日"
        ],
        [
          "Redmi Note 10 Pro",
          "2025年8月29日"
        ],
        [
          "Redmi 12C",
          "2025年11月17日"
        ]
      ]
    },
    "after": [
      "キャリアモデルはこの案内の対象外と記載されています。画面割れや電池の劣化をXiaomiの修理で直してから売る方法は取れないため、動くうちに現在の状態で見積もりを取ります。"
    ],
    "src": [
      "m3"
    ]
  },
  {
    "h": "Redmi Note 11を売る前の手順",
    "numbered": true,
    "cards": [
      {
        "t": "型番と容量を確かめる",
        "d": "「設定」の端末情報で型番を見ます。ゲオの行の型番（2201117TL）と一致するか照合します。"
      },
      {
        "t": "microSDカードとSIMカード2枚を抜く",
        "d": "Redmi Note 11の仕様は「デュアル nanoSIM + microSDカード対応」です。2枚目のSIMとmicroSDカードの抜き忘れに注意します。"
      },
      {
        "t": "Googleアカウントを削除して初期化する",
        "d": "アカウントを残したまま初期化すると、端末の保護がはたらき、受け取った側で使えなくなる場合があります。",
        "href": "/guide/google-account-android/"
      },
      {
        "t": "画面の割れや動作を確かめる",
        "d": "割れや動作不良がある場合は、故障品を受け付けている店の条件を先に見ます。",
        "href": "/situation/kowareta/"
      }
    ],
    "src": [
      "m1",
      "geo"
    ]
  }
];

const faqs = [
  {
    "q": "当サイトにRedmi Note 11の買取価格は掲載されていますか？",
    "a": "掲載しておりません。状態や在庫で日々変わるためです。金額はゲオなど各社の検索結果でご確認ください。"
  },
  {
    "q": "mineoやイオンモバイルで買ったRedmi Note 11は、金額が違いますか？",
    "a": "ゲオの一覧では、SIMフリー版・mineo版・イオンモバイル版の9件が同じ金額でした（2026年12月15日確認）。"
  },
  {
    "q": "Redmi Note 11はおサイフケータイに対応していますか？",
    "a": "Xiaomiの日本向けの仕様ページには、Redmi Note 11のおサイフケータイの記載はありません。Redmi Note 11 Pro 5Gは対応と記載されています。"
  },
  {
    "q": "Redmi Note 11はまだ修理できますか？",
    "a": "Xiaomiの案内では、修理受付は2025年11月17日で終了しています。"
  }
];

const related = [
  {
    "href": "/android/",
    "label": "Androidスマホの買取",
    "desc": "メーカーごとの準備と宅配買取の条件"
  },
  {
    "href": "/android/kaitori-kakaku/",
    "label": "スマホの買取価格の調べ方",
    "desc": "各社の価格表示と減額の条件"
  },
  {
    "href": "/android/youryou-kakunin/",
    "label": "Androidの容量の確認",
    "desc": "64GBと128GBの見分け方"
  },
  {
    "href": "/kaitori/geo-kaitori/",
    "label": "ゲオの買取",
    "desc": "スマホ・タブレットの宅配と店頭"
  },
  {
    "href": "/android/oppo-reno9-a/",
    "label": "OPPO Reno9 Aの買取",
    "desc": "型番A301OPとCPH2523の違い"
  },
  {
    "href": "/guide/google-account-android/",
    "label": "Googleアカウントの削除",
    "desc": "初期化する前の手順"
  },
  {
    "href": "/guide/data-shokyo/",
    "label": "売る前のデータ消去",
    "desc": "Androidの初期化の手順"
  },
  {
    "href": "/guide/sumaho-shobun/",
    "label": "スマホの処分方法",
    "desc": "値段がつかない場合の回収窓口"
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
          { name: "Redmi Note 11の買取", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">REDMI NOTE 11</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          Redmi Note 11の買取｜Pro 5Gと間違えない型番の見分け方と、修理受付の終了
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          {"Redmi Note 11は、ゲオの買取価格の一覧に掲載されている機種です。「Redmi Note 11」で検索すると33件が表示されますが、本機（型番2201117TL）は9件で、残りは上位機種のRedmi Note 11 Pro 5G（2201116SR）15件とRedmi Note 10T（22021119KR）9件でした。Pro 5Gは金額が異なるため、型番で行を選びます。本ページは、ゲオとXiaomiの公式ページを2026年12月15日に開いて確認し、検索結果を当サイトで集計したものです。"}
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
          <h2 className="section-title mb-6">Redmi Note 11の買取についてよくある質問</h2>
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
