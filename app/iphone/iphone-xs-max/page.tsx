import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "iPhone XS Maxの買取｜ゲオ63件・にこスマ3件の行の分かれ方と、A2102などモデル番号の確認【2026年12月16日確認】";
const DESC =
  "iPhone XS Maxの買取について、ゲオの価格一覧63件のSIMロック別の分かれ方、にこスマ買取とネットオフの容量の扱い、iOS 27の対応状況、XS・11 Pro Maxとの見分け方とモデル番号を整理しました（2026年12月16日確認）。";
const PATH = "/iphone/iphone-xs-max/";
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
    "label": "ゲオ「iPhoneXSMaxの買取価格一覧」",
    "url": "https://buymobile.geo-online.co.jp/mitsumori/?model_name=iPhoneXSMax"
  },
  "net": {
    "label": "ネットオフ「iPhone XS Max 買取」",
    "url": "https://www.netoff.co.jp/mobilebuy/smartphone/iphone/iphonex/iphonexsmax.html"
  },
  "nico": {
    "label": "にこスマ買取「iPhone XS Maxの買取価格一覧」",
    "url": "https://www.nicosuma.com/sell/smartphone/iphone/iphone-xs-max"
  },
  "crit": {
    "label": "ネットオフ「買取基準と減額目安」",
    "url": "https://www.netoff.co.jp/mobilebuy/criteria/"
  },
  "id": {
    "label": "Apple サポート「iPhoneのモデルを識別する」",
    "url": "https://support.apple.com/ja-jp/108044"
  },
  "ios": {
    "label": "Apple「iOS 27に対応しているiPhoneのモデル」",
    "url": "https://support.apple.com/ja-jp/guide/iphone/iphe3fa5df43/ios"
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
    "h": "64GBと256GBの差は、ゲオにはあり、にこスマ買取にはありませんでした",
    "table": {
      "head": [
        "買取の窓口",
        "容量による差",
        "SIMロックによる差",
        "状態の分け方"
      ],
      "rows": [
        [
          "ゲオ（63件）",
          "64GB・256GB・512GBの順に高い",
          "中古のみ差あり。解除済みのほうが高い",
          "未使用／中古（上限と下限の幅）"
        ],
        [
          "にこスマ買取（3件）",
          "64GBと256GBは同じ金額。512GBは高い",
          "なし（キャリアによる変更なし）",
          "A・B・Cの3グレード"
        ],
        [
          "ネットオフ",
          "512GB・256GB・64GBから選ぶ形式",
          "容量の選択肢にSIMロックの区別なし",
          "未開封品から「目立つキズあり」までの5段階"
        ]
      ]
    },
    "after": [
      "256GBの端末は、容量の差が金額に表れる窓口と表れない窓口があります。64GBの端末も含めて、2社以上の一覧を同じ日に見比べると違いがわかります。"
    ],
    "src": [
      "geo",
      "nico",
      "net"
    ]
  },
  {
    "h": "ゲオの63件の内訳",
    "paras": [
      "容量3種類と色3色（ゴールド・シルバー・スペースグレイ）の9件が、7つの区分に1組ずつ並んでいました。"
    ],
    "table": {
      "head": [
        "区分",
        "件数",
        "中古の金額"
      ],
      "rows": [
        [
          "docomo・au/UQ mobile・SoftBank/Y! mobile（SIMロック解除済み）",
          "27件",
          "SIMフリーの行と同じ"
        ],
        [
          "docomo・au/UQ mobile・SoftBank/Y! mobile（解除の表示なし）",
          "27件",
          "同じ容量の解除済みより低い"
        ],
        [
          "SIMフリー（その他）",
          "9件",
          "解除済みの行と同じ"
        ]
      ]
    },
    "after": [
      "未使用の金額は、容量が同じであれば63件のどの区分でもそろっていました。色による差はなく、中古の下限は上限の80%です。未使用品はSIMロックの手続きをしなくても、ゲオの表示金額は変わりません。"
    ],
    "src": [
      "geo"
    ]
  },
  {
    "h": "iPhone XS・iPhone XS Max・iPhone 11 Pro Maxの違い",
    "table": {
      "head": [
        "項目",
        "iPhone XS",
        "iPhone XS Max",
        "iPhone 11 Pro Max"
      ],
      "rows": [
        [
          "発売年",
          "2018年",
          "2018年",
          "2019年"
        ],
        [
          "ディスプレイ",
          "5.8インチ",
          "6.5インチ",
          "6.5インチ"
        ],
        [
          "背面のカメラ",
          "広角・望遠",
          "広角・望遠",
          "超広角・広角・望遠"
        ],
        [
          "容量",
          "64GB・256GB・512GB",
          "64GB・256GB・512GB",
          "64GB・256GB・512GB"
        ],
        [
          "iOS 27",
          "対応機種の一覧に記載なし",
          "対応機種の一覧に記載なし",
          "対応"
        ]
      ]
    },
    "after": [
      "画面の大きさが同じ11 Pro Maxとは、背面のカメラの数で見分けられます。XS Maxの日本のモデル番号はA2102です。Appleの識別ページでは、中国本土・香港・マカオのXS MaxはSIMトレイにnano-SIMカードを2枚装着できると説明されています。海外で購入した端末は、モデル番号を伝えて受付の可否を確かめます。"
    ],
    "src": [
      "id",
      "ios"
    ]
  },
  {
    "h": "iOS 27の対象外でも、買取の行は残っています",
    "paras": [
      "Appleの「iOS 27に対応しているiPhoneのモデル」はiPhone 11から始まり、iPhone XS Maxは含まれていません。また、修理サービスの案内では、供給の停止から5年以上7年未満のビンテージ製品に掲載されています。部品の入手は在庫次第で、最長で7年間とされています。",
      "それでも、ゲオ・にこスマ買取・ネットオフの3社には、2026年12月16日の時点でiPhone XS Maxの価格のページがありました。ネットオフのページには「最低保証対象」の表示もあります。"
    ],
    "src": [
      "ios",
      "vin",
      "geo",
      "nico",
      "net"
    ]
  },
  {
    "h": "iPhone XS Maxの査定の前に確かめること",
    "numbered": true,
    "cards": [
      {
        "t": "モデル番号と容量",
        "d": "「設定」→「一般」→「情報」で、機種名・モデル番号・容量を確かめます。XSと容量の種類が同じため、機種名まで確認します。",
        "href": "/iphone/kishu-kakunin/"
      },
      {
        "t": "SIMロックの表示",
        "d": "中古として売る場合は、解除済みかどうかでゲオの行が変わります。「情報」の画面のSIMロックの欄を確かめます。"
      },
      {
        "t": "バッテリーの劣化",
        "d": "ネットオフでは、最大容量が80％を下回る場合や劣化の表示がある場合、最低保証の対象外になります。"
      },
      {
        "t": "アカウントのサインアウトと消去",
        "d": "Apple Watchを使っている場合は先にペアリングを解除し、サインアウトしてから端末を消去します。",
        "href": "/guide/data-shokyo/"
      }
    ],
    "src": [
      "id",
      "geo",
      "crit",
      "sell"
    ]
  }
];

const faqs = [
  {
    "q": "iPhone XS MaxとiPhone XSは、同じ行で申し込めますか？",
    "a": "別の機種として扱われています。ゲオ・にこスマ買取・ネットオフとも、XS Max専用のページがあります。"
  },
  {
    "q": "iPhone XS Maxは、iOS 27にアップデートできますか？",
    "a": "Appleの「iOS 27に対応しているiPhoneのモデル」の一覧に、iPhone XS Maxは含まれていません（2026年12月16日確認）。"
  },
  {
    "q": "SIMロックを解除したほうがよいのは、どの場合ですか？",
    "a": "ゲオの一覧では、ドコモ・au・ソフトバンクの中古の端末で、解除済みの行が高い金額でした。未使用の金額は解除の有無で変わりません。"
  },
  {
    "q": "iPhone XS Maxの買取価格は、当サイトで見られますか？",
    "a": "買取店の金額は掲載しておりません。ゲオ・にこスマ買取・ネットオフの各ページで、申し込む日の表示をご確認ください。"
  }
];

const related = [
  {
    "href": "/iphone/iphone-xs/",
    "label": "iPhone XSの買取",
    "desc": "容量とSIMロックで分かれる3社の金額"
  },
  {
    "href": "/iphone/iphone-xr/",
    "label": "iPhone XRの買取価格",
    "desc": "容量別の3社の金額とiOS 27の対応状況"
  },
  {
    "href": "/iphone/iphone-11-pro-max/",
    "label": "iPhone 11 Pro Maxの買取",
    "desc": "SIMロック解除で分かれる中古の価格の行"
  },
  {
    "href": "/iphone/iphone-x/",
    "label": "iPhone Xの買取",
    "desc": "SIMロック解除の有無で分かれる価格帯"
  },
  {
    "href": "/iphone/kaitori-kakaku/",
    "label": "iPhoneの買取価格の調べ方",
    "desc": "6社の価格表示と減額の条件"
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
          { name: "iPhone XS Maxの買取", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">IPHONE XS MAX</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          iPhone XS Maxの買取｜SIMロックと容量で変わる価格の行と、XS・11 Pro Maxとの見分け方
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          {"iPhone XS Maxは2018年発売の6.5インチのモデルです。ゲオの一覧には63件があり、中古の金額は容量とSIMロック解除の有無で決まっていました。一方、にこスマ買取では64GBと256GBが同じ金額で、容量による差の付き方が店によって異なります。iOS 27の対応機種には含まれず、Appleの修理の区分はビンテージ製品です。本ページは各社の公式ページを2026年12月16日に開いて確認した内容で、買取店の金額は掲載しておりません。"}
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
          <h2 className="section-title mb-6">iPhone XS Maxの買取についてよくある質問</h2>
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
