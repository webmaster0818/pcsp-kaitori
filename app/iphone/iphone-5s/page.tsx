import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "iPhone 5sの買取価格｜ゲオの中古200〜1,000円・にこスマ買取の良品300円と、キャリア版の扱い【2026年12月13日確認】";
const DESC =
  "iPhone 5sの買取価格を、ゲオ（中古200〜1,000円・SIMフリー版のみ掲載）とにこスマ買取（良品300円）の公式ページで容量別に確認しました。ネットオフの掲載状況、オブソリート製品の扱い、売る前の手順も整理しています（2026年12月13日確認）。";
const PATH = "/iphone/iphone-5s/";
const CHECKED = "2026年12月13日";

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
  datePublished: "2026-12-13",
  dateModified: "2026-12-13",
  mainEntityOfPage: `${SITE_URL}${PATH}`,
  author: { "@type": "Organization", name: OPERATOR.name },
  publisher: { "@type": "Organization", name: SITE_NAME },
};

const SRC: Record<string, { label: string; url: string }> = {
  "geo": {
    "label": "ゲオ「iPhone5sの買取価格一覧」（全12件）",
    "url": "https://buymobile.geo-online.co.jp/mitsumori/?model_name=iPhone5s"
  },
  "nico": {
    "label": "にこスマ買取「iPhone 5sの買取価格一覧」",
    "url": "https://www.nicosuma.com/sell/smartphone/iphone/iphone-5s"
  },
  "net": {
    "label": "ネットオフ「iPhone買取 高価買取リスト」",
    "url": "https://www.netoff.co.jp/mobilebuy/smartphone/iphone/"
  },
  "id": {
    "label": "Apple サポート「iPhoneのモデルを識別する」",
    "url": "https://support.apple.com/ja-jp/108044"
  },
  "vin": {
    "label": "Apple サポート「保証期限の切れたApple製品の修理サービスを受ける」",
    "url": "https://support.apple.com/ja-jp/102772"
  },
  "sec": {
    "label": "Apple サポート「Appleのセキュリティリリース」",
    "url": "https://support.apple.com/ja-jp/100100"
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
    "h": "iPhone 5sの中古は、ゲオで16GBが200〜300円、64GBが800〜1,000円でした",
    "paras": [
      "公式ページに表示されていた金額を、容量ごとに並べました。ゲオは容量が大きいほど高く、にこスマ買取は3つの容量とも同じ金額です。"
    ],
    "table": {
      "head": [
        "容量",
        "ゲオ 未使用（SIMフリー）",
        "ゲオ 中古（SIMフリー）",
        "にこスマ買取 A（良品）",
        "にこスマ買取 B（本体割れ品）",
        "にこスマ買取 C（機能不良品）"
      ],
      "rows": [
        [
          "16GB",
          "330円",
          "200〜300円",
          "300円",
          "200円",
          "100円"
        ],
        [
          "32GB",
          "770円",
          "600〜700円",
          "300円",
          "200円",
          "100円"
        ],
        [
          "64GB",
          "1,100円",
          "800〜1,000円",
          "300円",
          "200円",
          "100円"
        ]
      ]
    },
    "after": [
      "ゲオの12件は、ゴールド・シルバー・スペースグレイの3色で、色による金額の差はありませんでした。"
    ],
    "src": [
      "geo",
      "nico"
    ]
  },
  {
    "h": "ドコモ・au・ソフトバンク版は、ゲオの価格一覧に行がありません",
    "cards": [
      {
        "t": "ゲオ",
        "d": "iPhone 5sの12件は、すべてSIMフリー版の行でした。キャリア版の行はないため、ドコモ・au・ソフトバンクで購入した端末は、申し込みの前に取り扱いをご確認ください。",
        "href": "/kaitori/geo-kaitori/"
      },
      {
        "t": "にこスマ買取",
        "d": "キャリア（NTTドコモ、au、ソフトバンクなど）による金額の変更はなく、付属品の有無でも金額は変わらないと記載されています。ネットワーク利用制限が「×」の端末は、どのグレードにも当たりません。",
        "href": "/kaitori/nicosuma-kaitori/"
      },
      {
        "t": "ネットオフ スマホ買取",
        "d": "iPhoneの高価買取リストは、iPhone 6シリーズとiPhone SEまでの掲載で、iPhone 5sの表示はありませんでした。",
        "href": "/kaitori/netoff/"
      }
    ],
    "src": [
      "geo",
      "nico",
      "net"
    ]
  },
  {
    "h": "Appleの修理の区分は、オブソリート製品です",
    "paras": [
      "Appleは、オブソリート製品のハードウェア修理サービスを提供しないとしています。故障がある場合は、修理してから売る方法ではなく、そのまま売る方法か処分を検討します。"
    ],
    "table": {
      "head": [
        "項目",
        "Apple サポートの記載"
      ],
      "rows": [
        [
          "修理の区分",
          "オブソリート製品"
        ],
        [
          "発売年・容量",
          "2013年・16GB／32GB／64GB"
        ],
        [
          "カラー",
          "スペースグレイ・シルバー・ゴールド"
        ],
        [
          "モデル番号（背面カバーに記載）",
          "A1453・A1457・A1518・A1528・A1530・A1533"
        ],
        [
          "認証",
          "Touch IDを内蔵したホームボタン"
        ],
        [
          "一覧で最後に対象になったアップデート",
          "iOS 12.5.8（2026年1月26日）"
        ]
      ]
    },
    "src": [
      "vin",
      "id",
      "sec"
    ]
  },
  {
    "h": "iPhone 5sを売る前の手順",
    "numbered": true,
    "cards": [
      {
        "t": "iPhone 5sか、5・5c・SE（第1世代）かを確かめる",
        "d": "背面カバーのモデル番号で確認します。iPhone 5cはA1456・A1507・A1516・A1529・A1532、iPhone SE（第1世代）はA1723・A1662・A1724です。",
        "href": "/iphone/kishu-kakunin/"
      },
      {
        "t": "容量を確かめる",
        "d": "ゲオでは、16GBと64GBで中古の上限に700円の差があります。「設定」→「一般」の表示で確認します。",
        "href": "/iphone/youryou-kakunin/"
      },
      {
        "t": "送料と受取額を比べる",
        "d": "金額が小さいため、費用を差し引くと受取額が残らない場合があります。例えば古本市場（フルモバ）の宅配買取は、査定結果が3,000円未満の場合、査定額から1,000円を差し引いて入金すると案内しています（2026年12月5日確認）。申し込む前に各社の条件を確かめます。",
        "href": "/kaitori/furuichi/"
      },
      {
        "t": "サインアウトしてから消去する",
        "d": "バックアップの後、iCloud・iTunes・App Storeからサインアウトし、「すべてのコンテンツと設定を消去」を行います。iOS 18以前の端末では、サインアウトの際にApple Accountのパスワードの入力が必要です。",
        "href": "/guide/activation-lock/"
      }
    ],
    "src": [
      "id",
      "geo",
      "sell"
    ]
  }
];

const faqs = [
  {
    "q": "iPhone 5sは今でも買い取ってもらえますか？",
    "a": "2026年12月13日の時点で、ゲオとにこスマ買取に買取価格の行があります。ゲオはSIMフリー版の中古が200〜1,000円、にこスマ買取は良品が300円の表示です。"
  },
  {
    "q": "ドコモやauで買ったiPhone 5sも売れますか？",
    "a": "ゲオの価格一覧にはSIMフリー版の行だけがあります。にこスマ買取は、キャリアによる金額の変更はないと記載しています（2026年12月13日確認）。"
  },
  {
    "q": "壊れたiPhone 5sも売れますか？",
    "a": "にこスマ買取では、本体割れ品が200円、電源が入らないなどの機能不良品が100円の表示です。ネットワーク利用制限が「×」の端末は、どのグレードにも当たりません（2026年12月13日確認）。"
  },
  {
    "q": "iPhone 5sはAppleで修理できますか？",
    "a": "Apple サポートではオブソリート製品に掲載されています。Appleは、オブソリート製品のハードウェア修理サービスを提供しないとしています（2026年12月13日確認）。"
  }
];

const related = [
  {
    "href": "/iphone/",
    "label": "iPhoneの買取",
    "desc": "世代別の確認事項と宅配買取サービスの条件"
  },
  {
    "href": "/iphone/kaitori-kakaku/",
    "label": "iPhoneの買取価格の調べ方",
    "desc": "6社の価格表示と減額の条件"
  },
  {
    "href": "/iphone/iphone-6s/",
    "label": "iPhone 6sの買取価格",
    "desc": "3社の金額の比較と容量で異なる修理の区分"
  },
  {
    "href": "/iphone/iphone-se/",
    "label": "iPhone SEを売る前の確認事項",
    "desc": "第2世代・第3世代の見分け方"
  },
  {
    "href": "/iphone/kishu-kakunin/",
    "label": "iPhoneの機種を確認する方法",
    "desc": "設定画面と本体のモデル番号"
  },
  {
    "href": "/situation/kowareta/",
    "label": "壊れた・起動しない端末の売り方",
    "desc": "故障品の売り方と処分先"
  },
  {
    "href": "/guide/activation-lock/",
    "label": "アクティベーションロックの解除",
    "desc": "「探す」の解除"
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
          { name: "iPhone 5sの買取", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">iPhone 5s</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          iPhone 5sの買取価格｜容量別の金額と、キャリア版の行がある買取店
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          {"iPhone 5sは2013年発売で、16GB・32GB・64GBがあります。本ページでは、ゲオ・にこスマ買取・ネットオフの買取のページと、Apple サポートを2026年12月13日に開いて確認した内容を整理しています。金額は各社が公開している2026年12月13日時点の表示を転記したもので、当サイトの査定額ではありません。日々変わるため、申し込む前に各社のページをご確認ください。"}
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
          <h2 className="section-title mb-6">iPhone 5sの買取についてよくある質問</h2>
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
