import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "Surface Pro Xの買取｜価格表9件のSQ1・SQ2の構成と、終了したドライバー更新【2026年12月8日確認】";
const DESC =
  "Surface Pro Xの買取について、パソコン工房のSurface買取価格表に載る9件（SQ1・SQ2、8GB〜16GB、128GB〜512GB）の構成と色、ゲオの検索結果、Microsoftのドライバーとファームウェアのサービス終了日を整理しました（2026年12月8日確認）。";
const PATH = "/pc/surface-pro-x/";
const CHECKED = "2026年12月8日";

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
  datePublished: "2026-12-08",
  dateModified: "2026-12-08",
  mainEntityOfPage: `${SITE_URL}${PATH}`,
  author: { "@type": "Organization", name: OPERATOR.name },
  publisher: { "@type": "Organization", name: SITE_NAME },
};

const SRC: Record<string, { label: string; url: string }> = {
  "pck": {
    "label": "パソコン工房「Surface 買取価格表」",
    "url": "https://www.pc-koubou.jp/kaitori/re/microsoft_pricelist.html"
  },
  "geo": {
    "label": "ゲオ「Surface Pro X」の買取価格の検索結果",
    "url": "https://buymobile.geo-online.co.jp/mitsumori/?search1=Surface+Pro+X"
  },
  "life": {
    "label": "Microsoft「Windows ベースのデバイスの Surface デバイス ドライバーとファームウェアのライフサイクル」",
    "url": "https://learn.microsoft.com/ja-jp/surface/surface-driver-firmware-lifecycle-support"
  },
  "model": {
    "label": "Microsoft「お使いの Surface モデルについて調べる」",
    "url": "https://support.microsoft.com/ja-jp/surface/models/find-out-which-surface-model-you-have"
  }
};

type Table = { head: string[]; rows: string[][] };
type Card = { t: string; d: string; href?: string };
type Sec = { h: string; paras?: string[]; table?: Table; cards?: Card[]; numbered?: boolean; after?: string[]; src: string[] };

const sections: Sec[] = [
  {
    "h": "パソコン工房の価格表には、Surface Pro Xが9件掲載されています",
    "paras": [
      "パソコン工房のSurface買取価格表で、Surface Pro X（価格表の表記はProX）の行は9件でした。プロセッサはSQ1が5件、SQ2が4件で、構成は6通りです。価格表の金額は、すべて買取上限価格と記載されています。"
    ],
    "table": {
      "head": [
        "プロセッサ／メモリ／ストレージ",
        "型番",
        "件数",
        "色",
        "金額の順"
      ],
      "rows": [
        [
          "SQ1／8GB／128GB",
          "JQH-00011・MJX-00011",
          "2件",
          "ブラック（JQH-00011は色の表記なし）",
          "6つの構成で最も低い（2件同じ）"
        ],
        [
          "SQ1／8GB／256GB",
          "MNY-00011",
          "1件",
          "ブラック",
          "2番目"
        ],
        [
          "SQ1／16GB／256GB",
          "QFM-00011",
          "1件",
          "ブラック",
          "3番目"
        ],
        [
          "SQ1／16GB／512GB",
          "MJU-00011",
          "1件",
          "ブラック",
          "4番目"
        ],
        [
          "SQ2／16GB／256GB",
          "1WT-00011・1WT-00024",
          "2件",
          "プラチナ・マットブラック",
          "5番目"
        ],
        [
          "SQ2／16GB／512GB",
          "1X3-00011・1X3-00024",
          "2件",
          "プラチナ・マットブラック",
          "6つの構成で最も高い"
        ]
      ]
    },
    "after": [
      "同じ構成の中では、色による金額の差はありませんでした。JQH-00011以外の8件には「SIMフリー」の表記があります。ゲオで「Surface Pro X」を検索した結果は0件でした。"
    ],
    "src": [
      "pck",
      "geo"
    ]
  },
  {
    "h": "SQ1・SQ2のモデルのドライバーとファームウェアの更新は、2025年8月10日に終了しています",
    "paras": [
      "Microsoftのライフサイクルの表では、Surface Pro X（SQ1）のリリース日は2019年11月5日、Surface Pro X（SQ2）のリリース日は2020年10月13日で、ファームウェアとドライバーのサービス終了日はどちらも2025年8月10日です。",
      "同じ表では、Surface Pro X Wi-Fiは別の行で、リリース日は2021年10月5日、サービス終了日は2027年10月5日です。2021年1月1日以降にリリースされたデバイスは最初のリリースから少なくとも6年間、それより前のデバイスは少なくとも4年間、更新プログラムが提供されると記載されています。",
      "サービス期間の終了後も、Windows OSの機能とセキュリティの更新は、Windowsのライフサイクルポリシーに従って提供されると記載されています。"
    ],
    "table": {
      "head": [
        "Microsoftの表記",
        "リリース日",
        "サービス終了日"
      ],
      "rows": [
        [
          "Surface Pro X (SQ1)",
          "2019年11月5日",
          "2025年8月10日（終了）"
        ],
        [
          "Surface Pro X (SQ2)",
          "2020年10月13日",
          "2025年8月10日（終了）"
        ],
        [
          "Surface Pro X Wi-Fi",
          "2021年10月5日",
          "2027年10月5日"
        ]
      ]
    },
    "src": [
      "life"
    ]
  },
  {
    "h": "Surface Pro Xを売る前の手順",
    "numbered": true,
    "cards": [
      {
        "t": "モデルとプロセッサを確かめる",
        "d": "Microsoftの「お使いの Surface モデルについて調べる」の手順で、Surface Pro Xであることを確かめます。パソコン工房の価格表は、SQ1とSQ2で行が分かれています。"
      },
      {
        "t": "メモリ・ストレージと型番で行を選ぶ",
        "d": "価格表は、プロセッサ・メモリ・ストレージと型番ごとに行が分かれています。設定のシステムの詳細情報で構成を確かめます。"
      },
      {
        "t": "SIMカードを抜き、データを消去して初期化する",
        "d": "SIMフリーの表記がある行のモデルは、SIMカードを抜いておきます。BitLockerの回復キーの扱いを確かめてから、ドライブのクリーニングを含む初期化を行います。",
        "href": "/guide/pc-storage-shokyo/"
      },
      {
        "t": "買取店の条件を確かめる",
        "d": "パソコン工房の価格表では、傷や付属品の欠品等がある場合は減額されると記載されています。送付の条件は買取店のページで整理しています。",
        "href": "/kaitori/pc-koubou/"
      }
    ],
    "src": [
      "model",
      "pck"
    ]
  }
];

const faqs = [
  {
    "q": "当サイトにSurface Pro Xの買取価格は掲載されていますか？",
    "a": "本ページには買取店の金額を掲載しておりません。状態や在庫で日々変わるためです。Surface Pro Xのパソコン工房の買取上限価格は、「Surfaceの買取のページ」に掲載しています。本ページでは、価格表にどの構成の行があるかと、金額の並び方を整理しています。"
  },
  {
    "q": "SQ1とSQ2で買取の金額は違いますか？",
    "a": "2026年12月8日に確認したパソコン工房のSurface買取価格表では、メモリ16GB・ストレージ256GBのSQ2の行は、メモリ16GB・ストレージ512GBのSQ1の行より高い金額でした。"
  },
  {
    "q": "Surface Pro Xのドライバーの更新は、まだ提供されていますか？",
    "a": "Microsoftのライフサイクルの表では、SQ1とSQ2のモデルのファームウェアとドライバーのサービス終了日は2025年8月10日です。Surface Pro X Wi-Fiは2027年10月5日です（2026年12月8日確認）。"
  },
  {
    "q": "ゲオでSurface Pro Xは売れますか？",
    "a": "2026年12月8日に確認したゲオの「Surface Pro X」の検索結果は0件でした。価格表に載っていない機種の買取の可否は、各社にご確認ください。"
  }
];

const related = [
  {
    "href": "/pc/surface/",
    "label": "Surfaceの買取",
    "desc": "価格表の内訳とWindows 11にアップグレードできるモデル"
  },
  {
    "href": "/pc/surface-pro-9/",
    "label": "Surface Pro 9の買取",
    "desc": "価格表10件の構成と2028年10月までのドライバー更新"
  },
  {
    "href": "/pc/surface-pro-7/",
    "label": "Surface Pro 7の買取",
    "desc": "価格表9件の構成とPro 7+との更新期間の違い"
  },
  {
    "href": "/pc/surface-go/",
    "label": "Surface Goの買取",
    "desc": "世代ごとの更新期間とWindows 11への対応"
  },
  {
    "href": "/guide/pc-storage-shokyo/",
    "label": "パソコンのストレージ消去",
    "desc": "回復キーとドライブのクリーニング"
  },
  {
    "href": "/kaitori/pc-koubou/",
    "label": "パソコン工房買取の一次確認情報",
    "desc": "送料・返送料・入金・データ消去"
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
          { name: "Windows PC・ノートPCの買取", path: "/pc/" },
          { name: "Surfaceの買取", path: "/pc/surface/" },
          { name: "Surface Pro Xの買取", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">Surface Pro X</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          Surface Pro Xの買取｜価格表のSQ1・SQ2の構成と、ドライバー更新の終了日
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          {"Surface Pro Xは、プロセッサにMicrosoft SQ1またはSQ2を搭載したSurfaceです。本ページでは、パソコン工房のSurface買取価格表、ゲオの検索結果、Microsoftのライフサイクルのページを2026年12月8日に開いて確認した内容を整理しています。買取店の金額は日々変わるため、本ページには掲載しておりません。"}
          Surface Pro Xのパソコン工房の買取上限価格は、
          <Link href="/pc/surface/" className="text-vermilion underline underline-offset-4">Surfaceの買取のページ</Link>
          に掲載しています。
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
          <h2 className="section-title mb-6">Surface Pro Xの買取についてよくある質問</h2>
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
