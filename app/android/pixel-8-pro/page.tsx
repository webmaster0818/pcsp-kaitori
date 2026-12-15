import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "Google Pixel 8 Proの買取｜128GB・256GB・512GBの価格の行と、7年間のアップデート・修理受付の予定【2026年12月6日確認】";
const DESC =
  "Google Pixel 8 Proの買取について、ゲオの検索結果23件を販路・容量別に集計しました。128GBだけSIMフリー版の行が約5%高い金額でした。Googleのアップデート提供期間、ソフトバンク版の修理受付の終了予定、にこスマ買取の容量別の差も整理しています（2026年12月6日確認）。";
const PATH = "/android/pixel-8-pro/";
const CHECKED = "2026年12月6日";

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
  datePublished: "2026-12-06",
  dateModified: "2026-12-06",
  mainEntityOfPage: `${SITE_URL}${PATH}`,
  author: { "@type": "Organization", name: OPERATOR.name },
  publisher: { "@type": "Organization", name: SITE_NAME },
};

const SRC: Record<string, { label: string; url: string }> = {
  "geo": {
    "label": "ゲオ「Pixel 8 Pro」の買取価格の検索結果",
    "url": "https://buymobile.geo-online.co.jp/mitsumori/?search1=Pixel+8+Pro"
  },
  "nico": {
    "label": "にこスマ買取「Pixel 8 Proの買取価格一覧」",
    "url": "https://www.nicosuma.com/sell/smartphone/pixel/pixel-8-pro"
  },
  "gupd": {
    "label": "Google Pixel ヘルプ「Google Pixel にソフトウェア アップデートが提供されるタイミング」",
    "url": "https://support.google.com/pixelphone/answer/4457705?hl=ja"
  },
  "glaunch": {
    "label": "Google Pixel ヘルプ「お使いの Google Pixel の販売開始日を確認する」",
    "url": "https://support.google.com/pixelphone/answer/15738422?hl=ja"
  },
  "gspec": {
    "label": "Google Pixel ヘルプ「Google Pixel のハードウェア仕様」",
    "url": "https://support.google.com/pixelphone/answer/7158570?hl=ja"
  },
  "sb": {
    "label": "ソフトバンク「Google Pixel 8 Pro」サポート（保証・修理受付）",
    "url": "https://www.softbank.jp/mobile/support/product/google-pixel-8-pro/"
  }
};

type Table = { head: string[]; rows: string[][] };
type Card = { t: string; d: string; href?: string };
type Sec = { h: string; paras?: string[]; table?: Table; cards?: Card[]; numbered?: boolean; after?: string[]; src: string[] };

const sections: Sec[] = [
  {
    "h": "ゲオのPixel 8 Proは23件で、128GBだけSIMフリー版の行が高くなっていました",
    "paras": [
      "ゲオで「Pixel 8 Pro」を検索すると全51件が表示され、そのうちGoogle Pixel 8 Proの行は23件でした（ほかはPixel 9 Pro・9 Pro XLなど別の機種です）。512GBと256GBは、販路と色にかかわらず容量ごとに同じ金額でした。128GBはau版とソフトバンク版が同じ金額で、SIMフリー版はそれより約5%高い金額でした。中古の金額は幅で表示され、下限は上限の80%でした。"
    ],
    "table": {
      "head": [
        "ゲオの販路の表記",
        "512GB",
        "256GB",
        "128GB",
        "計"
      ],
      "rows": [
        [
          "docomo",
          "1件",
          "2件",
          "0件",
          "3件"
        ],
        [
          "au",
          "1件",
          "3件",
          "3件",
          "7件"
        ],
        [
          "SoftBank",
          "1件",
          "2件",
          "3件",
          "6件"
        ],
        [
          "SIMフリー",
          "1件",
          "3件",
          "3件",
          "7件"
        ]
      ]
    },
    "after": [
      "色はオブシディアン・ポーセリン・ベイの3色が表示され、512GBの行はいずれもオブシディアンでした。ドコモ版の行は512GBと256GBの3件で、128GBの行はありませんでした。容量で比べると、256GBの金額は128GB（キャリア版）の約1.16倍、512GBは256GBの1.1倍でした。"
    ],
    "src": [
      "geo"
    ]
  },
  {
    "h": "にこスマ買取では、256GBと512GBの差がゲオより小さくなっていました",
    "paras": [
      "にこスマ買取の一覧は128GB・256GB・512GBの3行で、キャリアによる金額の変更はないと記載されています。Aグレード（良品）で比べると、256GBは128GBの約1.18倍、512GBは256GBの約1.03倍でした。ゲオでは512GBが256GBの1.1倍で、容量の大きい端末ほど、買取店による差の付け方の違いが表れていました。",
      "にこスマ買取は、付属品の有無で買取金額は変わらないとしています。ネットワーク利用制限の判定が「×」の端末は、A・B・Cのどのグレードにも当てはまりません。"
    ],
    "table": {
      "head": [
        "比べた容量",
        "ゲオ（中古の上限）",
        "にこスマ買取（Aグレード）"
      ],
      "rows": [
        [
          "256GB ÷ 128GB",
          "約1.16倍（キャリア版の128GBと比較）",
          "約1.18倍"
        ],
        [
          "512GB ÷ 256GB",
          "1.1倍",
          "約1.03倍"
        ]
      ]
    },
    "after": [
      "倍率は、2026年12月6日に各社のページに表示されていた金額から当サイトで計算したものです。金額は日々更新されます。"
    ],
    "src": [
      "geo",
      "nico"
    ]
  },
  {
    "h": "アップデートは販売開始から7年間、ソフトバンク版の修理受付は2027年11月30日で終了予定",
    "paras": [
      "Googleのヘルプでは、Google Pixel 8以降のスマートフォンにアップデートが提供される期間は、米国のGoogle Storeでのデバイス販売開始日から7年間とされています。Pixel 8 Proの販売開始日は2023年10月と掲載されています。",
      "一方、ソフトバンクのサポートページでは、Google Pixel 8 Proの修理受付は2027年11月30日で終了予定と記載されています（修理受付終了日は変更となる場合があるとされています）。アップデートの提供期間と修理受付の期間は一致しません。"
    ],
    "table": {
      "head": [
        "項目",
        "公式の記載"
      ],
      "rows": [
        [
          "アップデートの提供期間",
          "米国のGoogle Storeでの販売開始日から7年間（Google）"
        ],
        [
          "販売開始日（米国のGoogle Store）",
          "2023年10月（Google）"
        ],
        [
          "プロセッサ",
          "Google Tensor G3（Google）"
        ],
        [
          "メモリ",
          "12GB LPDDR5X RAM（Google）"
        ],
        [
          "ストレージ",
          "128GB／256GB／512GB。1TBは米国のみの記載（Google）"
        ],
        [
          "ソフトバンク版の修理受付",
          "受付中・2027年11月30日で終了予定（ソフトバンク）"
        ]
      ]
    },
    "src": [
      "gupd",
      "glaunch",
      "gspec",
      "sb"
    ]
  },
  {
    "h": "Google Pixel 8 Proを売る前の手順",
    "numbered": true,
    "cards": [
      {
        "t": "容量を確かめる",
        "d": "Pixel 8 Proは、容量によって価格の行が分かれます。設定画面で容量を確かめてから、該当する行を選びます。",
        "href": "/android/youryou-kakunin/"
      },
      {
        "t": "ネットワーク利用制限の判定を確かめる",
        "d": "分割払いの残りがある場合は、購入したキャリアの確認サイトで判定を確かめます。にこスマ買取では、判定が「×」の端末はどのグレードにも当てはまりません。",
        "href": "/guide/softbank-sumaho/"
      },
      {
        "t": "おサイフケータイの残高と設定を移す",
        "d": "電子マネーやポイントを使っている場合は、初期化の前に移行の手続きを済ませます。",
        "href": "/guide/osaifu-keitai/"
      },
      {
        "t": "Googleアカウントを削除してから初期化する",
        "d": "アカウントを残したまま初期化すると、次の利用者が使えない状態になることがあります。",
        "href": "/guide/google-account-android/"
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
    "q": "当サイトにGoogle Pixel 8 Proの買取価格は掲載されていますか？",
    "a": "買取店の価格は掲載しておりません。状態で分かれ、日々更新されるためです。本ページでは、容量と販路による行の分かれ方と、各社の掲載状況を整理しています。"
  },
  {
    "q": "SIMフリー版とキャリア版で金額は変わりますか？",
    "a": "ゲオの一覧では、256GBと512GBは販路にかかわらず同じ金額でした。128GBはSIMフリー版がau版・ソフトバンク版より約5%高い金額でした。にこスマ買取は、キャリアによる金額の変更はないとしています（2026年12月6日確認）。"
  },
  {
    "q": "Pixel 8 Proのアップデートはいつまで提供されますか？",
    "a": "Googleのヘルプでは、提供期間は米国のGoogle Storeでの販売開始日から7年間とされ、Pixel 8 Proの販売開始日は2023年10月と掲載されています（2026年12月6日確認）。"
  },
  {
    "q": "1TBのPixel 8 Proは買取の行がありますか？",
    "a": "Googleの技術仕様では、1TBは米国のストレージとして記載されています。2026年12月6日に確認したゲオとにこスマ買取の一覧は、いずれも512GBまでの行でした。"
  }
];

const related = [
  {
    "href": "/android/pixel-8/",
    "label": "Google Pixel 8の買取",
    "desc": "販路で差がなく容量で分かれる価格の行と7年間のアップデート"
  },
  {
    "href": "/android/pixel-9/",
    "label": "Pixel 9の買取",
    "desc": "9・9a・9 Pro・XL・Foldの見分け方"
  },
  {
    "href": "/android/pixel-7a/",
    "label": "Google Pixel 7aの買取",
    "desc": "キャリア版とSIMフリー版で分かれる価格の行"
  },
  {
    "href": "/android/pixel-5a/",
    "label": "Google Pixel 5a（5G）の買取",
    "desc": "ソフトバンク版とSIMフリー版の価格の行とアップデート・修理受付の終了"
  },
  {
    "href": "/android/pixel-6a/",
    "label": "Google Pixel 6aの買取",
    "desc": "au・ソフトバンク・SIMフリー版の価格の行とアップデートの提供期間"
  },
  {
    "href": "/android/pixel-fold/",
    "label": "Google Pixel Foldの買取",
    "desc": "初代と9・10・11 Pro Foldの価格の行とアップデートの提供期間"
  },
  {
    "href": "/android/",
    "label": "Androidスマホの買取",
    "desc": "メーカーごとの準備と宅配買取サービスの条件"
  },
  {
    "href": "/guide/google-account-android/",
    "label": "Googleアカウントの削除",
    "desc": "Androidを初期化する前の手順"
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
          { name: "Google Pixel 8 Proの買取", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">Google Pixel 8 Pro</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          Google Pixel 8 Proの買取｜容量と販路で分かれる価格の行と、アップデート・修理受付の期間
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          {"Google Pixel 8 Proは、Google Tensor G3を搭載したGoogleのスマートフォンです。本ページでは、Google、ソフトバンク、ゲオ、にこスマ買取の公式ページを2026年12月6日に開いて確認した内容と、ゲオの検索結果を当サイトで集計した結果を整理しています。Google Pixel 8 Proの買取店の金額は当サイトでは掲載しておりません。"}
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
          <h2 className="section-title mb-6">Google Pixel 8 Proの買取についてよくある質問</h2>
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
