import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "Galaxy S20の買取｜SC-51A・SCG01の6件が同額、S20+との違いと修理が終わった端末の条件【2026年12月17日確認】";
const DESC =
  "Galaxy S20 5Gの買取について、パソコン工房の価格表6件の型番と色、S20+・S21・S22との価格差、ドコモ版の修理受付とアップデート配信の終了、売る前の確認を整理しました（2026年12月17日確認）。";
const PATH = "/android/galaxy-s20/";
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
  "d": {
    "label": "NTTドコモ「Galaxy S20 5G SC-51A サポート情報」",
    "url": "https://www.docomo.ne.jp/support/product/sc51a/"
  },
  "ds": {
    "label": "NTTドコモ「Galaxy S20 5G SC-51A サービス・機能とスペック」",
    "url": "https://www.docomo.ne.jp/support/product/sc51a/spec.html"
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
    "h": "Galaxy S20の6件は、3色とも同じ金額です",
    "table": {
      "head": [
        "色",
        "docomo（SC-51A）",
        "au（SCG01）"
      ],
      "rows": [
        [
          "コスミックグレー",
          "あり",
          "あり（SCG01SHA）"
        ],
        [
          "クラウドブルー",
          "あり",
          "あり（SCG01SLA）"
        ],
        [
          "クラウドホワイト",
          "あり",
          "あり（SCG01SWA）"
        ]
      ]
    },
    "after": [
      "6件とも「docomo対応端末」「au対応端末」の表記で、「SIMフリー」の記載はありません。ソフトバンク版・楽天版・国内版SIMフリーの行もありませんでした。"
    ],
    "src": [
      "kb"
    ]
  },
  {
    "h": "S20+・S20 Ultraと取り違えないための型番",
    "table": {
      "head": [
        "機種",
        "docomo",
        "au",
        "S20を1とした上限価格"
      ],
      "rows": [
        [
          "Galaxy S20 5G",
          "SC-51A",
          "SCG01",
          "1"
        ],
        [
          "Galaxy S20+ 5G",
          "SC-52A",
          "SCG02",
          "約1.11"
        ],
        [
          "Galaxy S20+ BTS Edition",
          "行なし",
          "SCG02（SCG02SVA）",
          "約1.11"
        ]
      ]
    },
    "after": [
      "S20 Ultraの行は、価格表にありませんでした。S20+のBTS Editionは、通常のS20+と同じ金額です。限定のデザインによる上乗せは、この価格表では確認できませんでした。"
    ],
    "src": [
      "kb"
    ]
  },
  {
    "h": "S21に上がると、価格の差は約2倍に近づきます",
    "paras": [
      "同じ価格表から、S20と前後する機種を比べました。比率は当サイトで計算しています。"
    ],
    "table": {
      "head": [
        "機種",
        "S20を1とした上限価格",
        "型番"
      ],
      "rows": [
        [
          "Galaxy A51 5G",
          "約0.67",
          "SC-54A・SCG07"
        ],
        [
          "Galaxy S20 5G",
          "1",
          "SC-51A・SCG01"
        ],
        [
          "Galaxy S21 5G",
          "約1.89",
          "SC-51B・SCG09"
        ],
        [
          "Galaxy Note20 Ultra 5G",
          "約2.67",
          "SC-53A・SCG06"
        ],
        [
          "Galaxy S22",
          "約3.22",
          "SC-51C・SCG13"
        ]
      ]
    },
    "after": [
      "Note20 Ultraは、S20と同じ「20」の付く機種ですが、2倍を超える金額でした。機種名の数字だけで行を選ばないように注意します。"
    ],
    "src": [
      "kb"
    ]
  },
  {
    "h": "ドコモ版は、修理もソフトウェアの配信も終了しています",
    "paras": [
      "NTTドコモは、SC-51Aについて、故障修理受付（オンライン修理を含む）とソフトウェアアップデートの配信等を終了したと案内しています。サポート情報には店頭即時修理の説明が残っていますが、Androidリペアコーナーの対象機種の一覧で、Galaxy SシリーズはS22からの掲載です。S20はありませんでした。",
      "修理してから売る方法は選びにくいため、画面や電池に不具合が出る前に査定を受けるほうが、選択肢を残せます。"
    ],
    "src": [
      "d",
      "rep"
    ]
  },
  {
    "h": "SC-51Aの仕様と、査定の前に見る箇所",
    "table": {
      "head": [
        "項目",
        "仕様",
        "確認すること"
      ],
      "rows": [
        [
          "発売日",
          "2020年3月25日",
          "電池の持ちが落ちていないか"
        ],
        [
          "画面",
          "約6.2インチ・有機EL",
          "焼き付きや線が出ていないか"
        ],
        [
          "サイズ・重量",
          "約152×69×7.9mm（最厚部 約9.2mm）・約163g",
          "カメラ周辺の欠けがないか"
        ],
        [
          "メモリ",
          "RAM 12GB／ROM 128GB",
          "容量は1種類"
        ],
        [
          "電池",
          "4,000mAh・着脱不可",
          "充電できるか"
        ],
        [
          "外部メモリ",
          "microSDXC 最大1TB",
          "カードが残っていないか"
        ],
        [
          "ワイヤレス充電",
          "Qi対応",
          "充電台でも反応するか"
        ],
        [
          "イヤホンマイクジャック",
          "なし",
          "―"
        ],
        [
          "OS",
          "Android 12",
          "―"
        ]
      ]
    },
    "src": [
      "ds"
    ]
  },
  {
    "h": "Galaxy S20の状態別の売り方",
    "cards": [
      {
        "t": "問題なく動く",
        "d": "店舗に持ち込むか、ほかの端末と合わせて売ります。上限価格は、宅配の送料が無料になる1点12,000円以上の基準には届きません。",
        "href": "/kaitori/pc-koubou/"
      },
      {
        "t": "SIMロックがかかっている",
        "d": "SC-51AはSIMロック解除に対応しています。解除の手続きは、契約した会社の窓口で確認します。",
        "href": "/guide/docomo-sumaho/"
      },
      {
        "t": "電源が入らない・画面が割れている",
        "d": "正常に動作しない端末は、パソコン工房の買取の対象外です。",
        "href": "/situation/kowareta/"
      },
      {
        "t": "しばらく使っていない",
        "d": "充電してから、Googleアカウントと画面ロックを解除できるかを試します。初期化できない端末は売却できません。",
        "href": "/guide/google-account-android/"
      }
    ],
    "src": [
      "guide",
      "ds",
      "note",
      "sell"
    ]
  }
];

const faqs = [
  {
    "q": "au版のSCG01は、ドコモ版より安くなりますか？",
    "a": "パソコン工房の価格表では同じ金額でした（2026年12月17日確認）。"
  },
  {
    "q": "おサイフケータイはどう処理しますか？",
    "a": "ICアプリを削除してから送ります。au版は、auショップのメモリクリアで発行される実施書のコピーを同梱するよう案内されています。"
  },
  {
    "q": "箱や説明書がなくても査定を受けられますか？",
    "a": "外箱・内箱の欠品による減額は行っていないとされています。付属の充電器が欠けている場合は、減額になることがあります。"
  },
  {
    "q": "当サイトにGalaxy S20の買取価格はありますか？",
    "a": "掲載しておりません。公式の価格表で、SC-51AまたはSCG01の行をご確認ください。"
  }
];

const related = [
  { href: "/android/galaxy-note20-ultra/", label: "Galaxy Note20 Ultraの買取", desc: "ドコモ版SC-53Aの仕様と修理受付の終了" },
  {
    "href": "/android/galaxy/",
    "label": "Galaxyの買取価格の調べ方",
    "desc": "シリーズごとの価格の行と型番の見方"
  },
  {
    "href": "/android/galaxy-s10/",
    "label": "Galaxy S10の買取",
    "desc": "SC-03L・SCV41・SM-G973CとS10+の見分け方"
  },
  {
    "href": "/android/galaxy-s22/",
    "label": "Galaxy S22の買取",
    "desc": "SC-51C・SCG13とS22 Ultraの見分け方"
  },
  {
    "href": "/android/galaxy-a51/",
    "label": "Galaxy A51 5Gの買取",
    "desc": "SC-54A・SCG07の価格の行と修理受付の終了"
  },
  {
    "href": "/guide/au-sumaho/",
    "label": "auのスマホの買取",
    "desc": "SIMロック解除とネットワーク利用制限"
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
          { name: "Galaxy S20の買取", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">GALAXY S20 5G</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          Galaxy S20の買取｜ドコモ版・au版の価格の行と、S20+・S21との違い
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          {"Galaxy S20 5Gは、ドコモ版SC-51Aとau版SCG01の6件が、パソコン工房の価格表で同じ金額です。次の世代のS21は約1.9倍で、1世代の差が大きい機種です。ドコモ版は修理受付とソフトウェアの配信が終了しているため、正常に動作することが売却の前提になります。本ページは、パソコン工房とNTTドコモの公式ページを2026年12月17日に開いて確認したもので、買取店の金額は掲載しておりません。"}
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
          <h2 className="section-title mb-6">Galaxy S20の買取についてよくある質問</h2>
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
