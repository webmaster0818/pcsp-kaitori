import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import SoftbankStopNote from "@/components/SoftbankStopNote";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "OPPO Reno3 Aの買取｜ワイモバイル版だけ低い2段の価格の行、Reno3 5Gとの違い【2026年12月17日確認】";
const DESC =
  "OPPO Reno3 Aの買取について、パソコン工房の価格表8件の販売元別の内訳、Reno3 5Gとの取り違え、後の世代との価格差、2022年9月が最後のアップデートと修理受付を整理しました（2026年12月17日確認）。";
const PATH = "/android/oppo-reno3-a/";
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
    "label": "楽天モバイル「OPPO Reno3 A スペック詳細」",
    "url": "https://network.mobile.rakuten.co.jp/product/smartphone/reno3-a/spec.html"
  },
  "ru": {
    "label": "楽天モバイル「OPPO Reno3 Aのアップデート情報」",
    "url": "https://network.mobile.rakuten.co.jp/information/software/reno3-a/"
  },
  "rr": {
    "label": "楽天モバイル「メーカー修理受付終了機種および終了予定機種一覧」",
    "url": "https://network.mobile.rakuten.co.jp/guide/service/repair-closed/"
  }
};

type Table = { head: string[]; rows: string[][] };
type Card = { t: string; d: string; href?: string };
type Sec = { h: string; paras?: string[]; table?: Table; cards?: Card[]; numbered?: boolean; after?: string[]; src: string[] };

const sections: Sec[] = [
  {
    "h": "Reno3 Aの8件は、ワイモバイル版とそれ以外で2段に分かれます",
    "table": {
      "head": [
        "販売元",
        "価格表の型番・管理番号",
        "件数",
        "金額の段"
      ],
      "rows": [
        [
          "ワイモバイル",
          "A002OP（OPSAB1・OPSAB2）",
          "2件",
          "低い行"
        ],
        [
          "UQモバイル",
          "CPH2013（OPU33SKU・OPU33SWU）",
          "2件",
          "高い行（1.5倍）"
        ],
        [
          "楽天モバイル",
          "CPH2013（OPU33SKU・OPU33SWU）",
          "2件",
          "高い行"
        ],
        [
          "国内版SIMフリー",
          "CPH2013",
          "2件",
          "高い行"
        ]
      ]
    },
    "after": [
      "件数は、どの販売元もブラックとホワイトの1件ずつです。色による差はありません。ワイモバイル版の行には「SIMフリー」の表記がなく、高い行の6件にはありました。"
    ],
    "src": [
      "kb"
    ]
  },
  {
    "h": "「Reno3 5G」は別の機種です",
    "paras": [
      "価格表には、ソフトバンク版の「OPPO Reno3 5G」（A001OP）という行もあります。ワイモバイル版のReno3 Aとは型番が1文字違いですが、金額が異なり、ワイモバイル版のReno3 Aの1.75倍、CPH2013の約1.17倍でした。",
      "ワイモバイルとソフトバンクの型番は、末尾の「001」と「002」で区別します。申し込みの画面では、機種名の最後が「A」か「5G」かを確かめてから選びます。"
    ],
    "src": [
      "kb"
    ]
  },
  {
    "h": "Reno Aシリーズの後の世代との差",
    "paras": [
      "CPH2013などの高い行を1として、SIMフリー版の上限価格を世代順に並べました。比率は当サイトで計算しています。"
    ],
    "table": {
      "head": [
        "機種（国内版SIMフリー）",
        "Reno3 Aを1とした上限価格"
      ],
      "rows": [
        [
          "OPPO Reno3 A",
          "1"
        ],
        [
          "OPPO Reno5 A",
          "1.5"
        ],
        [
          "OPPO Reno7 A",
          "1.5"
        ],
        [
          "OPPO Reno9 A",
          "約2.33"
        ],
        [
          "OPPO Reno11 A",
          "約2.67"
        ],
        [
          "OPPO Reno13 A",
          "約3.33"
        ]
      ]
    },
    "after": [
      "Reno9 A以降で差が大きく開きます。なお、ワイモバイル版だけが低い形は、次の世代のReno5 Aまでで、Reno7 Aではどの販売元も同額でした。"
    ],
    "src": [
      "kb"
    ]
  },
  {
    "h": "最後のアップデートは2022年9月29日です",
    "table": {
      "head": [
        "日付",
        "内容（楽天モバイル版）",
        "ビルド番号"
      ],
      "rows": [
        [
          "2020年6月25日",
          "一覧で最も古い更新",
          "CPH2013_11_A.20"
        ],
        [
          "2021年6月14日",
          "Android 11へのOSアップデート",
          "CPH2013_11_C.19"
        ],
        [
          "2021年6月22日",
          "NFC／おサイフケータイロックの不具合を解消",
          "CPH2013_11_C.20"
        ],
        [
          "2022年9月29日",
          "掲載されている最新の更新",
          "CPH2013_11_C.29"
        ]
      ]
    },
    "after": [
      "発売時点のOSはAndroid 10で、案内に載っているOSアップデートはAndroid 11の1回です。おサイフケータイのロックを操作できない場合は、ビルド番号がC.20より古くないかを確認します。",
      "楽天モバイルの「メーカー修理受付終了機種および終了予定機種一覧」には、Reno A・A5 2020・A73とともにReno3 Aが掲載されています。"
    ],
    "src": [
      "ru",
      "rs",
      "rr"
    ]
  },
  {
    "h": "Reno3 Aの付属品と、本体の確認箇所",
    "table": {
      "head": [
        "項目",
        "楽天モバイル版の仕様"
      ],
      "rows": [
        [
          "付属品",
          "ケース・保護フィルム（貼付済み）・ACアダプタ・USB Type-Cケーブル・3.5mmイヤフォン・安全ガイド・クイックガイド・SIM取り出しツール"
        ],
        [
          "サイズ・重量",
          "約160.9×74.1×8.2mm・約175g"
        ],
        [
          "メモリ",
          "6GB／128GB"
        ],
        [
          "外部メモリ",
          "microSDXC 最大256GB"
        ],
        [
          "SIM",
          "nanoSIM 2枚"
        ],
        [
          "防水・防塵",
          "IPX8・IP6X"
        ],
        [
          "耐衝撃",
          "非対応"
        ]
      ]
    },
    "after": [
      "ACアダプタが付属していた機種のため、充電器の欠品は減額につながる可能性があります。耐衝撃には対応していないので、角の打ち傷と画面のひびもあわせて見ておきます。"
    ],
    "src": [
      "rs",
      "note"
    ]
  },
  {
    "h": "売却までの進め方",
    "numbered": true,
    "cards": [
      {
        "t": "型番で価格の段を決める",
        "d": "A002OPなら低い行、CPH2013なら高い行です。中古で購入した端末は、以前の販売元が分からなくても型番で判断できます。"
      },
      {
        "t": "SIMカード2枚とmicroSDカードを取り出す",
        "d": "SIMカードが入ったまま届いた場合、パソコン工房はカードだけを着払いで返送するとしています。"
      },
      {
        "t": "おサイフケータイの登録を消す",
        "d": "登録時のSIMカードを持つ契約者本人でなければ、ICアプリを削除できないと説明されています。以前の回線の契約を確かめます。",
        "href": "/guide/osaifu-keitai/"
      },
      {
        "t": "宅配なら、ほかの端末と合わせて検討する",
        "d": "上限価格は、1点12,000円以上という送料無料の基準に届きません。店舗への持ち込みと比べて選びます。",
        "href": "/kaitori/pc-koubou/"
      },
      {
        "t": "値段が付かない状態なら回収に出す",
        "d": "電源が入らない端末は、パソコン工房の買取の対象外です。",
        "href": "/guide/sumaho-shobun/"
      }
    ],
    "src": [
      "kb",
      "sell",
      "guide",
      "note"
    ]
  }
];

const faqs = [
  {
    "q": "ワイモバイル版のReno3 Aは、SIMロックを解除すれば高く売れますか？",
    "a": "価格表に解除済みの行はなく、金額への影響は確認できませんでした。持ち込む前に買取店へお問い合わせください。"
  },
  {
    "q": "OPPO Reno3 Aは修理してから売れますか？",
    "a": "楽天モバイルでは、メーカー修理の受付が終了または終了予定の機種の一覧に掲載されています。購入した会社の窓口で受付の有無を確認します。"
  },
  {
    "q": "UQモバイル版と楽天モバイル版で差はありますか？",
    "a": "パソコン工房の価格表では、国内版SIMフリーも含めて同じ金額でした（2026年12月17日確認）。"
  },
  {
    "q": "当サイトにOPPO Reno3 Aの買取価格はありますか？",
    "a": "掲載しておりません。公式の価格表で、販売元の表記まで一致する行をご確認ください。"
  }
];

const related = [
  {
    "href": "/android/oppo-reno5-a/",
    "label": "OPPO Reno5 Aの買取",
    "desc": "3つの型番で分かれる価格の行"
  },
  {
    "href": "/android/oppo/",
    "label": "OPPOの買取",
    "desc": "シリーズ別の内訳とワイモバイル版の違い"
  },
  {
    "href": "/android/oppo-reno7-a/",
    "label": "OPPO Reno7 Aの買取",
    "desc": "型番の確認と買取店ごとの掲載状況"
  },
  {
    "href": "/android/oppo-a3-5g/",
    "label": "OPPO A3 5Gの買取",
    "desc": "2つの型番6件が同額の価格の行"
  },
  {
    "href": "/guide/sumaho-jumyou/",
    "label": "スマホの寿命",
    "desc": "修理受付とアップデートの期間の調べ方"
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
          { name: "OPPO Reno3 Aの買取", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">OPPO RENO3 A</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          OPPO Reno3 Aの買取｜A002OPとCPH2013で分かれる価格の行と、古い端末を売る条件
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          {"OPPO Reno3 Aは、どこで購入した端末かによって買取価格が変わります。パソコン工房の価格表では、UQモバイル版・楽天モバイル版・国内版SIMフリーの上限価格が、ワイモバイル版の1.5倍でした。楽天モバイルでは修理受付の終了に関する一覧に掲載されており、故障する前の売却が条件になります。本ページは、パソコン工房と楽天モバイルの公式ページを2026年12月17日に開いて確認したもので、買取店の金額は掲載しておりません。"}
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
          <h2 className="section-title mb-6">OPPO Reno3 Aの買取についてよくある質問</h2>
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
