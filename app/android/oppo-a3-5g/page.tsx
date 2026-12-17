import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import SoftbankStopNote from "@/components/SoftbankStopNote";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "OPPO A3 5Gの買取｜A402OPとCPH2639の6件が同額、充電器が付属しない楽天版の注意点【2026年12月17日確認】";
const DESC =
  "OPPO A3 5Gの買取について、パソコン工房の価格表6件の型番と色、A5 5G・A79 5Gとの価格差、送料無料の条件、楽天モバイル版の付属品とAndroidの更新予定を整理しました（2026年12月17日確認）。";
const PATH = "/android/oppo-a3-5g/";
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
  "rs": {
    "label": "楽天モバイル「OPPO A3 5G スペック詳細」",
    "url": "https://network.mobile.rakuten.co.jp/product/smartphone/a3-5g/spec/"
  },
  "rp": {
    "label": "楽天モバイル「OPPO A3 5G」",
    "url": "https://network.mobile.rakuten.co.jp/product/smartphone/a3-5g/"
  },
  "n16": {
    "label": "楽天モバイル「Android 16へのバージョンアップご提供製品について」",
    "url": "https://network.mobile.rakuten.co.jp/information/news/product/3463/"
  },
  "n17": {
    "label": "楽天モバイル「Android 17へのバージョンアップ提供製品について」",
    "url": "https://network.mobile.rakuten.co.jp/information/news/product/3807/"
  }
};

type Table = { head: string[]; rows: string[][] };
type Card = { t: string; d: string; href?: string };
type Sec = { h: string; paras?: string[]; table?: Table; cards?: Card[]; numbered?: boolean; after?: string[]; src: string[] };

const sections: Sec[] = [
  {
    "h": "価格表の6件は、型番・色・販売元による差がありません",
    "table": {
      "head": [
        "型番",
        "販売元",
        "パープル",
        "ブラック",
        "金額の水準"
      ],
      "rows": [
        [
          "A402OP",
          "ワイモバイル",
          "あり",
          "あり",
          "同じ"
        ],
        [
          "CPH2639",
          "楽天",
          "あり",
          "あり",
          "同じ"
        ],
        [
          "CPH2639",
          "国内版SIMフリー",
          "あり",
          "あり",
          "同じ"
        ]
      ]
    },
    "after": [
      "構成は4GB／128GBの1種類で、6件とも「SIMフリー」の表記があります。OPPOのReno3 AやReno5 Aのように、ワイモバイル版だけ低くなる機種ではありませんでした。"
    ],
    "src": [
      "kb"
    ]
  },
  {
    "h": "送料無料の基準には、わずかに届きません",
    "paras": [
      "パソコン工房が送料を負担するのは、1点あたりの参考買取上限価格が12,000円以上の商品を、指定の方法で送る場合です。2026年12月17日の価格表では、A3 5Gの6件はこの基準を下回り、後継のA5 5Gは基準に該当していました。"
    ],
    "table": {
      "head": [
        "機種",
        "A3 5Gを1とした上限価格",
        "送料無料の基準"
      ],
      "rows": [
        [
          "OPPO A73・A77・A54 5G",
          "約0.36",
          "下回る"
        ],
        [
          "OPPO A79 5G",
          "1",
          "下回る"
        ],
        [
          "OPPO A3 5G",
          "1",
          "下回る"
        ],
        [
          "OPPO A5 5G",
          "約1.09",
          "該当"
        ],
        [
          "OPPO Reno11 A",
          "約1.45",
          "該当"
        ],
        [
          "OPPO Reno13 A",
          "約1.82",
          "該当"
        ]
      ]
    },
    "after": [
      "比率は当サイトで計算しています。価格表は更新されるため、基準に該当するかどうかは、発送する日の表で判断します。差が小さい機種では、店舗に持ち込むと送料を気にせず査定を受けられます。"
    ],
    "src": [
      "kb",
      "guide"
    ]
  },
  {
    "h": "楽天モバイル版の箱には、充電器が入っていません",
    "paras": [
      "楽天モバイルの仕様表に記載された付属品は、次の4点です。ACアダプターとケーブルの記載はありませんでした。"
    ],
    "table": {
      "head": [
        "付属品",
        "数",
        "備考"
      ],
      "rows": [
        [
          "クイックガイド",
          "1",
          "―"
        ],
        [
          "安全ガイド",
          "1",
          "―"
        ],
        [
          "保護フィルム",
          "1",
          "試供品・貼付済み"
        ],
        [
          "SIM取り出し用ピン",
          "1",
          "試供品"
        ]
      ]
    },
    "after": [
      "一方、パソコン工房は、付属充電器が欠品の場合に査定金額が大幅に減額になることがあると案内しています。もともと同梱されていない機種の扱いは記載がないため、申し込む前にお問い合わせください。別に購入した充電器を同梱する必要があるかも、あわせて確認できます。外箱・内箱の欠品については、減額しないとしています。"
    ],
    "src": [
      "rs",
      "note",
      "sell"
    ]
  },
  {
    "h": "Android 17の予定機種からは外れています",
    "paras": [
      "楽天モバイルは、2025年8月22日のお知らせで、OPPO A3 5GをAndroid 16へのバージョンアップ予定製品に挙げました。Android 17については、2026年8月21日に一覧を修正し、A3 5Gを削除してA5 5Gを追加しています。発売時点のOSはAndroid 14です。",
      "楽天モバイルでは販売も終了しました。新しいOSへの対応が続く機種と比べて、使い続ける利点は小さくなっていきます。買い替えの予定がある場合は、価格表に行が残っているうちに査定を受ける選択肢があります。"
    ],
    "src": [
      "n16",
      "n17",
      "rs",
      "rp"
    ]
  },
  {
    "h": "A3 5Gを送る前に確かめる4つの項目",
    "numbered": true,
    "cards": [
      {
        "t": "microSDカードを抜き忘れない",
        "d": "最大1TBのmicroSDXCカードに対応しています。nanoSIMを2枚使う構成ではカードを入れられないため、トレイの中身で使い方を確認できます。"
      },
      {
        "t": "水に濡れた覚えがないかを確認する",
        "d": "楽天モバイルの仕様表では、防水はIPX4、防塵はIP5Xです。水濡れで正常に動作しない端末は、パソコン工房の買取の対象外です。"
      },
      {
        "t": "おサイフケータイのデータを消す",
        "d": "A3 5Gはおサイフケータイに対応しています。ICアプリが残ったままの端末は、買取を断られるか、大幅な減額になります。",
        "href": "/guide/osaifu-keitai/"
      },
      {
        "t": "eSIMの回線を移してから初期化する",
        "d": "nanoSIMとeSIMを使えます。新しい端末で通信できることを確かめ、アカウントを外してから消去します。",
        "href": "/guide/google-account-android/"
      }
    ],
    "src": [
      "rs",
      "note"
    ]
  }
];

const faqs = [
  {
    "q": "ワイモバイル版のA402OPは安くなりますか？",
    "a": "パソコン工房の価格表では、CPH2639の4件と同じ金額でした（2026年12月17日確認）。ただし、ワイモバイル版は買取の受付が一時停止中のため、再開まで申し込めません。ほかの買取店では差がある場合もあるため、型番を伝えて確認します。"
  },
  {
    "q": "OPPO A3 5GとA5 5Gは、どこで見分けますか？",
    "a": "価格表の型番は、A3 5GがA402OP・CPH2639、A5 5Gのワイモバイル版がA502OP、au版がOPG06です。設定アプリの端末情報で型番を確認します。"
  },
  {
    "q": "外箱がない場合は減額されますか？",
    "a": "パソコン工房は、外箱・内箱の欠品による減額は行っていないと案内しています。"
  },
  {
    "q": "当サイトにOPPO A3 5Gの買取価格はありますか？",
    "a": "掲載しておりません。公式の価格表で、型番と販売元が一致する行をご確認ください。"
  }
];

const related = [
  {
    "href": "/android/oppo/",
    "label": "OPPOの買取",
    "desc": "シリーズ別の内訳とワイモバイル版の違い"
  },
  {
    "href": "/android/oppo-a73/",
    "label": "OPPO A73の買取",
    "desc": "CPH2099の6件が同額の価格の行"
  },
  {
    "href": "/android/oppo-reno3-a/",
    "label": "OPPO Reno3 Aの買取",
    "desc": "ワイモバイル版だけ低い価格の行"
  },
  {
    "href": "/android/oppo-reno9-a/",
    "label": "OPPO Reno9 Aの買取",
    "desc": "型番と買取店ごとの掲載状況"
  },
  {
    "href": "/guide/takuhai-nagare/",
    "label": "宅配買取の流れ",
    "desc": "梱包・発送・返送料の確認"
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
          { name: "OPPO A3 5Gの買取", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">OPPO A3 5G</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          OPPO A3 5Gの買取｜2つの型番の価格の行と、付属品・送料の確認
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          {"OPPO A3 5Gは、ワイモバイル版のA402OPを売っても、楽天版・国内版のCPH2639を売っても、パソコン工房の価格表では同じ金額です。上限価格は送料が無料になる基準をわずかに下回るため、宅配で売る場合は送料の扱いを先に確認します。本ページは、パソコン工房と楽天モバイルの公式ページを2026年12月17日に開いて確認したもので、買取店の金額は掲載しておりません。"}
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
          <h2 className="section-title mb-6">OPPO A3 5Gの買取についてよくある質問</h2>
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
