import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "Google Pixelの買取価格の調べ方｜価格一覧554件の世代別内訳と、アップデート期間7年・5年・終了の区分【2026年12月7日確認】";
const DESC =
  "Google Pixelの買取価格を調べる前に、ゲオの検索結果からスマートフォン554件を世代別・販路別・容量別に集計し、Googleが公表するアップデートの提供期間（Pixel 8以降は7年、Pixel 6a・7・Foldは5年、6・6 Proと5a以前は終了）で区分しました（2026年12月7日確認）。";
const PATH = "/android/pixel/";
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
  dateModified: "2026-12-24",
  mainEntityOfPage: `${SITE_URL}${PATH}`,
  author: { "@type": "Organization", name: OPERATOR.name },
  publisher: { "@type": "Organization", name: SITE_NAME },
};

const SRC: Record<string, { label: string; url: string }> = {
  "geo": {
    "label": "ゲオ「Google Pixel」の買取価格の検索結果",
    "url": "https://buymobile.geo-online.co.jp/mitsumori/?search1=Google+Pixel"
  },
  "upd": {
    "label": "Google Pixel ヘルプ「Google Pixel にソフトウェア アップデートが提供されるタイミング」",
    "url": "https://support.google.com/pixelphone/answer/4457705?hl=ja"
  },
  "nico": {
    "label": "にこスマ買取「Pixelの買取価格」",
    "url": "https://www.nicosuma.com/sell/smartphone/pixel"
  }
};

type Table = { head: string[]; rows: string[][] };
type Card = { t: string; d: string; href?: string };
type Sec = { h: string; paras?: string[]; table?: Table; cards?: Card[]; numbered?: boolean; after?: string[]; src: string[] };

const sections: Sec[] = [
  {
    "h": "ゲオの「Google Pixel」592件のうち、スマートフォンは554件でした",
    "paras": [
      "ゲオで「Google Pixel」を検索した結果は592件で、スマートフォンが554件、Pixel Watchが18件、Pixel Budsが20件でした。スマートフォン554件を世代ごとに分けると、Pixel 10の世代が136件で最も多く、Pixel 9の世代が125件、Pixel 11の世代が103件と続きます。右の列は、Google Pixel ヘルプに記載されたアップデートの提供期間の区分です（2026年12月24日確認）。"
    ],
    "table": {
      "head": [
        "世代",
        "件数",
        "ゲオに行がある機種",
        "アップデートの提供期間"
      ],
      "rows": [
        [
          "Pixel 11",
          "103件",
          "11・11 Pro・11 Pro XL・11 Pro Fold",
          "7年間"
        ],
        [
          "Pixel 10",
          "136件",
          "10・10 Pro・10 Pro XL・10 Pro Fold・10a",
          "7年間"
        ],
        [
          "Pixel 9",
          "125件",
          "9・9 Pro・9 Pro XL・9 Pro Fold・9a",
          "7年間"
        ],
        [
          "Pixel 8",
          "57件",
          "8・8 Pro・8a",
          "7年間"
        ],
        [
          "Pixel 7",
          "40件",
          "7・7 Pro・7a",
          "5年間"
        ],
        [
          "Pixel 6",
          "36件",
          "6・6 Pro・6a",
          "6・6 Proは提供終了、6aは5年間"
        ],
        [
          "Pixel Fold（初代）",
          "6件",
          "Pixel Fold",
          "5年間"
        ],
        [
          "Pixel 5",
          "8件",
          "5・5a（5G）",
          "提供終了"
        ],
        [
          "Pixel 4",
          "29件",
          "4・4 XL・4a・4a（5G）",
          "提供終了"
        ],
        [
          "Pixel 3a",
          "14件",
          "3a・3a XL",
          "提供終了"
        ]
      ]
    },
    "after": [
      "提供期間で合計すると、7年間の区分が421件、5年間の区分が55件、提供が終了した区分が78件です。Pixel 6の世代の36件は、Pixel 6の15件とPixel 6 Proの12件を終了の区分に、Pixel 6aの9件を5年間の区分に入れました。",
      "販路の内訳は、SIMフリー版を含む「その他」が162件、SoftBank/Y!mobileが158件、au/UQ mobileが114件、docomoが82件、楽天モバイルが38件でした。容量は256GBが240件、128GBが214件、512GBが72件、64GBが26件、1TBが2件です。"
    ],
    "src": [
      "geo",
      "upd"
    ]
  },
  {
    "h": "アップデートの提供期間は、米国のGoogle Storeでの販売開始日から数えます",
    "paras": [
      "Google Pixel ヘルプでは、Pixel 8以降のスマートフォンにアップデートが提供される期間は、米国のGoogle Storeでのデバイス販売開始日から7年間と記載されています。Pixel 7a・7・7 Pro・6a・Pixel Foldは、同じく販売開始日から5年間です。",
      "Pixel 6・6 Proと、Pixel 5a（5G）・5・4a（5G）・4a・4・4 XL・3a・3a XL以前は、Androidのバージョンアップとセキュリティアップデートの提供が終了したと記載されています（2026年12月24日確認）。売る機種がどの区分に入るかは、表の右の列でご確認ください。"
    ],
    "src": [
      "upd"
    ]
  },
  {
    "h": "Google Pixelの価格を掲載している買取の窓口",
    "cards": [
      {
        "t": "ゲオ",
        "d": "Pixel 3aからPixel 11の世代まで、販路・容量・色ごとに行が分かれています。同じ検索結果にPixel WatchとPixel Budsの行も表示されます。",
        "href": "/kaitori/geo-kaitori/"
      },
      {
        "t": "にこスマ買取",
        "d": "Pixelのモデル一覧は、Pixel 3・3 XLからPixel 10の世代までの29機種でした。確認時点では、Pixel 11の世代の行は一覧にありませんでした。容量ごとに、グレードによる金額の幅が表示されています。",
        "href": "/kaitori/nicosuma-kaitori/"
      }
    ],
    "src": [
      "geo",
      "nico"
    ]
  },
  {
    "h": "機種ごとのページ",
    "cards": [
      {
        "t": "Pixel 9の買取",
        "d": "シリーズ5機種の見分け方と価格一覧125件の内訳",
        "href": "/android/pixel-9/"
      },
      {
        "t": "Google Pixel 8 Proの買取",
        "d": "容量と販路で分かれる価格の行と7年間のアップデート",
        "href": "/android/pixel-8-pro/"
      },
      {
        "t": "Google Pixel 7の買取",
        "d": "販路と容量で分かれる価格の行と5年間のアップデート",
        "href": "/android/pixel-7/"
      },
      {
        "t": "Google Pixel 7aの買取",
        "d": "キャリア版とSIMフリー版で分かれる価格の行",
        "href": "/android/pixel-7a/"
      },
      {
        "t": "Google Pixel 6aの買取",
        "d": "au・ソフトバンク・SIMフリー版の価格の行とアップデートの提供期間",
        "href": "/android/pixel-6a/"
      },
      {
        "t": "Google Pixel 5a（5G）の買取",
        "d": "ソフトバンク版とSIMフリー版の価格の行とアップデート・修理受付の終了",
        "href": "/android/pixel-5a/"
      },
      {
        "t": "Google Pixel Foldの買取",
        "d": "初代と9・10・11 Pro Foldの価格の行とアップデートの提供期間",
        "href": "/android/pixel-fold/"
      }
    ],
    "src": [
      "geo"
    ]
  }
];

const faqs = [
  {
    "q": "当サイトにGoogle Pixelの買取価格は掲載されていますか？",
    "a": "買取店の金額は掲載しておりません。状態や在庫で日々変わるためです。本ページでは、各社の価格ページにどの世代・機種の行があるかと、アップデートの提供期間を整理しています。"
  },
  {
    "q": "自分のPixelのアップデートはいつまで提供されますか？",
    "a": "Google Pixel ヘルプでは、Pixel 8以降は米国のGoogle Storeでの販売開始日から7年間、Pixel 6a・7・7 Pro・7aとPixel Foldは5年間と記載されています。Pixel 6・6 ProとPixel 5a（5G）以前は提供が終了しています（2026年12月24日確認）。"
  },
  {
    "q": "Pixel WatchやPixel Budsも買取の対象ですか？",
    "a": "ゲオの「Google Pixel」の検索結果には、Pixel Watchが18件、Pixel Budsが20件表示されていました（2026年12月7日確認）。"
  },
  {
    "q": "キャリア版とSIMフリー版で行は分かれますか？",
    "a": "ゲオでは、同じ機種でも販路ごとに行が分かれています。スマートフォン554件のうち、SIMフリー版を含む「その他」が162件、SoftBank/Y!mobileが158件でした（2026年12月7日確認）。"
  }
];

const related = [
  { href: "/android/pixel-11/", label: "Pixel 11の買取", desc: "寸法が同じPixel 10との見分け方とモデル番号GUJ0N" },
  { href: "/android/pixel-11-pro/", label: "Pixel 11 Proの買取", desc: "容量で変わるメモリとPro XL・10 Proとの違い" },
  { href: "/android/pixel-10a/", label: "Pixel 10aの買取", desc: "色ごとの容量とPixel 9aとの違い" },
  { href: "/android/pixel-10-pro-fold/", label: "Pixel 10 Pro Foldの買取", desc: "256GB・512GBの確認と9 Pro Foldとの違い" },
  { href: "/android/pixel-9a/", label: "Pixel 9aの買取", desc: "128GB・256GBの確認とPixel 10aとの見分け方" },
  { href: "/android/pixel-10-pro-xl/", label: "Pixel 10 Pro XLの買取", desc: "18件の価格の行と外寸が同じ9 Pro XLとの見分け方" },
  { href: "/android/pixel-9-pro-xl/", label: "Pixel 9 Pro XLの買取", desc: "25件が容量で3段に分かれる価格の行と9 Proとの差" },
  { href: "/android/pixel-10-pro/", label: "Pixel 10 Proの買取", desc: "21件が容量で2段に分かれる価格の行とXLとの違い" },
  { href: "/android/pixel-9-pro-fold/", label: "Pixel 9 Pro Foldの買取", desc: "容量で2段の価格の行とドコモの修理受付の期限" },
  { href: "/android/pixel-7-pro/", label: "Pixel 7 Proの買取", desc: "14件の価格の行と2027年10月までのアップデート" },
  { href: "/android/pixel-10/", label: "Pixel 10の買取", desc: "楽天モバイル版・SIMフリー版とキャリア版の差" },
  {
    "href": "/android/",
    "label": "Androidスマホの買取",
    "desc": "メーカー別の売却前の準備と条件比較"
  },
  {
    "href": "/android/galaxy/",
    "label": "Galaxyの買取価格の調べ方",
    "desc": "価格一覧のシリーズ別・販路別の内訳"
  },
  {
    "href": "/android/kaitori-kakaku/",
    "label": "スマホの買取価格の調べ方",
    "desc": "Androidを含む4社の価格表示と減額・買取対象外の条件"
  },
  {
    "href": "/guide/google-account-android/",
    "label": "Googleアカウントの削除",
    "desc": "Android端末を手放す前の手順"
  },
  {
    "href": "/kaitori/nicosuma-kaitori/",
    "label": "にこスマ買取",
    "desc": "グレード別の査定と申し込みの条件"
  },
  {
    "href": "/guide/softbank-sumaho/",
    "label": "ソフトバンクのスマホの買取",
    "desc": "SIMロック解除ができない条件とネットワーク利用制限"
  },
  {
    "href": "/android/pixel-6/",
    "label": "Google Pixel 6の買取",
    "desc": "au・ソフトバンク・SIMフリー版の価格の行とアップデートの提供終了"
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
          { name: "Google Pixelの買取価格の調べ方", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">Google Pixel</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          Google Pixelの買取価格の調べ方｜世代別の価格の行とアップデートの提供期間
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          {"Google Pixelは毎年新しい世代が発売され、同じ世代でも無印・Pro・Pro XL・a・Foldと機種が分かれます。本ページでは、ゲオ・にこスマ買取の買取価格のページと、Google Pixel ヘルプのアップデートの案内を2026年12月7日に開いて確認した内容を整理しています。Google Pixelの買取店の金額は日々変わるため、当サイトでは掲載しておりません。"}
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
          <h2 className="section-title mb-6">Google Pixelの買取についてよくある質問</h2>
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
