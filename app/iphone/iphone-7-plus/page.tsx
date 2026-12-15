import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "iPhone 7 Plusの買取｜256GBほど大きいSIMロック解除の差、3社の容量別の行とモデル番号A1785【2026年12月16日確認】";
const DESC =
  "iPhone 7 Plusの買取について、ゲオの119件の容量・SIMロック別の分かれ方、解除の差が大きい256GBの扱い、にこスマ買取とネットオフの条件、iPhone 7・8 Plusとの見分け方を整理しました（2026年12月16日確認）。";
const PATH = "/iphone/iphone-7-plus/";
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
    "label": "ゲオ「iPhone7 Plusの買取価格一覧」",
    "url": "https://buymobile.geo-online.co.jp/mitsumori/?model_name=iPhone7Plus"
  },
  "net": {
    "label": "ネットオフ「iPhone 7 Plus 買取」",
    "url": "https://www.netoff.co.jp/mobilebuy/smartphone/iphone/iphone7/iphone7plus.html"
  },
  "nico": {
    "label": "にこスマ買取「iPhone 7 Plusの買取価格一覧」",
    "url": "https://www.nicosuma.com/sell/smartphone/iphone/iphone-7-plus"
  },
  "crit": {
    "label": "ネットオフ「買取基準と減額目安」",
    "url": "https://www.netoff.co.jp/mobilebuy/criteria/"
  },
  "unlock": {
    "label": "ゲオ「SIMロック解除について」",
    "url": "https://buymobile.geo-online.co.jp/guide/unlock/"
  },
  "geo7": {
    "label": "ゲオ「iPhone7の買取価格一覧」",
    "url": "https://buymobile.geo-online.co.jp/mitsumori/?model_name=iPhone7"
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
  }
};

type Table = { head: string[]; rows: string[][] };
type Card = { t: string; d: string; href?: string };
type Sec = { h: string; paras?: string[]; table?: Table; cards?: Card[]; numbered?: boolean; after?: string[]; src: string[] };

const sections: Sec[] = [
  {
    "h": "ゲオの119件でみる、SIMロックを解除した場合の差",
    "table": {
      "head": [
        "容量",
        "件数",
        "解除済みと未解除の差（中古の上限）",
        "未使用の端末"
      ],
      "rows": [
        [
          "32GB",
          "35件",
          "解除済みが高い",
          "解除の有無で差なし"
        ],
        [
          "128GB",
          "42件",
          "解除済みが高い（32GBと同じ差）",
          "解除の有無で差なし"
        ],
        [
          "256GB",
          "42件",
          "解除済みが高い（32GB・128GBの2倍の差）",
          "解除の有無で差なし"
        ]
      ]
    },
    "after": [
      "解除していない256GBは、中古の上限が解除済みの128GBと同じ金額まで下がります。SIMフリー版17件は、解除済みの行と同額でした。ドコモ・au・ソフトバンクの間に差はなく、色による差もありません。レッドの行があるのは128GBと256GBです。"
    ],
    "src": [
      "geo"
    ]
  },
  {
    "h": "SIMロックの手続きは、契約者本人が行います",
    "paras": [
      "ゲオは、SIMロックを解除した端末のほうが高価買取になると案内しています。解除の条件はキャリアごとに異なり、手続きができるのは原則として契約者本人です。解約した端末でも、一定の期間内であれば解除できる場合があります。",
      "家族の名義で契約していた端末は、契約者に手続きを依頼します。査定に送った後では解除の行が適用されるとは限らないため、申し込みの前に済ませます。"
    ],
    "src": [
      "unlock"
    ]
  },
  {
    "h": "3社とも3つの容量すべてに行があります",
    "cards": [
      {
        "t": "ゲオ",
        "d": "容量とSIMロックで行が分かれます。中古の下限は、119件とも上限の80%です。",
        "href": "/kaitori/geo-kaitori/"
      },
      {
        "t": "にこスマ買取",
        "d": "32GB・128GB・256GBの3行で、SIMロックやキャリアを選ぶ項目はありません。本体が割れている場合はAグレードの30%、機能不良がある場合は10%の金額が表示されていました（当サイトで計算）。",
        "href": "/kaitori/nicosuma-kaitori/"
      },
      {
        "t": "ネットオフ",
        "d": "容量と5段階の状態を選ぶ形式で、最低保証の対象です。ただし、バッテリーの劣化が表示される端末や、メーカー以外で電池を交換した端末は、最低保証の対象外の区分に当たります。",
        "href": "/kaitori/netoff/"
      }
    ],
    "src": [
      "geo",
      "nico",
      "net",
      "crit"
    ]
  },
  {
    "h": "iPhone 7・8 Plusと取り違えないための確認",
    "table": {
      "head": [
        "項目",
        "iPhone 7",
        "iPhone 7 Plus",
        "iPhone 8 Plus"
      ],
      "rows": [
        [
          "日本のモデル番号",
          "A1779",
          "A1785",
          "A1898"
        ],
        [
          "ディスプレイ",
          "4.7インチ",
          "5.5インチ",
          "5.5インチ"
        ],
        [
          "容量",
          "32GB・128GB・256GB",
          "32GB・128GB・256GB",
          "64GB・128GB・256GB"
        ],
        [
          "背面の素材",
          "アルミニウム",
          "アルミニウム",
          "ガラス"
        ],
        [
          "修理の区分",
          "ビンテージ製品",
          "ビンテージ製品",
          "ビンテージ製品（レッドはオブソリート製品）"
        ]
      ]
    },
    "after": [
      "iPhone 7は、ゲオでは別の一覧に分かれています。8 Plusとは画面の大きさが同じです。背面が金属であれば7 Plusと判断できます。ビンテージ製品は、Appleが販売店への供給を停止した日から5年以上7年未満の製品を指し、修理は部品の在庫次第です。"
    ],
    "src": [
      "id",
      "vin",
      "geo7"
    ]
  },
  {
    "h": "iPhone 7 Plusを送る前の手順",
    "numbered": true,
    "cards": [
      {
        "t": "背面のモデル番号を読む",
        "d": "背面カバーの小さな文字でA1785を確認します。海外版のA1661・A1784は、技適マークの有無も確かめます。ネットオフは、技適マークがない端末を買い取れないとしています。",
        "href": "/iphone/kishu-kakunin/"
      },
      {
        "t": "電池の状態を見る",
        "d": "「設定」→「バッテリー」で、劣化の表示がないかを確認します。"
      },
      {
        "t": "データを新しい端末へ移す",
        "d": "バックアップを作成し、写真や連絡先が新しい端末にあることを確かめます。"
      },
      {
        "t": "サインアウトと消去を行う",
        "d": "iCloud・iTunes・App Storeからサインアウトし、「すべてのコンテンツと設定を消去」を実行します。「探す」とアクティベーションロックは、この操作でオフになります。",
        "href": "/guide/activation-lock/"
      }
    ],
    "src": [
      "id",
      "crit",
      "sell"
    ]
  }
];

const faqs = [
  {
    "q": "SIMロックを解除できないiPhone 7 Plusも売れますか？",
    "a": "ゲオには解除の表示がない行が51件あり、にこスマ買取はキャリアによる金額の変更はないとしています。解除していない端末も申し込めます。"
  },
  {
    "q": "iPhone 7とiPhone 7 Plusでは、どちらが高いですか？",
    "a": "同じ条件の行を比べると、ゲオではiPhone 7 Plusのほうが高い金額でした。金額は日々変わるため、申し込む日の一覧でご確認ください。"
  },
  {
    "q": "電池が劣化したiPhone 7 Plusは、交換してから売るべきですか？",
    "a": "メーカー以外で電池を交換した端末は、ネットオフでは最低保証の対象外の区分です。交換の費用も考え、先に現在の状態で見積もりを取る方法が適しています。"
  },
  {
    "q": "当サイトにiPhone 7 Plusの買取価格はありますか？",
    "a": "買取店の金額は掲載しておりません。各社の一覧でご確認ください。"
  }
];

const related = [
  {
    "href": "/iphone/iphone-7/",
    "label": "iPhone 7の買取価格",
    "desc": "容量別の3社の金額とSIMロック解除による差"
  },
  {
    "href": "/iphone/iphone-8-plus/",
    "label": "iPhone 8 Plusの買取",
    "desc": "128GBの扱いが異なる3社の一覧"
  },
  {
    "href": "/iphone/iphone-6s/",
    "label": "iPhone 6sの買取",
    "desc": "容量別の行と修理の区分"
  },
  {
    "href": "/iphone/iphone-x/",
    "label": "iPhone Xの買取",
    "desc": "SIMロック解除の有無で分かれる価格帯"
  },
  {
    "href": "/iphone/youryou-kakunin/",
    "label": "iPhoneの容量を確認する方法",
    "desc": "設定画面の見方"
  },
  {
    "href": "/guide/docomo-sumaho/",
    "label": "ドコモのスマホの買取",
    "desc": "SIMロック・ネットワーク利用制限の確認"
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
          { name: "iPhone 7 Plusの買取", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">IPHONE 7 PLUS</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          iPhone 7 Plusの買取｜SIMロックの解除で変わる中古の価格の行と、売る前の確認
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          {"iPhone 7 Plusは、SIMロックを解除してから売ると、ゲオの中古の価格の行が1段高くなります。差が最も大きいのは256GBで、32GB・128GBの2倍でした。日本で販売された端末のモデル番号はA1785で、Appleの修理の区分では部品の在庫次第となるビンテージ製品です。本ページは、ゲオ・にこスマ買取・ネットオフ・Appleの公式ページを2026年12月16日に開いて確認したもので、買取店の金額は掲載しておりません。"}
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
          <h2 className="section-title mb-6">iPhone 7 Plusの買取についてよくある質問</h2>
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
