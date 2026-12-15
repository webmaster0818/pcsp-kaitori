import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "Google Pixel 5a（5G）の買取｜ソフトバンク版とSIMフリー版の価格の行と、アップデート・修理受付の終了【2026年12月6日確認】";
const DESC =
  "Google Pixel 5a（5G）の買取について、ゲオの検索結果2件とにこスマ買取の一覧を確認しました。ソフトバンク版とSIMフリー版の128GBは同じ金額でした。Googleのアップデートの提供終了と、ソフトバンク版の修理受付の終了（2025年11月30日）も整理しています（2026年12月6日確認）。";
const PATH = "/android/pixel-5a/";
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
    "label": "ゲオ「Pixel 5a」の買取価格の検索結果",
    "url": "https://buymobile.geo-online.co.jp/mitsumori/?search1=Pixel+5a"
  },
  "nico": {
    "label": "にこスマ買取「Pixel 5a (5G)の買取価格一覧」",
    "url": "https://www.nicosuma.com/sell/smartphone/pixel/pixel-5a-5g"
  },
  "gupd": {
    "label": "Google Pixel ヘルプ「Google Pixel にソフトウェア アップデートが提供されるタイミング」",
    "url": "https://support.google.com/pixelphone/answer/4457705?hl=ja"
  },
  "glaunch": {
    "label": "Google Pixel ヘルプ「お使いの Google Pixel の販売開始日を確認する」",
    "url": "https://support.google.com/pixelphone/answer/15738422?hl=ja"
  },
  "sb": {
    "label": "ソフトバンク「Google Pixel 5a (5G)」サポート（保証・修理受付）",
    "url": "https://www.softbank.jp/mobile/support/product/google-pixel-5a-5g/"
  }
};

type Table = { head: string[]; rows: string[][] };
type Card = { t: string; d: string; href?: string };
type Sec = { h: string; paras?: string[]; table?: Table; cards?: Card[]; numbered?: boolean; after?: string[]; src: string[] };

const sections: Sec[] = [
  {
    "h": "ゲオのPixel 5a（5G）は2件で、ソフトバンク版とSIMフリー版が同じ金額でした",
    "paras": [
      "ゲオで「Pixel 5a」を検索すると全2件が表示されました。ソフトバンク版とSIMフリー版の各1件で、いずれも128GB・モーストリーブラックの行です。2件は同じ金額で、中古の金額は幅で表示され、下限は上限の80%でした。"
    ],
    "table": {
      "head": [
        "ゲオの販路の表記",
        "容量",
        "色",
        "件数"
      ],
      "rows": [
        [
          "SoftBank",
          "128GB",
          "モーストリーブラック",
          "1件"
        ],
        [
          "SIMフリー",
          "128GB",
          "モーストリーブラック",
          "1件"
        ]
      ]
    },
    "after": [
      "にこスマ買取の一覧も128GBの1行で、Aグレード（良品）・Bグレード（本体割れ品）・Cグレード（機能不良品）の3段階の金額が表示されています。キャリアによる金額の変更はなく、付属品の有無でも金額は変わらないと記載されています。"
    ],
    "src": [
      "geo",
      "nico"
    ]
  },
  {
    "h": "アップデートの提供と、ソフトバンク版の修理受付は終了しています",
    "paras": [
      "Googleのヘルプでは、Google Pixel 5a（5G）は、Androidバージョンアップデートとセキュリティアップデートの提供が終了した機種として掲載されています。Pixel 5a（5G）の販売開始日は2021年8月と掲載されています。",
      "ソフトバンクのサポートページでは、Google Pixel 5a（5G）の有料修理は受付を終了しており、修理受付終了日は2025年11月30日と記載されています。理由は、修理に必要な部品を確保することが困難となったためとされています。"
    ],
    "table": {
      "head": [
        "項目",
        "公式の記載"
      ],
      "rows": [
        [
          "販売開始日（米国のGoogle Store）",
          "2021年8月（Google）"
        ],
        [
          "Androidバージョン・セキュリティアップデート",
          "提供終了（Google）"
        ],
        [
          "ソフトバンク版の修理受付",
          "2025年11月30日で終了（ソフトバンク）"
        ]
      ]
    },
    "after": [
      "画面割れや故障がある端末は、にこスマ買取では、本体が割れている場合はBグレード、機能不良がある場合はCグレードの行に当てはまります。"
    ],
    "src": [
      "gupd",
      "glaunch",
      "sb",
      "nico"
    ]
  },
  {
    "h": "Google Pixel 5a（5G）を売る前の手順",
    "numbered": true,
    "cards": [
      {
        "t": "販路と容量を確かめる",
        "d": "ゲオの一覧は、ソフトバンク版とSIMフリー版の128GBの2行です。申し込みの際は、お手元の端末の販路と行を照合してください。",
        "href": "/android/youryou-kakunin/"
      },
      {
        "t": "ネットワーク利用制限の判定を確かめる",
        "d": "ソフトバンク版で分割払いの残りがある場合は、確認サイトで判定を確かめます。にこスマ買取では、判定が「×」の端末はどのグレードにも当てはまりません。",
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
    "q": "当サイトにGoogle Pixel 5a（5G）の買取価格は掲載されていますか？",
    "a": "買取店の価格は掲載しておりません。状態で分かれ、日々更新されるためです。本ページでは、価格の行の分かれ方と、各社の掲載状況を整理しています。"
  },
  {
    "q": "ソフトバンク版とSIMフリー版で金額は変わりますか？",
    "a": "ゲオの一覧では、ソフトバンク版とSIMフリー版の128GBの2件が同じ金額でした。にこスマ買取は、キャリアによる金額の変更はないとしています（2026年12月6日確認）。"
  },
  {
    "q": "アップデートが終わったPixel 5aも買い取ってもらえますか？",
    "a": "2026年12月6日に確認したゲオとにこスマ買取の一覧には、Pixel 5a（5G）の行がありました。Googleのヘルプでは、Pixel 5a（5G）はアップデートの提供が終了した機種として掲載されています。"
  },
  {
    "q": "ソフトバンクでPixel 5aの修理はできますか？",
    "a": "ソフトバンクのサポートページでは、Google Pixel 5a（5G）の修理受付終了日は2025年11月30日と記載されています（2026年12月6日確認）。"
  }
];

const related = [
  {
    "href": "/android/pixel-6a/",
    "label": "Google Pixel 6aの買取",
    "desc": "au・ソフトバンク・SIMフリー版の価格の行とアップデートの提供期間"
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
    "href": "/android/",
    "label": "Androidスマホの買取",
    "desc": "メーカーごとの準備と宅配買取サービスの条件"
  },
  {
    "href": "/situation/kowareta/",
    "label": "壊れた・起動しない端末の売り方",
    "desc": "故障品の売り方と処分先"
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
          { name: "Google Pixel 5a（5G）の買取", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">Google Pixel 5a (5G)</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          Google Pixel 5a（5G）の買取｜価格の行と、アップデート・修理受付が終了した端末を売る前の確認
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          {"Google Pixel 5a（5G）は、2021年に販売が始まったGoogleのスマートフォンです。本ページでは、Google、ソフトバンク、ゲオ、にこスマ買取の公式ページを2026年12月6日に開いて確認した内容と、ゲオの検索結果を当サイトで確認した結果を整理しています。Google Pixel 5a（5G）の買取店の金額は当サイトでは掲載しておりません。"}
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
          <h2 className="section-title mb-6">Google Pixel 5a（5G）の買取についてよくある質問</h2>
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
