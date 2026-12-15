import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "iPhone 7の買取価格｜ゲオ・ネットオフ・にこスマ買取の金額と、SIMロック解除で変わる500円の差【2026年12月13日確認】";
const DESC =
  "iPhone 7の買取価格を、ゲオ（中古1,600〜3,500円）・ネットオフ（未開封品2,100〜4,200円）・にこスマ買取（良品1,000〜3,000円）の公式ページで容量別に確認しました。SIMロック解除による差、ビンテージ製品の扱い、売る前の手順も整理しています（2026年12月13日確認）。";
const PATH = "/iphone/iphone-7/";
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
    "label": "ゲオ「iPhone7の買取価格一覧」（全123件）",
    "url": "https://buymobile.geo-online.co.jp/mitsumori/?model_name=iPhone7"
  },
  "net": {
    "label": "ネットオフ「iPhone 7 買取」",
    "url": "https://www.netoff.co.jp/mobilebuy/smartphone/iphone/iphone7/iphone7.html"
  },
  "nico": {
    "label": "にこスマ買取「iPhone 7の買取価格一覧」",
    "url": "https://www.nicosuma.com/sell/smartphone/iphone/iphone-7"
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
    "h": "iPhone 7の中古は、ゲオで32GBが1,600〜2,500円、256GBが2,400〜3,500円でした",
    "paras": [
      "3社の公式ページに表示されていた金額を、容量ごとに並べました。ゲオは、SIMロック解除済みの行とSIMフリーの行が同じ金額です。"
    ],
    "table": {
      "head": [
        "容量",
        "ゲオ 未使用",
        "ゲオ 中古（SIMロック解除済み・SIMフリー）",
        "ゲオ 中古（未解除）",
        "ネットオフ 未開封品",
        "にこスマ買取 A（良品）"
      ],
      "rows": [
        [
          "32GB",
          "3,500円",
          "2,000〜2,500円",
          "1,600〜2,000円",
          "2,100円",
          "1,000円"
        ],
        [
          "128GB",
          "4,000円",
          "2,400〜3,000円",
          "2,000〜2,500円",
          "3,150円",
          "2,000円"
        ],
        [
          "256GB",
          "5,000円",
          "2,800〜3,500円",
          "2,400〜3,000円",
          "4,200円",
          "3,000円"
        ]
      ]
    },
    "after": [
      "ゲオの123件では、ドコモ・au・ソフトバンクのどの版も、解除済みの行が未解除の行より中古の上限で500円高くなっていました。未使用品の金額は、解除の有無で変わりません。色による差はなく、レッドは128GBと256GBに行があります。中古の下限は、すべて上限の80%でした。"
    ],
    "src": [
      "geo",
      "net",
      "nico"
    ]
  },
  {
    "h": "画面割れ・故障がある場合の金額",
    "paras": [
      "にこスマ買取は、本体の割れと機能不良について、容量ごとに金額を表示しています。"
    ],
    "table": {
      "head": [
        "容量",
        "B（本体割れ品）",
        "C（機能不良品）"
      ],
      "rows": [
        [
          "32GB",
          "300円",
          "100円"
        ],
        [
          "128GB",
          "500円",
          "200円"
        ],
        [
          "256GB",
          "900円",
          "300円"
        ]
      ]
    },
    "after": [
      "キャリア（NTTドコモ、au、ソフトバンクなど）による金額の変更はなく、付属品の有無でも金額は変わらないと記載されています。ネットワーク利用制限が「×」の端末は、どのグレードにも当たりません。",
      "ネットオフのiPhone 7には「最低保証対象」の表示がありますが、ヒビ・水没反応・動作不良があるもの、バッテリーの劣化が表示されるものは最低保証の対象外です。色による買取価格の違いはないと記載されています。"
    ],
    "src": [
      "nico",
      "net",
      "crit"
    ]
  },
  {
    "h": "Appleの公式ページで確認できるiPhone 7の扱い",
    "table": {
      "head": [
        "項目",
        "Apple サポートの記載"
      ],
      "rows": [
        [
          "修理の区分",
          "iPhone 7・iPhone 7 Plus・iPhone 7 (PRODUCT)REDともビンテージ製品（修理は部品の在庫次第）"
        ],
        [
          "日本のモデル番号（背面カバーに記載）",
          "iPhone 7：A1779／iPhone 7 Plus：A1785"
        ],
        [
          "画面・認証",
          "4.7インチ・Touch IDを内蔵したホームボタン"
        ],
        [
          "カラー",
          "ブラック・ジェットブラック・ゴールド・ローズゴールド・シルバー・(PRODUCT)RED"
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
    "h": "iPhone 7を売る前の手順",
    "numbered": true,
    "cards": [
      {
        "t": "iPhone 7か、7 Plus・8かを確かめる",
        "d": "背面カバーのモデル番号で確認します。日本のiPhone 7はA1779です。iPhone 7 Plusは5.5インチで背面のカメラが2つあり、ネットオフの未開封品の表示は3,150〜5,250円と、iPhone 7とは別の金額です。",
        "href": "/iphone/kishu-kakunin/"
      },
      {
        "t": "SIMロックの解除を済ませる",
        "d": "ゲオの一覧では、解除済みの行のほうが中古の上限で500円高くなっています。ゲオは、解除は原則として契約者本人の手続きが必要で、買取の前に済ませるよう案内しています。"
      },
      {
        "t": "容量を確かめる",
        "d": "3社とも容量で金額が分かれます。「設定」→「一般」の表示で確認します。",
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
      "geo",
      "unlock",
      "crit",
      "sell"
    ]
  }
];

const faqs = [
  {
    "q": "iPhone 7は今いくらで売れますか？",
    "a": "2026年12月13日の表示では、ゲオの中古が1,600〜3,500円、にこスマ買取の良品が1,000〜3,000円、ネットオフの未開封品が2,100〜4,200円です。いずれも容量によって異なり、実際の金額は査定で決まります。"
  },
  {
    "q": "iPhone 7はSIMロックを解除したほうが高くなりますか？",
    "a": "ゲオの一覧では、同じ容量・同じキャリアの比較で、解除済みの行が中古の上限で500円高くなっていました。未使用品は同じ金額です。にこスマ買取はキャリアによる金額の変更はないとしています（2026年12月13日確認）。"
  },
  {
    "q": "画面が割れたiPhone 7も売れますか？",
    "a": "にこスマ買取は本体割れ品をBグレードとしており、300〜900円の表示です。ネットオフでは割れのある端末は最低保証の対象外です（2026年12月13日確認）。"
  },
  {
    "q": "iPhone 7の修理はAppleで受けられますか？",
    "a": "Apple サポートではビンテージ製品に掲載されており、部品の在庫次第で修理サービスを受けられる場合があります（2026年12月13日確認）。"
  }
];

const related = [
  { href: "/iphone/iphone-7-plus/", label: "iPhone 7 Plusの買取", desc: "SIMロック解除の差が大きい256GBの扱い" },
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
    "href": "/iphone/iphone-8/",
    "label": "iPhone 8の買取",
    "desc": "容量・SIMロック別の内訳と修理の扱い"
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
          { name: "iPhone 7の買取", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">iPhone 7</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          iPhone 7の買取価格｜容量別の3社の金額と、SIMロック解除の有無による差
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          {"iPhone 7は2016年発売の4.7インチモデルで、32GB・128GB・256GBがあります。本ページでは、ゲオ・ネットオフ・にこスマ買取の買取価格のページと、Apple サポートを2026年12月13日に開いて確認した内容、ゲオの価格一覧123件を当サイトで集計した結果を整理しています。金額は各社が公開している2026年12月13日時点の表示を転記したもので、当サイトの査定額ではありません。日々変わるため、申し込む前に各社のページをご確認ください。ネットオフの金額は未開封品の特典適用後の表示です。"}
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
          <h2 className="section-title mb-6">iPhone 7の買取についてよくある質問</h2>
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
