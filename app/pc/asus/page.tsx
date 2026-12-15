import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "ASUSの買取｜ゲオの検索結果291件の内訳（ZenFone・ROG Phone・タブレット）、パソコンの対象の記載、ASUSの回収の対象外【2026年12月7日確認】";
const DESC =
  "ASUS（エイスース）の製品を売る前に、ゲオの「ASUS」の検索結果291件の内訳（ZenFone 257件・ROG Phone 16件・タブレット18件、パソコン0件）、パソコン工房・PC WRAPの対象メーカーの記載、ASUSのPC回収の対象外（並行輸入品など）を整理しました（2026年12月7日確認）。";
const PATH = "/pc/asus/";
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
    "label": "ゲオ「ASUS」の買取価格の検索結果",
    "url": "https://buymobile.geo-online.co.jp/mitsumori/?search1=ASUS"
  },
  "pck": {
    "label": "パソコン工房「宅配買取」",
    "url": "https://www.pc-koubou.jp/kaitori/re/"
  },
  "wrap": {
    "label": "PC WRAP「パソコン買取」",
    "url": "https://purchase.pcwrap.com/"
  },
  "asus": {
    "label": "ASUS「対象製品の回収・再資源化」",
    "url": "https://www.asus.com/jp/content/pc-recycle-flow/"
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
    "h": "ゲオの「ASUS」の291件は、すべてスマートフォンとタブレットでした",
    "paras": [
      "ゲオのモバイル買取で「ASUS」を検索した結果は291件で、ZenFoneが257件、ROG Phoneが16件、タブレット（ASUS Pad・MeMO Pad）が18件でした。ノートパソコンやROG Allyは、ゲオの検索結果には表示されません。"
    ],
    "table": {
      "head": [
        "シリーズ（ゲオの表記）",
        "件数",
        "販路"
      ],
      "rows": [
        [
          "ZenFone",
          "257件",
          "SIMフリーが中心（UQモバイル版・楽天モバイル版などを含む）"
        ],
        [
          "ROG Phone",
          "16件",
          "その他（ゲオの販路表記）"
        ],
        [
          "ASUS Pad・Eee Pad（TF101・TF300・TF700Tなど）",
          "15件",
          "Wi-FiモデルとSIMフリー"
        ],
        [
          "MeMO Pad 8 AST21",
          "3件",
          "au"
        ]
      ]
    },
    "after": [
      "ZenFoneの世代別の内訳は、ZenFoneの買取のページで整理しています。"
    ],
    "src": [
      "geo"
    ]
  },
  {
    "h": "ASUSのパソコンは、パソコン工房の対象一覧に名称があり、PC WRAPの選択肢にはありません",
    "paras": [
      "パソコン工房の宅配買取の買取商品一覧では、「Windowsパソコン（10以降のOS搭載機種）」の欄にASUSの名称があります。ポータブルゲーミングPCの欄にも「ROG Ally（ASUS）」が挙がっています。",
      "PC WRAPの査定依頼フォームのメーカー名の選択肢は、Apple・DELL・Fujitsu・HP・Lenovo・Microsoft・NEC・Panasonic・SONY・TOSHIBA・その他で、ASUSの名称はありませんでした。PC WRAPは古い機種や非メーカー品も買取の対象としており、ASUS製品は「その他」を選んで型番を入力する形になります。"
    ],
    "table": {
      "head": [
        "買取店",
        "ASUSの扱い（各社ページの記載）",
        "対象の製品"
      ],
      "rows": [
        [
          "パソコン工房",
          "買取商品一覧にASUS、ROG Ally（ASUS）",
          "Windowsパソコン、ポータブルゲーミングPC"
        ],
        [
          "PC WRAP",
          "メーカー名の選択肢にASUSはなし（「その他」あり）",
          "パソコン（宅配のみ）"
        ],
        [
          "ゲオ",
          "291件（ZenFone・ROG Phone・タブレット）",
          "スマートフォン・タブレット"
        ]
      ]
    },
    "src": [
      "pck",
      "wrap",
      "geo"
    ]
  },
  {
    "h": "売らない場合は、ASUSのPCリサイクルに申し込めます",
    "paras": [
      "ASUSのPCリサイクル案内では、家庭で不要になったASUS製のパソコン・液晶ディスプレイ等は、パソコン3R推進協会の「家庭系PC業界共通回収スキーム」で回収・再資源化すると記載されています。PCリサイクルマークのラベルがなくても、2003年10月以降に購入した製品は申し込みの際に「リサイクルマークあり」を選ぶよう案内しています。",
      "海外向けに出荷された製品と並行輸入品は、この回収プログラムの対象ではありません。"
    ],
    "table": {
      "head": [
        "項目",
        "ASUSの記載"
      ],
      "rows": [
        [
          "回収の対象",
          "ノートパソコン、デスクトップパソコン、液晶一体型パソコン、MiniPC、液晶ディスプレイ"
        ],
        [
          "対象外",
          "海外向け出荷製品、並行輸入品"
        ],
        [
          "問い合わせ",
          "パソコン3R推進協会内 パソコンリサイクル受付センター（044-540-0576、10:00〜17:00）"
        ],
        [
          "事業所のパソコン",
          "「事業系PC業界共通回収スキーム」でWeb経由のみ受付。データ消去は利用者が行う"
        ]
      ]
    },
    "src": [
      "asus",
      "pl"
    ]
  },
  {
    "h": "ASUSの製品を売る前の手順",
    "numbered": true,
    "cards": [
      {
        "t": "製品の種類と型番を確かめる",
        "d": "スマートフォン・タブレットはゲオのような携帯買取の窓口、パソコンはパソコン工房やPC WRAPのようなパソコンの買取の窓口が対象です。ゲオの行は型番ごとに分かれています。"
      },
      {
        "t": "パソコンのスペックを控える",
        "d": "PC WRAPの査定依頼では、メーカー・型番・動作状態・外観の状態・付属品の有無などを入力します。古い機種や故障品は、CPU・HDD・メモリの詳細も伝えます。"
      },
      {
        "t": "Googleアカウントを削除して初期化する",
        "d": "ZenFoneやASUSのタブレットは、初期化の前にGoogleアカウントを端末から削除しておきます。",
        "href": "/guide/google-account-android/"
      },
      {
        "t": "パソコンのデータを消去する",
        "d": "買取店がデータ消去を行う場合でも、手放す前に自分で初期化しておくと、手元を離れたあとの心配を減らせます。",
        "href": "/guide/pc-storage-shokyo/"
      }
    ],
    "src": [
      "geo",
      "wrap"
    ]
  }
];

const faqs = [
  {
    "q": "当サイトにASUS製品の買取価格は掲載されていますか？",
    "a": "買取店の金額は掲載しておりません。機種・構成と状態で分かれ、日々更新されるためです。本ページでは、各社の対象の記載と、売らない場合の回収の窓口を整理しています。"
  },
  {
    "q": "ゲオでASUSのノートパソコンは売れますか？",
    "a": "ゲオのモバイル買取で「ASUS」を検索した結果は291件で、すべてスマートフォン（ZenFone・ROG Phone）とタブレットでした（2026年12月7日確認）。パソコンは、パソコンの買取を受け付けている会社の条件をご確認ください。"
  },
  {
    "q": "ROG Allyはどこで売れますか？",
    "a": "パソコン工房の宅配買取の買取商品一覧では、ポータブルゲーミングPCの欄に「ROG Ally（ASUS）」が挙がっています（2026年12月7日確認）。価格表の内訳と型番は、ROG Allyの買取のページで整理しています。"
  },
  {
    "q": "並行輸入したASUSのパソコンもASUSの回収に出せますか？",
    "a": "ASUSのPCリサイクル案内では、海外向け出荷製品と並行輸入品は回収プログラムの対象ではないと記載されています（2026年12月7日確認）。お住まいの自治体の回収方法をご確認ください。"
  }
];

const related = [
  {
    "href": "/android/zenfone/",
    "label": "ZenFone（ゼンフォン）の買取",
    "desc": "価格一覧の世代別内訳と型番で行を選ぶ方法"
  },
  {
    "href": "/pc/rog-ally/",
    "label": "ROG Allyの買取",
    "desc": "パソコン工房の価格表の内訳と5つの型番"
  },
  {
    "href": "/pc/",
    "label": "Windows PC・ノートPCの買取",
    "desc": "データ消去の責任と売却前の判断"
  },
  {
    "href": "/pc/hp/",
    "label": "HPパソコンの買取",
    "desc": "対象メーカーの記載と日本HPの回収"
  },
  {
    "href": "/pc/dynabook/",
    "label": "dynabook（ダイナブック）の買取",
    "desc": "買取店の「東芝」の記載とメーカー回収"
  },
  {
    "href": "/tablet/",
    "label": "タブレットの買取",
    "desc": "iPad・Androidタブレットを売る前の確認"
  },
  {
    "href": "/kaitori/pc-koubou/",
    "label": "パソコン工房",
    "desc": "宅配買取の対象と条件"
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
          { name: "ASUSの買取", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">ASUS</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          ASUS（エイスース）の買取｜スマホ・タブレットとパソコンで分かれる買取店の扱い
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          {"ASUSは、ZenFoneやROG Phoneなどのスマートフォン、タブレット、ノートパソコン、ポータブルゲーミングPCのROG Allyを販売しています。買取店によって、扱っている製品の種類が異なります。本ページでは、ゲオ、パソコン工房、PC WRAP、ASUS、パソコン3R推進協会の公式ページを2026年12月7日に開いて確認した内容を整理しています。ASUS製品の買取店の金額は当サイトでは掲載しておりません。"}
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
          <h2 className="section-title mb-6">ASUSの買取についてよくある質問</h2>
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
