import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "HTCスマホの買取｜ゲオの価格一覧14件の機種別内訳と、Desire 22 proの仕様【2026年12月8日確認】";
const DESC =
  "HTCのスマホの買取について、ゲオの「HTC」の検索結果14件をDesire 22 pro・HTC 10・Desire 626の機種別と販路別に集計しました。にこスマ買取の掲載機種と、HTC公式のDesire 22 proの仕様も掲載しています（2026年12月8日確認）。";
const PATH = "/android/htc/";
const CHECKED = "2026年12月8日";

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
  datePublished: "2026-12-08",
  dateModified: "2026-12-08",
  mainEntityOfPage: `${SITE_URL}${PATH}`,
  author: { "@type": "Organization", name: OPERATOR.name },
  publisher: { "@type": "Organization", name: SITE_NAME },
};

const SRC: Record<string, { label: string; url: string }> = {
  "geo": {
    "label": "ゲオ「HTC」の買取価格の検索結果",
    "url": "https://buymobile.geo-online.co.jp/mitsumori/?search1=HTC"
  },
  "nico": {
    "label": "にこスマ買取「HTCの買取価格」",
    "url": "https://www.nicosuma.com/sell/smartphone/htc"
  },
  "htc": {
    "label": "HTC 日本「HTC Desire 22 pro」",
    "url": "https://www.htc.com/jp/smartphones/htc-desire-22-pro/"
  }
};

type Table = { head: string[]; rows: string[][] };
type Card = { t: string; d: string; href?: string };
type Sec = { h: string; paras?: string[]; table?: Table; cards?: Card[]; numbered?: boolean; after?: string[]; src: string[] };

const sections: Sec[] = [
  {
    "h": "ゲオの「HTC」の14件は、3機種でした",
    "paras": [
      "ゲオで「HTC」を検索した結果は14件で、すべてスマートフォンでした。当サイトで機種と販路ごとに集計すると、次のとおりです。"
    ],
    "table": {
      "head": [
        "機種（容量）",
        "販路（ゲオの表記）",
        "件数",
        "金額の比較"
      ],
      "rows": [
        [
          "HTC Desire 22 pro（128GB）",
          "SoftBank",
          "3件",
          "SIMフリー版より低い"
        ],
        [
          "HTC Desire 22 pro（128GB）",
          "その他（SIMフリー）",
          "3件",
          "14件で最も高い"
        ],
        [
          "HTC 10 HTV32（32GB）",
          "au",
          "3件",
          "Desire 626と同じ"
        ],
        [
          "HTC Desire 626（16GB）",
          "楽天モバイル",
          "3件",
          "HTC 10と同じ"
        ],
        [
          "HTC Desire 626（16GB）",
          "その他（SIMフリー）",
          "2件",
          "HTC 10と同じ"
        ]
      ]
    },
    "after": [
      "HTC 10とDesire 626の8件は、販路や色にかかわらずすべて同じ金額で、Desire 22 proの行の15分の1以下でした。Desire 22 proの色はサルサレッド・チェリーブロッサム・ダークオークの3色で、色による金額の差はありません。中古の下限は、どの行も上限の80%です。"
    ],
    "src": [
      "geo"
    ]
  },
  {
    "h": "HTCスマホの価格を掲載している買取の窓口",
    "cards": [
      {
        "t": "ゲオ",
        "d": "Desire 22 pro・HTC 10・Desire 626の3機種で14件です。未使用と中古で金額が分かれ、中古は上限と下限の幅で表示されています。",
        "href": "/kaitori/geo-kaitori/"
      },
      {
        "t": "にこスマ買取",
        "d": "HTCのモデル一覧には、HTC U12+（128GB）の1機種が表示されていました。ゲオの14件にある3機種は、にこスマ買取の一覧には表示されていませんでした。付属品の有無で金額は変わらないと記載されています。",
        "href": "/kaitori/nicosuma-kaitori/"
      }
    ],
    "src": [
      "geo",
      "nico"
    ]
  },
  {
    "h": "HTC公式サイトに掲載されているDesire 22 proの仕様",
    "paras": [
      "ゲオの14件で最も金額が高いDesire 22 proについて、HTC 日本の製品ページの仕様を整理します。おサイフケータイ（FeliCa）とmicroSDに対応しているため、売る前に確かめる項目が増えます。"
    ],
    "table": {
      "head": [
        "項目",
        "HTC Desire 22 pro"
      ],
      "rows": [
        [
          "ディスプレイ",
          "6.6インチ（FHD+・120Hz）"
        ],
        [
          "CPU",
          "Qualcomm Snapdragon 695 5G"
        ],
        [
          "メモリ",
          "RAM 8GB／ROM 128GB（microSD対応）"
        ],
        [
          "重量",
          "205.5g"
        ],
        [
          "バッテリー",
          "4,520mAh"
        ],
        [
          "防塵・防水",
          "IP67"
        ],
        [
          "SIM",
          "nanoSIM（デュアルスタンバイ）"
        ],
        [
          "その他",
          "NFC・FeliCa（おサイフケータイ）"
        ]
      ]
    },
    "src": [
      "htc"
    ]
  },
  {
    "h": "HTCスマホを売る前の手順",
    "numbered": true,
    "cards": [
      {
        "t": "機種と販路を確かめる",
        "d": "ゲオでは、Desire 22 proはソフトバンク版とSIMフリー版で行が分かれ、金額も異なります。購入先と機種名を確かめてから行を選びます。"
      },
      {
        "t": "おサイフケータイの残高を移す",
        "d": "Desire 22 proはおサイフケータイに対応しています。電子マネーの残高やカードは、初期化の前に各サービスの手順で移します。",
        "href": "/guide/osaifu-keitai/"
      },
      {
        "t": "microSDカードとSIMカードを抜く",
        "d": "Desire 22 proはmicroSDに対応しています。端末を送る前に、microSDカードとSIMカードを抜いておきます。"
      },
      {
        "t": "Googleアカウントを削除して初期化する",
        "d": "初期化の前にGoogleアカウントを端末から削除しておくと、受け取った側で端末の保護が働くことを避けられます。",
        "href": "/guide/google-account-android/"
      },
      {
        "t": "画面と本体の状態を確かめる",
        "d": "にこスマ買取では、本体の割れがBグレード、電源が入らないなどの機能不良がCグレードです。",
        "href": "/situation/kowareta/"
      }
    ],
    "src": [
      "geo",
      "htc",
      "nico"
    ]
  }
];

const faqs = [
  {
    "q": "当サイトにHTCスマホの買取価格は掲載されていますか？",
    "a": "買取店の金額は掲載しておりません。状態や在庫で日々変わるためです。本ページでは、各社の価格ページにどの機種・販路の行があるかと、金額の分かれ方を整理しています。"
  },
  {
    "q": "ゲオで価格が掲載されているHTCの機種はどれですか？",
    "a": "2026年12月8日に確認したゲオの検索結果では、HTC Desire 22 pro・HTC 10 HTV32・HTC Desire 626の3機種、14件でした。"
  },
  {
    "q": "HTC U12+はどこで価格を確認できますか？",
    "a": "2026年12月8日に確認した時点では、にこスマ買取のHTCのモデル一覧にHTC U12+が表示されていました。ゲオの「HTC」の検索結果には、U12+の行はありませんでした。"
  },
  {
    "q": "Desire 22 proはソフトバンク版とSIMフリー版で金額が違いますか？",
    "a": "ゲオの検索結果では、SIMフリー版の行がソフトバンク版の行より高い金額でした（2026年12月8日確認）。"
  }
];

const related = [
  {
    "href": "/android/",
    "label": "Androidスマホの買取",
    "desc": "メーカー・機種別のページの一覧"
  },
  {
    "href": "/android/huawei/",
    "label": "HUAWEIスマホの買取",
    "desc": "価格一覧198件のシリーズ別内訳と売る前の初期化"
  },
  {
    "href": "/android/zenfone/",
    "label": "ZenFone（ゼンフォン）の買取",
    "desc": "価格一覧297件の世代別内訳と型番で行を選ぶ方法"
  },
  {
    "href": "/guide/osaifu-keitai/",
    "label": "おサイフケータイ・電子マネーの移し替え",
    "desc": "初期化前に済ませる順番"
  },
  {
    "href": "/kaitori/nicosuma-kaitori/",
    "label": "にこスマ買取",
    "desc": "グレード別の査定と申し込みの条件"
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
          { name: "ホーム", path: "/" },
          { name: "Androidスマホの買取", path: "/android/" },
          { name: "HTCスマホの買取", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">HTC</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          HTCスマホの買取｜価格一覧の機種別内訳と、Desire 22 proの仕様
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          {"HTCのスマホは、機種によって販路が異なり、同じ機種でもSIMフリー版とキャリア版で行が分かれます。本ページでは、ゲオ・にこスマ買取の買取価格のページと、HTC公式サイトの製品ページを2026年12月8日に開いて確認した内容と、ゲオの検索結果を当サイトで集計した結果を整理しています。HTCスマホの買取店の金額は日々変わるため、当サイトでは掲載しておりません。"}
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
          <h2 className="section-title mb-6">HTCスマホの買取についてよくある質問</h2>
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
