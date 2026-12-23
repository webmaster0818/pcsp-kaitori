import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import SoftbankStopNote from "@/components/SoftbankStopNote";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "Pixel 10 Pro XLの買取｜256GBと512GBの2段、外寸が同じ9 Pro XLとの見分け方【2026年12月17日確認】";
const DESC =
  "Pixel 10 Pro XLの買取について、パソコン工房の価格表18件の色・販売元の内訳、9 Pro XL・10 Pro・10 Pro Foldとの比較、9 Pro XLと外寸が同じ端末の見分け方を整理しました（2026年12月17日確認）。";
const PATH = "/android/pixel-10-pro-xl/";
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
  "sell": {
    "label": "パソコン工房「Android端末を売る前に、これだけはやっておこう」",
    "url": "https://www.pc-koubou.jp/kaitori/re/android_sell.html"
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
    "label": "NTTドコモ「Google Pixel 10 Pro XL サポート情報」",
    "url": "https://www.docomo.ne.jp/support/product/pixel10proxl/index.html"
  },
  "ds": {
    "label": "NTTドコモ「Google Pixel 10 Pro XL サービス・機能とスペック」",
    "url": "https://www.docomo.ne.jp/support/product/pixel10proxl/spec.html"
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
    "h": "Pixel 10 Pro XLの18件は、すべて型番GYPW4の2段です",
    "table": {
      "head": [
        "販売元",
        "256GBの色",
        "512GBの色"
      ],
      "rows": [
        [
          "docomo",
          "Obsidian・Porcelain",
          "Obsidian"
        ],
        [
          "au",
          "Obsidian・Porcelain・Moonstone・Jade",
          "Obsidian"
        ],
        [
          "SoftBank",
          "Obsidian・Porcelain・Moonstone・Jade",
          "Obsidian"
        ],
        [
          "国内版SIMフリー",
          "Obsidian・Porcelain・Moonstone・Jade",
          "Obsidian"
        ]
      ]
    },
    "after": [
      "256GBの14件、512GBの4件は、それぞれ同じ金額でした。10 Proにある楽天の行は、10 Pro XLにはありません。1TBの行もありませんでした。"
    ],
    "src": [
      "kb"
    ]
  },
  {
    "h": "9 Pro XLとは、外寸では区別できません",
    "table": {
      "head": [
        "項目",
        "Pixel 9 Pro XL",
        "Pixel 10 Pro XL"
      ],
      "rows": [
        [
          "高さ×幅×厚さ",
          "162.8×76.6×8.5mm",
          "162.8×76.6×8.5mm"
        ],
        [
          "画面",
          "6.8インチ",
          "6.8インチ"
        ],
        [
          "重量",
          "221g",
          "232g"
        ],
        [
          "標準バッテリー容量",
          "5,060mAh",
          "5,200mAh"
        ],
        [
          "発売時のOS",
          "Android 14",
          "Android 16"
        ],
        [
          "この世代だけの色",
          "Hazel・Rose Quartz",
          "Moonstone・Jade"
        ],
        [
          "共通の色",
          "Obsidian・Porcelain",
          "Obsidian・Porcelain"
        ],
        [
          "価格表の型番",
          "GQ57S",
          "GYPW4"
        ]
      ]
    },
    "after": [
      "黒系のObsidianと白系のPorcelainは、両方の世代にあります。この2色の端末は、型番で世代を確かめます。256GBの9 Pro XLの上限価格は、10 Pro XLの約0.88倍でした。"
    ],
    "src": [
      "spec",
      "kb"
    ]
  },
  {
    "h": "Pixel 10シリーズの中では、Foldに次ぐ価格の行です",
    "table": {
      "head": [
        "機種",
        "256GB",
        "512GB"
      ],
      "rows": [
        [
          "Pixel 10a",
          "約0.69",
          "行なし"
        ],
        [
          "Pixel 10",
          "約0.81",
          "行なし"
        ],
        [
          "Pixel 10 Pro",
          "約0.92",
          "約0.92"
        ],
        [
          "Pixel 10 Pro XL",
          "1",
          "1"
        ],
        [
          "Pixel 10 Pro Fold",
          "約1.24",
          "約1.2"
        ]
      ]
    },
    "after": [
      "10 Pro XLの同じ容量を1とした比率で、当サイトで計算したものです。1世代前の折りたたみ端末であるPixel 9 Pro Foldの256GBは、10 Pro XLの256GBと同じ金額でした。"
    ],
    "src": [
      "kb"
    ]
  },
  {
    "h": "マグネット対応のワイヤレス充電も、動作の確認に加えます",
    "paras": [
      "Googleの仕様では、10 Pro XLはPixelsnapに対応し、Qi2認証済みの最大25Wのワイヤレス充電を利用できます。10・10 Pro・10 Pro Foldは最大15Wです。付属品の欄に記載があるのは1mのUSB-CケーブルとSIM取り出しツールで、充電器の記載はありません。",
      "背面に磁石で付けるリングやケースは純正の付属品ではないため、パソコン工房の案内に沿って取り外してから送ります。長く装着していた場合は、背面ガラスに跡や傷が残っていないかを見ておきます。"
    ],
    "src": [
      "spec",
      "note"
    ]
  },
  {
    "h": "ドコモ版の修理とアップデートの状況",
    "table": {
      "head": [
        "項目",
        "確認した内容"
      ],
      "rows": [
        [
          "発売日",
          "2025年8月28日（生産終了）"
        ],
        [
          "修理受付",
          "受付可能（終了予定日の記載なし）"
        ],
        [
          "店頭での即時修理",
          "バッテリー交換を伴わない修理のみ受付"
        ],
        [
          "おサイフケータイ",
          "対応（データの一括消去機能あり）"
        ],
        [
          "アップデートの期間",
          "販売開始から7年間（2032年8月が目安）"
        ]
      ]
    },
    "after": [
      "アップデートの目安は、米国のGoogle Storeでの販売開始月である2025年8月から、当サイトで計算しています。"
    ],
    "src": [
      "d",
      "ds",
      "rep",
      "upd",
      "rel"
    ]
  },
  {
    "h": "高い価格の行だからこそ、先に解消しておくこと",
    "numbered": true,
    "cards": [
      {
        "t": "端末の返却が必要な契約か確かめる",
        "d": "購入プログラムで返却を予定している端末は、売却の前に契約した会社へ確認します。分割払いの残りがある端末は、パソコン工房の買取の対象外です。"
      },
      {
        "t": "IMEIで利用制限を調べる",
        "d": "購入した会社の確認ページで判定を見ます。国内版SIMフリーの端末は、すべての会社のページで「－」と表示される必要があります。",
        "href": "/guide/docomo-sumaho/"
      },
      {
        "t": "データの消去は、70%以上充電して始める",
        "d": "Googleの案内では、リセットに最長で1時間ほどかかる場合があります。Wi-Fiにもつないでおきます。",
        "href": "/guide/google-account-android/"
      },
      {
        "t": "本人確認書類を一緒に入れる",
        "d": "パソコン工房の宅配買取では、運転免許証のコピーなどの書類が必要です。",
        "href": "/guide/takuhai-nagare/"
      }
    ],
    "src": [
      "note",
      "rst",
      "guide",
      "sell"
    ]
  }
];

const faqs = [
  {
    "q": "ドコモ版のMoonstoneやJadeはありますか？",
    "a": "パソコン工房の価格表では、ドコモの行はObsidianとPorcelainだけでした（2026年12月17日確認）。"
  },
  {
    "q": "10 Proと10 Pro XLでは、どちらが高く売れますか？",
    "a": "容量が同じであれば、10 Pro XLの上限価格は10 Proの約1.08倍でした。"
  },
  {
    "q": "1TBの端末はどうすればよいですか？",
    "a": "Googleの仕様には1TBがありますが、価格表に行はありませんでした。申し込む前に、買取店へ金額をお問い合わせください。"
  },
  {
    "q": "当サイトにPixel 10 Pro XLの買取価格はありますか？",
    "a": "掲載しておりません。申し込む日の公式の価格表で、GYPW4の行をご確認ください。"
  }
];

const related = [
  { href: "/android/pixel-11-pro/", label: "Pixel 11 Proの買取", desc: "容量で変わるメモリとPro XL・10 Proとの違い" },
  {
    "href": "/android/pixel-10-pro/",
    "label": "Pixel 10 Proの買取",
    "desc": "21件が容量で2段に分かれる価格の行"
  },
  {
    "href": "/android/pixel-9-pro-xl/",
    "label": "Pixel 9 Pro XLの買取",
    "desc": "25件が容量で3段に分かれる価格の行"
  },
  {
    "href": "/android/pixel-10/",
    "label": "Pixel 10の買取",
    "desc": "購入した会社で分かれる価格の行"
  },
  {
    "href": "/android/pixel/",
    "label": "Google Pixelの買取",
    "desc": "世代別の件数と価格の行"
  },
  {
    "href": "/guide/osaifu-keitai/",
    "label": "おサイフケータイの消去",
    "desc": "ICアプリのデータを消す手順"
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
          { name: "Pixel 10 Pro XLの買取", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">PIXEL 10 PRO XL</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          Pixel 10 Pro XLの買取｜18件の価格の行と、9 Pro XLとの取り違えを防ぐ確認
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          {"Pixel 10 Pro XLの買取価格は、パソコン工房の価格表では256GBと512GBの2段で、512GBは約1.13倍です。本体の高さ・幅・厚さは9 Pro XLとまったく同じため、並べても大きさでは区別できません。売る前に型番と色の名称を確認します。本ページは、パソコン工房・Google・NTTドコモの公式ページを2026年12月17日に開いて確認したもので、買取店の金額は掲載しておりません。"}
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
          <h2 className="section-title mb-6">Pixel 10 Pro XLの買取についてよくある質問</h2>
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
