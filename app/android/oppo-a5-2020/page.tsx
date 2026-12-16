import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "OPPO A5 2020の買取｜UQモバイル版だけ低い価格の行と、版ごとの窓口の選び方【2026年12月16日確認】";
const DESC =
  "OPPO A5 2020（CPH1943）の買取について、ゲオの8件の行の分かれ方、UQモバイル版と楽天モバイル版・SIMフリー版の扱いの差、にこスマ買取の3つのグレード、売る前の確認を整理しました（2026年12月16日確認）。";
const PATH = "/android/oppo-a5-2020/";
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
    "label": "ゲオ「A5 2020」の買取価格の検索結果",
    "url": "https://buymobile.geo-online.co.jp/mitsumori/?search1=A5+2020"
  },
  "nico": {
    "label": "にこスマ買取「OPPO A5 2020の買取価格一覧」",
    "url": "https://www.nicosuma.com/sell/smartphone/oppo/oppo-a5-2020"
  },
  "crit": {
    "label": "ネットオフ「買取基準と減額目安」",
    "url": "https://www.netoff.co.jp/mobilebuy/criteria/"
  },
  "unlock": {
    "label": "ゲオ「SIMロック解除について」",
    "url": "https://buymobile.geo-online.co.jp/guide/unlock/"
  },
  "op": {
    "label": "OPPO 日本公式サイト「スマートフォン」",
    "url": "https://www.oppo.com/jp/smartphones/"
  },
  "nf": {
    "label": "ネットオフ「スマホ買取」",
    "url": "https://www.netoff.co.jp/mobilebuy/smartphone/"
  }
};

type Table = { head: string[]; rows: string[][] };
type Card = { t: string; d: string; href?: string };
type Sec = { h: string; paras?: string[]; table?: Table; cards?: Card[]; numbered?: boolean; after?: string[]; src: string[] };

const sections: Sec[] = [
  {
    "h": "ゲオの8件は、UQモバイル版とそれ以外で金額が分かれます",
    "table": {
      "head": [
        "販売した会社の表記",
        "件数",
        "色",
        "金額の水準"
      ],
      "rows": [
        [
          "UQモバイル",
          "2件",
          "グリーン・ブルー",
          "ほかの版の10分の1"
        ],
        [
          "楽天モバイル",
          "2件",
          "グリーン・ブルー",
          "SIMフリー版と同じ"
        ],
        [
          "SIMフリー",
          "2件",
          "グリーン・ブルー",
          "基準"
        ],
        [
          "SIMフリー（mineo版）",
          "2件",
          "グリーン・ブルー",
          "SIMフリー版と同じ"
        ]
      ]
    },
    "after": [
      "8件とも容量は64GBで、色による差はありませんでした。10分の1という比率は、未使用・中古の上限・中古の下限のすべてに共通しています。ゲオの一覧に理由の記載はなく、UQモバイル版には、SIMロックを解除した端末を分けた行もありません。"
    ],
    "src": [
      "geo"
    ]
  },
  {
    "h": "購入した会社で、有利な窓口が入れ替わります",
    "paras": [
      "にこスマ買取は、キャリアによる金額の変更はないと記載しています。UQモバイル版もほかの版も64GBの同じ行で査定されるため、ゲオとの高低が版によって逆になります。"
    ],
    "table": {
      "head": [
        "手元の端末",
        "ゲオの中古の上限と、にこスマ買取のAグレードの比較"
      ],
      "rows": [
        [
          "UQモバイル版",
          "にこスマ買取のほうが高い"
        ],
        [
          "楽天モバイル版・SIMフリー版・mineo版",
          "ゲオのほうが高い"
        ]
      ]
    },
    "after": [
      "2026年12月16日の表示を当サイトで比べた結果です。両社とも金額は更新されるため、申し込む日の表示をご確認ください。"
    ],
    "src": [
      "geo",
      "nico"
    ]
  },
  {
    "h": "割れや不具合があるOPPO A5 2020の扱い",
    "table": {
      "head": [
        "にこスマ買取のグレード",
        "端末の状態",
        "金額の水準"
      ],
      "rows": [
        [
          "A（良品）",
          "本体の割れと機能不良がない",
          "基準"
        ],
        [
          "B（本体割れ品）",
          "本体が割れているが、機能は正常",
          "Aの30%"
        ],
        [
          "C（機能不良品）",
          "電源・画面・カメラ・ボタンなどに不具合がある",
          "Aの10%"
        ]
      ]
    },
    "after": [
      "ネットワーク利用制限が「×」の端末は、どのグレードにも当たりません。付属品の有無では金額が変わらないため、箱や充電器を探す必要はありません。比率は、表示された金額から当サイトで計算しています。"
    ],
    "src": [
      "nico"
    ]
  },
  {
    "h": "ネットオフとOPPO公式サイトでの掲載状況",
    "paras": [
      "ネットオフのスマホ買取のページでは、OPPO A5 2020の国内版SIMフリー（64GB・ブルー）を買い取った実績が紹介されていました。同社の買取基準には、初期化していない端末、正常に起動しない端末、各種アカウントのロックが残っている端末は買い取れないと記載されています。",
      "OPPOの日本公式サイトのスマートフォン一覧に、OPPO A5 2020の掲載はありませんでした。売る端末の型番と容量は、設定画面で確かめます。"
    ],
    "src": [
      "nf",
      "crit",
      "op"
    ]
  },
  {
    "h": "OPPO A5 2020を売る前の確認",
    "numbered": true,
    "cards": [
      {
        "t": "購入した会社を調べる",
        "d": "型番はどの版もCPH1943で、見分けには使えません。購入時の書類や契約の履歴で、UQモバイル・楽天モバイル・家電量販店などのどこで購入したかを確かめます。"
      },
      {
        "t": "UQモバイル版はSIMロックの状態を見る",
        "d": "ゲオは、SIMロックの解除は原則として契約者本人しか行えないと案内しています。解約した端末は、手続きができる期間も確認します。",
        "href": "/guide/au-sumaho/"
      },
      {
        "t": "似た名前の機種と区別する",
        "d": "ネットオフの買取実績には「OPPO A5 5G」という別の機種もあります。A5 2020は、名前に「2020」が付いた64GBの行を選びます。"
      },
      {
        "t": "アカウントを外して初期化する",
        "d": "Googleアカウントを削除してから初期化します。ロックが残ると、買い取れない状態として扱われます。",
        "href": "/guide/google-account-android/"
      }
    ],
    "src": [
      "geo",
      "unlock",
      "nf",
      "crit"
    ]
  }
];

const faqs = [
  {
    "q": "UQモバイル版のOPPO A5 2020は売れますか？",
    "a": "ゲオに2件の行があり、にこスマ買取も64GBの行でキャリアを問わず受け付けています。2026年12月16日の表示では、にこスマ買取のAグレードのほうが高い金額でした。"
  },
  {
    "q": "mineoで購入した端末は安くなりますか？",
    "a": "ゲオのmineo版の行は、SIMフリー版・楽天モバイル版と同じ金額でした。"
  },
  {
    "q": "グリーンとブルーで金額は変わりますか？",
    "a": "ゲオの8件では、同じ版なら色による差はありませんでした。"
  },
  {
    "q": "当サイトにOPPO A5 2020の買取価格はありますか？",
    "a": "掲載しておりません。状態と時期で変わるため、各社の一覧でご確認ください。"
  }
];

const related = [
  { href: "/android/oppo-a73/", label: "OPPO A73の買取", desc: "CPH2099の6件が同額の価格の行と送料の条件" },
  {
    "href": "/android/oppo/",
    "label": "OPPOの買取",
    "desc": "シリーズ別の価格の行と掲載のない機種"
  },
  {
    "href": "/android/oppo-reno7-a/",
    "label": "OPPO Reno7 Aの買取",
    "desc": "版ごとの価格の行と窓口の違い"
  },
  {
    "href": "/android/oppo-reno9-a/",
    "label": "OPPO Reno9 Aの買取",
    "desc": "ワイモバイル版とSIMフリー版の違い"
  },
  {
    "href": "/guide/au-sumaho/",
    "label": "auのスマホの買取",
    "desc": "SIMロックと利用制限の確認"
  },
  {
    "href": "/kaitori/nicosuma-kaitori/",
    "label": "にこスマ買取",
    "desc": "グレード別の査定と申し込みの条件"
  },
  {
    "href": "/kaitori/geo-kaitori/",
    "label": "ゲオの買取",
    "desc": "価格表示の見方と申し込みの方法"
  },
  {
    "href": "/guide/sumaho-shobun/",
    "label": "スマホの処分方法",
    "desc": "値段が付かない端末の手放し方"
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
          { name: "Androidスマホの買取", path: "/android/" },
          { name: "OPPO A5 2020の買取", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">OPPO A5 2020</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          OPPO A5 2020の買取｜型番は同じCPH1943でも、購入した会社で分かれる価格の行
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          {"OPPO A5 2020は、どの会社で購入した端末も型番がCPH1943です。ところがゲオの買取価格の一覧では、UQモバイル版の金額だけが、楽天モバイル版・SIMフリー版・mineo版の10分の1でした。売る窓口を選ぶ前に、どこで購入した端末かを確かめる必要があります。本ページは、ゲオとにこスマ買取、ネットオフの公式ページを2026年12月16日に開いて確認したもので、買取店の金額そのものは掲載しておりません。"}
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
          <h2 className="section-title mb-6">OPPO A5 2020の買取についてよくある質問</h2>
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
