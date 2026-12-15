import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "iPhone 8 Plusの買取｜128GBはネットオフに選択肢なし、ゲオ78件の容量・SIMロック別の内訳【2026年12月16日確認】";
const DESC =
  "iPhone 8 Plusの買取について、ゲオの価格一覧78件の容量・SIMロック別の分かれ方、ネットオフとにこスマ買取の容量の扱い、色で異なるAppleの修理の区分、iPhone 8との見分け方を整理しました（2026年12月16日確認）。";
const PATH = "/iphone/iphone-8-plus/";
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
    "label": "ゲオ「iPhone8Plusの買取価格一覧」",
    "url": "https://buymobile.geo-online.co.jp/mitsumori/?model_name=iPhone8Plus"
  },
  "net": {
    "label": "ネットオフ「iPhone 8 Plus 買取」",
    "url": "https://www.netoff.co.jp/mobilebuy/smartphone/iphone/iphone8/iphone8plus.html"
  },
  "nico": {
    "label": "にこスマ買取「iPhone 8 Plusの買取価格一覧」",
    "url": "https://www.nicosuma.com/sell/smartphone/iphone/iphone-8-plus"
  },
  "crit": {
    "label": "ネットオフ「買取基準と減額目安」",
    "url": "https://www.netoff.co.jp/mobilebuy/criteria/"
  },
  "id": {
    "label": "Apple サポート「iPhoneのモデルを識別する」",
    "url": "https://support.apple.com/ja-jp/108044"
  },
  "vin": {
    "label": "Apple サポート「保証期限の切れたApple製品の修理サービスを受ける」",
    "url": "https://support.apple.com/ja-jp/102772"
  },
  "sell": {
    "label": "Apple サポート「iPhoneやiPadを売却、譲渡、下取りに出す前にやっておくべきこと」",
    "url": "https://support.apple.com/ja-jp/109511"
  },
  "unlock": {
    "label": "ゲオ「SIMロック解除について」",
    "url": "https://buymobile.geo-online.co.jp/guide/unlock/"
  }
};

type Table = { head: string[]; rows: string[][] };
type Card = { t: string; d: string; href?: string };
type Sec = { h: string; paras?: string[]; table?: Table; cards?: Card[]; numbered?: boolean; after?: string[]; src: string[] };

const sections: Sec[] = [
  {
    "h": "iPhone 8 Plusを受け付ける3社は、容量の分け方が異なります",
    "table": {
      "head": [
        "買取の窓口",
        "64GB",
        "128GB",
        "256GB",
        "金額を分ける条件"
      ],
      "rows": [
        [
          "ゲオ",
          "行あり（28件）",
          "行あり（21件）",
          "行あり（29件）",
          "容量・未使用か中古か・SIMロック解除の有無"
        ],
        [
          "にこスマ買取",
          "行あり",
          "行あり",
          "行あり",
          "容量・3段階のグレード。キャリアによる変更なし"
        ],
        [
          "ネットオフ",
          "選択肢あり",
          "選択肢なし",
          "選択肢あり",
          "容量・5段階の状態。色による違いなし"
        ]
      ]
    },
    "after": [
      "にこスマ買取では、良品にあたるAグレードの金額が、64GB・128GB・256GBの順に高くなっていました。128GBを256GBや64GBとして申し込むと査定で食い違うため、本体の容量に合う行がある窓口を選びます。"
    ],
    "src": [
      "geo",
      "nico",
      "net"
    ]
  },
  {
    "h": "ゲオの78件は、SIMロックを解除していない端末だけ容量の差が縮まります",
    "paras": [
      "ゲオの「iPhone8Plusの買取価格一覧」4ページ・78件を、条件ごとに集計しました。"
    ],
    "table": {
      "head": [
        "条件",
        "集計の結果"
      ],
      "rows": [
        [
          "未使用",
          "容量が同じなら、キャリア・色・SIMロックにかかわらず同じ金額"
        ],
        [
          "中古・SIMロック解除済み",
          "33件。256GB、128GB、64GBの順に高い。SIMフリーの行と同じ金額"
        ],
        [
          "中古・解除の表示なし（3キャリア）",
          "33件。解除済みより低く、128GBと256GBは同じ金額"
        ],
        [
          "SIMフリー（その他）",
          "12件。解除済みの行と同じ金額"
        ],
        [
          "色",
          "ゴールド・シルバー・スペースグレイ・レッドで差なし。レッドは64GBと256GBのみ"
        ],
        [
          "中古の下限",
          "78件とも上限の80%"
        ]
      ]
    },
    "after": [
      "128GBと256GBは、SIMロックを解除しないと中古の上限が同じになります。容量の大きい端末ほど、解除の手続きを済ませる意味があります。ゲオは、SIMロック解除は原則として契約者本人しか行えないと案内しています。"
    ],
    "src": [
      "geo",
      "unlock"
    ]
  },
  {
    "h": "修理の区分は、レッドとそれ以外の色で分かれています",
    "paras": [
      "Appleの修理サービスの案内では、iPhone 8 Plusは2つの一覧に分かれて掲載されています。"
    ],
    "table": {
      "head": [
        "端末",
        "Appleの区分",
        "修理の扱い"
      ],
      "rows": [
        [
          "iPhone 8 Plus（64GB・128GB・256GB）",
          "ビンテージ製品",
          "販売店への供給の停止から5年以上7年未満。部品の在庫次第"
        ],
        [
          "iPhone 8 Plus (PRODUCT)RED",
          "オブソリート製品",
          "供給の停止から7年以上。ハードウェア修理サービスは終了"
        ]
      ]
    },
    "after": [
      "修理の区分が異なっても、ゲオの一覧ではレッドの行と他の色の行は同じ金額でした。レッドの端末はAppleで修理してから売る方法を取れないため、割れや不具合がある場合は、現在の状態を受け付ける窓口を探します。"
    ],
    "src": [
      "vin",
      "geo"
    ]
  },
  {
    "h": "iPhone 8 PlusとiPhone 8の見分け方",
    "table": {
      "head": [
        "項目",
        "iPhone 8",
        "iPhone 8 Plus"
      ],
      "rows": [
        [
          "日本のモデル番号",
          "A1906",
          "A1898"
        ],
        [
          "ディスプレイ",
          "4.7インチ",
          "5.5インチ"
        ],
        [
          "背面のカメラ",
          "12MPカメラ",
          "12MP広角カメラと望遠カメラ"
        ],
        [
          "容量",
          "64GB・128GB・256GB",
          "64GB・128GB・256GB"
        ],
        [
          "ホームボタン",
          "Touch IDを内蔵",
          "Touch IDを内蔵"
        ]
      ]
    },
    "after": [
      "容量・色・発売年は2機種で共通です。背面のカメラが2つ並んでいれば8 Plusです。"
    ],
    "src": [
      "id"
    ]
  },
  {
    "h": "iPhone 8 Plusを売る前に済ませること",
    "numbered": true,
    "cards": [
      {
        "t": "容量を見てから窓口を選ぶ",
        "d": "「設定」→「一般」→「情報」で容量を確認します。128GBの場合は、行があるゲオかにこスマ買取で金額を調べます。",
        "href": "/iphone/youryou-kakunin/"
      },
      {
        "t": "バッテリーの最大容量を見る",
        "d": "ネットオフは、最大容量が80％を下回るものや劣化の表示があるものを、最低保証の対象外としています。「設定」→「バッテリー」で確認します。"
      },
      {
        "t": "SIMロックの手続きをする",
        "d": "解除の表示がない行は中古の金額が低くなります。契約していた会社の手続きを、査定の前に済ませます。"
      },
      {
        "t": "サインアウトして消去する",
        "d": "バックアップの後、iCloud・iTunes・App Storeからサインアウトし、「すべてのコンテンツと設定を消去」を行います。",
        "href": "/guide/activation-lock/"
      }
    ],
    "src": [
      "geo",
      "crit",
      "sell"
    ]
  }
];

const faqs = [
  {
    "q": "iPhone 8 Plusの128GBは、どこで売れますか？",
    "a": "2026年12月16日の確認では、ゲオとにこスマ買取に128GBの行がありました。ネットオフの「iPhone 8 Plus 買取」で選べる容量は256GBと64GBです。"
  },
  {
    "q": "赤いiPhone 8 Plusは安くなりますか？",
    "a": "ゲオの一覧では、レッドの行は同じ容量・条件の他の色と同じ金額でした。ネットオフも、カラーによる買取価格の違いはないと記載しています。"
  },
  {
    "q": "画面が割れたiPhone 8 Plusも申し込めますか？",
    "a": "にこスマ買取には、本体が割れている端末のBグレードと、機能不良がある端末のCグレードの金額が3つの容量すべてに表示されています。ネットワーク利用制限が「×」の端末は対象になりません。"
  },
  {
    "q": "当サイトにiPhone 8 Plusの買取価格はありますか？",
    "a": "買取店の金額は掲載しておりません。状態と時期で変わるため、各社の一覧でご確認ください。"
  }
];

const related = [
  { href: "/iphone/iphone-7-plus/", label: "iPhone 7 Plusの買取", desc: "SIMロック解除の差が大きい256GBの扱い" },
  {
    "href": "/iphone/iphone-8/",
    "label": "iPhone 8の買取",
    "desc": "容量・SIMロックで分かれる行と、下取り・修理の扱い"
  },
  {
    "href": "/iphone/iphone-7/",
    "label": "iPhone 7の買取価格",
    "desc": "容量別の3社の金額とSIMロック解除による差"
  },
  {
    "href": "/iphone/iphone-x/",
    "label": "iPhone Xの買取",
    "desc": "SIMロック解除の有無で分かれる価格帯"
  },
  {
    "href": "/iphone/kishu-kakunin/",
    "label": "iPhoneの機種を確認する方法",
    "desc": "日本のモデル番号の一覧"
  },
  {
    "href": "/kaitori/nicosuma-kaitori/",
    "label": "にこスマ買取",
    "desc": "グレード別の査定と申し込みの条件"
  },
  {
    "href": "/kaitori/netoff/",
    "label": "ネットオフのスマホ買取",
    "desc": "最低保証の条件と減額の目安"
  },
  {
    "href": "/kaitori/apple-trade-in/",
    "label": "Apple Trade Inの下取り額",
    "desc": "機種別の最大額と現金での買取との違い"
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
          { name: "iPhoneの買取", path: "/iphone/" },
          { name: "iPhone 8 Plusの買取", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">IPHONE 8 PLUS</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          iPhone 8 Plusの買取｜容量3種類の扱いが異なる3社の一覧と、レッドだけ違う修理の区分
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          {"iPhone 8 Plusは2017年発売の5.5インチのモデルで、容量は64GB・128GB・256GBです。ゲオ・にこスマ買取には3つの容量すべての行がありますが、ネットオフで選べる容量は256GBと64GBのみでした。128GBの端末は、申し込み先を先に確かめる必要があります。本ページは、3社とAppleの公式ページを2026年12月16日に開いて確認し、ゲオの一覧78件を当サイトで集計したものです。買取店の金額は日々変わるため、当サイトでは掲載しておりません。"}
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
          <h2 className="section-title mb-6">iPhone 8 Plusの買取についてよくある質問</h2>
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
