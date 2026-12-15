import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "Galaxy A32 5Gの買取｜au版SCG08（64GB）の3件の価格の行と、カタログの仕様【2026年12月7日確認】";
const DESC =
  "Galaxy A32 5Gの買取について、ゲオの検索結果3件（au版SCG08・64GB・3色）が同じ金額だったこと、にこスマ買取との金額の差、auのカタログに記載のRAM 4GB・au Nano IC Card 04などの仕様を整理しました（2026年12月7日確認）。";
const PATH = "/android/galaxy-a32/";
const CHECKED = "2026年12月7日";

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
  datePublished: "2026-12-07",
  dateModified: "2026-12-07",
  mainEntityOfPage: `${SITE_URL}${PATH}`,
  author: { "@type": "Organization", name: OPERATOR.name },
  publisher: { "@type": "Organization", name: SITE_NAME },
};

const SRC: Record<string, { label: string; url: string }> = {
  "geo": {
    "label": "ゲオ「Galaxy A32」の買取価格の検索結果",
    "url": "https://buymobile.geo-online.co.jp/mitsumori/?search1=Galaxy+A32"
  },
  "nico": {
    "label": "にこスマ買取「Galaxy A32 5Gの買取価格一覧」",
    "url": "https://www.nicosuma.com/sell/smartphone/galaxy/galaxy-a32-5g"
  },
  "cat": {
    "label": "au「Galaxy A32 5G（SCG08）カタログ」（2021年2月現在）",
    "url": "https://www.au.com/content/dam/au-com/mobile/product/smartphone/scg08/pdf/scg08_catalog.pdf"
  },
  "man": {
    "label": "au「SCG08 オンラインマニュアル ソフトウェアを更新する」",
    "url": "https://www.au.com/online-manual/scg08/scg08_03/m_13_00_00.html"
  }
};

type Table = { head: string[]; rows: string[][] };
type Card = { t: string; d: string; href?: string };
type Sec = { h: string; paras?: string[]; table?: Table; cards?: Card[]; numbered?: boolean; after?: string[]; src: string[] };

const sections: Sec[] = [
  {
    "h": "ゲオの「Galaxy A32」は、au版SCG08の64GB・3件でした",
    "paras": [
      "ゲオで「Galaxy A32」を検索した結果は3件で、いずれもau版のGalaxy A32 5G SCG08（64GB）でした。オーサムブラック・オーサムブルー・オーサムホワイトの3色の行があり、未使用と中古の金額は3行とも同じです。中古の下限は上限の80%でした。"
    ],
    "table": {
      "head": [
        "ゲオの表記",
        "型番",
        "容量",
        "色"
      ],
      "rows": [
        [
          "au",
          "SCG08",
          "64GB",
          "オーサムブラック"
        ],
        [
          "au",
          "SCG08",
          "64GB",
          "オーサムブルー"
        ],
        [
          "au",
          "SCG08",
          "64GB",
          "オーサムホワイト"
        ]
      ]
    },
    "after": [
      "絞り込みのキャリアは「au/UQ mobile」だけで、他の販路の行はありませんでした。"
    ],
    "src": [
      "geo"
    ]
  },
  {
    "h": "にこスマ買取のAグレードは、ゲオの中古の下限の約5分の1でした",
    "cards": [
      {
        "t": "ゲオ",
        "d": "au版SCG08の3色・3件で、いずれも64GBです。未使用の金額と、中古の上限・下限が表示されています。",
        "href": "/kaitori/geo-kaitori/"
      },
      {
        "t": "にこスマ買取",
        "d": "64GBの1行で、Aグレード（良品）・Bグレード（本体割れ品）・Cグレード（機能不良品）の3段階の金額が表示されています。キャリアによる金額の変更はないと記載されています。",
        "href": "/kaitori/nicosuma-kaitori/"
      }
    ],
    "after": [
      "確認時点では、にこスマ買取のAグレードの金額は、ゲオの中古の下限の約5分の1でした。会社によって金額の差が大きいため、申し込みの前に複数のページで当日の金額をご確認ください。"
    ],
    "src": [
      "geo",
      "nico"
    ]
  },
  {
    "h": "auのカタログに記載されたSCG08の仕様",
    "paras": [
      "auのカタログ（2021年2月現在）では、SCG08のRAMは4GB、ROMは64GBで、microSDXCは最大1TBまで使えます。SIMはau Nano IC Card 04で、OSはカタログ作成時点でAndroid 11でした。",
      "オンラインマニュアルの「ソフトウェアを更新する」では、OSアップデートは大容量のデータ通信が発生するため、Wi-Fiに接続してから更新することを勧めています。"
    ],
    "table": {
      "head": [
        "項目",
        "auのカタログの記載（SCG08）"
      ],
      "rows": [
        [
          "カラー",
          "オーサム ブラック／オーサム ホワイト／オーサム ブルー"
        ],
        [
          "RAM／ROM",
          "4GB／64GB"
        ],
        [
          "外部メモリ",
          "microSDXC 最大1TB"
        ],
        [
          "SIM",
          "au Nano IC Card 04"
        ],
        [
          "OS",
          "Android 11（2021年2月現在）"
        ],
        [
          "CPU",
          "MediaTek Dimensity 720"
        ],
        [
          "ディスプレイ",
          "約6.5インチ HD+／TFT"
        ],
        [
          "防水・防塵",
          "IPX8・IP6X"
        ],
        [
          "重量",
          "約209g"
        ],
        [
          "バッテリー容量",
          "5,000mAh"
        ]
      ]
    },
    "src": [
      "cat",
      "man"
    ]
  },
  {
    "h": "Galaxy A32 5Gを売る前の手順",
    "numbered": true,
    "cards": [
      {
        "t": "型番がSCG08か確かめる",
        "d": "ゲオ・にこスマ買取とも、行は64GBの1種類です。設定の端末情報で、型番がSCG08であることを確かめます。"
      },
      {
        "t": "ネットワーク利用制限を確かめる",
        "d": "にこスマ買取のAグレード・Bグレードは、ネットワーク利用制限が「×」ではないことが条件です。auの確認サイトで状態を確かめておきます。",
        "href": "/guide/au-sumaho/"
      },
      {
        "t": "Googleアカウントを削除して初期化する",
        "d": "アカウントを端末に残したまま初期化すると、受け取った側で端末の保護が働きます。Googleアカウントを削除してから初期化します。",
        "href": "/guide/google-account-android/"
      },
      {
        "t": "au Nano IC Card 04とmicroSDカードを抜く",
        "d": "SIMトレーにはau ICカードとmicroSDカードが入ります。auのカタログは、防水・防塵の性能を保つためにSIMトレーを確実に取り付けるよう記載しています。"
      }
    ],
    "src": [
      "nico",
      "cat"
    ]
  }
];

const faqs = [
  {
    "q": "当サイトにGalaxy A32 5Gの買取価格は掲載されていますか？",
    "a": "買取店の金額は掲載しておりません。状態や在庫で日々変わるためです。本ページでは、各社の価格ページにどの型番・容量の行があるかと、金額の示し方を整理しています。"
  },
  {
    "q": "Galaxy A32 5Gにドコモ版はありますか？",
    "a": "ゲオの検索結果は、au版SCG08の3件だけでした。auのカタログでは、型番はSCG08と記載されています（2026年12月7日確認）。"
  },
  {
    "q": "Galaxy A32 5Gのメモリはどれくらいですか？",
    "a": "auのカタログでは、RAMは4GB、ROMは64GBで、microSDXCは最大1TBまで対応しています（2026年12月7日確認）。"
  },
  {
    "q": "買取店によって金額はどれくらい違いますか？",
    "a": "確認時点では、にこスマ買取のAグレードの金額がゲオの中古の下限の約5分の1でした。金額は日々変わるため、申し込みの前に各社のページでご確認ください（2026年12月7日確認）。"
  }
];

const related = [
  {
    "href": "/android/galaxy/",
    "label": "Galaxyの買取価格の調べ方",
    "desc": "価格一覧のシリーズ別・販路別の内訳"
  },
  {
    "href": "/android/galaxy-a23/",
    "label": "Galaxy A23 5Gの買取",
    "desc": "4つの販路の価格の行と最後のアップデート"
  },
  {
    "href": "/android/galaxy-a52/",
    "label": "Galaxy A52 5Gの買取",
    "desc": "ドコモ版SC-53Bの価格の行とAndroid 14への対応"
  },
  {
    "href": "/guide/au-sumaho/",
    "label": "auのスマホの買取",
    "desc": "SIMロック解除の設定変更とネットワーク利用制限"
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
          { name: "Galaxyの買取価格の調べ方", path: "/android/galaxy/" },
          { name: "Galaxy A32 5Gの買取", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">Galaxy A32 5G</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          Galaxy A32 5Gの買取｜au版SCG08の価格の行と、売る前に確かめる仕様
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          {"Galaxy A32 5Gは、auから型番SCG08で販売された64GBのスマートフォンです。本ページでは、ゲオ・にこスマ買取の買取価格のページと、auのカタログ・オンラインマニュアルを2026年12月7日に開いて確認した内容を整理しています。Galaxy A32 5Gの買取店の金額は日々変わるため、当サイトでは掲載しておりません。"}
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
          <h2 className="section-title mb-6">Galaxy A32 5Gの買取についてよくある質問</h2>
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
