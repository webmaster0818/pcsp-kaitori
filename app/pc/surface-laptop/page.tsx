import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "Surface Laptopの買取｜価格表128件の世代・画面サイズ・CPU別の内訳と、型番で金額が分かれる行【2026年12月6日確認】";
const DESC =
  "Surface Laptopを売る前に、パソコン工房の価格表128件を世代・画面サイズ・CPU別に集計しました。同じ構成でも型番で金額が異なる行があります。Microsoft公式のドライバー・ファームウェアのサービス終了日とWindows 11への対応も整理しています（2026年12月6日確認）。";
const PATH = "/pc/surface-laptop/";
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
  "kb": {
    "label": "パソコン工房「Surface 買取価格表」",
    "url": "https://www.pc-koubou.jp/kaitori/re/microsoft_pricelist.html"
  },
  "life": {
    "label": "Microsoft「Windows ベースのデバイスの Surface デバイス ドライバーとファームウェアのライフサイクル」",
    "url": "https://learn.microsoft.com/ja-jp/surface/surface-driver-firmware-lifecycle-support"
  },
  "w11": {
    "label": "Microsoft「Windows 11 にアップグレードできる Surface デバイスはどれですか?」",
    "url": "https://support.microsoft.com/ja-jp/surface/drivers-firmware/which-surface-devices-can-be-upgraded-to-windows-11"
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
    "h": "パソコン工房の価格表には、Surface Laptopが128件掲載されています",
    "paras": [
      "1件は、モデル・画面サイズ・CPU・メモリ・ストレージ・型番・色の組み合わせです。当サイトで世代・画面サイズ・CPUごとにまとめると、次のとおりでした。"
    ],
    "table": {
      "head": [
        "モデル（価格表の表記）",
        "画面サイズ",
        "CPU（件数）",
        "件数"
      ],
      "rows": [
        [
          "Surface Laptop2",
          "13.5インチ",
          "Core i5（14件）・Core i7（18件）",
          "32件"
        ],
        [
          "Surface Laptop3",
          "13.5インチ",
          "i5-1035G7（6件）・i7-1065G7（9件）",
          "15件"
        ],
        [
          "Surface Laptop3",
          "15インチ",
          "R5 3580U（5件）・R7 3780U（2件）",
          "7件"
        ],
        [
          "Surface Laptop4",
          "13.5インチ",
          "i5-1135G7（5件）・i7-1185G7（3件）・R5 4680U（2件）",
          "10件"
        ],
        [
          "Surface Laptop4",
          "15インチ",
          "i7-1185G7（3件）・R7 4980U（4件）",
          "7件"
        ],
        [
          "Surface Laptop5",
          "13.5インチ",
          "i5-1235U（7件）・i7-1255U（1件）",
          "8件"
        ],
        [
          "Surface Laptop5",
          "15インチ",
          "i7-1255U（5件）",
          "5件"
        ],
        [
          "Surface Laptop第7世代",
          "13.8インチ",
          "X Plus（10件）・X Elite（18件）",
          "28件"
        ],
        [
          "Surface Laptop第7世代",
          "15インチ",
          "X Elite（12件）",
          "12件"
        ],
        [
          "Surface Laptop 13インチ",
          "13インチ",
          "X Plus（4件）",
          "4件"
        ]
      ]
    },
    "after": [
      "Laptop3は、13.5インチがIntelのCore、15インチがAMDのRyzen（表記はR5・R7）の行のみでした。Laptop4は両方の画面サイズにIntelとAMDの行があり、15インチの16GB・512GBで比べると、R7 4980Uの行はi7-1185G7の行より低い金額でした。価格表の「13インチ X Plus」の行には、第1版・第2版の区別は記載されていません。"
    ],
    "src": [
      "kb"
    ]
  },
  {
    "h": "同じ構成でも、型番によって金額が異なる行があります",
    "paras": [
      "第7世代とLaptop5では、同じ構成なら色や型番が違っても同じ金額でした。一方、Laptop4では次の2組で、CPU・メモリ・ストレージが同じでも型番によって金額が異なっていました。"
    ],
    "table": {
      "head": [
        "構成",
        "型番（価格表の色の表記）",
        "金額の関係"
      ],
      "rows": [
        [
          "Laptop4 13.5インチ・i7-1185G7・32GB・1TB",
          "5GB-00015（ブラック）／5GB-00022（ブラック）",
          "5GB-00022は5GB-00015の約1.18倍"
        ],
        [
          "Laptop4 15インチ・i7-1185G7・16GB・512GB",
          "5IM-00016（ブラック）／5IM-00054（表記なし）",
          "5IM-00054は5IM-00016の約1.17倍"
        ]
      ]
    },
    "after": [
      "申し込みの前に、お手元のSurfaceの型番を確かめ、価格表の型番と照合してください。パソコン工房の価格表には、「中古の日」（土日祝と5の付く日の申し込みが対象）に買取価格を10%上乗せした金額も表示されています。傷や付属品の欠品などがある場合は、買取価格を減額すると記載されています。"
    ],
    "src": [
      "kb"
    ]
  },
  {
    "h": "ドライバーとファームウェアのサービス終了日は、世代ごとに異なります",
    "paras": [
      "Microsoftは、2021年1月1日より前にリリースされたSurfaceには少なくとも4年間、2021年1月1日以降にリリースされたものには少なくとも6年間、ドライバーとファームウェアの更新プログラムを提供するとしています。サービス期間の終了後も、Windowsのライフサイクルポリシーに従ってWindowsの機能とセキュリティの更新プログラムを受け取ると説明されています。",
      "Windows 11にアップグレードできるSurfaceの一覧には、Surface Laptop 2・Laptop 3・Laptop 4・Laptop Goが掲載されています。Surface Laptop（第1世代）は一覧にありません。"
    ],
    "table": {
      "head": [
        "モデル（Microsoftの表記）",
        "リリース日",
        "サービス終了日",
        "価格表の件数"
      ],
      "rows": [
        [
          "Surface Laptop (第 1 世代)",
          "2017年6月14日",
          "2021年11月13日（終了）",
          "0件"
        ],
        [
          "Surface Laptop 2",
          "2018年10月16日",
          "2022年12月27日（終了）",
          "32件"
        ],
        [
          "Surface Laptop 3",
          "2019年10月22日",
          "2024年7月30日（終了）",
          "22件"
        ],
        [
          "Surface Laptop 4",
          "2021年4月15日",
          "2027年4月15日",
          "17件"
        ],
        [
          "Surface Laptop 5",
          "2022年10月25日",
          "2028年10月25日",
          "13件"
        ],
        [
          "Surface Laptop 第 7 版 (Snapdragon)",
          "2024年6月18日",
          "2030年9月10日",
          "40件"
        ],
        [
          "Surface Laptop 13 インチ 第 1 版 (Snapdragon)",
          "2025年5月20日",
          "2031年5月20日",
          "4件（13インチ X Plus）"
        ]
      ]
    },
    "after": [
      "2026年にリリースされたSurface Laptop 8th Edition（Snapdragon・2026年6月16日）、13 インチ 第 2 版（2026年10月13日）、Surface Laptop Ultra（2026年10月16日）は、価格表に名称の一致する行がありませんでした。"
    ],
    "src": [
      "life",
      "w11",
      "kb"
    ]
  },
  {
    "h": "Surface Laptopを売る前の手順",
    "numbered": true,
    "cards": [
      {
        "t": "モデルと型番を確かめる",
        "d": "Microsoftは、Surfaceアプリの［デバイス情報］を展開して［Surface モデル］の横の値を確認する方法と、システム情報の［システム モデル］または［システム SKU］を確認する方法を案内しています。"
      },
      {
        "t": "画面サイズ・CPU・メモリ・ストレージで行を選ぶ",
        "d": "同じ世代でも、画面サイズやCPU（IntelとAMD、X PlusとX Elite）で行が分かれます。同じ構成で型番の異なる行がある場合は、型番が一致する行を選びます。"
      },
      {
        "t": "付属品をそろえる",
        "d": "パソコン工房は、傷や付属品の欠品などがある場合、買取価格を減額すると記載しています。"
      },
      {
        "t": "データを消去して初期化する",
        "d": "Windows PCに共通するデータ消去と初期化の手順は、PCのストレージ消去のページで整理しています。",
        "href": "/guide/pc-storage-shokyo/"
      }
    ],
    "src": [
      "model",
      "kb"
    ]
  }
];

const faqs = [
  {
    "q": "当サイトにSurface Laptopの買取価格は掲載されていますか？",
    "a": "本ページには買取店の価格を掲載しておりません。状態で分かれ、日々更新されるためです。Surface Laptop 2〜5、第7世代、13インチ（第1版）のパソコン工房の買取上限価格は、「Surfaceの買取のページ」に掲載しています。本ページでは、価格表に掲載されている構成の内訳と、更新期間の情報を整理しています。"
  },
  {
    "q": "初代のSurface Laptopは買い取ってもらえますか？",
    "a": "2026年12月6日に確認したパソコン工房のSurface買取価格表には、Surface Laptop（第1世代）の行はありませんでした。Microsoftのドライバーとファームウェアのサービスは2021年11月13日に終了しており、Windows 11にアップグレードできるSurfaceの一覧にも掲載されていません。"
  },
  {
    "q": "IntelモデルとRyzenモデルで金額は変わりますか？",
    "a": "パソコン工房の価格表では、Laptop4の15インチ・16GB・512GBで比べると、R7 4980Uの行はi7-1185G7の行より低い金額でした（2026年12月6日確認）。構成がそろわない組み合わせもあるため、お手元の構成の行でご確認ください。"
  },
  {
    "q": "Surface Laptop 4はいつまで更新されますか？",
    "a": "Microsoftのライフサイクルのページでは、Surface Laptop 4のドライバーとファームウェアのサービス終了日は2027年4月15日です（2026年12月6日確認）。"
  }
];

const related = [
  {
    "href": "/pc/surface/",
    "label": "Surfaceの買取",
    "desc": "Windows 11対象モデルと更新の終了日、価格表のシリーズ別内訳"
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
    "href": "/pc/",
    "label": "Windows PC・ノートPCの買取",
    "desc": "データ消去の責任と売却前の判断"
  },
  {
    "href": "/guide/pc-storage-shokyo/",
    "label": "PCのストレージ消去",
    "desc": "売却前のデータ消去の方法"
  },
  {
    "href": "/kaitori/pc-koubou/",
    "label": "パソコン工房買取",
    "desc": "対象・送料・入金の条件"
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
          { name: "Surface Laptopの買取", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">SURFACE LAPTOP</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          Surface Laptopの買取｜世代・画面サイズ・CPUで分かれる価格表の行と、型番の確かめ方
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          {"Surface Laptopは、2017年から販売されているMicrosoftのノートPCのシリーズです。本ページでは、パソコン工房のSurface買取価格表と、Microsoftのサポートページを2026年12月6日に開いて確認した内容を整理しています。件数・倍率は当サイトで集計したもので、買取店の金額は本ページには掲載しておりません。Surface Laptop Go・Surface Laptop Studioは別の行として数え、本ページの集計には含めていません。"}
          Surface Laptop 2〜5、第7世代、13インチ（第1版）のパソコン工房の買取上限価格は、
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
          <h2 className="section-title mb-6">Surface Laptopの買取についてよくある質問</h2>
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
