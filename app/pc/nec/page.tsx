import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "NECパソコンの買取｜買取店の対象メーカーの記載、ゲオの「LAVIE」63件はすべてタブレット、NECの回収窓口【2026年12月8日確認】";
const DESC =
  "NECのパソコンの買取について、パソコン工房・PC WRAPの対象メーカーの記載、ゲオの「LAVIE」「NEC」の検索結果を当サイトで集計した内訳（パソコンの行は0件）、売らない場合のNECパーソナルコンピュータの回収窓口を整理しました（2026年12月8日確認）。";
const PATH = "/pc/nec/";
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
  "pck": {
    "label": "パソコン工房「宅配買取」",
    "url": "https://www.pc-koubou.jp/kaitori/re/"
  },
  "wrap": {
    "label": "PC WRAP「パソコン買取」",
    "url": "https://purchase.pcwrap.com/"
  },
  "geo": {
    "label": "ゲオ「LAVIE」の買取価格の検索結果（全63件・4ページ）",
    "url": "https://buymobile.geo-online.co.jp/mitsumori/?search1=LAVIE"
  },
  "geon": {
    "label": "ゲオ「NEC」の買取価格の検索結果（全10件）",
    "url": "https://buymobile.geo-online.co.jp/mitsumori/?search1=NEC"
  },
  "pl": {
    "label": "パソコン3R推進協会「メーカー等受付窓口一覧」",
    "url": "https://www.pc3r.jp/home/partner_list.html"
  }
};

type Table = { head: string[]; rows: string[][] };
type Card = { t: string; d: string; href?: string };
type Sec = { h: string; paras?: string[]; table?: Table; cards?: Card[]; numbered?: boolean; after?: string[]; src: string[] };

const sections: Sec[] = [
  {
    "h": "パソコン工房とPC WRAPは、対象のメーカーに「NEC」を挙げています",
    "paras": [
      "パソコン工房の宅配買取の買取商品一覧では、「Windowsパソコン（10以降のOS搭載機種）」の欄に、SONY・富士通・東芝などと並んで「NEC」の名称がありました。PC WRAPの査定依頼フォームでも、メーカー名の選択肢に「NEC」があります。"
    ],
    "table": {
      "head": [
        "買取店",
        "対象一覧での表記",
        "査定・送料の記載"
      ],
      "rows": [
        [
          "パソコン工房",
          "「Windowsパソコン（10以降のOS搭載機種）」の欄に「NEC」",
          "宅配買取。到着後に査定し、金額をメールで案内"
        ],
        [
          "PC WRAP",
          "査定依頼フォームのメーカー名の選択肢に「NEC」",
          "1営業日以内に査定金額をメールで連絡。査定額3,001円以上は送料無料・着払い、3,000円以下は元払い"
        ],
        [
          "ゲオ",
          "「LAVIE」63件・「NEC」10件の検索結果にパソコンの行なし",
          "モバイル買取（スマートフォン・タブレット）"
        ]
      ]
    },
    "src": [
      "pck",
      "wrap",
      "geo",
      "geon"
    ]
  },
  {
    "h": "ゲオの「LAVIE」の63件は、すべてタブレットの行でした",
    "paras": [
      "ゲオのモバイル買取で「LAVIE」を検索した結果は63件でした。当サイトで名称ごとに分けると、LAVIE Tab（T7〜T14・EX・Liteなど）が35件、LaVie Tab Eが24件、LaVie Tab Sが4件で、ノートパソコンやデスクトップパソコンの行はありませんでした。販路の表記はすべて「その他」です。",
      "「NEC」で検索した10件は、MEDIAS（ゲオの表記は「SIMフリー MEDIAS -102」）が1件、タブレットが8件、イヤホンが1件で、パソコンの行はありませんでした。NECのパソコンを売る場合は、パソコンを扱う買取店に申し込むことになります。"
    ],
    "table": {
      "head": [
        "名称（ゲオの表記）",
        "件数",
        "主な表記の例"
      ],
      "rows": [
        [
          "LAVIE Tab（T7〜T14・EX・Lite など）",
          "35件",
          "LAVIE Tab T11、LAVIE Tab T9、LAVIE T8"
        ],
        [
          "LaVie Tab E",
          "24件",
          "LaVie Tab E TE508、TE307"
        ],
        [
          "LaVie Tab S",
          "4件",
          "LaVieTabS"
        ],
        [
          "パソコン（ノート・デスクトップ）",
          "0件",
          "—"
        ]
      ]
    },
    "src": [
      "geo",
      "geon"
    ]
  },
  {
    "h": "売らない場合は、NECパーソナルコンピュータの窓口に回収を申し込めます",
    "paras": [
      "パソコン3R推進協会の「メーカー等受付窓口一覧」（令和8年11月現在）では、NECのパソコンの回収窓口は、NECパーソナルコンピュータ株式会社の121コンタクトセンターと記載されています。各メーカーのインターネット申込窓口からは、365日24時間申し込めるとしています（対応は休日明けの稼働日から）。"
    ],
    "table": {
      "head": [
        "項目",
        "窓口一覧の記載"
      ],
      "rows": [
        [
          "メーカー",
          "NECパーソナルコンピュータ株式会社"
        ],
        [
          "問い合わせ窓口",
          "121コンタクトセンター"
        ],
        [
          "インターネット申込",
          "support.nec-lavie.jp/recyclesel/"
        ],
        [
          "電話番号",
          "フリーコール 0120-977-121／携帯電話 0570-000-121（ナビダイヤル）／ナビダイヤルを利用できない場合 03-6670-6000"
        ]
      ]
    },
    "after": [
      "回収の料金や対象機器の条件は、NECパーソナルコンピュータの申込ページでご確認ください。"
    ],
    "src": [
      "pl"
    ]
  },
  {
    "h": "NECのパソコンを売る前の手順",
    "numbered": true,
    "cards": [
      {
        "t": "メーカー名と型番を控える",
        "d": "PC WRAPは、メーカーや型番がわかる書類やメモを用意すると、査定依頼の情報を入力しやすいと案内しています。"
      },
      {
        "t": "データを消去する",
        "d": "買取に出す前に、保存したデータのバックアップを取り、ストレージのデータを消去しておきます。",
        "href": "/guide/pc-storage-shokyo/"
      },
      {
        "t": "OSのバージョンを確かめる",
        "d": "パソコン工房の買取商品一覧の対象は「10以降のOS搭載機種」です。",
        "href": "/pc/"
      },
      {
        "t": "付属品をそろえる",
        "d": "PC WRAPは、マウス・キーボード・リカバリCDなどの付属品の同梱を求めています。査定依頼では、キーボード・付属品の有無も査定の項目です。"
      }
    ],
    "src": [
      "pck",
      "wrap"
    ]
  }
];

const faqs = [
  {
    "q": "当サイトにNECのパソコンの買取価格は掲載されていますか？",
    "a": "買取店の金額は掲載しておりません。構成と状態で分かれ、日々更新されるためです。本ページでは、各社の対象の記載と、売らない場合の回収の窓口を整理しています。"
  },
  {
    "q": "ゲオでNECのノートパソコンは売れますか？",
    "a": "2026年12月8日に確認したゲオのモバイル買取の検索結果では、「LAVIE」の63件はすべてタブレットの行で、パソコンの行はありませんでした。"
  },
  {
    "q": "LAVIEのタブレットの買取価格の行はありますか？",
    "a": "ゲオの「LAVIE」の検索結果に、LAVIE Tab・LaVie Tab E・LaVie Tab Sの行が合わせて63件ありました（2026年12月8日確認）。"
  },
  {
    "q": "PC WRAPの送料はかかりますか？",
    "a": "PC WRAPのよくある質問では、査定額が3,001円以上の場合は送料無料・着払い、3,000円以下の場合は元払いで発送するよう案内されています（2026年12月8日確認）。"
  }
];

const related = [
  {
    "href": "/pc/",
    "label": "Windows PC・ノートPCの買取",
    "desc": "データ消去の責任と売却前の判断"
  },
  {
    "href": "/pc/dynabook/",
    "label": "dynabook（ダイナブック）の買取",
    "desc": "買取店の「東芝」の記載とdynabookリサイクルセンターの回収"
  },
  {
    "href": "/pc/fujitsu/",
    "label": "富士通パソコンの買取",
    "desc": "対象に挙げる2社の条件と富士通の回収窓口"
  },
  {
    "href": "/pc/lenovo/",
    "label": "Lenovo（レノボ）の買取",
    "desc": "PCの受付状況とタブレットの価格一覧の内訳"
  },
  {
    "href": "/pc/hp/",
    "label": "HPパソコンの買取",
    "desc": "買取店ごとの対象の記載とゲオの検索結果23件の内訳、日本HPの回収"
  },
  {
    "href": "/kaitori/pcwrap/",
    "label": "PC WRAP（ピーシーラップ）",
    "desc": "送料・返送料・入金・データ消去の条件"
  },
  {
    "href": "/tablet/",
    "label": "iPad・タブレットの買取",
    "desc": "Wi-Fi/セルラーの違いと売却前の準備"
  },
  {
    "href": "/guide/pc-storage-shokyo/",
    "label": "PCのストレージ消去",
    "desc": "売却前のデータ消去の方法"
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
          { name: "Windows PC・ノートPCの買取", path: "/pc/" },
          { name: "NECパソコンの買取", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">NEC</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          NECパソコンの買取｜買取店の対象の記載と、ゲオの検索結果の内訳、売らない場合の回収窓口
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          {"本ページでは、NECのパソコンを売る場合について、パソコン工房・PC WRAP・ゲオの買取のページと、パソコン3R推進協会の窓口一覧を2026年12月8日に開いて確認した内容と、ゲオの検索結果を当サイトで集計した結果を整理しています。NECのパソコンの買取店の金額は構成と状態で分かれ、日々変わるため、当サイトでは掲載しておりません。"}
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
          <h2 className="section-title mb-6">NECパソコンの買取についてよくある質問</h2>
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
