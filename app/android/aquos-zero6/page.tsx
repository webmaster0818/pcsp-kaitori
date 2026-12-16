import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "AQUOS zero6の買取｜au・ソフトバンク・楽天モバイル版の8件の価格の行と、最後のアップデート【2026年12月7日確認】";
const DESC =
  "AQUOS zero6の買取について、ゲオの検索結果8件（au版SHG04・ソフトバンク版A102SH・楽天モバイル版SH-RM18、128GB）が同じ金額だったこと、シャープの仕様表で異なるSIMと色、楽天モバイルのアップデート履歴を整理しました（2026年12月7日確認）。";
const PATH = "/android/aquos-zero6/";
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
    "label": "ゲオ「AQUOS zero6」の買取価格の検索結果",
    "url": "https://buymobile.geo-online.co.jp/mitsumori/?search1=AQUOS+zero6"
  },
  "sha": {
    "label": "シャープ「AQUOS zero6 SHG04 auのスペック・性能」",
    "url": "https://jp.sharp/products/aquos-zero6/a/"
  },
  "shs": {
    "label": "シャープ「AQUOS zero6 ソフトバンクのスペック・性能」",
    "url": "https://jp.sharp/products/aquos-zero6/s/"
  },
  "shr": {
    "label": "シャープ「AQUOS zero6 楽天モバイルのスペック・性能」",
    "url": "https://jp.sharp/products/aquos-zero6/r/"
  },
  "rak": {
    "label": "楽天モバイル「AQUOS zero6のアップデート情報」",
    "url": "https://network.mobile.rakuten.co.jp/information/software/aquos-zero6/"
  }
};

type Table = { head: string[]; rows: string[][] };
type Card = { t: string; d: string; href?: string };
type Sec = { h: string; paras?: string[]; table?: Table; cards?: Card[]; numbered?: boolean; after?: string[]; src: string[] };

const sections: Sec[] = [
  {
    "h": "ゲオの「AQUOS zero6」の8件は、3つの販路で同じ金額でした",
    "paras": [
      "ゲオで「AQUOS zero6」を検索した結果は8件で、すべて128GBでした。au版・ソフトバンク版・楽天モバイル版の未使用と中古の金額はすべての行で同じで、色による差もありませんでした。中古の下限は上限の80%です。"
    ],
    "table": {
      "head": [
        "ゲオの表記",
        "型番",
        "件数",
        "色"
      ],
      "rows": [
        [
          "au",
          "SHG04",
          "2件",
          "ブラック・ホワイト"
        ],
        [
          "SoftBank",
          "A102SH",
          "3件",
          "パープル・ブラック・ホワイト"
        ],
        [
          "楽天モバイル",
          "SH-RM18",
          "3件",
          "パープル・ブラック・ホワイト"
        ]
      ]
    },
    "after": [
      "au版の行はブラックとホワイトの2色です。シャープのau版の仕様表でも、カラーバリエーションはブラックとホワイトの2色でした。"
    ],
    "src": [
      "geo",
      "sha"
    ]
  },
  {
    "h": "3つの販路の仕様の違い",
    "paras": [
      "シャープの販路別の仕様表では、重量（約146g）、ROM 128GB／RAM 8GB、バッテリー容量4,010mAh、防水・防塵（IPX5/IPX8・IP6X）は共通でした。SIMの欄と色は販路で異なります。"
    ],
    "table": {
      "head": [
        "販路",
        "SIMの記載",
        "カラーバリエーション"
      ],
      "rows": [
        [
          "au（SHG04）",
          "nanoSIM／eSIM DSDV対応",
          "ブラック・ホワイト"
        ],
        [
          "ソフトバンク",
          "nanoSIM／eSIM",
          "ブラック・ホワイト・パープル"
        ],
        [
          "楽天モバイル",
          "nanoSIM／eSIM DSDV対応",
          "ブラック・ホワイト・パープル"
        ]
      ]
    },
    "after": [
      "3つの仕様表とも、OSは発売時のAndroid 11で、注記に「発売日から2年間、OSバージョンアップに対応」と記載されています。"
    ],
    "src": [
      "sha",
      "shs",
      "shr"
    ]
  },
  {
    "h": "楽天モバイル版の最後のアップデートは2025年2月26日でした",
    "paras": [
      "楽天モバイルのアップデート情報では、2022年4月4日にAndroid 12、2023年4月12日にAndroid 13へのOSアップデートが提供されています。最新のOSバージョンはAndroid 13で、確認時点で最新のアップデートは2025年2月26日のセキュリティの向上（ビルド番号03.00.08）でした。"
    ],
    "table": {
      "head": [
        "日付",
        "楽天モバイルの記載"
      ],
      "rows": [
        [
          "2022年4月4日",
          "OSアップデート（Android 12）"
        ],
        [
          "2022年11月7日",
          "セキュリティの向上・おサイフケータイが使えない事象修正"
        ],
        [
          "2023年4月12日",
          "OSアップデート（Android 13）"
        ],
        [
          "2025年2月26日",
          "セキュリティの向上（ビルド番号03.00.08）"
        ]
      ]
    },
    "src": [
      "rak"
    ]
  },
  {
    "h": "AQUOS zero6を売る前の手順",
    "numbered": true,
    "cards": [
      {
        "t": "型番を確かめる",
        "d": "設定の端末情報で、型番がSHG04（au版）、A102SH（ソフトバンク版）、SH-RM18（楽天モバイル版）のどれかを確かめます。"
      },
      {
        "t": "SIMカードとmicroSDカードを抜く",
        "d": "シャープの仕様表では、AQUOS zero6はmicroSDXCカード（最大1TB）に対応しています。端末を送る前に、カードを抜いておきます。"
      },
      {
        "t": "Googleアカウントを削除して初期化する",
        "d": "初期化の前にGoogleアカウントを端末から削除しておくと、受け取った側で端末の保護が働くことを避けられます。",
        "href": "/guide/google-account-android/"
      },
      {
        "t": "おサイフケータイの残高を移す",
        "d": "おサイフケータイを使っていた場合は、残高やカードの移し替えを先に済ませます。",
        "href": "/guide/osaifu-keitai/"
      }
    ],
    "src": [
      "sha"
    ]
  }
];

const faqs = [
  {
    "q": "当サイトにAQUOS zero6の買取価格は掲載されていますか？",
    "a": "買取店の金額は掲載しておりません。状態や在庫で日々変わるためです。本ページでは、ゲオの価格ページにどの型番・色の行があるかと、金額の示し方を整理しています。"
  },
  {
    "q": "au版・ソフトバンク版・楽天モバイル版で金額は違いますか？",
    "a": "ゲオの検索結果では、SHG04（au版）、A102SH（ソフトバンク版）、SH-RM18（楽天モバイル版）の8件はすべて同じ金額でした（2026年12月7日確認）。"
  },
  {
    "q": "AQUOS zero6はAndroid 14にできますか？",
    "a": "楽天モバイルのアップデート情報では、楽天モバイル版の最新のOSバージョンはAndroid 13と記載されています（2026年12月7日確認）。シャープの仕様表では、OSバージョンアップの対応は発売日から2年間です。"
  },
  {
    "q": "パープルのau版はありますか？",
    "a": "シャープのau版の仕様表のカラーバリエーションはブラックとホワイトの2色で、ゲオのau版の行も2色でした。パープルはソフトバンク版と楽天モバイル版の行にあります（2026年12月7日確認）。"
  }
];

const related = [
  { href: "/android/aquos-zero2/", label: "AQUOS zero2の買取", desc: "SH-01M・SHV47・906SHの価格の行と修理受付の終了" },
  {
    "href": "/android/aquos/",
    "label": "AQUOSの買取",
    "desc": "価格一覧のシリーズ別・販路別の内訳と型番の見分け方"
  },
  {
    "href": "/android/aquos-r6/",
    "label": "AQUOS R6の買取",
    "desc": "SH-51B・A101SH・SH-M22の価格の行と修理受付の終了日"
  },
  {
    "href": "/android/aquos-sense7/",
    "label": "AQUOS sense7の買取",
    "desc": "SH-M24・SH-53C・SHG10の価格の行"
  },
  {
    "href": "/kaitori/geo-kaitori/",
    "label": "ゲオ",
    "desc": "買取の条件と申し込みの方法"
  },
  {
    "href": "/guide/osaifu-keitai/",
    "label": "おサイフケータイの移し替え",
    "desc": "手放す前の残高とカードの扱い"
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
          { name: "AQUOS zero6の買取", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">AQUOS zero6</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          AQUOS zero6の買取｜3つの型番の価格の行と、販路で異なるSIMと色
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          {"AQUOS zero6は、au版（SHG04）、ソフトバンク版（A102SH）、楽天モバイル版（SH-RM18）が販売された128GBのスマートフォンです。本ページでは、ゲオの買取価格のページ、シャープの販路別の仕様表、楽天モバイルのアップデート情報を2026年12月7日に開いて確認した内容を整理しています。AQUOS zero6の買取店の金額は日々変わるため、当サイトでは掲載しておりません。"}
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
          <h2 className="section-title mb-6">AQUOS zero6の買取についてよくある質問</h2>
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
