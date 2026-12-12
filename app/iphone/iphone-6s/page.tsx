import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "iPhone 6sの買取価格｜ゲオ・ネットオフ・にこスマ買取の金額と、32GBだけ異なる修理の区分【2026年12月13日確認】";
const DESC =
  "iPhone 6sの買取価格を、ゲオ（中古1,600〜2,000円が中心）・ネットオフ（未開封品1,575〜2,100円）・にこスマ買取（良品500円）の公式ページで確認しました。ゲオの112件の集計、ビンテージ・オブソリートの区分、売る前の手順も整理しています（2026年12月13日確認）。";
const PATH = "/iphone/iphone-6s/";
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
    "label": "ゲオ「iPhone6sの買取価格一覧」（全112件）",
    "url": "https://buymobile.geo-online.co.jp/mitsumori/?model_name=iPhone6s"
  },
  "net": {
    "label": "ネットオフ「iPhone 6s 買取」",
    "url": "https://www.netoff.co.jp/mobilebuy/smartphone/iphone/iphone6/iphone6s.html"
  },
  "nico": {
    "label": "にこスマ買取「iPhone 6sの買取価格一覧」",
    "url": "https://www.nicosuma.com/sell/smartphone/iphone/iphone-6s"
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
    "h": "iPhone 6sの中古は、ゲオの112件のうち104件が1,600〜2,000円でした",
    "paras": [
      "3社の公式ページに表示されていた金額を、容量ごとに並べました。ゲオの未使用品は容量で500円ずつ上がりますが、中古は4つの容量で同じ金額の行が大半です。"
    ],
    "table": {
      "head": [
        "容量",
        "ゲオ 未使用",
        "ゲオ 中古",
        "ネットオフ 未開封品",
        "にこスマ買取 A（良品）"
      ],
      "rows": [
        [
          "16GB",
          "3,000円",
          "1,600〜2,000円（ソフトバンク版のSIMロック未解除は100〜1,500円）",
          "1,575円",
          "500円"
        ],
        [
          "32GB",
          "3,500円",
          "1,600〜2,000円",
          "1,575円",
          "500円"
        ],
        [
          "64GB",
          "4,000円",
          "1,600〜2,000円",
          "2,100円",
          "500円"
        ],
        [
          "128GB",
          "4,500円",
          "1,600〜2,000円（ドコモ版のSIMロック未解除は100〜3,000円）",
          "2,100円",
          "500円"
        ]
      ]
    },
    "after": [
      "ゲオの112件は、容量4種類・色4種類と、ドコモ・au・ソフトバンクそれぞれの未解除とSIMロック解除済み、SIMフリーの7区分の組み合わせです。色による金額の差はありませんでした。SIMロック解除の有無でも、上の表の2つの例外を除いて中古の金額は同じでした。"
    ],
    "src": [
      "geo",
      "net",
      "nico"
    ]
  },
  {
    "h": "画面割れ・故障がある場合の金額と条件",
    "cards": [
      {
        "t": "にこスマ買取",
        "d": "本体の割れがあるBグレードは150円、機能不良があるCグレードは100円で、4つの容量とも同じ金額です。キャリア（NTTドコモ、au、ソフトバンクなど）による金額の変更はなく、付属品の有無でも金額は変わらないと記載されています。ネットワーク利用制限が「×」の端末は、どのグレードにも当たりません。",
        "href": "/kaitori/nicosuma-kaitori/"
      },
      {
        "t": "ネットオフ スマホ買取",
        "d": "iPhone 6sは「最低保証対象」の表示があり、「目立つキズあり（ヒビ割れ・破損以外）」の金額以上が保証されます。割れ・変形・水没反応・動作不良があるもの、バッテリーの劣化が表示されるものは最低保証の対象外です。色による買取価格の違いはないと記載されています。",
        "href": "/kaitori/netoff/"
      },
      {
        "t": "ゲオ",
        "d": "中古の金額は上限と下限の幅で表示されています。104件は下限が上限の80%で、ソフトバンク版16GBとドコモ版128GBの未解除の計8件は下限が100円でした。",
        "href": "/kaitori/geo-kaitori/"
      }
    ],
    "src": [
      "nico",
      "net",
      "crit",
      "geo"
    ]
  },
  {
    "h": "Appleの修理の区分は、32GBだけがオブソリート製品です",
    "paras": [
      "Apple サポートの一覧では、iPhone 6sは容量によって掲載される場所が異なります。オブソリート製品には、Appleのハードウェア修理サービスは提供されません。"
    ],
    "table": {
      "head": [
        "項目",
        "Apple サポートの記載"
      ],
      "rows": [
        [
          "16GB・64GB・128GB",
          "ビンテージ製品（修理は部品の在庫次第）"
        ],
        [
          "32GB",
          "オブソリート製品（ハードウェア修理サービスの提供なし）"
        ],
        [
          "発売年・画面",
          "2015年・4.7インチ。背面に「S」の刻印"
        ],
        [
          "モデル番号（背面カバーに記載）",
          "A1633・A1688・A1700"
        ],
        [
          "カラー",
          "スペースグレイ・シルバー・ゴールド・ローズゴールド"
        ],
        [
          "一覧で最後に対象になったセキュリティアップデート",
          "iOS 15.8.8（2026年5月11日）"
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
    "h": "iPhone 6sを売る前の手順",
    "numbered": true,
    "cards": [
      {
        "t": "iPhone 6s・6s Plus・6のどれかを確かめる",
        "d": "背面カバーのモデル番号で確認します。iPhone 6s PlusはA1634・A1687・A1699、iPhone 6はA1549・A1586・A1589です。ネットオフの未開封品の表示では、6s Plusは6sより高く、128GBは3,675円でした。",
        "href": "/iphone/kishu-kakunin/"
      },
      {
        "t": "容量を確かめる",
        "d": "ゲオの未使用品とネットオフは、容量で金額が分かれます。「設定」→「一般」の表示で確認します。",
        "href": "/iphone/youryou-kakunin/"
      },
      {
        "t": "バッテリーと修理の履歴を確かめる",
        "d": "ネットオフは、バッテリーの劣化が表示されるもの、メーカー以外での修理やバッテリー交換がされているものを、最低保証の対象外の区分に挙げています。初期化されていない端末や電源がつかない端末は買取できません。"
      },
      {
        "t": "サインアウトしてから消去する",
        "d": "バックアップの後、iCloud・iTunes・App Storeからサインアウトし、「すべてのコンテンツと設定を消去」を行います。iOS 18以前の端末では、サインアウトの際にApple Accountのパスワードの入力が必要です。",
        "href": "/guide/activation-lock/"
      }
    ],
    "src": [
      "id",
      "net",
      "crit",
      "sell"
    ]
  }
];

const faqs = [
  {
    "q": "iPhone 6sは今でも買い取ってもらえますか？",
    "a": "2026年12月13日の時点で、ゲオ・ネットオフ・にこスマ買取の3社に買取価格の行があります。中古の金額は、ゲオが1,600〜2,000円（一部の行を除く）、にこスマ買取の良品が500円です。"
  },
  {
    "q": "iPhone 6sはSIMロックを解除してから売るほうがよいですか？",
    "a": "ゲオの一覧では、ドコモ版128GBとソフトバンク版16GBを除き、解除の有無で中古の金額は変わりませんでした。ソフトバンク版16GBは、解除済みのほうが上限・下限とも高い金額です。にこスマ買取はキャリアによる金額の変更はないとしています（2026年12月13日確認）。"
  },
  {
    "q": "電源が入らないiPhone 6sは売れますか？",
    "a": "にこスマ買取は、電源が入らない端末をCグレード（機能不良品）に分類しており、iPhone 6sは100円の表示です。ネットオフは、電源がつかないものは買取できないと記載しています（2026年12月13日確認）。"
  },
  {
    "q": "iPhone 6s Plusも同じ金額ですか？",
    "a": "別の機種として扱われます。ネットオフの未開封品の表示は、6s Plusが2,100〜3,675円、6sが1,575〜2,100円でした（2026年12月13日確認）。"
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
    "href": "/iphone/iphone-7/",
    "label": "iPhone 7の買取価格",
    "desc": "SIMロック解除で500円変わる中古の金額"
  },
  {
    "href": "/iphone/iphone-5s/",
    "label": "iPhone 5sの買取価格",
    "desc": "容量別の金額とキャリア版の扱い"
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
          { name: "iPhone 6sの買取", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">iPhone 6s</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          iPhone 6sの買取価格｜3社の金額の比較と、容量で異なるAppleの修理の区分
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          {"iPhone 6sは2015年発売の4.7インチモデルで、16GB・32GB・64GB・128GBがあります。本ページでは、ゲオ・ネットオフ・にこスマ買取の買取価格のページと、Apple サポートを2026年12月13日に開いて確認した内容、ゲオの価格一覧112件を当サイトで集計した結果を整理しています。金額は各社が公開している2026年12月13日時点の表示を転記したもので、当サイトの査定額ではありません。日々変わるため、申し込む前に各社のページをご確認ください。ネットオフの金額は未開封品の特典適用後の表示です。"}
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
          <h2 className="section-title mb-6">iPhone 6sの買取についてよくある質問</h2>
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
