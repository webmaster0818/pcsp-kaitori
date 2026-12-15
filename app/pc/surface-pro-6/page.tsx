import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "Surface Pro 6の買取｜価格表16件のCPU・メモリ・ストレージの構成と、更新終了後のWindows 11対応【2026年12月6日確認】";
const DESC =
  "Surface Pro 6を売る前に、パソコン工房の価格表16件をCPU・メモリ・ストレージの構成ごとに集計しました。Microsoft公式のドライバー・ファームウェアのサービス終了日（2023年6月30日）とWindows 11への対応も整理しています（2026年12月6日確認）。";
const PATH = "/pc/surface-pro-6/";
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
    "h": "パソコン工房の価格表には、Surface Pro 6が16件掲載されています",
    "paras": [
      "1件は、CPU・メモリ・ストレージ・型番・色の組み合わせです。当サイトで構成ごとにまとめると、次の5通りでした。同じ構成の行は、型番や色が違っても同じ金額でした。"
    ],
    "table": {
      "head": [
        "CPU",
        "メモリ",
        "ストレージ",
        "型番",
        "色の表記",
        "件数"
      ],
      "rows": [
        [
          "Core i5-8250U",
          "8GB",
          "128GB",
          "LGP-00014・LGP-00017",
          "表記なし",
          "2件"
        ],
        [
          "Core i5-8250U",
          "8GB",
          "256GB",
          "KJT-00014・00023・00027・00028",
          "プラチナ・ブラック",
          "4件"
        ],
        [
          "Core i7-8650U",
          "8GB",
          "256GB",
          "KJU-00014・00023・00027・00028",
          "プラチナ・ブラック",
          "4件"
        ],
        [
          "Core i7-8650U",
          "16GB",
          "512GB",
          "KJV-00014・00023・00027・00028",
          "プラチナ・ブラック",
          "4件"
        ],
        [
          "Core i7-8650U",
          "16GB",
          "1TB",
          "KJW-00014・KJW-00017",
          "プラチナ",
          "2件"
        ]
      ]
    },
    "after": [
      "構成で比べると、メモリ8GB・ストレージ256GBではCore i7-8650Uの行がCore i5-8250Uの行の約1.42倍で、最も高いi7・16GB・1TBの行は、最も低いi5・8GB・128GBの行の約2.6倍でした。倍率は、2026年12月6日に価格表に表示されていた金額から当サイトで計算したものです。"
    ],
    "src": [
      "kb"
    ]
  },
  {
    "h": "ドライバーとファームウェアのサービスは2023年6月30日に終了し、Windows 11へのアップグレードには対応しています",
    "paras": [
      "Microsoftのライフサイクルのページでは、Surface Pro 6のリリース日は2018年10月16日、ドライバーとファームウェアのサービス終了日は2023年6月30日です。2021年1月1日より前にリリースされたSurfaceには、最初のリリースから少なくとも4年間、更新プログラムが提供されるとされています。",
      "サービス期間の終了後も、Windowsのライフサイクルポリシーに従ってWindowsの機能とセキュリティの更新プログラムを受け取ると説明されています。Windows 11にアップグレードできるSurfaceの一覧にはSurface Pro 6が掲載されており、セキュアブートなどほかの要件はPC正常性チェックアプリで確認するよう案内されています。"
    ],
    "table": {
      "head": [
        "項目",
        "Microsoftの記載"
      ],
      "rows": [
        [
          "リリース日",
          "2018年10月16日"
        ],
        [
          "ドライバー・ファームウェアのサービス終了日",
          "2023年6月30日（終了）"
        ],
        [
          "Windows 11へのアップグレード",
          "対象のSurfaceとして掲載"
        ],
        [
          "Windows 10のサポート",
          "2025年10月14日に終了"
        ]
      ]
    },
    "src": [
      "life",
      "w11"
    ]
  },
  {
    "h": "Surface Pro 6を売る前の手順",
    "numbered": true,
    "cards": [
      {
        "t": "モデルを確かめる",
        "d": "Microsoftは、Surfaceアプリの［デバイス情報］を展開して［Surface モデル］の横の値を確認する方法と、システム情報の［システム モデル］または［システム SKU］を確認する方法を案内しています。"
      },
      {
        "t": "CPU・メモリ・ストレージで行を選ぶ",
        "d": "パソコン工房の価格表は、CPU・メモリ・ストレージ・型番・色の組み合わせごとに1行ずつ掲載しています。Core i5とCore i7で行が分かれます。"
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
    "q": "当サイトにSurface Pro 6の買取価格は掲載されていますか？",
    "a": "本ページには買取店の価格を掲載しておりません。状態で分かれ、日々更新されるためです。Surface Pro 6のパソコン工房の買取上限価格は、「Surfaceの買取のページ」に掲載しています。本ページでは、価格表に掲載されている構成と、更新期間の情報を整理しています。"
  },
  {
    "q": "Surface Pro 6はWindows 11にできますか？",
    "a": "Microsoftの「Windows 11 にアップグレードできる Surface モデル」に、Surface Pro 6が掲載されています。セキュアブートなどほかの要件は、PC正常性チェックアプリで確認するよう案内されています（2026年12月6日確認）。"
  },
  {
    "q": "プラチナとブラックで金額は変わりますか？",
    "a": "2026年12月6日に確認したパソコン工房の価格表では、同じCPU・メモリ・ストレージの行は、プラチナとブラックで同じ金額でした。"
  },
  {
    "q": "Surface Pro 4やPro（第5世代）も売れますか？",
    "a": "2026年12月6日に確認したパソコン工房のSurface買取価格表では、Surface Proの行はPro6・Pro7・Pro8・Pro9・ProXで、Pro 4とPro（第5世代）の行はありませんでした。ゲオで「Surface Pro 4」を検索した結果も0件でした。"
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
    "href": "/pc/surface-laptop/",
    "label": "Surface Laptopの買取",
    "desc": "価格表128件の世代・画面サイズ・CPU別の内訳"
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
          { name: "Surface Pro 6の買取", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">SURFACE PRO 6</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          Surface Pro 6の買取｜価格表16件の構成と、サービス終了後の更新・Windows 11への対応
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          {"Surface Pro 6は、2018年10月16日にリリースされたMicrosoftのSurface Proシリーズのモデルです。本ページでは、パソコン工房のSurface買取価格表と、Microsoftのサポートページを2026年12月6日に開いて確認した内容を整理しています。件数・倍率は当サイトで集計したもので、買取店の金額は本ページには掲載しておりません。"}
          Surface Pro 6のパソコン工房の買取上限価格は、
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
          <h2 className="section-title mb-6">Surface Pro 6の買取についてよくある質問</h2>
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
