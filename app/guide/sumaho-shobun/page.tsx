import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "スマホの処分方法｜携帯電話会社のショップの無料回収・市区町村の小型家電回収・Appleのリサイクルと、出す前のデータ消去【2026年12月15日確認】";
const DESC =
  "使わなくなったスマホの処分方法を、各社ショップでの無償回収（モバイル・リサイクル・ネットワーク）、ドコモ・auの店頭回収の条件、Appleのリサイクル、市区町村の小型家電回収に分けて、公式の記載で整理しました。ごみに混ぜない理由と出す前の準備も掲載しています（2026年12月15日確認）。";
const PATH = "/guide/sumaho-shobun/";
const CHECKED = "2026年12月15日";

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
  datePublished: "2026-12-15",
  dateModified: "2026-12-15",
  mainEntityOfPage: `${SITE_URL}${PATH}`,
  author: { "@type": "Organization", name: OPERATOR.name },
  publisher: { "@type": "Organization", name: SITE_NAME },
};

const SRC: Record<string, { label: string; url: string }> = {
  "mrn": {
    "label": "モバイル・リサイクル・ネットワーク「MRNの概要」",
    "url": "https://www.tca.or.jp/mobile-recycle/gaiyo/"
  },
  "mrnp": {
    "label": "モバイル・リサイクル・ネットワーク「個人情報保護の取組み」",
    "url": "https://www.tca.or.jp/mobile-recycle/privacy/"
  },
  "mrnr": {
    "label": "モバイル・リサイクル・ネットワーク「これまでの回収実績」",
    "url": "https://www.tca.or.jp/mobile-recycle/result/"
  },
  "docomo": {
    "label": "NTTドコモ「ドコモ ケータイリサイクル」",
    "url": "https://www.docomo.ne.jp/corporate/csr/ecology/resources/recycle/"
  },
  "au": {
    "label": "au「リサイクルへの取り組み」",
    "url": "https://www.au.com/mobile/recycle/"
  },
  "apple": {
    "label": "Apple「Appleのリサイクルプログラム」",
    "url": "https://www.apple.com/jp/recycling/"
  },
  "env": {
    "label": "環境省「小型家電リサイクル法が始まりました！」パンフレット（PDF）",
    "url": "https://www.env.go.jp/content/900535615.pdf"
  },
  "lib": {
    "label": "環境省「リチウムイオン電池関係」",
    "url": "https://www.env.go.jp/recycle/waste/lithium_1/index.html"
  }
};

type Table = { head: string[]; rows: string[][] };
type Card = { t: string; d: string; href?: string };
type Sec = { h: string; paras?: string[]; table?: Table; cards?: Card[]; numbered?: boolean; after?: string[]; src: string[] };

const sections: Sec[] = [
  {
    "h": "スマホを無料で回収している主な窓口",
    "paras": [
      "スマホを手放す窓口ごとに、公式ページに記載されている回収の条件を当サイトで整理すると、次のとおりです。"
    ],
    "table": {
      "head": [
        "窓口",
        "回収する場所",
        "費用",
        "公式ページの記載"
      ],
      "rows": [
        [
          "モバイル・リサイクル・ネットワーク（MRN）",
          "全国にある各社のショップ",
          "無償",
          "携帯電話の本体・電池・充電器を回収。いつでも、どんなに古い機種でも受け付ける"
        ],
        [
          "ドコモ",
          "全国のドコモショップ・d garden",
          "無料",
          "スマートフォン・タブレット・ガラケーが対象。下取りプログラムではないため、ポイントの進呈はない"
        ],
        [
          "au",
          "au Style／auショップ・UQスポット・トヨタ au取扱店など",
          "無料",
          "故障している端末も回収。回収した電話機・充電器は返却できない。iPadは対象外"
        ],
        [
          "Apple",
          "お近くのApple Store（宅配でのリサイクルの申し込みも可）",
          "MacとiPadは無料と記載",
          "iPhoneを含むApple製品が対象。使用済製品の買取りを行う下取りプログラムではない"
        ],
        [
          "市区町村",
          "回収ボックス・ピックアップ回収・ステーション回収など",
          "市区町村による",
          "2013年4月に始まった小型家電リサイクル法による回収。回収方法と対象品目は市区町村で異なる"
        ]
      ]
    },
    "after": [
      "どの窓口も、回収した端末は返却しない、またはデータの消去は利用者が行うと案内しています。持ち込む前に、下の「出す前にやること」を済ませておきます。"
    ],
    "src": [
      "mrn",
      "docomo",
      "au",
      "apple",
      "env"
    ]
  },
  {
    "h": "携帯電話会社のショップでの回収と、データの扱い",
    "paras": [
      "MRNは、携帯電話事業者を中心とした回収・再資源化の取組みです。持ち込まれた端末は、専用の穴あけ機による物理的な破壊や、鍵のかかる保管箱への収納によって、第三者による再利用や盗難を防ぐとしています。"
    ],
    "cards": [
      {
        "t": "ドコモショップ",
        "d": "店頭に持ち込まれた携帯電話は、専用の破砕工具で、お客さまの目の前でボタンに穴をあけて操作できない状態にします。電池を取り外せないスマートフォンやタブレットは、安全面を考慮し、穴あけを行いません。端末内の情報は、お客さま自身で消去します。"
      },
      {
        "t": "auショップ・au Style",
        "d": "回収したスマートフォン・携帯電話は、破砕器具で基板に穴をあけ、個人情報の漏えいを防ぐと案内しています。オールリセット（初期化）はお客さま自身で行います。電源が入らない端末はリセット不要と記載されています。"
      }
    ],
    "after": [
      "ドコモは、「ケータイ補償サービス」「smartあんしん補償」などの補償サービスを契約中の場合は、事前に解約の手続きをするよう案内しています。「いつでもカエドキプログラム」などのプログラムを契約中の端末は、回収に出すとそのプログラムを利用できなくなります。"
    ],
    "src": [
      "mrnp",
      "docomo",
      "au"
    ]
  },
  {
    "h": "スマホを燃えないごみ・燃えるごみに混ぜない理由",
    "paras": [
      "スマホにはリチウムイオン電池が入っています。環境省は、リチウムイオン電池は強い衝撃や高温で発火することがあり、廃棄物処理施設等で火災等が発生していると説明しています。家庭から出す場合は、お住まいの市区町村のごみ捨てのルールに従います。",
      "環境省の小型家電リサイクル法のパンフレットでは、家庭から廃家電などの廃棄物を回収するには市区町村の「一般廃棄物処理業」の許可や委託が必要で、「産業廃棄物処理業」や「古物商」の許可では家庭の廃棄物を回収できないと説明しています。街中を巡回する無許可の回収業者は利用せず、不明な点は市区町村に問い合わせるよう案内しています。"
    ],
    "src": [
      "lib",
      "env"
    ]
  },
  {
    "h": "スマホを出す前にやること",
    "numbered": true,
    "paras": [
      "各窓口の公式ページの案内を、出す前の順番に並べると次のとおりです。"
    ],
    "cards": [
      {
        "t": "データを新しい端末へ移す",
        "d": "MRNは、リセット（初期化）した端末からはデータを取り出せないため、必要なデータの移行を先に済ませるよう案内しています。"
      },
      {
        "t": "補償サービス・プログラムの契約を確かめる",
        "d": "ドコモは、補償サービスを契約中の端末は事前の解約を、各種プログラムを契約中の端末は利用できなくなる点の確認を求めています。",
        "href": "/guide/carrier-shitadori/"
      },
      {
        "t": "SIMカードとメモリーカードを抜く",
        "d": "ドコモは、SIMカードやメモリーカードの抜き忘れによるデータの返却はできないとしています。"
      },
      {
        "t": "端末を初期化する",
        "d": "MRNは端末のリセット（初期化）を強く勧めています。ドコモ・auとも、データの消去・オールリセットはお客さま自身で行うよう案内しています。Appleも、リサイクルに出す製品のデータは、引き渡しまでにお客様の責任ですべて消去する必要があるとしています。",
        "href": "/guide/data-shokyo/"
      }
    ],
    "src": [
      "mrnp",
      "docomo",
      "au",
      "apple"
    ]
  },
  {
    "h": "MRNが回収した端末の数（令和7年度）",
    "paras": [
      "MRNが公表している令和7年度の回収実績は、次のとおりです。"
    ],
    "table": {
      "head": [
        "区分",
        "回収台数",
        "重量"
      ],
      "rows": [
        [
          "本体",
          "3,187千台",
          "329t"
        ],
        [
          "電池",
          "3,420千台",
          "128t"
        ],
        [
          "充電器",
          "974千台",
          "65t"
        ]
      ]
    },
    "after": [
      "MRNは、平成13年からの24年間で約1億6000万台の使用済み端末を回収したとしています。"
    ],
    "src": [
      "mrnr",
      "mrn"
    ]
  }
];

const faqs = [
  {
    "q": "壊れて電源が入らないスマホも回収してもらえますか？",
    "a": "auは、故障している端末も回収しており、電源が入らない端末はリセット不要と案内しています。MRNは、いつでも、どんなに古い機種でも受け付けるとしています。"
  },
  {
    "q": "回収に出したスマホは、あとから返してもらえますか？",
    "a": "返却されません。ドコモは、回収した携帯電話は返却できず、記録されたデータも利用できなくなると案内しています。auも、回収した電話機・充電器は返却できないとしています。"
  },
  {
    "q": "店頭回収に出すと、ポイントや代金はもらえますか？",
    "a": "ドコモ ケータイリサイクルは下取りプログラムではないため、ポイントの進呈はないと案内されています。Appleのリサイクルプログラムも、使用済製品の買取りを行う下取りプログラムではないと記載されています。代金を受け取りたい場合は、下取りや買取を検討します。"
  },
  {
    "q": "スマホを燃えないごみに出してもよいですか？",
    "a": "スマホにはリチウムイオン電池が入っており、環境省は廃棄物処理施設等で火災等が発生していると説明しています。お住まいの市区町村のごみ捨てのルールに従い、小型家電の回収や携帯電話会社のショップでの回収を利用します。"
  }
];

const related = [
  {
    "href": "/situation/kowareta/",
    "label": "壊れたスマホの売り方",
    "desc": "画面割れ・電源が入らない端末の受付条件"
  },
  {
    "href": "/guide/shitadori-hikaku/",
    "label": "下取りと買取のどちらが得か",
    "desc": "キャリア下取り・Apple Trade In・買取店の違い"
  },
  {
    "href": "/guide/data-shokyo/",
    "label": "スマホ・PCを売る前のデータ消去",
    "desc": "iPhone・Android・Windows・Mac別の手順"
  },
  {
    "href": "/guide/tablet-shobun/",
    "label": "タブレットの処分方法",
    "desc": "iPad・Androidタブレットを回収する窓口"
  },
  {
    "href": "/guide/pc-shobun/",
    "label": "パソコンの処分方法",
    "desc": "メーカーの無償回収（PCリサイクルマーク）と小型家電回収"
  },
  {
    "href": "/guide/osaifu-keitai/",
    "label": "おサイフケータイ・電子マネーの移行",
    "desc": "初期化前に済ませる順番"
  },
  {
    "href": "/guide/sumaho-jumyou/",
    "label": "スマホの寿命は何年か",
    "desc": "平均使用年数とOSサポート期間"
  },
  {
    "href": "/situation/houjin/",
    "label": "法人のPC・スマホの一括処分",
    "desc": "データ消去証明と台数対応の確認事項"
  },
  {
    "href": "/guide/akarom/",
    "label": "赤ロムのスマホは買取できるか",
    "desc": "ネットワーク利用制限「×」「△」の買取店ごとの扱い"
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
          { name: "スマホの処分方法", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">DISPOSAL</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          スマホの処分方法｜無料で回収する窓口と、出す前にやること
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          {"使わなくなったスマホは、携帯電話会社のショップで無料で回収しています。モバイル・リサイクル・ネットワーク（MRN）は、本体・電池・充電器を各社のショップで無償で回収しており、どんなに古い機種でも受け付けると案内しています。このほか、市区町村の小型家電の回収や、Apple製品であればAppleのリサイクルプログラムも使えます。回収された端末は返却されないため、データの移行と消去を済ませてから持ち込みます。本ページは、各窓口の公式ページを2026年12月15日に開いて確認した内容をまとめたものです。売れる状態の端末は、買取や下取りに出す方法もあります。"}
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
          <h2 className="section-title mb-6">スマホの処分についてよくある質問</h2>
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
