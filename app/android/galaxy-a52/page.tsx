import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "Galaxy A52 5Gの買取｜ドコモ版SC-53Bの3件の価格の行と、Android 14への対応【2026年12月7日確認】";
const DESC =
  "Galaxy A52 5Gの買取について、ゲオの検索結果3件（ドコモ版SC-53B・128GB・3色）が同じ金額だったこと、にこスマ買取の掲載、NTTドコモのスペック表とAndroid 13・14へのアップデートを整理しました（2026年12月7日確認）。";
const PATH = "/android/galaxy-a52/";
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
    "label": "ゲオ「Galaxy A52」の買取価格の検索結果",
    "url": "https://buymobile.geo-online.co.jp/mitsumori/?search1=Galaxy+A52"
  },
  "nico": {
    "label": "にこスマ買取「Galaxy A52 5Gの買取価格一覧」",
    "url": "https://www.nicosuma.com/sell/smartphone/galaxy/galaxy-a52-5g"
  },
  "spec": {
    "label": "NTTドコモ「Galaxy A52 5G SC-53B サービス・機能とスペック」",
    "url": "https://www.docomo.ne.jp/support/product/sc53b/spec.html"
  },
  "upd": {
    "label": "NTTドコモ「Galaxy A52 5G SC-53Bのソフトウェアアップデート」",
    "url": "https://www.docomo.ne.jp/support/product_update/sc53b/"
  }
};

type Table = { head: string[]; rows: string[][] };
type Card = { t: string; d: string; href?: string };
type Sec = { h: string; paras?: string[]; table?: Table; cards?: Card[]; numbered?: boolean; after?: string[]; src: string[] };

const sections: Sec[] = [
  {
    "h": "ゲオの「Galaxy A52」は、ドコモ版SC-53Bの3色の3件でした",
    "paras": [
      "ゲオで「Galaxy A52」を検索した結果は3件で、いずれもドコモ版のGalaxy A52 5G SC-53B（128GB）でした。色の違いで行が分かれていますが、未使用と中古の金額は3行とも同じです。中古は上限と下限の幅で表示され、下限は上限の80%でした。"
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
          "docomo",
          "SC-53B",
          "128GB",
          "オーサムバイオレット"
        ],
        [
          "docomo",
          "SC-53B",
          "128GB",
          "オーサムブラック"
        ],
        [
          "docomo",
          "SC-53B",
          "128GB",
          "オーサムホワイト"
        ]
      ]
    },
    "after": [
      "絞り込みのキャリアはdocomoだけで、au版やSIMフリー版の行はありませんでした。"
    ],
    "src": [
      "geo"
    ]
  },
  {
    "h": "Galaxy A52 5Gの価格を掲載している買取の窓口",
    "cards": [
      {
        "t": "ゲオ",
        "d": "ドコモ版SC-53Bの3色・3件で、いずれも128GBです。未使用の金額と、中古の上限・下限が表示されています。",
        "href": "/kaitori/geo-kaitori/"
      },
      {
        "t": "にこスマ買取",
        "d": "128GBの1行で、Aグレード（良品）・Bグレード（本体割れ品）・Cグレード（機能不良品）の3段階の金額が表示されています。キャリアによる金額の変更はなく、付属品の有無でも金額は変わらないと記載されています。確認時点では、Aグレードの金額がゲオの未使用の金額を上回っていました。",
        "href": "/kaitori/nicosuma-kaitori/"
      }
    ],
    "after": [
      "2社の金額の示し方は異なるため、申し込みの前に両社のページで当日の金額をご確認ください。"
    ],
    "src": [
      "geo",
      "nico"
    ]
  },
  {
    "h": "SC-53Bの仕様と、Android 14までのOSバージョンアップ",
    "paras": [
      "NTTドコモのスペック表では、SC-53Bの発売日は2021年6月3日、製造メーカーはサムスン電子株式会社です。RAMは6GB、ROMは128GBで、SIMはnanoUIMに対応し、SIMロック解除にも対応しています。",
      "ソフトウェアアップデートのページには、2023年1月5日のAndroid 13への対応と、2024年3月4日のAndroid 14への対応が掲載されています。確認時点で最新のアップデートは2025年4月2日のセキュリティ更新（セキュリティパッチレベル2025年3月）で、提供期間は「修理受付終了まで」と記載されていました。このアップデートは、Android 14へのOSバージョンアップを実施した製品が対象です。"
    ],
    "table": {
      "head": [
        "項目",
        "ドコモの記載（SC-53B）"
      ],
      "rows": [
        [
          "発売日",
          "2021年6月3日"
        ],
        [
          "RAM／ROM",
          "6GB／128GB"
        ],
        [
          "外部メモリ",
          "microSD 2GB・microSDHC 32GB・microSDXC 1TBまで"
        ],
        [
          "SIM",
          "nanoUIM（SIMロック解除対応）"
        ],
        [
          "防水・防塵",
          "IPX5／IPX8・IP6X"
        ],
        [
          "重量",
          "約188g"
        ],
        [
          "バッテリー容量",
          "4500mAh"
        ],
        [
          "OSバージョンアップ",
          "2023年1月5日 Android 13、2024年3月4日 Android 14"
        ],
        [
          "最新のアップデート",
          "2025年4月2日（セキュリティパッチレベル2025年3月）"
        ]
      ]
    },
    "src": [
      "spec",
      "upd"
    ]
  },
  {
    "h": "Galaxy A52 5Gを売る前の手順",
    "numbered": true,
    "cards": [
      {
        "t": "型番がSC-53Bか確かめる",
        "d": "設定の端末情報で型番を確かめます。後継機のGalaxy A53 5GはSC-53Cで、型番の末尾が1文字だけ異なります。",
        "href": "/android/galaxy-a53/"
      },
      {
        "t": "Androidのバージョンを確かめる",
        "d": "最新のセキュリティ更新は、Android 14にした端末が対象です。売る前に、設定のシステムアップデートで最新の状態になっているかを確かめます。"
      },
      {
        "t": "Googleアカウントを削除して初期化する",
        "d": "アカウントを端末に残したまま初期化すると、受け取った側で端末の保護が働きます。削除してから初期化します。",
        "href": "/guide/google-account-android/"
      },
      {
        "t": "nanoSIMとmicroSDカードを抜く",
        "d": "SC-53BはnanoUIMとmicroSDカードに対応しています。端末を送る前に、どちらのカードも抜いておきます。"
      }
    ],
    "src": [
      "spec",
      "upd"
    ]
  }
];

const faqs = [
  {
    "q": "当サイトにGalaxy A52 5Gの買取価格は掲載されていますか？",
    "a": "買取店の金額は掲載しておりません。状態や在庫で日々変わるためです。本ページでは、各社の価格ページにどの型番・容量の行があるかと、金額の示し方を整理しています。"
  },
  {
    "q": "色によって買取の金額は変わりますか？",
    "a": "ゲオの検索結果では、SC-53Bのオーサムバイオレット・オーサムブラック・オーサムホワイトの3件は同じ金額でした（2026年12月7日確認）。"
  },
  {
    "q": "Galaxy A52 5GとGalaxy A53 5Gの見分け方を教えてください",
    "a": "型番で見分けます。ドコモ版はA52がSC-53B、A53がSC-53Cです。NTTドコモのスペック表では、バッテリー容量がSC-53Bは4500mAh、SC-53Cは5000mAhです（2026年12月7日確認）。"
  },
  {
    "q": "Galaxy A52 5Gはまだアップデートが提供されていますか？",
    "a": "NTTドコモのページでは、確認時点で最新のアップデートは2025年4月2日のセキュリティ更新で、提供期間は「修理受付終了まで」と記載されています（2026年12月7日確認）。"
  }
];

const related = [
  { href: "/android/galaxy-a51/", label: "Galaxy A51 5Gの買取", desc: "SC-54A・SCG07の価格の行と修理受付の終了" },
  {
    "href": "/android/galaxy/",
    "label": "Galaxyの買取価格の調べ方",
    "desc": "価格一覧のシリーズ別・販路別の内訳"
  },
  {
    "href": "/android/galaxy-a53/",
    "label": "Galaxy A53 5Gの買取",
    "desc": "3つの型番の価格の行とAndroid 16対応"
  },
  {
    "href": "/android/galaxy-a32/",
    "label": "Galaxy A32 5Gの買取",
    "desc": "au版SCG08の価格の行とカタログの仕様"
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
          { name: "ホーム", path: "/" },
          { name: "Androidスマホの買取", path: "/android/" },
          { name: "Galaxyの買取価格の調べ方", path: "/android/galaxy/" },
          { name: "Galaxy A52 5Gの買取", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">Galaxy A52 5G</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          Galaxy A52 5Gの買取｜ドコモ版SC-53Bの価格の行と、売る前に確かめる仕様
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          {"Galaxy A52 5Gは、NTTドコモから型番SC-53Bで販売された128GBのスマートフォンです。本ページでは、ゲオ・にこスマ買取の買取価格のページと、NTTドコモのスペック表・製品アップデート情報を2026年12月7日に開いて確認した内容を整理しています。Galaxy A52 5Gの買取店の金額は日々変わるため、当サイトでは掲載しておりません。"}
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
          <h2 className="section-title mb-6">Galaxy A52 5Gの買取についてよくある質問</h2>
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
