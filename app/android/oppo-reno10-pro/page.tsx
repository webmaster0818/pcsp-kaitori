import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "OPPO Reno10 Pro 5Gの買取｜A302OPとCPH2541は同じ金額、にこスマ買取には行なし【2026年12月16日確認】";
const DESC =
  "OPPO Reno10 Pro 5Gの買取について、ゲオの価格の行6件（ソフトバンク版A302OP・SIMフリー版CPH2541・mineo版）、機種の行がない窓口、OPPO・ソフトバンクの公式の仕様と修理受付、売る前の手順を整理しました（2026年12月16日確認）。";
const PATH = "/android/oppo-reno10-pro/";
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
    "label": "ゲオ「Reno10」の買取価格の検索結果",
    "url": "https://buymobile.geo-online.co.jp/mitsumori/?search1=Reno10"
  },
  "nico": {
    "label": "にこスマ買取「OPPOの買取価格一覧」",
    "url": "https://www.nicosuma.com/sell/smartphone/oppo"
  },
  "o": {
    "label": "OPPO「Reno10 Pro 5G スペック」",
    "url": "https://www.oppo.com/jp/smartphones/series-reno/reno10-pro/specs/"
  },
  "sb": {
    "label": "ソフトバンク「OPPO Reno10 Pro 5G」製品情報",
    "url": "https://www.softbank.jp/mobile/products/smartphone/oppo-reno10-pro-5g/"
  },
  "sbs": {
    "label": "ソフトバンク「OPPO Reno10 Pro 5G」サポート",
    "url": "https://www.softbank.jp/mobile/support/product/oppo-reno10-pro-5g/"
  }
};

type Table = { head: string[]; rows: string[][] };
type Card = { t: string; d: string; href?: string };
type Sec = { h: string; paras?: string[]; table?: Table; cards?: Card[]; numbered?: boolean; after?: string[]; src: string[] };

const sections: Sec[] = [
  {
    "h": "ゲオのReno10 Pro 5Gは6件、販路が違っても同じ金額でした",
    "table": {
      "head": [
        "販路（ゲオの表記）",
        "型番",
        "容量",
        "件数",
        "色"
      ],
      "rows": [
        [
          "SoftBank",
          "A302OP",
          "256GB",
          "2件",
          "グロッシーパープル・シルバーグレー"
        ],
        [
          "SIMフリー",
          "CPH2541",
          "256GB",
          "2件",
          "グロッシーパープル・シルバーグレー"
        ],
        [
          "SIMフリー（mineo版）",
          "CPH2541",
          "256GB",
          "2件",
          "グレー・パープル"
        ]
      ]
    },
    "after": [
      "6件とも、未使用の金額と中古の上限・下限が同じでした。中古の下限は上限の80%です。mineo版は色の表記が「グレー」「パープル」と短くなっていますが、型番はSIMフリー版と同じCPH2541です。"
    ],
    "src": [
      "geo"
    ]
  },
  {
    "h": "にこスマ買取の一覧にある「Reno」は、すべて別の機種です",
    "paras": [
      "にこスマ買取のOPPOの一覧には、Reno11 A・Reno9 A・Reno7 A・Reno5 A・Reno3 A・Reno Aが掲載されていますが、Reno10 Pro 5Gの行はありません。名前の似た機種の行で申し込むと、届いた端末と一致しません。",
      "行のない機種を売りたい場合は、申し込みの前に型番を伝えて受付の可否を確かめるか、行があるゲオで金額を確認します。"
    ],
    "src": [
      "nico",
      "geo"
    ]
  },
  {
    "h": "OPPO Reno10 Pro 5Gの仕様",
    "table": {
      "head": [
        "項目",
        "公式の記載"
      ],
      "rows": [
        [
          "発売日（ソフトバンク版）",
          "2023年10月6日"
        ],
        [
          "RAM／ROM",
          "8GB／256GB"
        ],
        [
          "外部メモリカード",
          "非対応（ソフトバンクの記載）"
        ],
        [
          "SIM",
          "nanoSIM＋eSIM"
        ],
        [
          "おサイフケータイ",
          "対応（OPPOの記載）"
        ],
        [
          "画面",
          "約6.7インチ・FHD+・最大120Hz・有機EL"
        ],
        [
          "大きさ・重さ",
          "約163mm×約75mm×約7.9mm・約185g"
        ],
        [
          "充電",
          "80W SUPERVOOC フラッシュチャージ"
        ],
        [
          "同梱物（SIMフリー版）",
          "ACアダプター・USB Type-Cデータケーブル・保護ケース・SIM取出し用ピンなど"
        ]
      ]
    },
    "after": [
      "OPPOのスペックでは、SIMフリー版はSIM1とSIM2がともにnanoSIMのデュアルSIMスロットで、eSIMにも対応と記載されています。専用のACアダプターが同梱されていた機種のため、手元に残っていれば本体と一緒に用意します。"
    ],
    "src": [
      "o",
      "sb"
    ]
  },
  {
    "h": "ソフトバンク版の修理は受付中です",
    "paras": [
      "ソフトバンクのサポートページでは、OPPO Reno10 Pro 5Gの修理受付状況は「受付中」で、受付終了予定日は「生産中（生産打ち切り後4年を予定）」と記載されています。受付中であっても、部品の不足などで修理できない場合があると案内されています。",
      "保証の期間は新規の購入日から1年間です。画面割れや充電の不具合がある端末は、修理の費用と、そのままの状態での見積もりを比べてから決めます。"
    ],
    "src": [
      "sbs"
    ]
  },
  {
    "h": "OPPO Reno10 Pro 5Gを売る前の手順",
    "numbered": true,
    "cards": [
      {
        "t": "型番がA302OPかCPH2541かを見る",
        "d": "「設定」の端末情報で型番を確かめます。A301OPはReno9 Aのワイモバイル版で、番号が似ています。",
        "href": "/android/oppo-reno9-a/"
      },
      {
        "t": "eSIMと2枚のSIMカードを確認する",
        "d": "SIMフリー版はデュアルSIMスロットのため、2枚目のカードの抜き忘れに注意します。ソフトバンク版もeSIMに対応しており、eSIMを使っている場合は回線を移します。"
      },
      {
        "t": "写真を別の場所へ保存する",
        "d": "microSDカードに対応していないため、写真や動画は256GBの本体に残っています。パソコンやクラウドへ移してから消去します。",
        "href": "/guide/data-shokyo/"
      },
      {
        "t": "おサイフケータイを移し、アカウントを削除する",
        "d": "電子マネーの移行を終えてからGoogleアカウントを外し、初期化します。",
        "href": "/guide/google-account-android/"
      }
    ],
    "src": [
      "o",
      "sb",
      "geo"
    ]
  }
];

const faqs = [
  {
    "q": "ソフトバンクで買ったReno10 Pro 5Gは安くなりますか？",
    "a": "2026年12月16日のゲオの一覧では、ソフトバンク版A302OPとSIMフリー版CPH2541は同じ金額でした。"
  },
  {
    "q": "Reno10 Pro 5GはmicroSDカードを使えますか？",
    "a": "ソフトバンクの製品情報では、外部メモリカードは非対応と記載されています。データは本体から移してください。"
  },
  {
    "q": "Reno10 Pro 5Gはまだ修理できますか？",
    "a": "ソフトバンクのサポートページでは、修理受付状況は「受付中」です（2026年12月16日確認）。"
  },
  {
    "q": "当サイトにReno10 Pro 5Gの買取価格は掲載されていますか？",
    "a": "掲載しておりません。状態や在庫で変わるため、ゲオの検索結果で最新の表示をご確認ください。"
  }
];

const related = [
  {
    "href": "/android/oppo/",
    "label": "OPPOの買取",
    "desc": "シリーズ別の価格の行とワイモバイル版の違い"
  },
  {
    "href": "/android/oppo-reno9-a/",
    "label": "OPPO Reno9 Aの買取",
    "desc": "型番A301OPとCPH2523の違い"
  },
  {
    "href": "/android/oppo-reno7-a/",
    "label": "OPPO Reno7 Aの買取",
    "desc": "価格を掲載している会社とSIMスロットの違い"
  },
  {
    "href": "/guide/softbank-sumaho/",
    "label": "ソフトバンクのスマホの買取",
    "desc": "SIMロック解除ができない条件とネットワーク利用制限"
  },
  {
    "href": "/guide/osaifu-keitai/",
    "label": "おサイフケータイの移行手順",
    "desc": "初期化前に済ませる手続き"
  },
  {
    "href": "/android/kaitori-kakaku/",
    "label": "スマホの買取価格の調べ方",
    "desc": "各社の価格表示と減額の条件"
  },
  {
    "href": "/kaitori/geo-kaitori/",
    "label": "ゲオの買取",
    "desc": "スマホ・タブレットの宅配と店頭"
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
          { name: "ホーム", path: "/" },
          { name: "Androidスマホの買取", path: "/android/" },
          { name: "OPPO Reno10 Pro 5Gの買取", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">OPPO RENO10 PRO 5G</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          OPPO Reno10 Pro 5Gの買取｜ソフトバンク版とSIMフリー版の型番と、行がある窓口
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          {"OPPO Reno10 Pro 5Gは、2023年10月にソフトバンクから発売された機種で、SIMフリー版もあります。ゲオには6件の行があり、ソフトバンク版A302OPとSIMフリー版CPH2541の金額は同じでした。一方、にこスマ買取のOPPOの一覧に本機の行はなく、価格を調べられる窓口は限られます。本ページは、ゲオ・にこスマ買取・OPPO・ソフトバンクの公式ページを2026年12月16日に開いて確認したもので、買取店の金額は掲載しておりません。"}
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
          <h2 className="section-title mb-6">OPPO Reno10 Pro 5Gの買取についてよくある質問</h2>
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
