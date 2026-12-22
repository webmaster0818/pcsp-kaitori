import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "Galaxy A51 5Gの買取｜SC-54A・SCG07は同じ価格の行、修理受付の終了と送料の条件【2026年12月16日確認】";
const DESC =
  "Galaxy A51 5Gの買取について、パソコン工房の価格表4件の内訳、A32からA54までの並び順、ドコモ版SC-54Aの修理受付の終了、宅配の送料の条件を整理しました（2026年12月16日確認）。";
const PATH = "/android/galaxy-a51/";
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
  "sell": {
    "label": "パソコン工房「Android端末を売る前に、これだけはやっておこう」",
    "url": "https://www.pc-koubou.jp/kaitori/re/android_sell.html"
  },
  "d": {
    "label": "NTTドコモ「Galaxy A51 5G SC-54A サポート情報」",
    "url": "https://www.docomo.ne.jp/support/product/sc54a/"
  },
  "ds": {
    "label": "NTTドコモ「Galaxy A51 5G SC-54A サービス・機能とスペック」",
    "url": "https://www.docomo.ne.jp/support/product/sc54a/spec.html"
  }
};

type Table = { head: string[]; rows: string[][] };
type Card = { t: string; d: string; href?: string };
type Sec = { h: string; paras?: string[]; table?: Table; cards?: Card[]; numbered?: boolean; after?: string[]; src: string[] };

const sections: Sec[] = [
  {
    "h": "Galaxy A51 5Gの4件は、ドコモ版とau版で同額です",
    "table": {
      "head": [
        "型番",
        "販売元",
        "色",
        "価格の行"
      ],
      "rows": [
        [
          "SC-54A",
          "docomo",
          "プリズム ブリックス ブラック・ホワイト",
          "4件とも同じ"
        ],
        [
          "SCG07",
          "au",
          "プリズム ブリックス ブラック・ホワイト",
          "4件とも同じ"
        ]
      ]
    },
    "after": [
      "価格表の表記は「docomo対応端末」「au」で、「SIMフリー」の表記があるA53 5G以降とは異なります。UQ mobile版やソフトバンク版の行はありませんでした。"
    ],
    "src": [
      "kb"
    ]
  },
  {
    "h": "Galaxy Aシリーズの中での価格の順番",
    "paras": [
      "同じ価格表でA32 5GからA54 5Gまでの5機種を抜き出し、上限価格の低い順に並べました。A51 5Gの次のA52 5Gで、金額は約1.8倍になります（当サイトで計算）。"
    ],
    "table": {
      "head": [
        "順番（低い順）",
        "機種",
        "型番"
      ],
      "rows": [
        [
          "1",
          "Galaxy A32 5G",
          "SCG08"
        ],
        [
          "2",
          "Galaxy A51 5G",
          "SC-54A・SCG07"
        ],
        [
          "3",
          "Galaxy A52 5G",
          "SC-53B"
        ],
        [
          "4",
          "Galaxy A53 5G",
          "SC-53C・SCG15"
        ],
        [
          "5",
          "Galaxy A54 5G",
          "SC-53D・SCG21"
        ]
      ]
    },
    "after": [
      "番号が近い機種でも行は別です。A20番台のGalaxy A22 5G（SC-56B）とA23 5G（SC-56C・SCG18）は、A51 5Gと同額でした。"
    ],
    "src": [
      "kb"
    ]
  },
  {
    "h": "ドコモ版SC-54Aは、修理もアップデートも終了しています",
    "paras": [
      "NTTドコモは、SC-54Aの故障修理受付（オンライン修理を含む）と、ソフトウェアアップデートの配信等を終了したと案内しています。発売は2020年11月6日です。",
      "パソコン工房は、破損や故障、水濡れなどで正常に動作しない端末を買取の対象外としています。ドコモの窓口で直してから売る方法は選べないため、画面割れや電源の不具合が起きる前に手続きを進めます。"
    ],
    "src": [
      "d",
      "note"
    ]
  },
  {
    "h": "SC-54Aの仕様と確認する箇所",
    "table": {
      "head": [
        "項目",
        "SC-54A"
      ],
      "rows": [
        [
          "サイズ・重量",
          "約159×74×8.8mm・約189g"
        ],
        [
          "画面",
          "約6.5インチ・Super AMOLED・Full HD+"
        ],
        [
          "メモリ",
          "RAM 6GB／ROM 128GB"
        ],
        [
          "電池",
          "4,500mAh"
        ],
        [
          "外部メモリ",
          "microSDXC 最大1TB"
        ],
        [
          "OSの記載",
          "Android 12（10・11からはバージョンアップが必要）"
        ],
        [
          "SIMロック解除",
          "対応"
        ],
        [
          "FeliCa",
          "対応"
        ]
      ]
    },
    "after": [
      "容量は128GBの1種類のため、行を選ぶ際に容量で迷うことはありません。型番でドコモ版かau版かを確かめます。"
    ],
    "src": [
      "ds"
    ]
  },
  {
    "h": "Galaxy A51 5Gを売る方法の選び方",
    "cards": [
      {
        "t": "動作する場合は、店舗への持ち込みか、まとめての宅配を検討する",
        "d": "パソコン工房が送料を負担する条件は、1点あたりの参考買取上限価格が12,000円以上です。A51 5Gはこの金額に届かないため、1台だけの宅配では送料の負担を考える必要があります。",
        "href": "/kaitori/pc-koubou/"
      },
      {
        "t": "画面割れや故障がある場合は、受け付ける窓口を探す",
        "d": "故障品を扱う買取サービスを選びます。受付の条件は会社によって異なります。",
        "href": "/situation/kowareta/"
      },
      {
        "t": "値段がつかない場合は、回収を利用する",
        "d": "データを消したうえで、携帯電話ショップなどの回収を利用する方法があります。",
        "href": "/guide/sumaho-shobun/"
      }
    ],
    "src": [
      "guide",
      "note",
      "kb"
    ]
  },
  {
    "h": "送る前の準備",
    "numbered": true,
    "cards": [
      {
        "t": "ネットワーク利用制限を確かめる",
        "d": "SC-54Aはドコモ、SCG07はauの確認ページでIMEIを入力します。判定が▲や×の場合、パソコン工房では買取の対象外です。"
      },
      {
        "t": "おサイフケータイのデータを消去する",
        "d": "ICアプリの削除は、登録時のSIMカードを持つ契約者本人が行います。回線を解約する前に済ませます。",
        "href": "/guide/osaifu-keitai/"
      },
      {
        "t": "microSDカードとSIMカードを抜く",
        "d": "SIMカードが残っていると、返却の手数料が差し引かれます。"
      },
      {
        "t": "初期化する",
        "d": "アカウントと画面ロックを解除してから、端末のデータを消去します。",
        "href": "/guide/google-account-android/"
      }
    ],
    "src": [
      "note",
      "sell"
    ]
  }
];

const faqs = [
  {
    "q": "Galaxy A51 5Gはまだ売れますか？",
    "a": "パソコン工房の価格表に、SC-54AとSCG07の行があります（2026年12月16日確認）。正常に動作することが条件です。"
  },
  {
    "q": "SIMロックを解除すると高くなりますか？",
    "a": "価格表には、解除済みの行は設けられていませんでした。SC-54AはSIMロック解除に対応していますが、査定への影響は買取店へご確認ください。"
  },
  {
    "q": "修理受付が終わった端末も買い取ってもらえますか？",
    "a": "パソコン工房の注意事項に、修理受付の終了を理由に対象外とする記載はありませんでした。ただし、故障した端末は対象外です。"
  },
  {
    "q": "当サイトにGalaxy A51 5Gの買取価格はありますか？",
    "a": "掲載しておりません。公式の価格表で型番が一致する行をご確認ください。"
  }
];

const related = [
  { href: "/android/galaxy-a21/", label: "Galaxy A21の買取", desc: "ドコモ版SC-42Aの仕様とA20との違い" },
  {
    "href": "/android/galaxy/",
    "label": "Galaxyの買取",
    "desc": "価格の調べ方と型番の見方"
  },
  {
    "href": "/android/galaxy-a52/",
    "label": "Galaxy A52 5Gの買取",
    "desc": "ドコモ版SC-53Bの価格の行とAndroid 14への対応"
  },
  {
    "href": "/android/galaxy-a53/",
    "label": "Galaxy A53 5Gの買取",
    "desc": "3つの型番の価格の行とAndroid 16対応"
  },
  {
    "href": "/android/galaxy-a32/",
    "label": "Galaxy A32 5Gの買取",
    "desc": "au版SCG08の価格の行とカタログの仕様"
  },
  {
    "href": "/guide/docomo-sumaho/",
    "label": "ドコモのスマホの買取",
    "desc": "SIMロック・ネットワーク利用制限の確認"
  },
  {
    "href": "/guide/au-sumaho/",
    "label": "auのスマホの買取",
    "desc": "ネットワーク利用制限の確認"
  },
  {
    "href": "/kaitori/pc-koubou/",
    "label": "パソコン工房の買取",
    "desc": "手数料・送料と申し込みの条件"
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
          { name: "Galaxy A51 5Gの買取", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">GALAXY A51 5G</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          Galaxy A51 5Gの買取｜ドコモ版・au版の価格の行と、修理できない端末の売り方
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          {"Galaxy A51 5Gは、ドコモ版SC-54Aとau版SCG07のどちらも買取の価格表に掲載があり、パソコン工房では同じ金額でした。ドコモ版は修理受付が終了しているため、正常に動作するうちに見積もりを取ることをおすすめします。本ページは、パソコン工房とNTTドコモの公式ページを2026年12月16日に開いて確認したもので、買取店の金額は掲載しておりません。"}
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
          <h2 className="section-title mb-6">Galaxy A51 5Gの買取についてよくある質問</h2>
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
