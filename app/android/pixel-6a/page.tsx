import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "Google Pixel 6aの買取｜au・ソフトバンク・SIMフリー版の価格の行と、2027年7月までのアップデート期間【2026年12月6日確認】";
const DESC =
  "Google Pixel 6aの買取について、ゲオの価格一覧9件を販路別に集計し、ドコモ版の行がないこと、3つの販路が同じ金額であることを確認しました。Google公式の仕様（128GB・GB17L）とアップデートの提供期間、にこスマ買取の条件も整理しています（2026年12月6日確認）。";
const PATH = "/android/pixel-6a/";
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
    "label": "ゲオ「Pixel 6a」の買取価格の検索結果",
    "url": "https://buymobile.geo-online.co.jp/mitsumori/?search1=Pixel%206a"
  },
  "nico": {
    "label": "にこスマ買取「Pixel 6aの買取価格一覧」",
    "url": "https://www.nicosuma.com/sell/smartphone/pixel/pixel-6a"
  },
  "spec": {
    "label": "Google Pixel ヘルプ「Google Pixel のハードウェア仕様」",
    "url": "https://support.google.com/pixelphone/answer/7158570?hl=ja"
  },
  "upd": {
    "label": "Google Pixel ヘルプ「Android のアップデートを確認して適用する」",
    "url": "https://support.google.com/pixelphone/answer/4457705?hl=ja"
  },
  "date": {
    "label": "Google Pixel ヘルプ「お使いの Google Pixel の販売開始日を確認する」",
    "url": "https://support.google.com/pixelphone/answer/15738422?hl=ja"
  }
};

type Table = { head: string[]; rows: string[][] };
type Card = { t: string; d: string; href?: string };
type Sec = { h: string; paras?: string[]; table?: Table; cards?: Card[]; numbered?: boolean; after?: string[]; src: string[] };

const sections: Sec[] = [
  {
    "h": "ゲオの9件は、3つの販路×3色で、すべて同じ金額でした",
    "paras": [
      "ゲオで「Pixel 6a」を検索した結果は9件でした。販路はau/UQ mobile、SoftBank/Y! mobile、その他（SIMフリー）の3つで、docomoの行はありません。色はセージ・チャコール・チョークの3色、容量はすべて128GBです。",
      "9件とも、未使用の金額と中古の金額の幅が同じでした。販路や色による金額の差はなく、中古の下限は上限の80%です。"
    ],
    "table": {
      "head": [
        "販路（ゲオの表記）",
        "件数",
        "色",
        "金額の関係"
      ],
      "rows": [
        [
          "au/UQ mobile",
          "3件",
          "セージ・チャコール・チョーク",
          "9件とも同じ金額"
        ],
        [
          "SoftBank/Y! mobile",
          "3件",
          "セージ・チャコール・チョーク",
          "9件とも同じ金額"
        ],
        [
          "その他（SIMフリー）",
          "3件",
          "セージ・チャコール・チョーク",
          "9件とも同じ金額"
        ]
      ]
    },
    "src": [
      "geo"
    ]
  },
  {
    "h": "Google公式の仕様：ストレージは128GBのみ、日本のモデルはGB17L",
    "paras": [
      "Googleのハードウェア仕様では、Pixel 6aのストレージは128GBのみです。日本向けのモデルはGB17Lで、FeliCaに対応しています。発売時のOSはAndroid 12です。"
    ],
    "table": {
      "head": [
        "項目",
        "Googleの仕様の記載"
      ],
      "rows": [
        [
          "ストレージ",
          "128GB（UFS 3.1）"
        ],
        [
          "メモリ",
          "6GB"
        ],
        [
          "プロセッサ",
          "Google Tensor（Titan M2 セキュリティ コプロセッサ）"
        ],
        [
          "発売時のOS",
          "Android 12"
        ],
        [
          "SIM",
          "デュアルSIM（nanoSIM×1とeSIM）"
        ],
        [
          "日本のモデル",
          "GB17L（FeliCa対応）"
        ],
        [
          "色",
          "Chalk・Charcoal・Sage"
        ]
      ]
    },
    "src": [
      "spec"
    ]
  },
  {
    "h": "アップデートの提供期間は、販売開始の2022年7月から5年間です",
    "paras": [
      "Googleのヘルプでは、Pixel 6aを含む機種へのアップデートの提供期間を、米国の Google Store でのデバイス販売開始日から5年間としています。Pixel 6aの販売開始日は2022年7月と掲載されているため、提供期間は2027年7月までとなります。",
      "売却を検討する際は、アップデートの残り期間も確認しておくと、買い替えの時期を判断しやすくなります。"
    ],
    "src": [
      "upd",
      "date"
    ]
  },
  {
    "h": "Pixel 6aの価格を掲載している買取の窓口",
    "cards": [
      {
        "t": "ゲオ",
        "d": "9件すべてが128GBで、au・ソフトバンク・SIMフリー版の3つの販路に分かれています。docomoの行はありませんでした。ソフトバンク版を売る場合は、各社のソフトバンク端末の受付状況もご確認ください。",
        "href": "/kaitori/geo-kaitori/"
      },
      {
        "t": "にこスマ買取",
        "d": "128GBの1行で、Aグレード（良品）・Bグレード（本体割れ品）・Cグレード（機能不良品）の3段階の金額が表示されています。キャリアによる金額の変更はないと記載されています。Aグレードの金額は、ゲオの中古の下限を下回っていました。付属品の有無で金額は変わらず、本体のみを送る方式です。",
        "href": "/kaitori/nicosuma-kaitori/"
      }
    ],
    "src": [
      "geo",
      "nico"
    ]
  },
  {
    "h": "Pixel 6aを売る前の手順",
    "numbered": true,
    "cards": [
      {
        "t": "購入した販路を確かめる",
        "d": "ゲオではau版・ソフトバンク版・SIMフリー版で行が分かれています。金額は同じでしたが、申し込みでは購入した販路の行を選びます。",
        "href": "/guide/softbank-sumaho/"
      },
      {
        "t": "ネットワーク利用制限の判定を確かめる",
        "d": "にこスマ買取では、ネットワーク利用制限が「×」の端末はどのグレードにも当てはまりません。分割払いの残りがある場合は、購入したキャリアの確認サイトで判定を確かめます。",
        "href": "/guide/au-sumaho/"
      },
      {
        "t": "eSIMの回線を移し、SIMカードを抜く",
        "d": "Pixel 6aはnanoSIMとeSIMのデュアルSIMです。eSIMを使っている場合は、初期化の前に新しい端末へ回線を移します。"
      },
      {
        "t": "Googleアカウントを削除してから初期化する",
        "d": "アカウントを残したまま初期化すると、端末保護機能により次の利用者が使えない状態になることがあります。",
        "href": "/guide/google-account-android/"
      }
    ],
    "src": [
      "geo",
      "nico",
      "spec"
    ]
  }
];

const faqs = [
  {
    "q": "当サイトにPixel 6aの買取価格は掲載されていますか？",
    "a": "買取店の価格は掲載しておりません。状態で分かれ、日々更新されるためです。本ページでは、販路による行の分かれ方と、各社の掲載状況を整理しています。"
  },
  {
    "q": "ドコモ版のPixel 6aはありますか？",
    "a": "ゲオの検索結果9件は、au/UQ mobile・SoftBank/Y! mobile・SIMフリーの3つの販路で、docomoの行はありませんでした（2026年12月6日確認）。"
  },
  {
    "q": "au版とSIMフリー版で金額は変わりますか？",
    "a": "ゲオの一覧では、au版・ソフトバンク版・SIMフリー版の9件がすべて同じ金額でした。にこスマ買取は、キャリアによる金額の変更はないとしています（2026年12月6日確認）。"
  },
  {
    "q": "Pixel 6aのアップデートはいつまで提供されますか？",
    "a": "Googleのヘルプでは、提供期間は米国の Google Store での販売開始日から5年間とされ、Pixel 6aの販売開始日は2022年7月と掲載されています（2026年12月6日確認）。"
  }
];

const related = [
  {
    "href": "/android/pixel-6-pro/",
    "label": "Google Pixel 6 Proの買取",
    "desc": "ソフトバンク版とSIMフリー版の価格の行とアップデートの提供終了"
  },
  {
    "href": "/android/pixel-5a/",
    "label": "Google Pixel 5a（5G）の買取",
    "desc": "ソフトバンク版とSIMフリー版の価格の行とアップデート・修理受付の終了"
  },
  {
    "href": "/android/pixel-7a/",
    "label": "Google Pixel 7aの買取",
    "desc": "キャリア版とSIMフリー版で分かれる価格の行"
  },
  {
    "href": "/android/pixel-9/",
    "label": "Pixel 9の買取",
    "desc": "9・9a・9 Pro・XL・Foldの見分け方"
  },
  {
    "href": "/android/",
    "label": "Androidスマホの買取",
    "desc": "メーカーごとの準備と宅配買取サービスの条件"
  },
  {
    "href": "/android/kaitori-kakaku/",
    "label": "スマホの買取価格の調べ方",
    "desc": "Androidを含む4社の価格表示と減額の条件"
  },
  {
    "href": "/guide/softbank-sumaho/",
    "label": "ソフトバンクのスマホの買取",
    "desc": "ソフトバンク端末の受付状況と確認事項"
  },
  {
    "href": "/guide/google-account-android/",
    "label": "Googleアカウントの削除",
    "desc": "Androidを初期化する前の手順"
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
          { name: "Google Pixel 6aの買取", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">Google Pixel 6a</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          Google Pixel 6aの買取｜au・ソフトバンク・SIMフリー版の価格の行と、アップデートの提供期間
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          {"Pixel 6aは、2022年7月に販売が始まったGoogleのスマートフォンです。本ページでは、Google、ゲオ、にこスマ買取の公式ページを2026年12月6日に開いて確認した内容と、ゲオの検索結果9件を当サイトで集計した結果を整理しています。Pixel 6aの買取店の金額は当サイトでは掲載しておりません。"}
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
          <h2 className="section-title mb-6">Pixel 6aの買取についてよくある質問</h2>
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
