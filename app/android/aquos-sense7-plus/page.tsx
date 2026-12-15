import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "AQUOS sense7 plusの買取｜ソフトバンク版A208SHの3件の価格の行と、修理受付の終了予定【2026年12月8日確認】";
const DESC =
  "AQUOS sense7 plusの買取について、ゲオの検索結果3件（ソフトバンク版A208SH・128GB）の金額の分かれ方、にこスマ買取の掲載、ソフトバンクの修理受付の終了予定日・ソフトウェア更新とsense7との仕様の違いを整理しました（2026年12月8日確認）。";
const PATH = "/android/aquos-sense7-plus/";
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
    "label": "ゲオ「AQUOS sense7 plus」の買取価格の検索結果（全3件）",
    "url": "https://buymobile.geo-online.co.jp/mitsumori/?search1=AQUOS+sense7+plus"
  },
  "nico": {
    "label": "にこスマ買取「AQUOS sense7 plusの買取価格一覧」",
    "url": "https://www.nicosuma.com/sell/smartphone/aquos/aquos-sense7-plus"
  },
  "sbp": {
    "label": "ソフトバンク「AQUOS sense7 plus」製品ページ",
    "url": "https://www.softbank.jp/mobile/products/smartphone/aquos-sense7-plus/"
  },
  "sbs": {
    "label": "ソフトバンク「AQUOS sense7 plus」サポート（修理受付状況）",
    "url": "https://www.softbank.jp/mobile/support/product/aquos-sense7-plus/"
  },
  "sbu": {
    "label": "ソフトバンク「AQUOS sense7 plusをご利用中のお客さまへ（2026年3月12日）」",
    "url": "https://www.softbank.jp/mobile/info/personal/software/20260312-06/"
  },
  "s7": {
    "label": "NTTドコモ「AQUOS sense7 SH-53C サービス・機能とスペック」",
    "url": "https://www.docomo.ne.jp/support/product/sh53c/spec.html"
  },
  "geo2": {
    "label": "ゲオ「AQUOS sense7」の買取価格の検索結果（全25件）",
    "url": "https://buymobile.geo-online.co.jp/mitsumori/?search1=AQUOS+sense7"
  }
};

type Table = { head: string[]; rows: string[][] };
type Card = { t: string; d: string; href?: string };
type Sec = { h: string; paras?: string[]; table?: Table; cards?: Card[]; numbered?: boolean; after?: string[]; src: string[] };

const sections: Sec[] = [
  {
    "h": "ゲオのAQUOS sense7 plusは、ソフトバンク版A208SHの3件で同じ金額でした",
    "paras": [
      "ゲオで「AQUOS sense7 plus」を検索した結果は3件で、すべてソフトバンク版のA208SH・128GBでした。色はシルバー・ディープカッパー・ブラックの3色で、色による金額の差はありません。"
    ],
    "table": {
      "head": [
        "販路（ゲオの表記）",
        "型番・容量",
        "件数",
        "金額の比較"
      ],
      "rows": [
        [
          "SoftBank/Y! mobile",
          "A208SH・128GB",
          "3件",
          "3色とも同じ金額"
        ]
      ]
    },
    "after": [
      "未使用と中古で金額が分かれ、中古は上限と下限の幅で表示されています。中古の下限は上限の80%でした。「AQUOS sense7」で検索した場合は25件が表示され、この3件はsense7の22件と同じ一覧に、sense7とは別の金額で並びます。"
    ],
    "src": [
      "geo",
      "geo2"
    ]
  },
  {
    "h": "AQUOS sense7 plusの価格を掲載している買取の窓口",
    "cards": [
      {
        "t": "ゲオ",
        "d": "ソフトバンク版A208SHの128GBで3件です。未使用と中古で金額が分かれています。",
        "href": "/kaitori/geo-kaitori/"
      },
      {
        "t": "にこスマ買取",
        "d": "128GBの1行で、Aグレード（良品）・Bグレード（本体割れ品）・Cグレード（機能不良品）の3段階の金額が表示されています。キャリアによる金額の変更はなく、付属品の有無でも金額は変わらないと記載されています。",
        "href": "/kaitori/nicosuma-kaitori/"
      }
    ],
    "src": [
      "geo",
      "nico"
    ]
  },
  {
    "h": "ソフトバンクの修理受付は、2027年5月31日で終了予定です",
    "paras": [
      "ソフトバンクのAQUOS sense7 plusのサポートページでは、修理受付の終了予定日が2027年5月31日と記載されています。終了日は変更となる場合があり、受付中であっても部品の不足などで修理できない場合があるとしています。",
      "ソフトウェアは、2026年3月12日付のお知らせで更新が案内されています。更新後のビルド番号は03.00.09で、ビルド番号が02.00.07の端末にはAndroid 14へのOSバージョンアップが含まれます。"
    ],
    "src": [
      "sbs",
      "sbu"
    ]
  },
  {
    "h": "AQUOS sense7 plusとAQUOS sense7の仕様の違い",
    "paras": [
      "名前が近いAQUOS sense7と行を選び間違えないよう、公式の仕様で違いを確かめておきます。sense7はドコモ版SH-53Cの仕様です。プロセッサはどちらもSnapdragon 695、メモリは6GB、ストレージは128GBです。"
    ],
    "table": {
      "head": [
        "項目",
        "AQUOS sense7 plus（A208SH）",
        "AQUOS sense7（SH-53C）"
      ],
      "rows": [
        [
          "ディスプレイ",
          "約6.4インチ",
          "約6.1インチ"
        ],
        [
          "重さ",
          "約172g",
          "約158g"
        ],
        [
          "バッテリー容量",
          "5,050mAh",
          "4,570mAh"
        ],
        [
          "メモリ／ストレージ",
          "6GB／128GB",
          "6GB／128GB"
        ]
      ]
    },
    "after": [
      "ゲオの一覧の型番は、sense7 plusがA208SH、sense7がSH-M24・SH-53C・SHG10です。"
    ],
    "src": [
      "sbp",
      "s7",
      "geo"
    ]
  },
  {
    "h": "AQUOS sense7 plusを売る前の手順",
    "numbered": true,
    "cards": [
      {
        "t": "型番がA208SHであることを確かめる",
        "d": "sense7の行と同じ一覧に表示されることがあるため、行の型番と端末の型番を照合します。"
      },
      {
        "t": "Googleアカウントを削除して初期化する",
        "d": "初期化の前にGoogleアカウントを端末から削除しておくと、受け取った側で端末の保護が働くことを避けられます。",
        "href": "/guide/google-account-android/"
      },
      {
        "t": "SIMカードを抜く・eSIMを確かめる",
        "d": "ソフトバンクの製品ページでは、SIMはnanoSIMとeSIMに対応すると記載されています。nanoSIMは端末から抜いておきます。"
      },
      {
        "t": "画面と本体の状態を確かめる",
        "d": "にこスマ買取では、本体の割れがBグレード、電源が入らないなどの機能不良がCグレードです。",
        "href": "/situation/kowareta/"
      }
    ],
    "src": [
      "sbp",
      "nico"
    ]
  }
];

const faqs = [
  {
    "q": "当サイトにAQUOS sense7 plusの買取価格は掲載されていますか？",
    "a": "買取店の金額は掲載しておりません。状態や在庫で日々変わるためです。本ページでは、各社の価格ページにどの行があるかと、金額の分かれ方を整理しています。"
  },
  {
    "q": "ドコモ版やau版のAQUOS sense7 plusはありますか？",
    "a": "2026年12月8日に確認したゲオの検索結果では、AQUOS sense7 plusの行はソフトバンク版のA208SHの3件だけでした。にこスマ買取は、キャリアによる金額の変更はないと記載しています。"
  },
  {
    "q": "修理はいつまで受け付けていますか？",
    "a": "ソフトバンクのサポートページでは、修理受付の終了予定日は2027年5月31日です。終了日は変更となる場合があると記載されています（2026年12月8日確認）。"
  },
  {
    "q": "AQUOS sense7とsense7 plusは同じ金額ですか？",
    "a": "ゲオの一覧では、sense7 plus（A208SH）の3件はsense7とは別の金額で表示されていました。行の型番を確かめてから申し込んでください（2026年12月8日確認）。"
  }
];

const related = [
  {
    "href": "/android/aquos-sense7/",
    "label": "AQUOS sense7の買取",
    "desc": "SH-M24・SH-53C・SHG10の価格の行とsense7 plusとの見分け方"
  },
  {
    "href": "/android/aquos/",
    "label": "AQUOSの買取",
    "desc": "価格一覧のシリーズ別・販路別の内訳と型番の見分け方"
  },
  {
    "href": "/android/aquos-sense8/",
    "label": "AQUOS sense8の買取",
    "desc": "SH-M26・SH-54D・SHG11の価格の行"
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
    "href": "/guide/softbank-sumaho/",
    "label": "ソフトバンクのスマホの買取",
    "desc": "SIMロック解除の条件とネットワーク利用制限"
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
          { name: "AQUOS sense7 plusの買取", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">AQUOS sense7 plus</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          AQUOS sense7 plusの買取｜A208SHの価格の行と、修理受付・ソフトウェア更新の状況
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          {"AQUOS sense7 plusは、シャープ製のソフトバンク向けスマートフォンで、ソフトバンクでの発売日は2022年10月7日です。本ページでは、ゲオ・にこスマ買取の買取価格のページと、ソフトバンク・NTTドコモの公式ページを2026年12月8日に開いて確認した内容と、ゲオの検索結果を当サイトで集計した結果を整理しています。AQUOS sense7 plusの買取店の金額は日々変わるため、当サイトでは掲載しておりません。"}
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
          <h2 className="section-title mb-6">AQUOS sense7 plusの買取についてよくある質問</h2>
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
