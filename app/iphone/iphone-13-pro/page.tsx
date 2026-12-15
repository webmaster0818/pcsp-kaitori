import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "iPhone 13 Proの買取｜ゲオの価格一覧100件は5つの販路で同じ金額、容量4つで分かれる行【2026年12月15日確認】";
const DESC =
  "iPhone 13 Proの買取について、ゲオの価格一覧100件（5つの販路、128GB・256GB・512GB・1TB）の金額の分かれ方、にこスマ買取のグレード別の掲載、iOS 27の対応状況、iPhone 13 Pro Maxとの見分け方を整理しました（2026年12月15日確認）。";
const PATH = "/iphone/iphone-13-pro/";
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
  "geo": {
    "label": "ゲオ「iPhone13Pro」の買取価格一覧",
    "url": "https://buymobile.geo-online.co.jp/mitsumori/?model_name=iPhone13Pro"
  },
  "nico": {
    "label": "にこスマ買取「iPhone 13 Proの買取価格一覧」",
    "url": "https://www.nicosuma.com/sell/smartphone/iphone/iphone-13-pro"
  },
  "model": {
    "label": "Apple サポート「iPhoneのモデルを識別する」",
    "url": "https://support.apple.com/ja-jp/108044"
  },
  "ios": {
    "label": "Apple「iOS 27に対応しているiPhoneのモデル」",
    "url": "https://support.apple.com/ja-jp/guide/iphone/iphe3fa5df43/ios"
  },
  "vintage": {
    "label": "Apple サポート「保証期限の切れたApple製品の修理サービスを受ける」",
    "url": "https://support.apple.com/ja-jp/102772"
  },
  "sell": {
    "label": "Apple サポート「iPhoneやiPadを売却、譲渡、下取りに出す前にやっておくべきこと」",
    "url": "https://support.apple.com/ja-jp/109511"
  }
};

type Table = { head: string[]; rows: string[][] };
type Card = { t: string; d: string; href?: string };
type Sec = { h: string; paras?: string[]; table?: Table; cards?: Card[]; numbered?: boolean; after?: string[]; src: string[] };

const sections: Sec[] = [
  {
    "h": "ゲオのiPhone 13 Proの100件は、5つの販路で同じ金額で、容量だけで分かれていました",
    "paras": [
      "ゲオの「iPhone13Pro」の価格一覧は100件でした。容量4つと色5色の組み合わせが、5つの販路ごとに20件ずつ並んでいます。SIMロック解除の有無で分かれた行はありませんでした。100件を当サイトで販路ごとに集計すると、次のとおりです。"
    ],
    "table": {
      "head": [
        "販路（ゲオの表記）",
        "容量",
        "件数",
        "金額の比較"
      ],
      "rows": [
        [
          "docomo",
          "128GB・256GB・512GB・1TB",
          "20件",
          "ほかの4つの販路と同じ"
        ],
        [
          "au/UQ mobile",
          "128GB・256GB・512GB・1TB",
          "20件",
          "ほかの4つの販路と同じ"
        ],
        [
          "SoftBank/Y! mobile",
          "128GB・256GB・512GB・1TB",
          "20件",
          "ほかの4つの販路と同じ"
        ],
        [
          "楽天モバイル",
          "128GB・256GB・512GB・1TB",
          "20件",
          "ほかの4つの販路と同じ"
        ],
        [
          "その他（SIMフリー）",
          "128GB・256GB・512GB・1TB",
          "20件",
          "ほかの4つの販路と同じ"
        ]
      ]
    },
    "after": [
      "色はグラファイト・ゴールド・シルバー・シエラブルー・アルパイングリーンの5色で、色による金額の差はありません。容量は大きいほど高い金額で、中古の下限は、どの行も上限の80%です。"
    ],
    "src": [
      "geo"
    ]
  },
  {
    "h": "iPhone 13 Proの価格を掲載している買取の窓口",
    "cards": [
      {
        "t": "ゲオ",
        "d": "5つの販路で行が分かれ、全100件です。未使用と中古で金額が分かれ、中古は上限と下限の幅で表示されています。",
        "href": "/kaitori/geo-kaitori/"
      },
      {
        "t": "にこスマ買取",
        "d": "128GB・256GB・512GB・1TBの4行で、それぞれAグレード（良品）・Bグレード（本体割れ品）・Cグレード（機能不良品）の3段階の金額が表示されています。3つのグレードとも、容量が大きいほど高い金額でした。キャリアによる金額の変更はなく、付属品の有無でも金額は変わらないと記載されています。",
        "href": "/kaitori/nicosuma-kaitori/"
      }
    ],
    "src": [
      "geo",
      "nico"
    ]
  },
  {
    "h": "iPhone 13 Proは、iOS 27の対応機種に含まれています",
    "paras": [
      "Appleの「iOS 27に対応しているiPhoneのモデル」には、iPhone 13 Proが含まれています。Appleの「保証期限の切れたApple製品の修理サービスを受ける」に掲載されている全世界でのiPhoneのビンテージ製品・オブソリート製品の一覧に、iPhone 13 Proの記載はありませんでした。"
    ],
    "src": [
      "ios",
      "vintage"
    ]
  },
  {
    "h": "iPhone 13 ProとiPhone 13 Pro Maxの見分け方",
    "paras": [
      "ゲオ・にこスマ買取とも、iPhone 13 ProはiPhone 13 Pro Maxと別の項目です。Appleの「iPhoneのモデルを識別する」で、2つのモデルの違いを確かめておきます。"
    ],
    "table": {
      "head": [
        "項目",
        "iPhone 13 Pro",
        "iPhone 13 Pro Max"
      ],
      "rows": [
        [
          "発売年",
          "2021年",
          "2021年"
        ],
        [
          "ディスプレイ",
          "6.1インチ",
          "6.7インチ"
        ],
        [
          "容量",
          "128GB／256GB／512GB／1TB",
          "128GB／256GB／512GB／1TB"
        ],
        [
          "カラー",
          "グラファイト・ゴールド・シルバー・シエラブルー・アルパイングリーン",
          "グラファイト・ゴールド・シルバー・シエラブルー・アルパイングリーン"
        ],
        [
          "日本のモデル番号",
          "A2636",
          "A2641"
        ]
      ]
    },
    "after": [
      "容量とカラーは2つのモデルで同じです。画面の大きさと、日本のモデル番号で見分けます。"
    ],
    "src": [
      "model"
    ]
  },
  {
    "h": "iPhone 13 Proを売る前の手順",
    "numbered": true,
    "paras": [
      "Appleの「iPhoneやiPadを売却、譲渡、下取りに出す前にやっておくべきこと」に記載されている手順を、売る前の順番に並べると次のとおりです。"
    ],
    "cards": [
      {
        "t": "機種名と容量を確かめる",
        "d": "ゲオでは販路と容量で行が分かれます。iPhone 13 Proの機種名とモデル番号の確かめ方は、iPhoneの機種を確認する方法のページで整理しています。",
        "href": "/iphone/kishu-kakunin/"
      },
      {
        "t": "部品と修理の履歴を確認する",
        "d": "Appleは、「部品と修理の履歴」に「修理を完了」というメッセージが表示されているか確認するよう案内しています。"
      },
      {
        "t": "バックアップを取り、サインアウトする",
        "d": "iOS 26以降は、設定アプリの「[自分の名前]」から「サインアウト」をタップします。Apple Watchをペアリングしている場合は、先にペアリングを解除します。",
        "href": "/guide/activation-lock/"
      },
      {
        "t": "すべてのコンテンツと設定を消去する",
        "d": "「設定」→「一般」→「転送または[デバイス]をリセット」から「すべてのコンテンツと設定を消去」を選びます。eSIMを使っていた場合は、消去の確認画面でeSIMプロファイルも消去する選択肢を選びます。",
        "href": "/guide/data-shokyo/"
      },
      {
        "t": "信頼できるデバイスのリストから外す",
        "d": "消去した後、Apple Accountの信頼できるデバイスのリストから古いデバイスを削除します。"
      }
    ],
    "src": [
      "sell"
    ]
  }
];

const faqs = [
  {
    "q": "当サイトにiPhone 13 Proの買取価格は掲載されていますか？",
    "a": "買取店の金額は掲載しておりません。状態や在庫で日々変わるためです。本ページでは、各社の価格ページにどの販路・容量の行があるかと、金額の分かれ方を整理しています。"
  },
  {
    "q": "ドコモ版とSIMフリー版で、ゲオの金額は違いますか？",
    "a": "2026年12月15日に確認したゲオの価格一覧では、iPhone 13 Proは、ドコモ・au・ソフトバンク・楽天モバイル・SIMフリーの5つの販路のどれでも、同じ容量であれば同じ金額でした。"
  },
  {
    "q": "画面が割れた場合も、容量で金額は変わりますか？",
    "a": "2026年12月15日に確認したにこスマ買取の価格一覧では、iPhone 13 ProのBグレード（本体割れ品）も、容量が大きいほど高い金額でした。"
  },
  {
    "q": "手元の端末がiPhone 13 ProかiPhone 13 Pro Maxかわかりません。",
    "a": "Appleの「iPhoneのモデルを識別する」では、日本のモデル番号はiPhone 13 ProがA2636、iPhone 13 Pro MaxがA2641です。画面はiPhone 13 Proが6.1インチ、iPhone 13 Pro Maxが6.7インチです。"
  }
];

const related = [
  {
    "href": "/iphone/iphone-13/",
    "label": "iPhone 13を売る前の確認事項",
    "desc": "無印・mini・Pro・Pro Maxの区分と状態の申告"
  },
  {
    "href": "/iphone/iphone-14-pro/",
    "label": "iPhone 14 Proの買取",
    "desc": "5つの販路で同じ金額、容量4つで分かれる価格の行"
  },
  {
    "href": "/iphone/iphone-15-pro/",
    "label": "iPhone 15 Proの買取",
    "desc": "5つの販路で同じ金額、容量4つで分かれる価格の行"
  },
  {
    "href": "/iphone/iphone-12-pro/",
    "label": "iPhone 12 Proの買取",
    "desc": "未使用は同じでSIMロック解除で中古が分かれる価格の行"
  },
  {
    "href": "/situation/kowareta/",
    "label": "壊れたスマホの売り方",
    "desc": "画面割れ・電源が入らない端末の受付条件"
  },
  {
    "href": "/iphone/kishu-kakunin/",
    "label": "iPhoneの機種を確認する方法",
    "desc": "設定画面と本体のモデル番号、日本のモデル番号の一覧"
  },
  {
    "href": "/kaitori/geo-kaitori/",
    "label": "ゲオの買取",
    "desc": "宅配買取の条件と申し込みの流れ"
  },
  {
    "href": "/kaitori/nicosuma-kaitori/",
    "label": "にこスマ買取",
    "desc": "グレード別の査定と申し込みの条件"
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
          { name: "iPhone 13 Proの買取", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">iPhone 13 Pro</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          iPhone 13 Proの買取｜容量4つで分かれる価格の行と、13 Pro Maxとの見分け方
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          {"iPhone 13 Proは2021年発売の6.1インチのモデルで、容量は128GB・256GB・512GB・1TBです。本ページでは、ゲオ・にこスマ買取の買取価格のページと、Appleのサポートページを2026年12月15日に開いて確認した内容と、ゲオの価格一覧100件を当サイトで集計した結果を整理しています。ゲオでは、5つの販路のどれでも、同じ容量であれば同じ金額でした。iPhone 13 Proの買取店の金額は日々変わるため、当サイトでは掲載しておりません。"}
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
          <h2 className="section-title mb-6">iPhone 13 Proの買取についてよくある質問</h2>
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
