import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "Surface Pro 9の買取｜価格表10件の構成と色、2028年10月までのドライバー更新【2026年12月7日確認】";
const DESC =
  "Surface Pro 9の買取について、パソコン工房のSurface買取価格表に載る10件（Core i5-1235U・Core i7-1255U、128GB〜512GB）の構成と色、ゲオの検索結果、Microsoftのドライバーとファームウェアのサービス終了日を整理しました（2026年12月7日確認）。";
const PATH = "/pc/surface-pro-9/";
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
  "pck": {
    "label": "パソコン工房「Surface 買取価格表」",
    "url": "https://www.pc-koubou.jp/kaitori/re/microsoft_pricelist.html"
  },
  "geo": {
    "label": "ゲオ「Surface Pro 9」の買取価格の検索結果",
    "url": "https://buymobile.geo-online.co.jp/mitsumori/?search1=Surface+Pro+9"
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
    "h": "パソコン工房の価格表には、Surface Pro 9が10件掲載されています",
    "paras": [
      "パソコン工房のSurface買取価格表で、Surface Pro 9の行は10件でした。CPUはCore i5-1235UとCore i7-1255Uの2種類で、構成は4通りです。同じ構成の中では、色による金額の差はありませんでした。"
    ],
    "table": {
      "head": [
        "CPU／メモリ／ストレージ",
        "型番",
        "件数",
        "色",
        "金額の順"
      ],
      "rows": [
        [
          "Core i5-1235U／8GB／128GB",
          "QCB-00011",
          "1件",
          "プラチナ",
          "4つの構成で最も低い"
        ],
        [
          "Core i5-1235U／8GB／256GB",
          "QEZ-00011・00028・00045・00062",
          "4件",
          "プラチナ・グラファイト・サファイア・フォレスト",
          "2番目"
        ],
        [
          "Core i7-1255U／16GB／256GB",
          "QIL-00011・00028・00045・00062",
          "4件",
          "プラチナ・グラファイト・サファイア・フォレスト",
          "3番目"
        ],
        [
          "Core i7-1255U／16GB／512GB",
          "QIX-00011",
          "1件",
          "プラチナ",
          "4つの構成で最も高い"
        ]
      ]
    },
    "after": [
      "同じ価格表のSurface Proの行は、Pro6が16件、Pro7が9件、Pro8が7件、Pro9が10件、ProXが9件でした。ゲオで「Surface Pro 9」を検索した結果は0件でした。"
    ],
    "src": [
      "pck",
      "geo"
    ]
  },
  {
    "h": "ドライバーとファームウェアのサービス終了日は2028年10月25日です",
    "paras": [
      "Microsoftのライフサイクルの表では、Surface Pro 9のリリース日は2022年10月25日、ファームウェアとドライバーのサービス終了日は2028年10月25日です。2021年1月1日以降にリリースされたデバイスは、最初のリリースから少なくとも6年間、ドライバーとファームウェアの更新プログラムが提供されると記載されています。",
      "サービス期間の終了後も、Windows OSの機能とセキュリティの更新は、Windowsのライフサイクルポリシーに従って提供されると記載されています。"
    ],
    "src": [
      "life"
    ]
  },
  {
    "h": "Surface Pro 9を売る前の手順",
    "numbered": true,
    "cards": [
      {
        "t": "モデルを確かめる",
        "d": "Microsoftの「お使いの Surface モデルについて調べる」の手順で、Surface Pro 9であることを確かめます。Pro 8やPro 10とは価格表の行が異なります。"
      },
      {
        "t": "CPU・メモリ・ストレージで行を選ぶ",
        "d": "パソコン工房の価格表は、CPU・メモリ・ストレージと型番ごとに行が分かれています。設定のシステムの詳細情報で構成を確かめます。"
      },
      {
        "t": "データを消去して初期化する",
        "d": "BitLockerの回復キーの扱いを確かめてから、ドライブのクリーニングを含む初期化を行います。",
        "href": "/guide/pc-storage-shokyo/"
      },
      {
        "t": "買取店の条件を確かめる",
        "d": "付属品や送付の条件は買取店ごとに異なります。パソコン工房の条件は買取店のページで整理しています。",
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
    "q": "当サイトにSurface Pro 9の買取価格は掲載されていますか？",
    "a": "本ページには買取店の金額を掲載しておりません。状態や在庫で日々変わるためです。Surface Pro 9のパソコン工房の買取上限価格は、「Surfaceの買取のページ」に掲載しています。本ページでは、価格表にどの構成の行があるかと、金額の並び方を整理しています。"
  },
  {
    "q": "色で買取の金額は変わりますか？",
    "a": "2026年12月7日に確認したパソコン工房のSurface買取価格表では、同じCPU・メモリ・ストレージの構成の中で、色による金額の差はありませんでした。"
  },
  {
    "q": "Surface Pro 9のドライバーの更新は、いつまで提供されますか？",
    "a": "Microsoftのライフサイクルの表では、ファームウェアとドライバーのサービス終了日は2028年10月25日です（2026年12月7日確認）。"
  },
  {
    "q": "価格表にない構成のSurface Pro 9も売れますか？",
    "a": "価格表に載っていない構成の可否は、各社にご確認ください。2026年12月7日時点のパソコン工房の価格表のSurface Pro 9の行は、Core i5-1235UとCore i7-1255Uの4構成でした。"
  }
];

const related = [
  {
    "href": "/pc/surface/",
    "label": "Surfaceの買取",
    "desc": "価格表の内訳とWindows 11にアップグレードできるモデル"
  },
  {
    "href": "/pc/surface-pro-7/",
    "label": "Surface Pro 7の買取",
    "desc": "価格表9件の構成とPro 7+との更新期間の違い"
  },
  {
    "href": "/pc/surface-pro-6/",
    "label": "Surface Pro 6の買取",
    "desc": "価格表16件の構成とサービス終了後のWindows 11対応"
  },
  {
    "href": "/pc/surface-laptop/",
    "label": "Surface Laptopの買取",
    "desc": "価格表の世代・画面サイズ・CPU別の内訳"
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
          { name: "Surface Pro 9の買取", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">Surface Pro 9</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          Surface Pro 9の買取｜価格表の4つの構成と、ドライバー更新の終了日
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          {"Surface Pro 9は、2022年10月25日にリリースされたSurface Proです。本ページでは、パソコン工房のSurface買取価格表、ゲオの検索結果、Microsoftのライフサイクルの表を2026年12月7日に開いて確認した内容と、価格表の行を当サイトで集計した結果を整理しています。買取店の金額は日々変わるため、本ページには掲載しておりません。"}
          Surface Pro 9のパソコン工房の買取上限価格は、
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
          <h2 className="section-title mb-6">Surface Pro 9の買取についてよくある質問</h2>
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
