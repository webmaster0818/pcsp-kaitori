import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import SoftbankStopNote from "@/components/SoftbankStopNote";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "Pixel 7 Proの買取｜容量だけで決まる価格の行、2027年10月までのアップデートとPixel 7との違い【2026年12月16日確認】";
const DESC =
  "Pixel 7 Proの買取について、パソコン工房の価格表14件の分かれ方、Pixel 7・Pixel 8との並び順、アップデートの提供期間、売る前の確認事項を整理しました（2026年12月16日確認）。";
const PATH = "/android/pixel-7-pro/";
const CHECKED = "2026年12月16日";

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
  datePublished: "2026-12-16",
  dateModified: "2026-12-16",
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
    "label": "Google Pixel ヘルプ（販売開始日の確認）",
    "url": "https://support.google.com/pixelphone/answer/15738422?hl=ja"
  },
  "rst": {
    "label": "Google Pixel ヘルプ（出荷時の設定にリセットする方法）",
    "url": "https://support.google.com/pixelphone/answer/4596836?hl=ja"
  }
};

type Table = { head: string[]; rows: string[][] };
type Card = { t: string; d: string; href?: string };
type Sec = { h: string; paras?: string[]; table?: Table; cards?: Card[]; numbered?: boolean; after?: string[]; src: string[] };

const sections: Sec[] = [
  {
    "h": "Pixel 7 Proの14件は、容量が同じならすべて同じ金額です",
    "table": {
      "head": [
        "販売元",
        "128GB",
        "256GB"
      ],
      "rows": [
        [
          "au",
          "2件（Hazel・Obsidian）",
          "行なし"
        ],
        [
          "SoftBank",
          "3件（Hazel・Obsidian・Snow）",
          "3件（3色）"
        ],
        [
          "国内版SIMフリー",
          "3件（Hazel・Obsidian・Snow）",
          "3件（3色）"
        ]
      ]
    },
    "after": [
      "256GBの上限価格は、128GBの約1.07倍でした（当サイトで計算）。色と販売元による差はありません。au版はSnowと256GBの行がないため、該当する端末は価格表では金額を確認できません。",
      "Googleの仕様には512GBの記載がありますが、価格表に512GBの行はありませんでした。"
    ],
    "src": [
      "kb",
      "spec"
    ]
  },
  {
    "h": "Pixel 7・Pixel 8と比べた価格の位置",
    "paras": [
      "価格表の上限価格を低い順に並べると、128GBのPixel 7 Proは、256GBのPixel 7より高い位置にあります。一方、Pixel 8は128GBでも256GBのPixel 7 Proを上回っていました。"
    ],
    "table": {
      "head": [
        "順番（低い順）",
        "機種・容量",
        "ドコモ版の行"
      ],
      "rows": [
        [
          "1",
          "Pixel 7・128GB",
          "なし"
        ],
        [
          "2",
          "Pixel 7・256GB",
          "なし"
        ],
        [
          "3",
          "Pixel 7 Pro・128GB",
          "なし"
        ],
        [
          "4",
          "Pixel 7 Pro・256GB",
          "なし"
        ],
        [
          "5",
          "Pixel 8・128GB",
          "あり"
        ],
        [
          "6",
          "Pixel 8・256GB",
          "なし"
        ]
      ]
    },
    "after": [
      "7世代にはドコモ版の行がなく、Pixel 8の128GBからドコモ版の行が加わります。"
    ],
    "src": [
      "kb"
    ]
  },
  {
    "h": "アップデートの終了まで、残りは約10か月です",
    "paras": [
      "Googleは、Pixel 7 Proについて、米国のGoogle Storeでの販売開始日から5年間、OSとセキュリティのアップデートを提供するとしています。販売開始は2022年10月のため、期間の終わりは2027年10月に当たります。",
      "1世代前のPixel 6 Proは、すでにアップデートの提供が終了した機種の一覧に入っています。Pixel 8以降は提供期間が7年間に延びました。売却を予定している場合は、提供期間内に見積もりを取る方法があります。"
    ],
    "src": [
      "upd",
      "rel"
    ]
  },
  {
    "h": "Pixel 7と取り違えないための仕様の違い",
    "table": {
      "head": [
        "項目",
        "Pixel 7 Pro",
        "Pixel 7"
      ],
      "rows": [
        [
          "画面",
          "6.7インチ",
          "6.3インチ"
        ],
        [
          "重量",
          "212g",
          "197g"
        ],
        [
          "メモリ",
          "12GB",
          "8GB"
        ],
        [
          "標準バッテリー容量",
          "5,000mAh",
          "4,355mAh"
        ],
        [
          "容量（Googleの仕様）",
          "128GB・256GB・512GB",
          "128GB・256GB"
        ]
      ]
    },
    "after": [
      "背面の望遠カメラは光学5倍です。外見で迷う場合は、設定アプリのデバイス情報で機種名を確かめます。"
    ],
    "src": [
      "spec"
    ]
  },
  {
    "h": "Pixel 7 Proを送る前に済ませること",
    "numbered": true,
    "cards": [
      {
        "t": "容量と販売元を確認する",
        "d": "価格の行は容量で決まります。パソコン工房では、1点あたりの参考買取上限価格が12,000円以上で、指定の方法で送る場合に送料が無料になります。14件ともこの条件を満たしていました。",
        "href": "/kaitori/pc-koubou/"
      },
      {
        "t": "Googleアカウントのパスワードを確かめる",
        "d": "Googleは、パスワードを再設定したばかりの場合、24時間経ってから出荷時の設定に戻すよう案内しています。",
        "href": "/guide/google-account-android/"
      },
      {
        "t": "eSIMとFeliCaを移す",
        "d": "Pixel 7 ProはnanoSIM 1枚とeSIMに対応しています。回線と電子マネーの移行を、消去の前に済ませます。",
        "href": "/guide/osaifu-keitai/"
      },
      {
        "t": "設定アプリから消去する",
        "d": "「すべてのデータを消去（出荷時リセット）」を実行します。最長で1時間ほどかかる場合があります。"
      }
    ],
    "src": [
      "kb",
      "guide",
      "note",
      "rst",
      "spec"
    ]
  }
];

const faqs = [
  {
    "q": "Pixel 7 Proはキャリア版のほうが安くなりますか？",
    "a": "パソコン工房の価格表では、au版・ソフトバンク版・国内版SIMフリーが同じ金額でした（2026年12月16日確認）。容量が同じであれば、販売元による差はありません。ただし、ソフトバンク版は買取の受付が一時停止中のため、再開まで申し込めません。"
  },
  {
    "q": "512GBのPixel 7 Proは売れますか？",
    "a": "パソコン工房の価格表に512GBの行はありません。価格表にない端末は、申し込む前に買取店へお問い合わせください。"
  },
  {
    "q": "付属品がなくても申し込めますか？",
    "a": "パソコン工房は、付属品の状況により減額するとしています。付属充電器が欠品の場合は、大幅な減額になることがあると案内しています。"
  },
  {
    "q": "当サイトにPixel 7 Proの買取価格は掲載されていますか？",
    "a": "掲載しておりません。価格は更新されるため、申し込む日に各社の公式ページでご確認ください。"
  }
];

const related = [
  {
    "href": "/android/pixel/",
    "label": "Google Pixelの買取",
    "desc": "世代別の件数と価格の行"
  },
  {
    "href": "/android/pixel-7/",
    "label": "Pixel 7の買取",
    "desc": "販路と容量ごとの行とアップデートの期間"
  },
  {
    "href": "/android/pixel-7a/",
    "label": "Pixel 7aの買取",
    "desc": "価格の行と仕様の確認"
  },
  {
    "href": "/android/pixel-8-pro/",
    "label": "Pixel 8 Proの買取",
    "desc": "容量別の行と7年間のアップデート"
  },
  {
    "href": "/android/pixel-6-pro/",
    "label": "Pixel 6 Proの買取",
    "desc": "販路と容量の価格の行"
  },
  {
    "href": "/kaitori/pc-koubou/",
    "label": "パソコン工房の買取",
    "desc": "手数料・送料と申し込みの条件"
  },
  {
    "href": "/guide/google-account-android/",
    "label": "Googleアカウントの削除",
    "desc": "Android端末を初期化する前の手順"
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
          { name: "Pixel 7 Proの買取", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">PIXEL 7 PRO</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          Pixel 7 Proの買取｜容量で分かれる価格の行と、アップデートが続く期間
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          {"Pixel 7 Proの買取価格は、パソコン工房の価格表では容量だけで分かれ、au版・ソフトバンク版・SIMフリー版の間に差はありません。256GBは128GBより1段高い行です。Googleのアップデートの提供期間は、販売開始の2022年10月から5年間で、2027年10月が目安になります。本ページは、パソコン工房とGoogleの公式ページを2026年12月16日に開いて確認したもので、買取店の金額は掲載しておりません。"}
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
          <h2 className="section-title mb-6">Pixel 7 Proの買取についてよくある質問</h2>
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
