import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "Google Pixel 7の買取｜販路と容量で分かれる12件の価格の行と、5年間のアップデート【2026年12月7日確認】";
const DESC =
  "Google Pixel 7の買取について、ゲオの「Pixel 7」検索結果40件のうちPixel 7の12件（au・ソフトバンク・SIMフリー、128GB・256GB）の金額の分かれ方、にこスマ買取の掲載、Googleのアップデート提供期間と仕様を整理しました（2026年12月7日確認）。";
const PATH = "/android/pixel-7/";
const CHECKED = "2026年12月7日";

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
  datePublished: "2026-12-07",
  dateModified: "2026-12-07",
  mainEntityOfPage: `${SITE_URL}${PATH}`,
  author: { "@type": "Organization", name: OPERATOR.name },
  publisher: { "@type": "Organization", name: SITE_NAME },
};

const SRC: Record<string, { label: string; url: string }> = {
  "geo": {
    "label": "ゲオ「Pixel 7」の買取価格の検索結果（1ページ目）",
    "url": "https://buymobile.geo-online.co.jp/mitsumori/?search1=Pixel+7"
  },
  "geo2": {
    "label": "ゲオ「Pixel 7」の買取価格の検索結果（2ページ目）",
    "url": "https://buymobile.geo-online.co.jp/mitsumori/?search1=Pixel+7&p=2"
  },
  "nico": {
    "label": "にこスマ買取「Pixel 7の買取価格一覧」",
    "url": "https://www.nicosuma.com/sell/smartphone/pixel/pixel-7"
  },
  "upd": {
    "label": "Google Pixel ヘルプ「Google Pixel にソフトウェア アップデートが提供されるタイミング」",
    "url": "https://support.google.com/pixelphone/answer/4457705?hl=ja"
  },
  "sale": {
    "label": "Google Pixel ヘルプ「お使いの Google Pixel の販売開始日を確認する」",
    "url": "https://support.google.com/pixelphone/answer/15738422?hl=ja"
  },
  "spec": {
    "label": "Google Pixel ヘルプ「Google Pixel のハードウェア仕様」",
    "url": "https://support.google.com/pixelphone/answer/7158570?hl=ja"
  }
};

type Table = { head: string[]; rows: string[][] };
type Card = { t: string; d: string; href?: string };
type Sec = { h: string; paras?: string[]; table?: Table; cards?: Card[]; numbered?: boolean; after?: string[]; src: string[] };

const sections: Sec[] = [
  {
    "h": "ゲオのPixel 7の12件は、販路と容量で3つの金額に分かれていました",
    "paras": [
      "ゲオで「Pixel 7」を検索した結果は40件で、Pixel 7aが16件、Pixel 7 Proが12件、Pixel 7が12件でした。Pixel 7の12件を当サイトで販路と容量ごとに集計すると、次のとおりです。同じ販路・容量の中では、色による金額の差はありませんでした。"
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
          "au/UQ mobile",
          "128GB",
          "3件",
          "3つの金額のうち最も低い"
        ],
        [
          "SoftBank",
          "128GB",
          "3件",
          "au版128GBと同じ"
        ],
        [
          "その他（SIMフリー）",
          "128GB",
          "3件",
          "キャリア版128GBより高い"
        ],
        [
          "SoftBank",
          "256GB",
          "1件",
          "3つの金額のうち最も高い"
        ],
        [
          "その他（SIMフリー）",
          "256GB",
          "2件",
          "ソフトバンク版256GBと同じ"
        ]
      ]
    },
    "after": [
      "au版の行は128GBだけで、256GBの行はありませんでした。中古の下限は、どの行も上限の80%でした。色はオブシディアン・スノー・レモングラスの3色で、ソフトバンク版256GBはオブシディアンの1行、SIMフリー版256GBはオブシディアンとレモングラスの2行です。"
    ],
    "src": [
      "geo",
      "geo2"
    ]
  },
  {
    "h": "Google Pixel 7の価格を掲載している買取の窓口",
    "cards": [
      {
        "t": "ゲオ",
        "d": "au・ソフトバンク・SIMフリーの3つの販路で12件です。SIMフリー版はキャリア版と行が分かれ、128GBではキャリア版より高い金額でした。",
        "href": "/kaitori/geo-kaitori/"
      },
      {
        "t": "にこスマ買取",
        "d": "128GBと256GBの2行で、それぞれAグレード（良品）・Bグレード（本体割れ品）・Cグレード（機能不良品）の3段階の金額が表示されています。キャリアによる金額の変更はなく、付属品の有無でも金額は変わらないと記載されています。",
        "href": "/kaitori/nicosuma-kaitori/"
      }
    ],
    "src": [
      "geo",
      "geo2",
      "nico"
    ]
  },
  {
    "h": "アップデートの提供期間は、販売開始の2022年10月から5年間です",
    "paras": [
      "Google Pixel ヘルプでは、Pixel 7・Pixel 7 Pro・Pixel 7aなどのアップデートの提供期間は、米国のGoogle ストアでのデバイス販売開始日から5年間と記載されています。OSとセキュリティのアップデートを含みます。販売開始日の一覧では、Pixel 7とPixel 7 Proは2022年10月、Pixel 7aは2023年5月です。"
    ],
    "src": [
      "upd",
      "sale"
    ]
  },
  {
    "h": "Pixel 7とPixel 7 Proの仕様の違い",
    "paras": [
      "名前が近いPixel 7 Proの行を選ばないよう、Googleのハードウェア仕様で違いを確かめておきます。ゲオの検索結果では、Pixel 7 Proの行は128GBと256GBの2つの容量でした。"
    ],
    "table": {
      "head": [
        "項目",
        "Pixel 7",
        "Pixel 7 Pro"
      ],
      "rows": [
        [
          "ディスプレイ",
          "6.3インチ",
          "6.7インチ"
        ],
        [
          "メモリ",
          "8GB",
          "12GB"
        ],
        [
          "ストレージ",
          "128GB／256GB",
          "128GB／256GB／512GB"
        ],
        [
          "重量",
          "197g",
          "212g"
        ],
        [
          "バッテリー（標準）",
          "4,355mAh",
          "5,000mAh"
        ],
        [
          "プロセッサ",
          "Google Tensor G2",
          "Google Tensor G2"
        ]
      ]
    },
    "src": [
      "spec",
      "geo",
      "geo2"
    ]
  },
  {
    "h": "Google Pixel 7を売る前の手順",
    "numbered": true,
    "cards": [
      {
        "t": "購入先と容量を確かめる",
        "d": "ゲオではSIMフリー版とキャリア版で行が分かれ、128GBでは金額も異なります。Google ストアなどで購入した端末はSIMフリー版、au・ソフトバンクで購入した端末はキャリア版の行を選びます。容量は設定のストレージで確かめます。"
      },
      {
        "t": "Googleアカウントを削除して初期化する",
        "d": "初期化の前にGoogleアカウントを端末から削除しておくと、受け取った側で端末の保護が働くことを避けられます。",
        "href": "/guide/google-account-android/"
      },
      {
        "t": "SIMカードを抜く",
        "d": "端末を送る前に、SIMカードを抜いておきます。"
      },
      {
        "t": "画面と本体の状態を確かめる",
        "d": "にこスマ買取では、本体の割れがBグレード、電源が入らないなどの機能不良がCグレードです。",
        "href": "/situation/kowareta/"
      }
    ],
    "src": [
      "geo",
      "nico"
    ]
  }
];

const faqs = [
  {
    "q": "当サイトにGoogle Pixel 7の買取価格は掲載されていますか？",
    "a": "買取店の金額は掲載しておりません。状態や在庫で日々変わるためです。本ページでは、各社の価格ページにどの販路・容量の行があるかと、金額の分かれ方を整理しています。"
  },
  {
    "q": "SIMフリー版とau版・ソフトバンク版で金額は違いますか？",
    "a": "ゲオの検索結果では、128GBはSIMフリー版がau版・ソフトバンク版より高い金額でした。256GBはソフトバンク版とSIMフリー版が同じ金額です。にこスマ買取は、キャリアによる金額の変更はないと記載しています（2026年12月7日確認）。"
  },
  {
    "q": "Pixel 7のアップデートはいつまで提供されますか？",
    "a": "Google Pixel ヘルプでは、米国のGoogle ストアでの販売開始日から5年間と記載されています。Pixel 7の販売開始日は2022年10月です（2026年12月7日確認）。"
  },
  {
    "q": "Pixel 7aのページとは何が違いますか？",
    "a": "Pixel 7aは別の機種で、ゲオの行も分かれています。Pixel 7aについては「Google Pixel 7aの買取」のページで整理しています。"
  }
];

const related = [
  { href: "/android/pixel-7-pro/", label: "Pixel 7 Proの買取", desc: "14件の価格の行と2027年10月までのアップデート" },
  {
    "href": "/android/pixel/",
    "label": "Google Pixelの買取価格の調べ方",
    "desc": "価格一覧554件の世代別内訳とアップデートの提供期間"
  },
  {
    "href": "/android/pixel-7a/",
    "label": "Google Pixel 7aの買取",
    "desc": "キャリア版とSIMフリー版で分かれる価格の行"
  },
  {
    "href": "/android/pixel-8-pro/",
    "label": "Google Pixel 8 Proの買取",
    "desc": "容量と販路で分かれる価格の行と7年間のアップデート"
  },
  {
    "href": "/android/pixel-6a/",
    "label": "Google Pixel 6aの買取",
    "desc": "au・ソフトバンク・SIMフリー版の価格の行とアップデートの提供期間"
  },
  {
    "href": "/kaitori/nicosuma-kaitori/",
    "label": "にこスマ買取",
    "desc": "グレード別の査定と申し込みの条件"
  },
  {
    "href": "/guide/google-account-android/",
    "label": "Googleアカウントの削除",
    "desc": "Android端末を手放す前の手順"
  },
  {
    "href": "/guide/softbank-sumaho/",
    "label": "ソフトバンクのスマホの買取",
    "desc": "SIMロック解除の条件とネットワーク利用制限"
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
          { name: "Google Pixel 7の買取", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">Google Pixel 7</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          Google Pixel 7の買取｜販路と容量で分かれる価格の行と、アップデートの提供期間
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          {"Google Pixel 7は、au・ソフトバンクのほか、SIMフリー版も販売された128GB・256GBのスマートフォンです。本ページでは、ゲオ・にこスマ買取の買取価格のページと、Google Pixel ヘルプを2026年12月7日に開いて確認した内容と、ゲオの検索結果を当サイトで集計した結果を整理しています。Google Pixel 7の買取店の金額は日々変わるため、当サイトでは掲載しておりません。"}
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
          <h2 className="section-title mb-6">Google Pixel 7の買取についてよくある質問</h2>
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
