import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "DELL（デル）の買取｜対象に挙げる買取店の記載、ゲオの検索結果はタブレット3件、売らない場合の回収窓口【2026年12月6日確認】";
const DESC =
  "DELL（デル）のパソコン・タブレットを売る前に確認したい、買取店の対象メーカーの記載（PC WRAP・パソコン工房）、ゲオの検索結果（Venueタブレット3件のみ）、Windows 10のサポート終了、売らない場合のパソコン3R推進協会の窓口を整理しました（2026年12月6日確認）。";
const PATH = "/pc/dell/";
const CHECKED = "2026年12月6日";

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
  datePublished: "2026-12-06",
  dateModified: "2026-12-06",
  mainEntityOfPage: `${SITE_URL}${PATH}`,
  author: { "@type": "Organization", name: OPERATOR.name },
  publisher: { "@type": "Organization", name: SITE_NAME },
};

const SRC: Record<string, { label: string; url: string }> = {
  "wrap": {
    "label": "PC WRAP「パソコン買取」",
    "url": "https://www.pcwrap.com/purchase/"
  },
  "pck": {
    "label": "パソコン工房「宅配買取」",
    "url": "https://www.pc-koubou.jp/kaitori/re/"
  },
  "geo": {
    "label": "ゲオ「DELL」の買取価格の検索結果",
    "url": "https://buymobile.geo-online.co.jp/mitsumori/?search1=DELL"
  },
  "pl": {
    "label": "パソコン3R推進協会「メーカー等受付窓口一覧」",
    "url": "https://www.pc3r.jp/home/partner_list.html"
  },
  "mark": {
    "label": "パソコン3R推進協会「PCリサイクルマークについて」",
    "url": "https://www.pc3r.jp/home/pcrecycle_mark.html"
  },
  "ms": {
    "label": "Microsoft Learn「Windows 10 Home and Pro」ライフサイクル",
    "url": "https://learn.microsoft.com/ja-jp/lifecycle/products/windows-10-home-and-pro"
  }
};

type Table = { head: string[]; rows: string[][] };
type Card = { t: string; d: string; href?: string };
type Sec = { h: string; paras?: string[]; table?: Table; cards?: Card[]; numbered?: boolean; after?: string[]; src: string[] };

const sections: Sec[] = [
  {
    "h": "DELLの名前を対象に挙げているのはPC WRAPで、パソコン工房の一覧には名前がありません",
    "paras": [
      "PC WRAPの査定依頼フォームでは、メーカー名の選択肢にDELLがあります。パソコン工房の宅配買取の買取商品一覧は、「Windowsパソコン（10以降のOS搭載機種）」にSONY・富士通・NEC・東芝・Panasonic・HP・lenovo・ASUS・Acer等を掲載しており、DELLの名称はありませんでした（末尾は「Acer等」）。",
      "ゲオのモバイル買取で「DELL」を検索した結果は3件で、すべてVenueシリーズのタブレットでした。DELLのノートパソコン・デスクトップパソコンは、ゲオの検索結果には表示されません。"
    ],
    "table": {
      "head": [
        "買取店",
        "DELLの扱い（各社ページの記載）",
        "受付の方法"
      ],
      "rows": [
        [
          "PC WRAP",
          "査定依頼フォームのメーカー名にDELL",
          "宅配のみ（直接持ち込みの受付なし）"
        ],
        [
          "パソコン工房",
          "対象一覧にDELLの名称なし（「Acer等」）",
          "宅配買取"
        ],
        [
          "ゲオ",
          "検索結果3件はすべてVenueタブレット",
          "モバイル買取（スマートフォン・タブレット）"
        ]
      ]
    },
    "src": [
      "wrap",
      "pck",
      "geo"
    ]
  },
  {
    "h": "ゲオの検索結果に表示されたDELLの3件",
    "table": {
      "head": [
        "ゲオの検索結果の機種名",
        "販路（ゲオの表記）"
      ],
      "rows": [
        [
          "DELL Venue 10 4G[32GB] SIMフリー ブラック",
          "その他"
        ],
        [
          "DELL Venue 10[32GB] Wi-Fiモデル ブラック",
          "その他"
        ],
        [
          "DELL Venue 8 3840 16GB",
          "その他"
        ]
      ]
    },
    "after": [
      "Venue 10の2件（4G版とWi-Fi版）は同じ金額で表示されていました。"
    ],
    "src": [
      "geo"
    ]
  },
  {
    "h": "PC WRAPの宅配買取の条件",
    "paras": [
      "PC WRAPは、査定額が3,001円以上の場合は送料無料・着払いで受け付け、3,000円以下の場合は元払いでの発送を求めています。着払いで送った場合は、送料を査定額から相殺するとしています。",
      "古い機種や故障しているパソコンも買取の対象としており、査定依頼の際にCPU・HDD・メモリなどの詳細なスペックを知らせるよう案内しています。CRT（ブラウン管）モニタ、プリンター、ルーター、マザーボードやメモリ・ストレージなどのパーツ類は買取の対象外です。引き取ったパソコンは、最初にデータ消去作業を行うとしています。"
    ],
    "src": [
      "wrap"
    ]
  },
  {
    "h": "DELLのパソコンを売る前の手順",
    "numbered": true,
    "cards": [
      {
        "t": "モデル名とスペックを控える",
        "d": "PC WRAPの査定依頼では、メーカー・型番・動作状態・外観の状態・付属品の有無などを入力します。古い機種や故障品は、CPU・HDD・メモリの詳細も伝えます。"
      },
      {
        "t": "Windowsのバージョンを確かめる",
        "d": "パソコン工房の対象は「10以降のOS搭載機種」です。Microsoftのライフサイクルのページでは、Windows 10 Home・Proのサポートは2025年10月14日に終了しています。",
        "href": "/pc/"
      },
      {
        "t": "データを消去する",
        "d": "買取店がデータ消去を行う場合でも、手放す前に自分で初期化しておくと、手元を離れたあとの心配を減らせます。",
        "href": "/guide/pc-storage-shokyo/"
      },
      {
        "t": "付属品をそろえる",
        "d": "PC WRAPは、マウス・キーボード・リカバリーCD等の付属品の同梱を求めています。"
      }
    ],
    "src": [
      "wrap",
      "pck",
      "ms"
    ]
  },
  {
    "h": "売らない場合は、パソコン3R推進協会の受付センターに申し込めます",
    "paras": [
      "パソコン3R推進協会の「メーカー等受付窓口一覧」では、デル・テクノロジーズ（株）の問い合わせ窓口はパソコンリサイクル受付センター（電話044-540-0576、月〜金10:00〜17:00、土日祝と同センター指定の休日を除く）と記載されています。",
      "PCリサイクルマークは2003年10月以降に販売された家庭向けパソコンに貼付されており、マークの付いたパソコンは、廃棄の際に新たな料金の負担はありません。マークのないパソコン（2003年9月までに購入された製品）は、回収再資源化料金の負担が必要です。"
    ],
    "src": [
      "pl",
      "mark"
    ]
  }
];

const faqs = [
  {
    "q": "当サイトにDELLの買取価格は掲載されていますか？",
    "a": "買取店の価格は掲載しておりません。構成と状態で分かれ、日々更新されるためです。本ページでは、各社の対象の記載と、売らない場合の回収の窓口を整理しています。"
  },
  {
    "q": "ゲオでDELLのノートパソコンは売れますか？",
    "a": "ゲオのモバイル買取で「DELL」を検索した結果は3件で、すべてVenueシリーズのタブレットでした（2026年12月6日確認）。パソコンは、パソコンの買取を受け付けている会社の条件をご確認ください。"
  },
  {
    "q": "パソコン工房でDELLのパソコンは売れますか？",
    "a": "パソコン工房の買取商品一覧にDELLの名称はなく、掲載されているメーカー名の末尾は「Acer等」です（2026年12月6日確認）。対象かどうかは、申し込み前にパソコン工房へご確認ください。"
  },
  {
    "q": "壊れたDELLのパソコンも買い取ってもらえますか？",
    "a": "PC WRAPは、古い機種や故障しているパソコンも買取の対象としています。査定依頼の際に、CPU・HDD・メモリなどの詳細なスペックを知らせるよう案内しています（2026年12月6日確認）。"
  }
];

const related = [
  {
    "href": "/pc/",
    "label": "Windows PC・ノートPCの買取",
    "desc": "データ消去の責任と売却前の判断"
  },
  {
    "href": "/pc/lenovo/",
    "label": "Lenovo（レノボ）の買取",
    "desc": "PCの受付状況とタブレットの価格一覧の内訳"
  },
  {
    "href": "/pc/letsnote/",
    "label": "レッツノート（Let's note）の買取",
    "desc": "対象メーカーの記載とリカバリーでのSSD消去"
  },
  {
    "href": "/kaitori/pcwrap/",
    "label": "PC WRAP（ピーシーラップ）",
    "desc": "送料・返送料・入金・データ消去の条件"
  },
  {
    "href": "/guide/pc-storage-shokyo/",
    "label": "PCのストレージ消去",
    "desc": "売却前のデータ消去の方法"
  },
  {
    "href": "/situation/kowareta/",
    "label": "壊れた・起動しない端末の売り方",
    "desc": "起動しないPCのデータリスクと処分先"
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
          { name: "DELL（デル）の買取", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">DELL</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          DELL（デル）の買取｜買取店ごとの対象の記載と、売らない場合の回収の窓口
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          {"DELLのパソコンは、買取店によって対象メーカーとしての記載のされ方が異なります。本ページでは、PC WRAP、パソコン工房、ゲオ、パソコン3R推進協会、Microsoftの公式ページを2026年12月6日に開いて確認した内容を整理しています。デル・テクノロジーズの公式のリサイクルのページは、当サイトの確認時にアクセスが拒否されたため、パソコン3R推進協会の窓口一覧の記載を掲載しています。DELLの買取店の金額は当サイトでは掲載しておりません。"}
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
          <h2 className="section-title mb-6">DELLの買取についてよくある質問</h2>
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
