import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "iPhone 16 Proの買取｜ゲオの価格一覧80件は5つの販路で同じ金額、容量4つで分かれる行【2026年12月14日確認】";
const DESC =
  "iPhone 16 Proの買取について、ゲオの価格一覧80件（5つの販路、128GB・256GB・512GB・1TB）の金額の分かれ方、にこスマ買取のグレード別の掲載、iOS 27の対応状況、iPhone 16 Pro Maxとの見分け方を整理しました（2026年12月14日確認）。";
const PATH = "/iphone/iphone-16-pro/";
const CHECKED = "2026年12月14日";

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
  datePublished: "2026-12-14",
  dateModified: "2026-12-14",
  mainEntityOfPage: `${SITE_URL}${PATH}`,
  author: { "@type": "Organization", name: OPERATOR.name },
  publisher: { "@type": "Organization", name: SITE_NAME },
};

const SRC: Record<string, { label: string; url: string }> = {
  "geo": {
    "label": "ゲオ「iPhone16Pro」の買取価格一覧（全80件・4ページ）",
    "url": "https://buymobile.geo-online.co.jp/mitsumori/?model_name=iPhone16Pro"
  },
  "nico": {
    "label": "にこスマ買取「iPhone 16 Proの買取価格一覧」",
    "url": "https://www.nicosuma.com/sell/smartphone/iphone/iphone-16-pro"
  },
  "model": {
    "label": "Apple サポート「iPhoneのモデルを識別する」",
    "url": "https://support.apple.com/ja-jp/108044"
  },
  "ios": {
    "label": "Apple「iOS 27に対応しているiPhoneのモデル」",
    "url": "https://support.apple.com/ja-jp/guide/iphone/iphe3fa5df43/ios"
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
    "h": "ゲオのiPhone 16 Proの80件は、5つの販路で同じ金額で、容量だけで分かれていました",
    "paras": [
      "ゲオの「iPhone16Pro」の価格一覧は80件でした。容量4つと色4色の組み合わせが、5つの販路ごとに16件ずつ並んでいます。SIMロック解除の有無で分かれた行はありませんでした。80件を当サイトで販路ごとに集計すると、次のとおりです。"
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
          "16件",
          "ほかの4つの販路と同じ"
        ],
        [
          "au/UQ mobile",
          "128GB・256GB・512GB・1TB",
          "16件",
          "ほかの4つの販路と同じ"
        ],
        [
          "SoftBank/Y! mobile",
          "128GB・256GB・512GB・1TB",
          "16件",
          "ほかの4つの販路と同じ"
        ],
        [
          "楽天モバイル",
          "128GB・256GB・512GB・1TB",
          "16件",
          "ほかの4つの販路と同じ"
        ],
        [
          "その他（SIMフリー）",
          "128GB・256GB・512GB・1TB",
          "16件",
          "ほかの4つの販路と同じ"
        ]
      ]
    },
    "after": [
      "色はブラックチタニウム・ホワイトチタニウム・ナチュラルチタニウム・デザートチタニウムの4色で、色による金額の差はありません。容量は大きいほど高い金額で、中古の下限は、どの行も上限の80%です。"
    ],
    "src": [
      "geo"
    ]
  },
  {
    "h": "iPhone 16 Proの価格を掲載している買取の窓口",
    "cards": [
      {
        "t": "ゲオ",
        "d": "5つの販路で行が分かれ、全80件です。未使用と中古で金額が分かれ、中古は上限と下限の幅で表示されています。",
        "href": "/kaitori/geo-kaitori/"
      },
      {
        "t": "にこスマ買取",
        "d": "128GB・256GB・512GB・1TBの4行で、それぞれAグレード（良品）・Bグレード（本体割れ品）・Cグレード（機能不良品）の3段階の金額が表示されています。Aグレードは容量が大きいほど高い金額ですが、Bグレードは4つの容量とも同じ金額でした。キャリアによる金額の変更はなく、付属品の有無でも金額は変わらないと記載されています。",
        "href": "/kaitori/nicosuma-kaitori/"
      }
    ],
    "src": [
      "geo",
      "nico"
    ]
  },
  {
    "h": "iPhone 16 Proは、iOS 27の対応機種に含まれています",
    "paras": [
      "Appleの「iOS 27に対応しているiPhoneのモデル」には、iPhone 16 Proが含まれています。"
    ],
    "src": [
      "ios"
    ]
  },
  {
    "h": "iPhone 16 ProとiPhone 16 Pro Maxの見分け方",
    "paras": [
      "ゲオ・にこスマ買取とも、iPhone 16 ProはiPhone 16 Pro Maxと別の項目です。Appleの「iPhoneのモデルを識別する」で、2つのモデルの違いを確かめておきます。"
    ],
    "table": {
      "head": [
        "項目",
        "iPhone 16 Pro",
        "iPhone 16 Pro Max"
      ],
      "rows": [
        [
          "発売年",
          "2024年",
          "2024年"
        ],
        [
          "ディスプレイ",
          "6.3インチ",
          "6.9インチ"
        ],
        [
          "容量",
          "128GB／256GB／512GB／1TB",
          "256GB／512GB／1TB"
        ],
        [
          "カラー",
          "ブラック・ホワイト・ナチュラル・デザートの各チタニウム",
          "ブラック・ホワイト・ナチュラル・デザートの各チタニウム"
        ],
        [
          "日本のモデル番号",
          "A3292",
          "A3295"
        ],
        [
          "側面のボタン",
          "アクションボタン・カメラコントロール",
          "アクションボタン・カメラコントロール"
        ]
      ]
    },
    "after": [
      "128GBの端末であれば、iPhone 16 Pro Maxではなく、iPhone 16 Proです。"
    ],
    "src": [
      "model"
    ]
  },
  {
    "h": "iPhone 16 Proを売る前の手順",
    "numbered": true,
    "paras": [
      "Appleの「iPhoneやiPadを売却、譲渡、下取りに出す前にやっておくべきこと」に記載されている手順を、売る前の順番に並べると次のとおりです。"
    ],
    "cards": [
      {
        "t": "機種名と容量を確かめる",
        "d": "ゲオでは販路と容量で行が分かれます。機種名とモデル番号の確かめ方は、iPhoneの機種を確認する方法のページで整理しています。",
        "href": "/iphone/kishu-kakunin/"
      },
      {
        "t": "部品と修理の履歴を確認する",
        "d": "Appleは、部品の横に「修理を完了」と表示されている場合は、下取りに出す前に修理を完了する必要があると案内しています。"
      },
      {
        "t": "バックアップを取り、サインアウトする",
        "d": "iOS 26以降は、設定アプリの「[自分の名前]」から「サインアウト」をタップします。Apple Watchをペアリングしている場合は、先にペアリングを解除します。",
        "href": "/guide/activation-lock/"
      },
      {
        "t": "すべてのコンテンツと設定を消去する",
        "d": "「設定」→「一般」→「転送または[デバイス]をリセット」から「すべてのコンテンツと設定を消去」を選びます。",
        "href": "/guide/data-shokyo/"
      },
      {
        "t": "信頼できるデバイスのリストから外す",
        "d": "消去した後、Apple Accountの信頼できるデバイスのリストから古いデバイスを削除します。SIMカード・メモリカード・ケース・画面保護シートは取り外します。eSIMを使っていた場合は、消去の確認画面でeSIMプロファイルも消去する選択肢を選びます。"
      }
    ],
    "src": [
      "sell"
    ]
  }
];

const faqs = [
  {
    "q": "当サイトにiPhone 16 Proの買取価格は掲載されていますか？",
    "a": "本ページには買取店の金額を掲載しておりません。状態や在庫で日々変わるためです。iPhone 16 Pro（128GB）の買取価格は、「古本市場の買取価格表」に掲載しています。本ページでは、各社の価格ページにどの販路・容量の行があるかと、金額の分かれ方を整理しています。"
  },
  {
    "q": "ドコモ版とSIMフリー版で、ゲオの金額は違いますか？",
    "a": "2026年12月14日に確認したゲオの価格一覧では、iPhone 16 Proは、ドコモ・au・ソフトバンク・楽天モバイル・SIMフリーの5つの販路のどれでも、同じ容量であれば同じ金額でした。"
  },
  {
    "q": "画面が割れた場合、容量の大きい端末のほうが高く売れますか？",
    "a": "2026年12月14日に確認したにこスマ買取の価格一覧では、iPhone 16 ProのBグレード（本体割れ品）の金額は、128GBから1TBまで4つの容量とも同じでした。Aグレード（良品）は容量が大きいほど高い金額です。"
  },
  {
    "q": "手元の端末がiPhone 16 ProかiPhone 16 Pro Maxかわかりません。",
    "a": "Appleの「iPhoneのモデルを識別する」では、日本のモデル番号はiPhone 16 ProがA3292、iPhone 16 Pro MaxがA3295です。画面はiPhone 16 Proが6.3インチ、iPhone 16 Pro Maxが6.9インチです。"
  }
];

const related = [
  {
    "href": "/iphone/iphone-16/",
    "label": "iPhone 16を売る前の確認事項",
    "desc": "16世代の区分と状態ごとの受付条件"
  },
  {
    "href": "/iphone/iphone-16-pro-max/",
    "label": "iPhone 16 Pro Maxの買取",
    "desc": "容量3つで分かれる価格の行と、16 Proとの見分け方"
  },
  {
    "href": "/iphone/iphone-15-pro-max/",
    "label": "iPhone 15 Pro Maxの買取",
    "desc": "5つの販路で同じ金額、容量で分かれる価格の行"
  },
  {
    "href": "/iphone/iphone-17/",
    "label": "iPhone 17の買取",
    "desc": "17・17 Pro・17 Pro Max・17eの見分け方"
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
  },
  {
    "href": "/guide/data-shokyo/",
    "label": "スマホのデータ消去",
    "desc": "売る前の初期化の手順"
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
          { name: "iPhone 16 Proの買取", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">iPhone 16 Pro</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          iPhone 16 Proの買取｜容量4つで分かれる価格の行と、16 Pro Maxとの見分け方
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          {"iPhone 16 Proは2024年発売の6.3インチのモデルで、容量は128GB・256GB・512GB・1TBです。本ページでは、ゲオ・にこスマ買取の買取価格のページと、Appleのサポートページを2026年12月14日に開いて確認した内容と、ゲオの価格一覧80件を当サイトで集計した結果を整理しています。ゲオでは、5つの販路のどれでも、同じ容量であれば同じ金額でした。買取店の金額は日々変わるため、本ページには掲載しておりません。"}
          iPhone 16 Pro（128GB）の買取価格は、
          <Link href="/kaitori/furuichi/" className="text-vermilion underline underline-offset-4">古本市場の買取価格表</Link>
          に掲載しています。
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
          <h2 className="section-title mb-6">iPhone 16 Proの買取についてよくある質問</h2>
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
