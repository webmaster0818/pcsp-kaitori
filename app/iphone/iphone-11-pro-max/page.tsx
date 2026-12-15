import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "iPhone 11 Pro Maxの買取｜ゲオの価格一覧84件はSIMロック解除の有無で中古の金額が分かれる、ビンテージ製品の扱い【2026年12月15日確認】";
const DESC =
  "iPhone 11 Pro Maxの買取について、ゲオの価格一覧84件（SIMロック解除の有無とSIMフリー、64GB・256GB・512GB）の金額の分かれ方、にこスマ買取のグレード別の掲載、ビンテージ製品の扱い、iPhone 11 Proとの見分け方を整理しました（2026年12月15日確認）。";
const PATH = "/iphone/iphone-11-pro-max/";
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
    "label": "ゲオ「iPhone11ProMax」の買取価格一覧",
    "url": "https://buymobile.geo-online.co.jp/mitsumori/?model_name=iPhone11ProMax"
  },
  "nico": {
    "label": "にこスマ買取「iPhone 11 Pro Maxの買取価格一覧」",
    "url": "https://www.nicosuma.com/sell/smartphone/iphone/iphone-11-pro-max"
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
    "h": "ゲオのiPhone 11 Pro Maxの84件は、未使用は同じ金額で、中古はSIMロック解除の有無で分かれていました",
    "paras": [
      "ゲオの「iPhone11ProMax」の価格一覧は84件でした。容量3つと色4色の組み合わせが、7つの区分ごとに12件ずつ並んでいます。84件を当サイトで販路とSIMロック解除の有無ごとに集計すると、次のとおりです。"
    ],
    "table": {
      "head": [
        "販路（ゲオの表記）",
        "SIMロック解除",
        "容量",
        "件数",
        "中古の金額の比較"
      ],
      "rows": [
        [
          "docomo",
          "SIMロック解除済",
          "64GB・256GB・512GB",
          "12件",
          "「その他」の行と同じ"
        ],
        [
          "docomo",
          "記載なし",
          "64GB・256GB・512GB",
          "12件",
          "同じ容量のSIMロック解除済の行より低い"
        ],
        [
          "au/UQ mobile",
          "SIMロック解除済",
          "64GB・256GB・512GB",
          "12件",
          "「その他」の行と同じ"
        ],
        [
          "au/UQ mobile",
          "記載なし",
          "64GB・256GB・512GB",
          "12件",
          "同じ容量のSIMロック解除済の行より低い"
        ],
        [
          "SoftBank/Y! mobile",
          "SIMロック解除済",
          "64GB・256GB・512GB",
          "12件",
          "「その他」の行と同じ"
        ],
        [
          "SoftBank/Y! mobile",
          "記載なし",
          "64GB・256GB・512GB",
          "12件",
          "同じ容量のSIMロック解除済の行より低い"
        ],
        [
          "その他（SIMフリー）",
          "—",
          "64GB・256GB・512GB",
          "12件",
          "SIMロック解除済の行と同じ"
        ]
      ]
    },
    "after": [
      "未使用の金額は、同じ容量であれば、どの区分でも同じでした。中古の金額は、docomo・au/UQ mobile・SoftBank/Y! mobileのSIMロック解除済の行と「その他」の行が同じで、SIMロック解除の記載がない行はそれより低い金額です。色（ゴールド・シルバー・スペースグレイ・ミッドナイトグリーン）による金額の差はありません。中古の下限は、どの行も上限の80%です。楽天モバイルの行はありませんでした。",
      "ゲオは、SIMロック解除品は解除していないものより高く買い取ると案内しており、増額の金額は機種によって異なるとしています。SIMロック解除は原則として契約者本人しか行えないため、買取の前に手続きをする必要があると記載されています。"
    ],
    "src": [
      "geo",
      "unlock"
    ]
  },
  {
    "h": "iPhone 11 Pro Maxの価格を掲載している買取の窓口",
    "cards": [
      {
        "t": "ゲオ",
        "d": "7つの区分で行が分かれ、全84件です。未使用と中古で金額が分かれ、中古は上限と下限の幅で表示されています。",
        "href": "/kaitori/geo-kaitori/"
      },
      {
        "t": "にこスマ買取",
        "d": "64GB・256GB・512GBの3行で、それぞれAグレード（良品）・Bグレード（本体割れ品）・Cグレード（機能不良品）の3段階の金額が表示されています。3つのグレードとも、容量が大きいほど高い金額でした。キャリアによる金額の変更はなく、付属品の有無でも金額は変わらないと記載されています。",
        "href": "/kaitori/nicosuma-kaitori/"
      }
    ],
    "src": [
      "geo",
      "nico"
    ]
  },
  {
    "h": "iPhone 11 Pro Maxは、Appleのビンテージ製品に掲載されています",
    "paras": [
      "Appleの「保証期限の切れたApple製品の修理サービスを受ける」では、販売店への供給を停止した日から5年以上7年未満の製品をビンテージ製品とみなすと説明しています。全世界でのiPhoneのビンテージ製品の一覧に、iPhone 11 Pro Maxが掲載されています。Appleは、販売店に供給した最終日から最低5年間は修理サービスや部品の入手ができ、部品の在庫次第では、それより長い期間（法定期間または最長7年間）受けられる場合があるとしています。",
      "一方、Appleの「iOS 27に対応しているiPhoneのモデル」には、iPhone 11 Pro Maxが含まれています。"
    ],
    "src": [
      "vintage",
      "ios"
    ]
  },
  {
    "h": "iPhone 11 Pro MaxとiPhone 11 Proの見分け方",
    "paras": [
      "ゲオ・にこスマ買取とも、iPhone 11 Pro MaxはiPhone 11 Proと別の項目です。Appleの「iPhoneのモデルを識別する」で、2つのモデルの違いを確かめておきます。"
    ],
    "table": {
      "head": [
        "項目",
        "iPhone 11 Pro",
        "iPhone 11 Pro Max"
      ],
      "rows": [
        [
          "発売年",
          "2019年",
          "2019年"
        ],
        [
          "ディスプレイ",
          "5.8インチ",
          "6.5インチ"
        ],
        [
          "容量",
          "64GB／256GB／512GB",
          "64GB／256GB／512GB"
        ],
        [
          "カラー",
          "シルバー・スペースグレイ・ゴールド・ミッドナイトグリーン",
          "シルバー・スペースグレイ・ゴールド・ミッドナイトグリーン"
        ],
        [
          "モデル番号（その他の国や地域）",
          "A2215",
          "A2218"
        ]
      ]
    },
    "after": [
      "容量とカラーは2つのモデルで同じです。画面の大きさと、モデル番号で見分けます。Appleの一覧では、モデル番号は国や地域ごとに記載されており、日本は個別に記載されていません。"
    ],
    "src": [
      "model"
    ]
  },
  {
    "h": "iPhone 11 Pro Maxを売る前の手順",
    "numbered": true,
    "paras": [
      "Appleの「iPhoneやiPadを売却、譲渡、下取りに出す前にやっておくべきこと」に記載されている手順を、売る前の順番に並べると次のとおりです。"
    ],
    "cards": [
      {
        "t": "SIMロック解除の有無を確かめる",
        "d": "ゲオでは、docomo・au・SoftBankの端末は、SIMロック解除の有無で中古の金額の行が分かれます。解除の手続きは原則として契約者本人が行います。"
      },
      {
        "t": "機種名と容量を確かめる",
        "d": "ゲオでは販路と容量で行が分かれます。iPhone 11 Pro Maxの機種名とモデル番号の確かめ方は、iPhoneの機種を確認する方法のページで整理しています。",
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
      "sell",
      "unlock"
    ]
  }
];

const faqs = [
  {
    "q": "当サイトにiPhone 11 Pro Maxの買取価格は掲載されていますか？",
    "a": "買取店の金額は掲載しておりません。状態や在庫で日々変わるためです。本ページでは、各社の価格ページにどの販路・容量の行があるかと、金額の分かれ方を整理しています。"
  },
  {
    "q": "SIMロックを解除すると、ゲオの金額は変わりますか？",
    "a": "2026年12月15日に確認したゲオの価格一覧では、iPhone 11 Pro Maxの中古の金額は、docomo・au/UQ mobile・SoftBank/Y! mobileのSIMロック解除済の行が、解除の記載がない行より高い金額でした。未使用の金額は同じでした。"
  },
  {
    "q": "iPhone 11 Pro Maxは、まだAppleで修理を受けられますか？",
    "a": "iPhone 11 Pro Maxは、Appleのビンテージ製品の一覧に掲載されています。Appleは、部品の在庫次第で、販売店に供給した最終日から最長7年間まで修理サービスや部品の入手ができる場合があるとしています（2026年12月15日確認）。"
  },
  {
    "q": "手元の端末がiPhone 11 Pro MaxかiPhone 11 Proかわかりません。",
    "a": "Appleの「iPhoneのモデルを識別する」では、画面はiPhone 11 Proが5.8インチ、iPhone 11 Pro Maxが6.5インチです。モデル番号は、その他の国や地域の番号がiPhone 11 ProはA2215、iPhone 11 Pro MaxはA2218です。"
  }
];

const related = [
  { href: "/iphone/iphone-xs-max/", label: "iPhone XS Maxの買取", desc: "SIMロックと容量で変わる価格の行とモデル番号の確認" },
  {
    "href": "/iphone/iphone-11/",
    "label": "iPhone 11の買取",
    "desc": "容量とSIMロックで分かれる金額の行と、11 Proとの扱いの違い"
  },
  {
    "href": "/iphone/iphone-11-pro/",
    "label": "iPhone 11 Proの買取",
    "desc": "SIMロック解除で中古が分かれる価格の行"
  },
  {
    "href": "/iphone/iphone-12-pro/",
    "label": "iPhone 12 Proの買取",
    "desc": "未使用は同じでSIMロック解除で中古が分かれる価格の行"
  },
  {
    "href": "/iphone/iphone-xs/",
    "label": "iPhone XSの買取",
    "desc": "X・XS Max・XRとの見分け方と、SIMロックで分かれる行"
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
          { name: "iPhone 11 Pro Maxの買取", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">iPhone 11 Pro Max</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          iPhone 11 Pro Maxの買取｜SIMロック解除で分かれる中古の価格の行と、11 Proとの見分け方
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          {"iPhone 11 Pro Maxは2019年発売の6.5インチのモデルで、容量は64GB・256GB・512GBです。本ページでは、ゲオ・にこスマ買取の買取価格のページと、Appleのサポートページを2026年12月15日に開いて確認した内容と、ゲオの価格一覧84件を当サイトで集計した結果を整理しています。ゲオでは、未使用の金額はどの区分でも同じで、中古の金額はSIMロック解除の有無で分かれていました。iPhone 11 Pro MaxはAppleのビンテージ製品に掲載されています。iPhone 11 Pro Maxの買取店の金額は日々変わるため、当サイトでは掲載しておりません。"}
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
          <h2 className="section-title mb-6">iPhone 11 Pro Maxの買取についてよくある質問</h2>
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
