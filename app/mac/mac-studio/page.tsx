import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "Mac Studioの買取｜年式・チップごとの部品番号と、価格表6件の掲載範囲【2026年12月6日確認】";
const DESC =
  "Mac Studioの年式・チップ・機種ID・部品番号（Apple公式）と、Mac買取ネットの価格表6件を照合しました。価格表は2022年・2023年・2025年モデルの各2件で、2026年のM5モデルの行はありません。Apple Trade Inの見積もり方も整理しています（2026年12月6日確認）。";
const PATH = "/mac/mac-studio/";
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
  "id": {
    "label": "Apple サポート「Mac Studioのモデルを調べる」",
    "url": "https://support.apple.com/ja-jp/102231"
  },
  "mkn": {
    "label": "Mac買取ネット「Mac Studioの買取価格表」",
    "url": "https://www.mac-kaitori.net/buy/mac-studio-price"
  },
  "ti": {
    "label": "Apple「Apple Trade In」（2026年12月16日確認）",
    "url": "https://www.apple.com/jp/shop/trade-in"
  }
};

type Table = { head: string[]; rows: string[][] };
type Card = { t: string; d: string; href?: string };
type Sec = { h: string; paras?: string[]; table?: Table; cards?: Card[]; numbered?: boolean; after?: string[]; src: string[] };

const sections: Sec[] = [
  {
    "h": "Mac買取ネットの価格表は6件で、2022年・2023年・2025年モデルが2件ずつでした",
    "paras": [
      "Mac買取ネットの「Mac Studioの買取価格表」に掲載されている行は6件で、Early 2022（M1 Max・M1 Ultra）、Mid 2023（M2 Max・M2 Ultra）、Early 2025（M4 Max・M3 Ultra）が2件ずつでした。Appleの一覧にある2026年のMac Studio（M5 Max・M5 Ultra）の行はありません。どの行も、新品と中古品の買取上限金額が同じ金額で表示されています。",
      "価格表に掲載されている構成は、チップごとに1つずつです。メモリやSSDの容量が表の構成と異なる場合は、同じページの自動見積もりで確認する形になります。"
    ],
    "table": {
      "head": [
        "価格表の部品番号",
        "価格表の構成",
        "Appleの一覧での年式・チップ",
        "機種ID"
      ],
      "rows": [
        [
          "MJMV3J/A",
          "M1 Max 10コア／32GB／SSD 512GB",
          "Mac Studio（2022）M1 Max",
          "Mac13,1"
        ],
        [
          "MJMW3J/A",
          "M1 Ultra 20コア／64GB／SSD 1TB",
          "Mac Studio（2022）M1 Ultra",
          "Mac13,2"
        ],
        [
          "MQH73J/A",
          "M2 Max 12コア／32GB／SSD 512GB",
          "Mac Studio（2023）M2 Max",
          "Mac14,13"
        ],
        [
          "MQH63J/A",
          "M2 Ultra 24コア／64GB／SSD 1TB",
          "Mac Studio（2023）M2 Ultra",
          "Mac14,14"
        ],
        [
          "MU963J/A",
          "M4 Max 14コア／36GB／SSD 512GB",
          "Mac Studio（2025）M4 Max",
          "Mac16,9"
        ],
        [
          "MU973J/A",
          "M3 Ultra 28コア／96GB／SSD 1TB",
          "Mac Studio（2025）M3 Ultra",
          "Mac15,14"
        ]
      ]
    },
    "after": [
      "M1 Maxの行の部品番号は、価格表ではMJMV3J/A、Appleの一覧ではMJMV2xx/aと表記されています。そのほかの5件は、Appleの一覧の部品番号と一致しました。"
    ],
    "src": [
      "mkn",
      "id"
    ]
  },
  {
    "h": "Appleの一覧にあるMac Studioの8モデル",
    "paras": [
      "Appleの「Mac Studioのモデルを調べる」には8モデルが掲載され、最終対応のオペレーティングシステムはいずれもmacOS 27 Golden Gateと記載されています。前面ポートは、Maxチップのモデルが USB-Cポート2基、UltraチップのモデルがThunderbolt 4またはThunderbolt 5ポート2基です。"
    ],
    "table": {
      "head": [
        "年式",
        "チップ",
        "前面ポート",
        "機種ID"
      ],
      "rows": [
        [
          "2026",
          "M5 Ultra",
          "Thunderbolt 5ポート2基",
          "Mac17,15"
        ],
        [
          "2026",
          "M5 Max",
          "USB-Cポート2基",
          "Mac17,14"
        ],
        [
          "2025",
          "M3 Ultra",
          "Thunderbolt 5ポート2基",
          "Mac15,14"
        ],
        [
          "2025",
          "M4 Max",
          "USB-Cポート2基",
          "Mac16,9"
        ],
        [
          "2023",
          "M2 Ultra",
          "Thunderbolt 4ポート2基",
          "Mac14,14"
        ],
        [
          "2023",
          "M2 Max",
          "USB-Cポート2基",
          "Mac14,13"
        ],
        [
          "2022",
          "M1 Ultra",
          "Thunderbolt 4ポート2基",
          "Mac13,2"
        ],
        [
          "2022",
          "M1 Max",
          "USB-Cポート2基",
          "Mac13,1"
        ]
      ]
    },
    "src": [
      "id"
    ]
  },
  {
    "h": "Mac Studioを扱う買取・下取りの窓口",
    "cards": [
      {
        "t": "Mac買取ネット",
        "d": "Mac Studioの価格表に6件の行があり、新品と中古品の買取上限金額が表示されています。M5 Max・M5 Ultraの行は掲載されていませんでした。",
        "href": "/kaitori/mac-kaitori-net/"
      },
      {
        "t": "Apple Trade In",
        "d": "下取りで新しいMacが11,000円〜221,000円割引になると記載されています（2026年12月16日確認）。シリーズ別の最大額が示されているのはMacBook Pro・MacBook Air・iMac・Mac miniの4つで、Mac Studioの額は載っていません。公式ページでシリアル番号を入力して見積もります。見積もり額は概算で、新しいデバイスの購入が条件です。",
        "href": "/kaitori/apple-trade-in/"
      }
    ],
    "src": [
      "mkn",
      "ti"
    ]
  },
  {
    "h": "Mac Studioを売る前の手順",
    "numbered": true,
    "cards": [
      {
        "t": "モデル名とチップを確かめる",
        "d": "Appleメニューの「このMacについて」で、モデル名を確認できます。MaxとUltraは前面ポートの種類でも見分けられます（Appleの一覧の記載）。"
      },
      {
        "t": "部品番号と構成を価格表の行と照合する",
        "d": "価格表の行はチップごとに1つの構成です。メモリやSSDの容量が異なる場合は、自動見積もりで確認します。"
      },
      {
        "t": "データを消去してから送る",
        "d": "消去の手順は、データ消去のページで整理しています。本体を初期化してから送ります。",
        "href": "/guide/data-shokyo/"
      }
    ],
    "src": [
      "id",
      "mkn"
    ]
  }
];

const faqs = [
  {
    "q": "当サイトにMac Studioの買取価格は掲載されていますか？",
    "a": "買取店の価格は掲載しておりません。構成と状態で分かれ、日々更新されるためです。本ページでは、価格表の掲載範囲とAppleの一覧との照合結果を整理しています。"
  },
  {
    "q": "2026年のMac Studio（M5 Max・M5 Ultra）は価格表にありますか？",
    "a": "Mac買取ネットの価格表の6件に、M5 Max・M5 Ultraの行はありませんでした（2026年12月6日確認）。Appleの一覧には2026年のモデルとして掲載されています。"
  },
  {
    "q": "Apple Trade InでのMac Studioの下取り額はいくらですか？",
    "a": "Apple Trade Inのページには、Mac Studioの下取り額は載っていません（2026年12月16日確認）。公式ページでシリアル番号を入力して見積もります。見積もり額は概算で、実際の下取り額は見積もり額を下回る場合があるとされています。"
  },
  {
    "q": "MaxチップとUltraチップはどう見分けますか？",
    "a": "Appleの一覧では、Maxチップのモデルは前面にUSB-Cポート2基、UltraチップのモデルはThunderbolt 4またはThunderbolt 5ポート2基です。「このMacについて」でもチップを確認できます（2026年12月6日確認）。"
  }
];

const related = [
  {
    "href": "/mac/",
    "label": "Macの買取",
    "desc": "モデルごとの確認項目と買取の窓口"
  },
  {
    "href": "/mac/mac-mini/",
    "label": "Mac miniの買取",
    "desc": "部品番号で確かめる年式と価格表の掲載範囲"
  },
  {
    "href": "/mac/mac-pro/",
    "label": "Mac Proの買取",
    "desc": "年式ごとの部品番号・最終対応macOSと価格表の掲載範囲"
  },
  {
    "href": "/kaitori/mac-kaitori-net/",
    "label": "Mac買取ネット",
    "desc": "Mac専門の宅配買取の条件"
  },
  {
    "href": "/kaitori/apple-trade-in/",
    "label": "Apple Trade In",
    "desc": "Appleの下取りの条件"
  },
  {
    "href": "/guide/data-shokyo/",
    "label": "データ消去の手順",
    "desc": "売る前に行うデータの消去"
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
          { name: "Macの買取", path: "/mac/" },
          { name: "Mac Studioの買取", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">Mac Studio</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          Mac Studioの買取｜チップごとの部品番号と、価格表に掲載されている構成
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          {"Mac Studioは、Appleのデスクトップ型のMacです。本ページでは、Apple、Mac買取ネットの公式ページを2026年12月6日に開いて確認した内容と、価格表の部品番号をAppleの一覧と照合した結果を整理しています。Mac Studioの買取店の金額は当サイトでは掲載しておりません。"}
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
          <h2 className="section-title mb-6">Mac Studioの買取についてよくある質問</h2>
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
