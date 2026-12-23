import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "Galaxy S9の買取｜ドコモ版SC-02Kは64GB・3色、同日発売のS9+（SC-03K）との見分け方【2026年12月23日確認】";
const DESC =
  "Galaxy S9の買取について、ドコモ版SC-02Kの色と容量、S9+（SC-03K）とのカメラ・大きさの違い、同梱のイヤホンアンテナとテレビ録画の保存先、修理受付の終了をNTTドコモの公式ページで整理しました（2026年12月23日確認）。";
const PATH = "/android/galaxy-s9/";
const CHECKED = "2026年12月23日";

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
  datePublished: "2026-12-23",
  dateModified: "2026-12-23",
  mainEntityOfPage: `${SITE_URL}${PATH}`,
  author: { "@type": "Organization", name: OPERATOR.name },
  publisher: { "@type": "Organization", name: SITE_NAME },
};

const SRC: Record<string, { label: string; url: string }> = {
  "dsup": {
    "label": "NTTドコモ「Galaxy S9 SC-02K サポート情報」",
    "url": "https://www.docomo.ne.jp/support/product/sc02k/index.html"
  },
  "dspec": {
    "label": "NTTドコモ「Galaxy S9 SC-02K サービス・機能とスペック」",
    "url": "https://www.docomo.ne.jp/support/product/sc02k/spec.html"
  },
  "psup": {
    "label": "NTTドコモ「Galaxy S9+ SC-03K サポート情報」",
    "url": "https://www.docomo.ne.jp/support/product/sc03k/index.html"
  },
  "pspec": {
    "label": "NTTドコモ「Galaxy S9+ SC-03K サービス・機能とスペック」",
    "url": "https://www.docomo.ne.jp/support/product/sc03k/spec.html"
  },
  "s10sup": {
    "label": "NTTドコモ「Galaxy S10 SC-03L サポート情報」",
    "url": "https://www.docomo.ne.jp/support/product/sc03l/index.html"
  },
  "s10spec": {
    "label": "NTTドコモ「Galaxy S10 SC-03L サービス・機能とスペック」",
    "url": "https://www.docomo.ne.jp/support/product/sc03l/spec.html"
  },
  "list": {
    "label": "NTTドコモ「製品別サポート情報（SAMSUNG製品一覧）」",
    "url": "https://www.docomo.ne.jp/support/product/search_result.html?maker=sc&category=android_smartphone"
  }
};

type Table = { head: string[]; rows: string[][] };
type Card = { t: string; d: string; href?: string };
type Sec = { h: string; paras?: string[]; table?: Table; cards?: Card[]; numbered?: boolean; after?: string[]; src: string[] };

const sections: Sec[] = [
  {
    "h": "背面のカメラが1つならS9、2つならS9+です",
    "table": {
      "head": [
        "項目（ドコモ版）",
        "Galaxy S9（SC-02K）",
        "Galaxy S9+（SC-03K）"
      ],
      "rows": [
        [
          "アウトカメラ",
          "約1220万画素（1つ）",
          "約1220万画素（2つ）"
        ],
        [
          "色",
          "Titanium Gray／Midnight Black／Lilac Purple",
          "Midnight Black／Titanium Gray"
        ],
        [
          "ディスプレイ",
          "約5.8インチ",
          "約6.2インチ"
        ],
        [
          "高さ×幅×厚さ",
          "約148×69×8.5mm",
          "約158×74×8.5mm"
        ],
        [
          "質量",
          "約161g",
          "約187g"
        ],
        [
          "RAM",
          "4GB",
          "6GB"
        ],
        [
          "ROM",
          "64GB",
          "64GB"
        ],
        [
          "バッテリー",
          "3000mAh",
          "3500mAh"
        ],
        [
          "発売日",
          "2018年5月18日",
          "2018年5月18日"
        ]
      ]
    },
    "after": [
      "Lilac Purpleは、ドコモの仕様表ではS9だけにある色です。紫の端末であれば、色からもS9と判断できます。"
    ],
    "src": [
      "dspec",
      "pspec"
    ]
  },
  {
    "h": "「SC-02」で始まるGalaxyは、末尾の文字で世代が変わります",
    "table": {
      "head": [
        "型番",
        "機種名"
      ],
      "rows": [
        [
          "SC-02J",
          "Galaxy S8"
        ],
        [
          "SC-02K",
          "Galaxy S9"
        ],
        [
          "SC-02L",
          "Galaxy Feel2"
        ],
        [
          "SC-02M",
          "Galaxy A20"
        ]
      ]
    },
    "after": [
      "末尾の1文字が違うだけで、S8にもA20にもなります。S10の型番はSC-02LではなくSC-03Lです。手書きや口頭で型番を伝えるときは、機種名も添えます。"
    ],
    "src": [
      "list"
    ]
  },
  {
    "h": "Galaxy S10との違いは、容量が2倍になった点です",
    "table": {
      "head": [
        "項目（ドコモ版）",
        "Galaxy S9（SC-02K）",
        "Galaxy S10（SC-03L）"
      ],
      "rows": [
        [
          "ROM",
          "64GB",
          "128GB"
        ],
        [
          "RAM",
          "4GB",
          "8GB"
        ],
        [
          "アウトカメラ",
          "1つ",
          "3つ（広角・超広角・望遠）"
        ],
        [
          "ディスプレイ",
          "約5.8インチ",
          "約6.1インチ"
        ],
        [
          "バッテリー",
          "3000mAh",
          "3300mAh"
        ],
        [
          "microSDXC",
          "最大400GB",
          "最大512GB"
        ],
        [
          "OS",
          "Android 9（Android 10対応）",
          "Android 9（Android 10対応）"
        ],
        [
          "ドコモの修理受付",
          "終了",
          "終了"
        ]
      ]
    },
    "after": [
      "仕様表に記載されたOSの対応は、どちらもAndroid 10までで差がありません。S10の価格の行と状態の条件は「Galaxy S10の買取」のページで説明しています。"
    ],
    "src": [
      "dspec",
      "s10spec",
      "dsup",
      "s10sup"
    ]
  },
  {
    "h": "修理とアップデートの提供は、S9・S9+とも終了しています",
    "paras": [
      "NTTドコモの案内では、SC-02KとSC-03Kの故障修理受付（オンライン修理を含む）と、ソフトウェアアップデートの配信等は終了しています。",
      "仕様表には、防水の性能を保つために2年に1回の部品交換をすすめる注記があります。発売から8年が過ぎた端末では、等級の表示（IPX5／IPX8）どおりの防水を前提にせず、水に濡らさないように扱います。"
    ],
    "src": [
      "dsup",
      "psup",
      "dspec"
    ]
  },
  {
    "h": "Galaxy S9を売る前に片付けるもの",
    "numbered": true,
    "cards": [
      {
        "t": "テレビの録画を見終える",
        "d": "ワンセグとフルセグの録画の保存先は、どちらも「本体のみ」です。初期化すると残せないため、必要な番組がないかを確認します。"
      },
      {
        "t": "イヤホンアンテナSC04を探す",
        "d": "テレビの視聴に使う同梱品です。残っていれば、付属品として本体と一緒に用意します。"
      },
      {
        "t": "指紋・虹彩・顔の登録を消す",
        "d": "SC-02Kは3種類の生体認証に対応しています。登録を消し、画面ロックを外してからアカウントを削除します。",
        "href": "/guide/google-account-android/"
      },
      {
        "t": "Secure folderの中身を移す",
        "d": "指紋や虹彩で開くフォルダーです。通常の写真の一覧には出てこないデータがないかを見ておきます。",
        "href": "/guide/data-shokyo/"
      }
    ],
    "src": [
      "dspec"
    ]
  }
];

const faqs = [
  {
    "q": "Galaxy S9とS9+は、容量で見分けられますか？",
    "a": "見分けられません。ドコモ版のROMは、どちらも64GBです。カメラの数か、型番（SC-02KとSC-03K）で確認します。"
  },
  {
    "q": "Galaxy S9にはどの色がありますか？",
    "a": "ドコモ版はTitanium Gray、Midnight Black、Lilac Purpleの3色です。"
  },
  {
    "q": "Galaxy S9のmicroSDカードは、本体と一緒に送りますか？",
    "a": "カードは抜いて手元に残します。SC-02Kは最大400GBのmicroSDXCカードに対応しており、写真や動画が保存されている場合があります。"
  },
  {
    "q": "Galaxy S9は、ドコモで修理してから売れますか？",
    "a": "SC-02Kの故障修理受付は終了しています（2026年12月23日確認）。故障がある場合は、現状のまま受け付ける買取店を探します。"
  }
];

const related = [
  {
    "href": "/android/galaxy-s10/",
    "label": "Galaxy S10の買取",
    "desc": "型番の価格の行とS10+との仕様の違い"
  },
  {
    "href": "/android/galaxy-s20/",
    "label": "Galaxy S20の買取",
    "desc": "SC-51A・SCG01の価格の行とS20+との違い"
  },
  {
    "href": "/android/galaxy-a20/",
    "label": "Galaxy A20の買取",
    "desc": "ドコモ版SC-02Mの32GBと保存先の確認"
  },
  {
    "href": "/android/galaxy/",
    "label": "Galaxyの買取価格の調べ方",
    "desc": "シリーズ別・販路別の件数とSamsung公式の買取り"
  },
  {
    "href": "/guide/sumaho-shobun/",
    "label": "スマホの処分方法",
    "desc": "無料回収・小型家電回収とデータ消去"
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
  {
    "name": "ホーム",
    "path": "/"
  },
  {
    "name": "Androidスマホの買取",
    "path": "/android/"
  },
  {
    "name": "Galaxy S9の買取",
    "path": "/android/galaxy-s9/"
  }
]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">GALAXY S9</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          Galaxy S9の買取｜S9+との見分け方と、SC-02Kの虹彩認証・録画データの片付け
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          {"ドコモは2018年5月18日に、Galaxy S9（SC-02K）とS9+（SC-03K）を同時に発売しました。容量はどちらも64GBのため、査定の申し込みでは容量ではなく、カメラの数と型番で区別します。背面のカメラが1つであればS9、2つであればS9+です。いずれもドコモの修理受付は終了しています。内容は2026年12月23日にNTTドコモの公式ページで確認しました。買取店の金額は扱っていません。"}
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
          <h2 className="section-title mb-6">Galaxy S9の買取についてよくある質問</h2>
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
          <h2 className="section-title mb-6">出典一覧</h2>
          <ul className="space-y-2 text-xs leading-loose text-steel-600">
            {Object.values(SRC).map((s) => (
              <li key={s.url}>
                <a href={s.url} className="underline" rel="nofollow noopener" target="_blank">{s.label}</a>（{CHECKED}確認）
              </li>
            ))}
          </ul>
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
