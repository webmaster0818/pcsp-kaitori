import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "AQUOS wish4の買取｜5つの型番・15件が同じ金額、修理受付は2030年3月末まで【2026年12月16日確認】";
const DESC =
  "AQUOS wish4の買取について、型番SH-52E・SHG13・A403SH・A402SH・SH-M27のゲオの価格の行、ネットオフとにこスマ買取の扱い、ドコモの修理受付の終了予定、wish2・wish3との違いを整理しました（2026年12月16日確認）。";
const PATH = "/android/aquos-wish4/";
const CHECKED = "2026年12月16日";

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
  datePublished: "2026-12-16",
  dateModified: "2026-12-16",
  mainEntityOfPage: `${SITE_URL}${PATH}`,
  author: { "@type": "Organization", name: OPERATOR.name },
  publisher: { "@type": "Organization", name: SITE_NAME },
};

const SRC: Record<string, { label: string; url: string }> = {
  "geo": {
    "label": "ゲオ「wish4」の買取価格の検索結果",
    "url": "https://buymobile.geo-online.co.jp/mitsumori/?search1=wish4"
  },
  "net": {
    "label": "ネットオフ「AQUOS wish4 買取」",
    "url": "https://www.netoff.co.jp/mobilebuy/smartphone/aquos/aquoswish/aquoswish4.html"
  },
  "nico": {
    "label": "にこスマ買取「AQUOS wish4の買取価格一覧」",
    "url": "https://www.nicosuma.com/sell/smartphone/aquos/aquos-wish4"
  },
  "crit": {
    "label": "ネットオフ「買取基準と減額目安」",
    "url": "https://www.netoff.co.jp/mobilebuy/criteria/"
  },
  "sh": {
    "label": "シャープ「AQUOS wish4 スペック」",
    "url": "https://jp.sharp/k-tai/products/aquos-wish4/specs/"
  },
  "shs": {
    "label": "シャープ「AQUOS wish4 SH-52E サポート情報」",
    "url": "https://k-tai.sharp.co.jp/support/d/sh52e/"
  },
  "d": {
    "label": "NTTドコモ「AQUOS wish4 SH-52E サポート情報」",
    "url": "https://www.docomo.ne.jp/support/product/sh52e/"
  },
  "ds": {
    "label": "NTTドコモ「AQUOS wish4 SH-52E サービス・機能とスペック」",
    "url": "https://www.docomo.ne.jp/support/product/sh52e/spec.html"
  },
  "du": {
    "label": "NTTドコモ「AQUOS wish4 SH-52E ソフトウェアアップデート情報」",
    "url": "https://www.docomo.ne.jp/support/product_update/sh52e/"
  },
  "w3": {
    "label": "NTTドコモ「AQUOS wish3 SH-53D サポート情報」",
    "url": "https://www.docomo.ne.jp/support/product/sh53d/"
  },
  "w2": {
    "label": "NTTドコモ「AQUOS wish2 SH-51C サポート情報」",
    "url": "https://www.docomo.ne.jp/support/product/sh51c/"
  }
};

type Table = { head: string[]; rows: string[][] };
type Card = { t: string; d: string; href?: string };
type Sec = { h: string; paras?: string[]; table?: Table; cards?: Card[]; numbered?: boolean; after?: string[]; src: string[] };

const sections: Sec[] = [
  {
    "h": "AQUOS wish4の型番と、ゲオの価格の行",
    "table": {
      "head": [
        "販路（ゲオの表記）",
        "型番",
        "件数",
        "色"
      ],
      "rows": [
        [
          "docomo",
          "SH-52E",
          "3件",
          "ブラック・ブルー・ホワイト"
        ],
        [
          "au",
          "SHG13",
          "1件",
          "ブラック"
        ],
        [
          "SoftBank",
          "A403SH",
          "1件",
          "ブラック"
        ],
        [
          "Y!mobile",
          "A402SH",
          "4件",
          "ピンク・ブラック・ブルー・ホワイト"
        ],
        [
          "楽天モバイル",
          "SH-M27",
          "3件",
          "ブラック・ブルー・ホワイト"
        ],
        [
          "SIMフリー",
          "SH-M27",
          "3件",
          "ブラック・ブルー・ホワイト"
        ]
      ]
    },
    "after": [
      "容量は15件とも64GBです。未使用・中古とも、型番と色による金額の差はありませんでした。ソフトバンク版とワイモバイル版は型番が1文字違いですが、金額は同じです。"
    ],
    "src": [
      "geo"
    ]
  },
  {
    "h": "ネットオフはドコモとソフトバンクの2択、にこスマ買取は1行です",
    "cards": [
      {
        "t": "ネットオフ",
        "d": "容量の選択肢は「docomo 64GB」と「SoftBank 64GB」の2つで、未開封品の金額はdocomoのほうが高く表示されています。同じページの買取実績には、A402SHとSH-M27の端末も掲載されています。選択肢にない型番の端末は、申し込みの前にどちらで申し込むかを確認します。",
        "href": "/kaitori/netoff/"
      },
      {
        "t": "にこスマ買取",
        "d": "64GBの1行に、A・B・Cの3グレードの金額があります。どの会社の端末でも金額は変わらないとしており、型番の違いを気にせずに調べられます。",
        "href": "/kaitori/nicosuma-kaitori/"
      }
    ],
    "src": [
      "net",
      "nico"
    ]
  },
  {
    "h": "修理受付の期限は、wish2・wish3より長く残っています",
    "paras": [
      "NTTドコモのサポート情報に記載されている、AQUOS wishシリーズ3機種の発売日と修理受付の終了予定です。"
    ],
    "table": {
      "head": [
        "機種（ドコモ版）",
        "発売日",
        "修理受付の終了予定"
      ],
      "rows": [
        [
          "AQUOS wish4（SH-52E）",
          "2024年7月4日",
          "2030年3月末"
        ],
        [
          "AQUOS wish3（SH-53D）",
          "2023年8月30日",
          "2029年5月末"
        ],
        [
          "AQUOS wish2（SH-51C）",
          "2022年6月24日",
          "2027年7月末"
        ]
      ]
    },
    "after": [
      "3機種とも生産は終了しています。シャープはwish4について、OSのバージョンアップを発売日から最大2回、セキュリティアップデートを発売日から3年と案内しています。SH-52Eは2026年3月10日にAndroid 16への更新が始まり、9月28日にも品質改善のアップデートが提供されました。"
    ],
    "src": [
      "d",
      "w3",
      "w2",
      "sh",
      "shs",
      "du"
    ]
  },
  {
    "h": "査定で確認される仕様",
    "table": {
      "head": [
        "項目",
        "AQUOS wish4"
      ],
      "rows": [
        [
          "画面",
          "約6.6インチ・HD+・最大90Hz"
        ],
        [
          "RAM／ROM",
          "4GB／64GB"
        ],
        [
          "外部メモリ",
          "microSDXCカード（最大1TB）"
        ],
        [
          "SIM",
          "nanoSIM／eSIM"
        ],
        [
          "おサイフケータイ",
          "対応"
        ],
        [
          "大きさ・重さ",
          "約167mm×約76mm×約8.8mm・約190g"
        ],
        [
          "バッテリー",
          "5,000mAh"
        ]
      ]
    },
    "after": [
      "64GBの容量を補うために、microSDカードへ写真を移して使っている場合があります。eSIMを使っている場合は、カードを抜くだけでは回線が端末に残ります。"
    ],
    "src": [
      "sh",
      "ds"
    ]
  },
  {
    "h": "AQUOS wish4を売る前の手順",
    "numbered": true,
    "cards": [
      {
        "t": "OSを更新し、動作を確かめる",
        "d": "SH-52Eは「設定」→「システム」→「システムアップデート」から更新できます。更新の途中で不具合が出ていないかも、あわせて確かめます。"
      },
      {
        "t": "回線と電子マネーを新しい端末へ移す",
        "d": "eSIMの移行と、おサイフケータイの機種変更の手続きを済ませます。ネットオフは、おサイフケータイのメモリが残っている端末を買取の対象外としています。",
        "href": "/guide/osaifu-keitai/"
      },
      {
        "t": "SIMカードとmicroSDカードを取り出す",
        "d": "SIMトレイが欠品している端末は、ネットオフの最低保証の対象外です。トレイは本体に戻します。"
      },
      {
        "t": "Googleアカウントを削除して初期化する",
        "d": "初期化の前にアカウントを外します。ロックが残った端末は買取の対象になりません。",
        "href": "/guide/google-account-android/"
      }
    ],
    "src": [
      "du",
      "ds",
      "crit"
    ]
  }
];

const faqs = [
  {
    "q": "ワイモバイルのAQUOS wish4（A402SH）は安くなりますか？",
    "a": "2026年12月16日のゲオの一覧では、A402SHはドコモ版・SIMフリー版などと同じ金額でした。にこスマ買取も、キャリアによる金額の変更はないとしています。"
  },
  {
    "q": "AQUOS wish4はいつまで修理できますか？",
    "a": "ドコモ版SH-52Eは、2030年3月末で修理受付を終了する予定です。他社の端末は、購入した会社の案内をご確認ください。"
  },
  {
    "q": "AQUOS wish3とwish4は、同じ行で売れますか？",
    "a": "別の機種です。ゲオ・ネットオフ・にこスマ買取とも、機種ごとに価格のページや行が分かれています。"
  },
  {
    "q": "当サイトにAQUOS wish4の買取価格はありますか？",
    "a": "本ページには掲載しておりません。各社の一覧で、申し込む日の表示をご確認ください。"
  }
];

const related = [
  { href: "/android/aquos-wish5/", label: "AQUOS wish5の買取", desc: "ドコモ版SH-52Fの仕様とwish4との違い" },
  {
    "href": "/android/aquos/",
    "label": "AQUOSの買取価格の調べ方",
    "desc": "シリーズごとの価格の行と型番の見方"
  },
  {
    "href": "/android/aquos-wish2/",
    "label": "AQUOS wish2の買取",
    "desc": "SH-51C・SHG08・A204SHの価格一覧"
  },
  {
    "href": "/android/aquos-sense8/",
    "label": "AQUOS sense8の買取",
    "desc": "SH-M26・SH-54D・SHG11の価格の行"
  },
  {
    "href": "/android/youryou-kakunin/",
    "label": "Androidの容量の確認",
    "desc": "本体容量とmicroSDカードの違い"
  },
  {
    "href": "/guide/google-account-android/",
    "label": "Googleアカウントの削除",
    "desc": "初期化する前の手順"
  },
  {
    "href": "/guide/sumaho-jumyou/",
    "label": "スマホの寿命",
    "desc": "修理受付とアップデートの期間の調べ方"
  },
  {
    "href": "/kaitori/geo-kaitori/",
    "label": "ゲオの買取",
    "desc": "スマホ・タブレットの宅配と店頭"
  },
  {
    "href": "/kaitori/netoff/",
    "label": "ネットオフのスマホ買取",
    "desc": "最低保証の条件と減額の目安"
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
          { name: "AQUOS wish4の買取", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">AQUOS WISH4</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          AQUOS wish4の買取｜SH-52Eなど5つの型番の価格の行と、修理受付・OSアップデートの期限
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          {"AQUOS wish4は、ドコモ版が2024年7月4日に発売されたスマートフォンで、販売した会社によって型番が5つに分かれています。ゲオの検索結果15件では、5つの型番の金額がすべて同じでした。ドコモ版SH-52Eの修理受付は2030年3月末で終了予定、OSはAndroid 16に対応しています。修理とアップデートの両方が続いている機種です。本ページは、ゲオ・ネットオフ・にこスマ買取・シャープ・NTTドコモの公式ページを2026年12月16日に開いて確認しました。買取店の金額は掲載しておりません。"}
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
          <h2 className="section-title mb-6">AQUOS wish4の買取についてよくある質問</h2>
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
