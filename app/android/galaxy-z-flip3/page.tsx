import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "Galaxy Z Flip3 5Gの買取｜ドコモ版SC-54B・au版SCG12の4件の価格の行と、終了した修理受付【2026年12月8日確認】";
const DESC =
  "Galaxy Z Flip3 5Gの買取について、ゲオの検索結果4件（ドコモ版SC-54B・au版SCG12、128GB）の金額の分かれ方、にこスマ買取の掲載、ドコモの修理受付・ソフトウェアアップデートの状況と折りたたみの仕様を整理しました（2026年12月8日確認）。";
const PATH = "/android/galaxy-z-flip3/";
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
    "label": "ゲオ「Galaxy Z Flip3」の買取価格の検索結果（全4件）",
    "url": "https://buymobile.geo-online.co.jp/mitsumori/?search1=Galaxy+Z+Flip3"
  },
  "nico": {
    "label": "にこスマ買取「Galaxy Z Flip3 5Gの買取価格一覧」",
    "url": "https://www.nicosuma.com/sell/smartphone/galaxy/galaxy-z-flip3-5g"
  },
  "dcs": {
    "label": "NTTドコモ「Galaxy Z Flip3 5G SC-54B サポート情報」",
    "url": "https://www.docomo.ne.jp/support/product/sc54b/"
  },
  "dcu": {
    "label": "NTTドコモ「Galaxy Z Flip3 5G SC-54Bのソフトウェアアップデート情報」",
    "url": "https://www.docomo.ne.jp/support/product_update/sc54b/"
  },
  "spec": {
    "label": "NTTドコモ「Galaxy Z Flip3 5G SC-54B サービス・機能とスペック」",
    "url": "https://www.docomo.ne.jp/support/product/sc54b/spec.html"
  }
};

type Table = { head: string[]; rows: string[][] };
type Card = { t: string; d: string; href?: string };
type Sec = { h: string; paras?: string[]; table?: Table; cards?: Card[]; numbered?: boolean; after?: string[]; src: string[] };

const sections: Sec[] = [
  {
    "h": "ゲオのGalaxy Z Flip3 5Gは、ドコモ版とau版の4件で同じ金額でした",
    "paras": [
      "ゲオで「Galaxy Z Flip3」を検索した結果は4件で、ドコモ版SC-54Bが2件、au版SCG12が2件でした。容量はすべて128GBです。当サイトで販路ごとに集計すると、次のとおりです。"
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
          "docomo",
          "SC-54B・128GB",
          "2件",
          "au版と同じ"
        ],
        [
          "au/UQ mobile",
          "SCG12・128GB",
          "2件",
          "ドコモ版と同じ"
        ]
      ]
    },
    "after": [
      "色はクリームとファントムブラックの2色で、色による金額の差はありません。ソフトバンク版とSIMフリー版の行はありませんでした。中古の下限は、どの行も上限の80%です。"
    ],
    "src": [
      "geo"
    ]
  },
  {
    "h": "Galaxy Z Flip3 5Gの価格を掲載している買取の窓口",
    "cards": [
      {
        "t": "ゲオ",
        "d": "ドコモ版とau版の128GBで4件です。未使用と中古で金額が分かれ、中古は上限と下限の幅で表示されています。",
        "href": "/kaitori/geo-kaitori/"
      },
      {
        "t": "にこスマ買取",
        "d": "128GBの1行で、Aグレード（良品）・Bグレード（本体割れ品）・Cグレード（機能不良品）の3段階の金額が表示されています。キャリアによる金額の変更はなく、付属品の有無でも金額は変わらないと記載されています。",
        "href": "/kaitori/nicosuma-kaitori/"
      }
    ],
    "after": [
      "2026年12月8日の確認では、にこスマ買取のAグレードの金額は、ゲオの中古の下限の半分ほどでした。窓口によって金額の差が大きいため、申し込みの前に複数の窓口の金額をご確認ください。"
    ],
    "src": [
      "geo",
      "nico"
    ]
  },
  {
    "h": "ドコモ版は修理受付を終了しており、セキュリティの更新は2026年10月にも配信されています",
    "paras": [
      "ドコモのサポートページでは、Galaxy Z Flip3 5G SC-54Bは故障修理受付（オンライン修理を含む）とソフトウェアアップデートの配信等を終了したと記載されています。あわせて、サポート期間の終了後にソフトウェアアップデートが配信される場合があるとしています。",
      "ソフトウェアアップデート情報のページでは、2026年10月7日から、セキュリティパッチレベルが2026年8月になるセキュリティ更新が提供されています。対象は、2025年7月14日から提供のOSバージョンアップを済ませた端末です。"
    ],
    "src": [
      "dcs",
      "dcu"
    ]
  },
  {
    "h": "Galaxy Z Flip3 5Gの主な仕様",
    "paras": [
      "メインとサブの2つのディスプレイを持つ折りたたみ型の端末です。ドコモの仕様では、次のとおりです。"
    ],
    "table": {
      "head": [
        "項目",
        "Galaxy Z Flip3 5G（SC-54B）"
      ],
      "rows": [
        [
          "高さ",
          "開いた状態 約166mm／閉じた状態 約86mm"
        ],
        [
          "厚さ",
          "開いた状態 約6.9mm／閉じた状態 約15.9mm"
        ],
        [
          "重量（電池含む）",
          "約184g"
        ],
        [
          "メインディスプレイ",
          "約6.7インチ"
        ],
        [
          "サブディスプレイ",
          "約1.9インチ"
        ],
        [
          "CPU",
          "Snapdragon 888"
        ],
        [
          "メモリ／ストレージ",
          "8GB／128GB（外部メモリなし）"
        ],
        [
          "バッテリー容量",
          "3,300mAh"
        ],
        [
          "防水",
          "IPX8"
        ]
      ]
    },
    "src": [
      "spec"
    ]
  },
  {
    "h": "Galaxy Z Flip3 5Gを売る前の手順",
    "numbered": true,
    "cards": [
      {
        "t": "購入先と型番を確かめる",
        "d": "ドコモ版はSC-54B、au版はSCG12です。ゲオでは金額は同じでしたが、行を選ぶときに型番が必要です。"
      },
      {
        "t": "Googleアカウントを削除して初期化する",
        "d": "初期化の前にGoogleアカウントを端末から削除しておくと、受け取った側で端末の保護が働くことを避けられます。",
        "href": "/guide/google-account-android/"
      },
      {
        "t": "SIMカードを抜く",
        "d": "端末を送る前に、nanoUIM（SIMカード）を抜いておきます。"
      },
      {
        "t": "開閉部と2つの画面の状態を確かめる",
        "d": "にこスマ買取では、本体の割れがBグレード、電源が入らないなどの機能不良がCグレードです。メインとサブの両方の画面の表示を確かめておきます。",
        "href": "/situation/kowareta/"
      }
    ],
    "src": [
      "spec",
      "nico"
    ]
  }
];

const faqs = [
  {
    "q": "当サイトにGalaxy Z Flip3 5Gの買取価格は掲載されていますか？",
    "a": "買取店の金額は掲載しておりません。状態や在庫で日々変わるためです。本ページでは、各社の価格ページにどの行があるかと、金額の分かれ方を整理しています。"
  },
  {
    "q": "ドコモ版とau版で金額は違いますか？",
    "a": "ゲオの検索結果では、ドコモ版SC-54Bとau版SCG12は同じ金額でした。にこスマ買取は、キャリアによる金額の変更はないと記載しています（2026年12月8日確認）。"
  },
  {
    "q": "ドコモでまだ修理できますか？",
    "a": "ドコモのサポートページでは、SC-54Bは故障修理受付（オンライン修理を含む）を終了したと記載されています（2026年12月8日確認）。"
  },
  {
    "q": "ソフトバンク版のGalaxy Z Flip3はありますか？",
    "a": "2026年12月8日に確認したゲオの検索結果では、ドコモ版とau版の4件で、ソフトバンク版とSIMフリー版の行はありませんでした。"
  }
];

const related = [
  { href: "/android/galaxy-z-flip4/", label: "Galaxy Z Flip4の買取", desc: "ドコモ版SC-54Cの修理の負担額とFlip3との違い" },
  { href: "/android/galaxy-z-flip5/", label: "Galaxy Z Flip5の買取", desc: "ドコモ版SC-54Dの修理受付の期限とFlip4との違い" },
  { href: "/android/galaxy-z-flip6/", label: "Galaxy Z Flip6の買取", desc: "ドコモ版SC-54Eの修理受付の期限とFlip5との違い" },
  {
    "href": "/android/galaxy/",
    "label": "Galaxyの買取価格の調べ方",
    "desc": "価格一覧654件のシリーズ別・販路別の内訳とSamsung公式の買取り"
  },
  {
    "href": "/android/galaxy-z-fold4/",
    "label": "Galaxy Z Fold4の買取",
    "desc": "ドコモ版SC-55C・au版SCG16の価格の行とAndroid 16対応"
  },
  {
    "href": "/android/galaxy-z-fold6/",
    "label": "Galaxy Z Fold6の買取",
    "desc": "容量・型番の価格の行と「画面割れ」の行"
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
    "href": "/situation/kowareta/",
    "label": "壊れた・起動しない端末の売り方",
    "desc": "故障品の売り方と処分先"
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
          { name: "Galaxy Z Flip3 5Gの買取", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">Galaxy Z Flip3 5G</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          Galaxy Z Flip3 5Gの買取｜SC-54B・SCG12の価格の行と、修理受付・アップデートの状況
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          {"Galaxy Z Flip3 5Gは、サムスン電子製の折りたたみ型のスマートフォンで、ドコモ版SC-54Bの発売日は2021年10月6日です。本ページでは、ゲオ・にこスマ買取の買取価格のページと、NTTドコモの公式ページを2026年12月8日に開いて確認した内容と、ゲオの検索結果を当サイトで集計した結果を整理しています。Galaxy Z Flip3 5Gの買取店の金額は日々変わるため、当サイトでは掲載しておりません。"}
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
          <h2 className="section-title mb-6">Galaxy Z Flip3 5Gの買取についてよくある質問</h2>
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
