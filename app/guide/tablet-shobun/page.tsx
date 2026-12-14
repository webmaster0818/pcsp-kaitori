import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "タブレットの処分方法｜iPadはAppleが無料でリサイクル、ドコモショップはタブレットも回収、auはiPad対象外【2026年12月15日確認】";
const DESC =
  "使わなくなったタブレットの処分方法を、Appleのリサイクル（iPadは無料）、ドコモショップでの回収、auの回収でiPadが対象外である点、市区町村の小型家電回収に分けて、公式の記載で整理しました。出す前のデータ消去も掲載しています（2026年12月15日確認）。";
const PATH = "/guide/tablet-shobun/";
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
  "apple": {
    "label": "Apple「Appleのリサイクルプログラム」",
    "url": "https://www.apple.com/jp/recycling/"
  },
  "docomo": {
    "label": "NTTドコモ「ドコモ ケータイリサイクル」",
    "url": "https://www.docomo.ne.jp/corporate/csr/ecology/resources/recycle/"
  },
  "au": {
    "label": "au「リサイクルへの取り組み」",
    "url": "https://www.au.com/mobile/recycle/"
  },
  "env": {
    "label": "環境省「小型家電リサイクル法が始まりました！」パンフレット（PDF）",
    "url": "https://www.env.go.jp/content/900535615.pdf"
  },
  "lib": {
    "label": "環境省「リチウムイオン電池関係」",
    "url": "https://www.env.go.jp/recycle/waste/lithium_1/index.html"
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
    "h": "タブレットを回収する窓口と、受け付ける機種",
    "paras": [
      "タブレットを手放す窓口ごとに、公式ページに記載されている回収の条件を当サイトで整理すると、次のとおりです。"
    ],
    "table": {
      "head": [
        "窓口",
        "iPad",
        "iPad以外のタブレット",
        "公式ページの記載"
      ],
      "rows": [
        [
          "Apple（Apple Store・宅配でのリサイクル）",
          "対象",
          "記載なし",
          "PCリサイクルマークの有無に関わらず、すべてのMacおよびiPadを無料でリサイクル。下取りプログラムではない"
        ],
        [
          "ドコモ（ドコモショップ・d garden）",
          "記載なし",
          "記載なし",
          "使用していない携帯電話（スマートフォン・タブレット・ガラケー）を無料で回収"
        ],
        [
          "au（au Style／auショップなど）",
          "対象外",
          "記載なし",
          "携帯電話・PHSのリサイクル。iPadは対象外"
        ],
        [
          "市区町村",
          "市区町村による",
          "市区町村による",
          "小型家電の回収。回収方法と対象品目は市区町村で異なる"
        ]
      ]
    },
    "after": [
      "ドコモの案内には、タブレットの機種やメーカーの指定は記載されていません。持ち込む前に、近くのショップに確認しておくと確実です。"
    ],
    "src": [
      "apple",
      "docomo",
      "au",
      "env"
    ]
  },
  {
    "h": "iPadは、Appleのリサイクルプログラムで無料でリサイクルされます",
    "paras": [
      "Appleは、使い終わったMac・iPad・iPhone・iPod・Apple WatchなどのApple製品を、お近くのApple Storeで回収しています。宅配でのリサイクルも申し込めます。このプログラムは資源有効利用促進法にもとづく使用済みパソコンの回収とリサイクルにも対応しており、PCリサイクルマークの有無に関わらず、すべてのMacおよびiPadを無料でリサイクルすると記載されています。",
      "このプログラムは、使用済製品の買取りを行う下取りプログラムではありません。代金を受け取りたい場合は、Apple Trade Inや買取店を利用します。"
    ],
    "src": [
      "apple"
    ]
  },
  {
    "h": "ドコモショップでのタブレットの回収",
    "paras": [
      "ドコモは、使用していないスマートフォン・タブレット・ガラケーを、全国のドコモショップ・d gardenで無料で回収しています。店頭に持ち込まれた携帯電話は、お客さまの目の前でボタンに穴をあけて操作できない状態にしますが、電池を取り外せないスマートフォンやタブレットは、安全面を考慮し、穴あけを行いません。",
      "回収した端末は返却できず、SIMカードやメモリーカードを抜き忘れた場合もデータは返却されません。端末内の情報は、お客さま自身で消去します。"
    ],
    "src": [
      "docomo"
    ]
  },
  {
    "h": "タブレットをごみに混ぜない理由",
    "paras": [
      "タブレットにはリチウムイオン電池が入っています。環境省は、リチウムイオン電池は強い衝撃や高温で発火することがあり、廃棄物処理施設等で火災等が発生していると説明しています。家庭から出す場合は、お住まいの市区町村のごみ捨てのルールに従います。",
      "環境省の小型家電リサイクル法のパンフレットでは、家庭の廃棄物を回収するには市区町村の「一般廃棄物処理業」の許可や委託が必要で、無許可の回収業者を利用しないよう案内しています。"
    ],
    "src": [
      "lib",
      "env"
    ]
  },
  {
    "h": "タブレットを出す前にやること",
    "numbered": true,
    "paras": [
      "各窓口の公式ページの案内を、出す前の順番に並べると次のとおりです。"
    ],
    "cards": [
      {
        "t": "バックアップを作成する",
        "d": "Appleは、iPadを手放す前にバックアップを作成し、新しいデバイスに情報を転送するよう案内しています。"
      },
      {
        "t": "サインアウトする（iPad）",
        "d": "設定アプリの「[自分の名前]」から「サインアウト」をタップします（Appleの案内では、iOS 26以降の手順として記載）。アクティベーションロックの扱いは、別のページで整理しています。",
        "href": "/guide/activation-lock/"
      },
      {
        "t": "Googleアカウントを削除する（Androidタブレット）",
        "d": "Androidタブレットは、Googleアカウントを削除してから初期化します。",
        "href": "/guide/google-account-android/"
      },
      {
        "t": "SIMカードとメモリーカードを抜き、初期化する",
        "d": "iPadは「設定」→「一般」→「転送または[デバイス]をリセット」から「すべてのコンテンツと設定を消去」を選びます。Appleは、リサイクルに出す製品のデータは、引き渡しまでにお客様の責任ですべて消去する必要があるとしています。",
        "href": "/guide/data-shokyo/"
      }
    ],
    "src": [
      "sell",
      "apple",
      "docomo"
    ]
  }
];

const faqs = [
  {
    "q": "iPadをauショップで回収してもらえますか？",
    "a": "auのリサイクルのページでは、iPadは対象外と記載されています。iPadは、Apple StoreやAppleの宅配でのリサイクル、市区町村の小型家電の回収を利用します。"
  },
  {
    "q": "iPadのリサイクルに費用はかかりますか？",
    "a": "Appleのリサイクルプログラムでは、PCリサイクルマークの有無に関わらず、すべてのMacおよびiPadを無料でリサイクルすると記載されています。"
  },
  {
    "q": "Androidタブレットはどこで回収してもらえますか？",
    "a": "ドコモは、スマートフォン・タブレット・ガラケーをドコモショップ・d gardenで無料で回収しています。市区町村の小型家電の回収も利用できる場合があります。対象品目は市区町村で異なるため、お住まいの市区町村に確認します。"
  },
  {
    "q": "回収に出すと代金はもらえますか？",
    "a": "Appleのリサイクルプログラムは下取りプログラムではなく、ドコモ ケータイリサイクルもポイントの進呈はないと案内されています。代金を受け取りたい場合は、買取や下取りを利用します。"
  }
];

const related = [
  {
    "href": "/tablet/",
    "label": "タブレットの買取",
    "desc": "iPad・Androidタブレットを売る前の確認事項"
  },
  {
    "href": "/tablet/kaitori-kakaku/",
    "label": "タブレットの買取価格の調べ方",
    "desc": "各社の価格表示の違い"
  },
  {
    "href": "/guide/sumaho-shobun/",
    "label": "スマホの処分方法",
    "desc": "携帯電話会社のショップでの無料回収と出す前の準備"
  },
  {
    "href": "/guide/apple-seihin/",
    "label": "Apple製品の買取",
    "desc": "iPhone・iPad・Macを受け付ける窓口"
  },
  {
    "href": "/guide/activation-lock/",
    "label": "アクティベーションロックの確認方法",
    "desc": "「探す」の解除と売却前の手順"
  },
  {
    "href": "/guide/google-account-android/",
    "label": "Android売却前のGoogleアカウント削除",
    "desc": "ロック（FRP）が残った端末の扱い"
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
          { name: "タブレットの買取", path: "/tablet/" },
          { name: "タブレットの処分方法", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">TABLET DISPOSAL</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          タブレットの処分方法｜iPad・Androidタブレットを回収する窓口と、出す前にやること
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          {"iPadは、Appleのリサイクルプログラムで、PCリサイクルマークの有無に関わらず無料でリサイクルされます。ドコモはタブレットもドコモショップ・d gardenで無料で回収しています。一方、auの店頭回収はiPadを対象外としています。窓口によって受け付けるタブレットが異なるため、本ページでは、各窓口の公式ページを2026年12月15日に開いて確認した内容を、タブレットの種類ごとに整理しています。"}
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
          <h2 className="section-title mb-6">タブレットの処分についてよくある質問</h2>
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
