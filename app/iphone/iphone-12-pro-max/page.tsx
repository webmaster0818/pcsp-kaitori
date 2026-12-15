import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "iPhone 12 Pro Maxの買取｜ゲオの価格一覧96件で分かれる容量・SIMロック解除の行と、12 Proとの違い【2026年12月14日確認】";
const DESC =
  "iPhone 12 Pro Maxの買取について、ゲオの価格一覧96件（5つの販路、128GB・256GB・512GB）の金額の分かれ方、にこスマ買取のグレード別の掲載、iOS 27の対応状況、iPhone 12 Proとの見分け方を整理しました（2026年12月14日確認）。";
const PATH = "/iphone/iphone-12-pro-max/";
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
    "label": "ゲオ「iPhone12ProMax」の買取価格一覧（全96件・5ページ）",
    "url": "https://buymobile.geo-online.co.jp/mitsumori/?model_name=iPhone12ProMax"
  },
  "nico": {
    "label": "にこスマ買取「iPhone 12 Pro Maxの買取価格一覧」",
    "url": "https://www.nicosuma.com/sell/smartphone/iphone/iphone-12-pro-max"
  },
  "geo2": {
    "label": "ゲオ「iPhone12Pro」の買取価格一覧（全96件・5ページ）",
    "url": "https://buymobile.geo-online.co.jp/mitsumori/?model_name=iPhone12Pro"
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
    "h": "ゲオのiPhone 12 Pro Maxの96件は、中古の金額がSIMロック解除の有無で分かれます",
    "paras": [
      "ゲオの「iPhone12ProMax」の価格一覧は96件でした。容量3つと色4色の組み合わせが、販路とSIMロック解除の有無ごとに12件ずつ並んでいます。96件を当サイトで販路とSIMロック解除の有無ごとに集計すると、次のとおりです。"
    ],
    "table": {
      "head": [
        "販路（ゲオの表記）",
        "SIMロック解除の表記",
        "件数",
        "金額の比較"
      ],
      "rows": [
        [
          "docomo",
          "なし",
          "12件",
          "未使用は解除済みの行と同じ・中古は低い"
        ],
        [
          "docomo",
          "SIMロック解除済",
          "12件",
          "SIMフリー版・楽天モバイル版と同じ"
        ],
        [
          "au/UQ mobile",
          "なし",
          "12件",
          "未使用は解除済みの行と同じ・中古は低い"
        ],
        [
          "au/UQ mobile",
          "SIMロック解除済",
          "12件",
          "SIMフリー版・楽天モバイル版と同じ"
        ],
        [
          "SoftBank/Y! mobile",
          "なし",
          "12件",
          "未使用は解除済みの行と同じ・中古は低い"
        ],
        [
          "SoftBank/Y! mobile",
          "SIMロック解除済",
          "12件",
          "SIMフリー版・楽天モバイル版と同じ"
        ],
        [
          "楽天モバイル",
          "なし",
          "12件",
          "SIMロック解除済みの行と同じ"
        ],
        [
          "その他（SIMフリー）",
          "なし",
          "12件",
          "SIMロック解除済みの行と同じ"
        ]
      ]
    },
    "after": [
      "ドコモ・au・ソフトバンクの3社の間では、同じ容量・同じSIMロックの状態であれば金額は同じでした。色はシルバー・グラファイト・ゴールド・パシフィックブルーの4色で、色による金額の差はありません。容量は大きいほど高い金額で、中古の下限は、どの行も上限の80%です。同じ容量・同じ販路で比べると、どの行もiPhone 12 Proより高い金額でした。"
    ],
    "src": [
      "geo",
      "geo2"
    ]
  },
  {
    "h": "iPhone 12 Pro Maxの価格を掲載している買取の窓口",
    "cards": [
      {
        "t": "ゲオ",
        "d": "5つの販路とSIMロック解除の有無で行が分かれ、全96件です。未使用と中古で金額が分かれ、中古は上限と下限の幅で表示されています。",
        "href": "/kaitori/geo-kaitori/"
      },
      {
        "t": "にこスマ買取",
        "d": "128GB・256GB・512GBの3行で、それぞれAグレード（良品）・Bグレード（本体割れ品）・Cグレード（機能不良品）の3段階の金額が表示されています。どの容量も、Bグレードの金額はAグレードの3割、Cグレードは1割です。キャリアによる金額の変更はなく、付属品の有無でも金額は変わらないと記載されています。",
        "href": "/kaitori/nicosuma-kaitori/"
      }
    ],
    "src": [
      "geo",
      "nico"
    ]
  },
  {
    "h": "iPhone 12 Pro Maxは、iOS 27の対応機種に含まれています",
    "paras": [
      "Appleの「iOS 27に対応しているiPhoneのモデル」には、iPhone 11以降とiPhone SE（第2世代）以降が掲載されており、iPhone 12 Pro Maxも含まれています。"
    ],
    "src": [
      "ios"
    ]
  },
  {
    "h": "iPhone 12 Pro MaxとiPhone 12 Proの見分け方",
    "paras": [
      "ゲオ・にこスマ買取とも、iPhone 12 Pro MaxはiPhone 12 Proと別の項目です。Appleの「iPhoneのモデルを識別する」で、2つのモデルの違いを確かめておきます。"
    ],
    "table": {
      "head": [
        "項目",
        "iPhone 12 Pro Max",
        "iPhone 12 Pro"
      ],
      "rows": [
        [
          "発売年",
          "2020年",
          "2020年"
        ],
        [
          "ディスプレイ",
          "6.7インチ",
          "6.1インチ"
        ],
        [
          "容量",
          "128GB／256GB／512GB",
          "128GB／256GB／512GB"
        ],
        [
          "カラー",
          "シルバー・グラファイト・ゴールド・パシフィックブルー",
          "シルバー・グラファイト・ゴールド・パシフィックブルー"
        ],
        [
          "日本のモデル番号",
          "A2410",
          "A2406"
        ],
        [
          "IMEIの刻印",
          "SIMトレイ",
          "SIMトレイ"
        ]
      ]
    },
    "after": [
      "容量と色は2つのモデルで同じため、画面の大きさかモデル番号で見分けます。"
    ],
    "src": [
      "model"
    ]
  },
  {
    "h": "iPhone 12 Pro Maxを売る前の手順",
    "numbered": true,
    "paras": [
      "Appleの「iPhoneやiPadを売却、譲渡、下取りに出す前にやっておくべきこと」に記載されている手順を、売る前の順番に並べると次のとおりです。"
    ],
    "cards": [
      {
        "t": "機種名と容量を確かめる",
        "d": "ゲオでは容量とSIMロック解除の有無で行が分かれます。機種名とモデル番号の確かめ方は、iPhoneの機種を確認する方法のページで整理しています。",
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
    "q": "当サイトにiPhone 12 Pro Maxの買取価格は掲載されていますか？",
    "a": "買取店の金額は掲載しておりません。状態や在庫で日々変わるためです。本ページでは、各社の価格ページにどの販路・容量の行があるかと、金額の分かれ方を整理しています。"
  },
  {
    "q": "SIMロックを解除すると、ゲオの金額は変わりますか？",
    "a": "2026年12月14日に確認したゲオの価格一覧では、ドコモ・au・ソフトバンク版のiPhone 12 Pro Maxは、未使用の金額はSIMロック解除の有無で同じで、中古の金額はSIMロック解除済みの行のほうが高い金額でした。"
  },
  {
    "q": "画面が割れていても売れますか？",
    "a": "にこスマ買取は、本体が割れている端末をBグレード（本体割れ品）として価格を掲載しています。iPhone 12 Pro MaxのBグレードの金額は、どの容量もAグレード（良品）の3割でした（2026年12月14日確認）。故障した端末の売り方は、壊れたスマホのページで整理しています。"
  },
  {
    "q": "手元の端末がiPhone 12 Pro MaxかiPhone 12 Proかわかりません。",
    "a": "Appleの「iPhoneのモデルを識別する」では、日本のモデル番号はiPhone 12 Pro MaxがA2410、iPhone 12 ProがA2406です。画面はiPhone 12 Pro Maxが6.7インチ、iPhone 12 Proが6.1インチです。"
  }
];

const related = [
  {
    "href": "/iphone/iphone-12/",
    "label": "iPhone 12を売る前の確認事項",
    "desc": "画面割れ・バッテリー膨張の端末を受け付ける買取先"
  },
  {
    "href": "/iphone/iphone-12-pro/",
    "label": "iPhone 12 Proの買取",
    "desc": "未使用は同じでSIMロック解除で中古が分かれる価格の行"
  },
  {
    "href": "/iphone/iphone-12-mini/",
    "label": "iPhone 12 miniの買取",
    "desc": "容量とSIMロック解除で分かれる価格の行"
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
          { name: "iPhone 12 Pro Maxの買取", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">iPhone 12 Pro Max</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          iPhone 12 Pro Maxの買取｜容量とSIMロック解除で分かれる価格の行と、12 Proとの見分け方
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          {"iPhone 12 Pro Maxは2020年発売の6.7インチのモデルで、容量は128GB・256GB・512GBです。本ページでは、ゲオ・にこスマ買取の買取価格のページと、Appleのサポートページを2026年12月14日に開いて確認した内容と、ゲオの価格一覧96件を当サイトで集計した結果を整理しています。ゲオでは、未使用の金額はSIMロック解除の有無で同じで、中古の金額はSIMロック解除済みの行のほうが高い金額でした。iPhone 12 Pro Maxの買取店の金額は日々変わるため、当サイトでは掲載しておりません。"}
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
          <h2 className="section-title mb-6">iPhone 12 Pro Maxの買取についてよくある質問</h2>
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
