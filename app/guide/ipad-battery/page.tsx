import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "iPadのバッテリーの状態を確認する方法｜最大容量を表示できるモデルと、表示されないiPadの見方【2026年12月15日確認】";
const DESC =
  "iPadのバッテリーの状態は「設定」→「バッテリー」→「バッテリーの状態」で確認します。表示できるモデル（iPad Pro M4・M5、iPad Air M2〜M4、iPad A16など）とモデル番号、表示されない場合の見方を整理しました（2026年12月15日確認）。";
const PATH = "/guide/ipad-battery/";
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
  "ih": {
    "label": "Apple サポート「iPadのバッテリーの状態と履歴を確認する方法」",
    "url": "https://support.apple.com/ja-jp/117759"
  },
  "ig": {
    "label": "Apple「iPadユーザガイド」バッテリーの使用状況と状態",
    "url": "https://support.apple.com/ja-jp/guide/ipad/ipadcda46da7/ipados"
  },
  "ic": {
    "label": "Apple サポート「iPadやiPhoneの充電管理機能について」",
    "url": "https://support.apple.com/ja-jp/111822"
  },
  "id": {
    "label": "Apple サポート「iPadのモデルを識別する」",
    "url": "https://support.apple.com/ja-jp/108043"
  },
  "iu": {
    "label": "Apple サポート「iPhoneやiPadのバッテリーの減りが早い場合」",
    "url": "https://support.apple.com/ja-jp/120745"
  },
  "ir": {
    "label": "Apple サポート「iPadのサービスと修理」",
    "url": "https://support.apple.com/ja-jp/ipad/repair"
  },
  "svc": {
    "label": "Apple「バッテリーのサービスとリサイクル」",
    "url": "https://www.apple.com/jp/batteries/service-and-recycling/"
  },
  "no": {
    "label": "ネットオフ「買取基準と減額目安」",
    "url": "https://www.netoff.co.jp/mobilebuy/criteria/"
  }
};

type Table = { head: string[]; rows: string[][] };
type Card = { t: string; d: string; href?: string };
type Sec = { h: string; paras?: string[]; table?: Table; cards?: Card[]; numbered?: boolean; after?: string[]; src: string[] };

const sections: Sec[] = [
  {
    "h": "「設定」→「バッテリー」→「バッテリーの状態」で確認します",
    "table": {
      "head": [
        "画面で分かること",
        "見方"
      ],
      "rows": [
        [
          "バッテリーの容量・状態",
          "劣化の程度を確かめる項目"
        ],
        [
          "充放電回数",
          "合計でバッテリー容量の100%に相当する電力を使うと1回と数える"
        ],
        [
          "製造日",
          "バッテリーの製造日"
        ],
        [
          "初回使用日",
          "使い始めた日"
        ]
      ]
    },
    "after": [
      "表示できるのは、iPad Pro（M4・M5）、iPad Air（M2・M3・M4）、iPad mini（A17 Pro・A20 Pro）、iPad（A16）です。「バッテリーの状態」の項目がない場合、Appleはそのモデルがこの機能に対応していないと説明しています。"
    ],
    "src": [
      "ih",
      "ig"
    ]
  },
  {
    "h": "バッテリーの状態を表示できるiPadのモデル番号",
    "paras": [
      "対応モデルかどうかは、モデル番号でも確かめられます。Appleの2つのページ（対応モデルの一覧と、モデル番号の一覧）を当サイトで突き合わせました。中国本土限定の番号は除いています。"
    ],
    "table": {
      "head": [
        "モデル",
        "Wi-Fi",
        "Wi-Fi + Cellular"
      ],
      "rows": [
        [
          "iPad Pro 13インチ（M5）",
          "A3360",
          "A3361"
        ],
        [
          "iPad Pro 11インチ（M5）",
          "A3357",
          "A3358"
        ],
        [
          "iPad Pro 13インチ（M4）",
          "A2925",
          "A2926"
        ],
        [
          "iPad Pro 11インチ（M4）",
          "A2836",
          "A2837"
        ],
        [
          "iPad Air 13インチ（M4）",
          "A3461",
          "A3462"
        ],
        [
          "iPad Air 11インチ（M4）",
          "A3459",
          "A3460"
        ],
        [
          "iPad Air 13インチ（M3）",
          "A3268",
          "A3269"
        ],
        [
          "iPad Air 11インチ（M3）",
          "A3266",
          "A3267"
        ],
        [
          "iPad Air 13インチ（M2）",
          "A2898",
          "A2899"
        ],
        [
          "iPad Air 11インチ（M2）",
          "A2902",
          "A2903"
        ],
        [
          "iPad mini（A17 Pro）",
          "A2993",
          "A2995"
        ],
        [
          "iPad（A16）",
          "A3354",
          "A3355"
        ]
      ]
    },
    "after": [
      "表の機種のほかに、iPad mini（A20 Pro）もバッテリーの状態の表示に対応しています。このモデルは、「設定」に「バッテリーの状態」の項目があるかどうかで確認してください。"
    ],
    "src": [
      "ih",
      "id"
    ]
  },
  {
    "h": "「バッテリーの状態」が表示されないiPadで確かめられること",
    "paras": [
      "iPad Pro（M2）やiPad（第10世代）など、一覧にないモデルでは最大容量の数値を見られません。次の点で使い勝手の変化を確かめます。"
    ],
    "cards": [
      {
        "t": "「1日の使用状況」で減り方を見る",
        "d": "「設定」→「バッテリー」で、その日の使用量を過去7日間と比べたグラフを確認できます。このグラフの表示にはiPadOS 26以降が必要です。特定のアプリが原因で減っている場合は、バッテリーの劣化とは限りません。"
      },
      {
        "t": "使っている年数と充電の頻度から考える",
        "d": "Appleは、iPadのバッテリーを、フル充電サイクルを1,000回繰り返した時に本来の容量の最大80%を維持できるように設計していると公表しています。毎日1回分を使う場合は約2年9か月、2日に1回分の場合は約5年半に当たります（当サイトによる換算）。"
      },
      {
        "t": "Appleに相談する",
        "d": "数値が表示されないiPadの状態を確かめたい場合は、Appleまたは正規サービスプロバイダに相談します。"
      }
    ],
    "src": [
      "iu",
      "ig",
      "svc"
    ]
  },
  {
    "h": "最大容量が表示されない・数値がおかしいとき",
    "paras": [
      "対応モデルでも、長期間電源につないだままの使い方をしていると、充電管理機能がはたらき、最大容量が一時的に表示されない場合があります。電源につないだままの状態をやめ、フル充電サイクルを何回か完了すると、正確な値が反映されるようになるとAppleは説明しています。"
    ],
    "after": [
      "充電管理機能は、状況によってバッテリー容量を一時的に引き下げる機能です。ステータスバーの残量は、調整後の容量を基準に表示されます。"
    ],
    "src": [
      "ic"
    ]
  },
  {
    "h": "iPadを売るとき、バッテリーの状態は減額の対象になるか",
    "paras": [
      "ネットオフの「買取基準と減額目安」では、バッテリーの最大容量の基準に「iPhoneのみ」と明記されています。iPhoneは最大容量が80%を下回ると減額率が60～80%のランクになりますが、iPadの最大容量は基準に含まれていません。"
    ],
    "table": {
      "head": [
        "ネットオフの基準",
        "iPhone",
        "iPad"
      ],
      "rows": [
        [
          "最大容量85%以上（上位のランク）",
          "条件に含まれる",
          "「iPhoneのみ」のため条件に含まれない"
        ],
        [
          "最大容量80%以下",
          "減額率60～80%のランク",
          "同上"
        ],
        [
          "画面・本体の傷、動作不良",
          "対象",
          "対象"
        ]
      ]
    },
    "after": [
      "上の基準は2026年12月15日に確認したネットオフのものです。ほかの店では扱いが異なる場合があるため、申告の項目に従って記入します。ネットオフの減額率は「発売から2年以内のiOS端末」の目安です。また、バッテリーの膨張が著しいものは、機種を問わず買取の対象外とされています。"
    ],
    "src": [
      "no"
    ]
  },
  {
    "h": "バッテリーを交換するか、売るか",
    "paras": [
      "Appleの製品保証は、通常の使用によるバッテリーの劣化には適用されません。保証期間を過ぎている場合は、Appleの有償のバッテリーサービスを利用できます。AppleCareのプランでは、バッテリー容量が80%を下回った場合に追加料金なしで交換すると記載されています。"
    ],
    "after": [
      "交換してから売っても、交換の費用だけ査定額が上がるとは限りません。売ることが決まっている場合は、先に現在の状態で見積もりを取ると比べられます。"
    ],
    "src": [
      "ir",
      "svc"
    ]
  }
];

const faqs = [
  {
    "q": "iPadの最大容量はどこで見られますか？",
    "a": "「設定」→「バッテリー」→「バッテリーの状態」です。表示できるのは、iPad Pro（M4・M5）、iPad Air（M2〜M4）、iPad mini（A17 Pro・A20 Pro）、iPad（A16）です。"
  },
  {
    "q": "「バッテリーの状態」が出てこないのは故障ですか？",
    "a": "Appleは、項目が表示されない場合、そのiPadのモデルがこの機能に対応していないと説明しています。故障を示すものではありません。"
  },
  {
    "q": "iPadのバッテリーは何回の充電までもちますか？",
    "a": "Appleは、フル充電サイクル1,000回で本来の容量の最大80%を維持できる設計と公表しています。実際の性能は使い方や設定によって変わります。"
  },
  {
    "q": "iPadのバッテリーが劣化していると買取で減額されますか？",
    "a": "ネットオフの基準では、最大容量の条件は「iPhoneのみ」と記載されています（2026年12月15日確認）。店によって基準は異なります。"
  }
];

const related = [
  {
    "href": "/tablet/",
    "label": "iPad・タブレットの買取",
    "desc": "売り方の選び方と掲載サービスの条件"
  },
  {
    "href": "/tablet/ipad-pro/",
    "label": "iPad Proの買取",
    "desc": "モデルと容量で分かれる価格表"
  },
  {
    "href": "/tablet/ipad-air/",
    "label": "iPad Airの買取",
    "desc": "11インチ／13インチの見分け方"
  },
  {
    "href": "/tablet/ipad-mini/",
    "label": "iPad miniの買取",
    "desc": "世代の呼び名と価格表の内訳"
  },
  {
    "href": "/guide/activation-lock/",
    "label": "アクティベーションロックの解除",
    "desc": "「探す」をオフにする手順"
  },
  {
    "href": "/guide/data-shokyo/",
    "label": "売る前のデータ消去",
    "desc": "iPadの初期化の手順"
  },
  {
    "href": "/guide/tablet-shobun/",
    "label": "タブレットの処分方法",
    "desc": "値段がつかないiPadの回収窓口"
  },
  {
    "href": "/guide/sumaho-jumyou/",
    "label": "スマホの寿命と買い替えの目安",
    "desc": "iPhoneのバッテリーの設計上の目安"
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
          { name: "iPadのバッテリーの状態を確認する方法", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">IPAD BATTERY</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          iPadのバッテリーの状態を確認する方法｜表示できるモデルと、表示されない場合の見方
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          {"iPadのバッテリーの状態は、「設定」を開き、「バッテリー」→「バッテリーの状態」の順にタップすると確認できます。バッテリーの状態のほか、充放電回数、製造日、初回使用日が表示されます。ただし、この画面があるのは一部のモデルだけです。項目が表示されない場合は、そのiPadが対応していません。本ページでは、Appleの公式の記載を2026年12月15日に確認し、対応モデルとモデル番号、売るときの扱いを整理しています。"}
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
          <h2 className="section-title mb-6">iPadのバッテリーの確認についてよくある質問</h2>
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
