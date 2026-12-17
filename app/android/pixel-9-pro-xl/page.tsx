import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import SoftbankStopNote from "@/components/SoftbankStopNote";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "Pixel 9 Pro XLの買取｜25件が容量で3段、9 Pro・10 Pro XLとの価格差と修理の期限【2026年12月17日確認】";
const DESC =
  "Pixel 9 Pro XLの買取について、パソコン工房の価格表25件の容量・色・販売元の内訳、9 Proや10 Pro XLとの比較、ドコモの修理受付2028年12月末とアップデート期間の差を整理しました（2026年12月17日確認）。";
const PATH = "/android/pixel-9-pro-xl/";
const CHECKED = "2026年12月17日";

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
  datePublished: "2026-12-17",
  dateModified: "2026-12-17",
  mainEntityOfPage: `${SITE_URL}${PATH}`,
  author: { "@type": "Organization", name: OPERATOR.name },
  publisher: { "@type": "Organization", name: SITE_NAME },
};

const SRC: Record<string, { label: string; url: string }> = {
  "kb": {
    "label": "パソコン工房「Androidスマートフォン 買取価格表」",
    "url": "https://www.pc-koubou.jp/kaitori/re/androidsmartphone_pricelist.html"
  },
  "note": {
    "label": "パソコン工房「タブレット端末・スマートフォンの買取に関する注意事項」",
    "url": "https://www.pc-koubou.jp/kaitori/re/tabletcheck.html"
  },
  "guide": {
    "label": "パソコン工房「買取のお申し込みについて」",
    "url": "https://www.pc-koubou.jp/kaitori/re/shop_guide_kaitori.html"
  },
  "spec": {
    "label": "Google Pixel ヘルプ（技術仕様）",
    "url": "https://support.google.com/pixelphone/answer/7158570?hl=ja"
  },
  "upd": {
    "label": "Google Pixel ヘルプ（アップデートの提供期間）",
    "url": "https://support.google.com/pixelphone/answer/4457705?hl=ja"
  },
  "rel": {
    "label": "Google Pixel ヘルプ（販売開始日）",
    "url": "https://support.google.com/pixelphone/answer/15738422?hl=ja"
  },
  "rst": {
    "label": "Google Pixel ヘルプ（出荷時の設定へのリセット）",
    "url": "https://support.google.com/pixelphone/answer/4596836?hl=ja"
  },
  "d": {
    "label": "NTTドコモ「Google Pixel 9 Pro XL サポート情報」",
    "url": "https://www.docomo.ne.jp/support/product/pixel9proxl/index.html"
  },
  "rep": {
    "label": "NTTドコモ「即時修理 Androidリペアコーナー」",
    "url": "https://www.docomo.ne.jp/support/repair_shop/repair_corner.html"
  }
};

type Table = { head: string[]; rows: string[][] };
type Card = { t: string; d: string; href?: string };
type Sec = { h: string; paras?: string[]; table?: Table; cards?: Card[]; numbered?: boolean; after?: string[]; src: string[] };

const sections: Sec[] = [
  {
    "h": "25件の内訳は、128GBが6件・256GBが13件・512GBが6件です",
    "table": {
      "head": [
        "色",
        "128GB",
        "256GB",
        "512GB"
      ],
      "rows": [
        [
          "Obsidian",
          "au・SoftBank・国内版",
          "docomo・au・SoftBank・国内版",
          "au・SoftBank・国内版"
        ],
        [
          "Porcelain",
          "au・SoftBank・国内版",
          "au・SoftBank・国内版",
          "au・SoftBank・国内版"
        ],
        [
          "Hazel",
          "行なし",
          "au・SoftBank・国内版",
          "行なし"
        ],
        [
          "Rose Quartz",
          "行なし",
          "au・SoftBank・国内版",
          "行なし"
        ]
      ]
    },
    "after": [
      "型番はすべてGQ57Sで、メモリは16GBです。ドコモの行は256GBのObsidianだけでした。Googleの仕様には1TBの記載もありますが、価格表には掲載がありません。"
    ],
    "src": [
      "kb",
      "spec"
    ]
  },
  {
    "h": "9 Proとの差は、容量が大きいほど広がります",
    "paras": [
      "容量をそろえて、Pixel 9 Pro XLの上限価格を9 Proと比べました。倍率は当サイトで計算しています。"
    ],
    "table": {
      "head": [
        "容量",
        "9 Proを1とした9 Pro XL"
      ],
      "rows": [
        [
          "128GB",
          "約1.08倍"
        ],
        [
          "256GB",
          "約1.11倍"
        ],
        [
          "512GB",
          "約1.12倍"
        ]
      ]
    },
    "after": [
      "128GBの9 Pro XLは、256GBの9 Proと同じ金額でした。256GBの端末で「XL」の表記を見落とし、9 Proの行を選ぶと、128GBの9 Pro XLと同じ金額を見ることになります。"
    ],
    "src": [
      "kb"
    ]
  },
  {
    "h": "ほかのPixelと256GBで比べた位置",
    "table": {
      "head": [
        "機種（256GB）",
        "9 Pro XLを1とした上限価格"
      ],
      "rows": [
        [
          "Pixel 8 Pro",
          "約0.61"
        ],
        [
          "Pixel 9a",
          "約0.68"
        ],
        [
          "Pixel 9",
          "約0.73"
        ],
        [
          "Pixel 10",
          "約0.92"
        ],
        [
          "Pixel 9 Pro XL",
          "1"
        ],
        [
          "Pixel 10 Pro",
          "約1.05"
        ],
        [
          "Pixel 10 Pro XL",
          "約1.14"
        ]
      ]
    },
    "after": [
      "1世代新しいPixel 10よりも高い行です。同じXLどうしでは、10 Pro XLとの差は1割強でした。"
    ],
    "src": [
      "kb"
    ]
  },
  {
    "h": "9 Proと9 Pro XLは、画面と重量が違います",
    "table": {
      "head": [
        "項目",
        "Pixel 9 Pro",
        "Pixel 9 Pro XL"
      ],
      "rows": [
        [
          "画面",
          "6.3インチ",
          "6.8インチ"
        ],
        [
          "高さ×幅×厚さ",
          "152.8×72.0×8.5mm",
          "162.8×76.6×8.5mm"
        ],
        [
          "重量",
          "199g",
          "221g"
        ],
        [
          "標準バッテリー容量",
          "4,700mAh",
          "5,060mAh"
        ],
        [
          "価格表の型番",
          "GWVK6",
          "GQ57S"
        ]
      ]
    },
    "after": [
      "厚さと色の名称は共通です。高さの差は1cmのため、手元に1台しかない場合は、定規で測るよりも型番を見るほうが確実です。"
    ],
    "src": [
      "spec",
      "kb"
    ]
  },
  {
    "h": "ドコモの修理受付は、アップデートより先に終わります",
    "table": {
      "head": [
        "期限",
        "内容"
      ],
      "rows": [
        [
          "2024年8月22日",
          "ドコモ版の発売日（現在は生産終了）"
        ],
        [
          "2028年12月末",
          "ドコモの修理受付が終了する予定"
        ],
        [
          "2031年8月ごろ",
          "7年間のアップデートの目安（販売開始月から当サイトで計算）"
        ]
      ]
    },
    "after": [
      "ドコモでは、バッテリーの交換に本体の預かりが必要です。店頭のAndroidリペアコーナーの対象機種には、9 Pro XLも掲載されています。電池の持ちが気になり始めた端末は、交換して使うか、動作する状態で売るかを、2028年の期限から逆算して決められます。"
    ],
    "src": [
      "d",
      "rep",
      "upd",
      "rel"
    ]
  },
  {
    "h": "9 Pro XLの発送前に済ませること",
    "numbered": true,
    "cards": [
      {
        "t": "容量を設定アプリで確認する",
        "d": "価格の段を決めるのは容量だけです。購入時の書類が見つからない場合は、ストレージの画面で総容量を確かめます。",
        "href": "/android/youryou-kakunin/"
      },
      {
        "t": "3つのカメラと温度センサーの周辺を拭く",
        "d": "背面の広角・超広角・望遠レンズに、欠けや曇りがないかを確認します。"
      },
      {
        "t": "リセットは設定アプリから行う",
        "d": "Googleは、下取りを利用する場合、設定アプリの「すべてのデータを消去（出荷時リセット）」を使うよう案内しています。買取でも同じ操作で消去できます。",
        "href": "/guide/google-account-android/"
      },
      {
        "t": "支払いの状況を確認する",
        "d": "分割払いの残りがある端末は、パソコン工房では買取の対象外です。"
      },
      {
        "t": "充電した状態で梱包する",
        "d": "充電がなく、動作を確認できない端末は買い取れないと案内されています。査定後にキャンセルすると、返送の送料は着払いです。",
        "href": "/guide/takuhai-nagare/"
      }
    ],
    "src": [
      "kb",
      "spec",
      "rst",
      "note",
      "guide"
    ]
  }
];

const faqs = [
  {
    "q": "1TBのPixel 9 Pro XLは売れますか？",
    "a": "パソコン工房の価格表に1TBの行はありませんでした（2026年12月17日確認）。買い取りの可否と金額は、申し込む前にお問い合わせください。"
  },
  {
    "q": "HazelやRose Quartzは高く売れますか？",
    "a": "256GBの4色は、すべて同じ金額でした。色で買取店を選ぶ必要は、この価格表に限ればありません。"
  },
  {
    "q": "宅配の送料は負担しますか？",
    "a": "参考買取上限価格が1点12,000円以上の商品は、指定の方法で送る場合に送料が無料です。25件とも基準に該当していました。"
  },
  {
    "q": "当サイトにPixel 9 Pro XLの買取価格はありますか？",
    "a": "掲載しておりません。公式の価格表で、「XL」の表記と容量が一致する行をご確認ください。"
  }
];

const related = [
  {
    "href": "/android/pixel-9/",
    "label": "Pixel 9の買取",
    "desc": "9・9a・9 Proの見分け方"
  },
  {
    "href": "/android/pixel-10-pro-xl/",
    "label": "Pixel 10 Pro XLの買取",
    "desc": "18件が容量で2段に分かれる価格の行"
  },
  {
    "href": "/android/pixel-9-pro-fold/",
    "label": "Pixel 9 Pro Foldの買取",
    "desc": "容量で2段の価格の行と2画面の確認"
  },
  {
    "href": "/android/pixel-8-pro/",
    "label": "Pixel 8 Proの買取",
    "desc": "容量別の行と7年間のアップデート"
  },
  {
    "href": "/android/pixel/",
    "label": "Google Pixelの買取",
    "desc": "世代別の件数と価格の行"
  },
  {
    "href": "/kaitori/pc-koubou/",
    "label": "パソコン工房の買取",
    "desc": "手数料・送料と申し込みの条件"
  },
  {
    "href": "/android/kaitori-kakaku/",
    "label": "スマホの買取価格の調べ方",
    "desc": "各社の価格表示と減額の条件"
  },
  {
    "href": "/situation/kowareta/",
    "label": "壊れた端末の売り方",
    "desc": "画面割れ・電源が入らない端末の受付条件"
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
          { name: "Pixel 9 Pro XLの買取", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">PIXEL 9 PRO XL</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          Pixel 9 Pro XLの買取｜128GB・256GB・512GBの価格の行と、9 Proとの見分け方
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          {"Pixel 9 Pro XLの買取価格は、パソコン工房の価格表では128GB・256GB・512GBの3段に分かれます。256GBは128GBの約1.11倍、512GBは約1.2倍で、色と販売元による差はありません。1TBの端末は行がないため、個別の確認が必要です。本ページは、パソコン工房・Google・NTTドコモの公式ページを2026年12月17日に開いて確認したもので、買取店の金額は掲載しておりません。"}
        </p>

        <SoftbankStopNote />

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
          <h2 className="section-title mb-6">Pixel 9 Pro XLの買取についてよくある質問</h2>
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
