import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import SoftbankStopNote from "@/components/SoftbankStopNote";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "Xperia 10 Vの買取｜SO-52D・SOG11・A302SO・XQ-DC44の20件が同額、10 IV・10 VIとの差【2026年12月16日確認】";
const DESC =
  "Xperia 10 Vの買取について、パソコン工房の価格表20件の型番・色の内訳、10 IV・10 VI・10 VIIとの価格の段差、ドコモ版の修理受付の期限とAndroid 15対応を整理しました（2026年12月16日確認）。";
const PATH = "/android/xperia-10-v/";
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
  "d": {
    "label": "NTTドコモ「Xperia 10 V SO-52D サポート情報」",
    "url": "https://www.docomo.ne.jp/support/product/so52d/"
  },
  "ds": {
    "label": "NTTドコモ「Xperia 10 V SO-52D サービス・機能とスペック」",
    "url": "https://www.docomo.ne.jp/support/product/so52d/spec.html"
  },
  "du": {
    "label": "NTTドコモ「Xperia 10 V SO-52Dのソフトウェアアップデート情報」",
    "url": "https://www.docomo.ne.jp/support/product_update/so52d/"
  }
};

type Table = { head: string[]; rows: string[][] };
type Card = { t: string; d: string; href?: string };
type Sec = { h: string; paras?: string[]; table?: Table; cards?: Card[]; numbered?: boolean; after?: string[]; src: string[] };

const sections: Sec[] = [
  {
    "h": "Xperia 10 Vの20件は、型番・色にかかわらず同じ金額です",
    "table": {
      "head": [
        "型番",
        "販売元",
        "件数",
        "色"
      ],
      "rows": [
        [
          "SO-52D",
          "docomo",
          "5件",
          "ブラック・ホワイト・ラベンダー・セージグリーン・ミストグレー（Fun Edition）"
        ],
        [
          "SOG11",
          "au",
          "3件",
          "ブラック・ホワイト・ラベンダー"
        ],
        [
          "A302SO",
          "SoftBank",
          "4件",
          "ブラック・ホワイト・ラベンダー・セージグリーン"
        ],
        [
          "XQ-DC44",
          "楽天モバイル",
          "4件",
          "ブラック・ホワイト・ラベンダー・セージグリーン"
        ],
        [
          "XQ-DC44",
          "国内版SIMフリー",
          "4件",
          "ブラック・ホワイト・ラベンダー・セージグリーン"
        ]
      ]
    },
    "after": [
      "容量はすべて6GB／128GBです。ドコモ版だけに、ミストグレーの「Fun Edition」の行がありました。この行も、ほかの色と同額です。"
    ],
    "src": [
      "kb"
    ]
  },
  {
    "h": "10シリーズの世代による価格の段差",
    "paras": [
      "10 Vの上限価格を基準にして、同じ価格表の前後の世代と比べました。10 VIは、ソフトバンク版だけが10 Vと同じ金額です。"
    ],
    "table": {
      "head": [
        "機種",
        "10 Vとの比較",
        "販売元による差"
      ],
      "rows": [
        [
          "Xperia 10 III",
          "低い（10 Vの3割）",
          "なし"
        ],
        [
          "Xperia 10 IV",
          "低い（10 Vの7割）",
          "なし"
        ],
        [
          "Xperia 10 V",
          "基準",
          "なし"
        ],
        [
          "Xperia 10 VI",
          "高い（約1.55倍）。ソフトバンク版A402SOは同額",
          "あり"
        ],
        [
          "Xperia 10 VII",
          "高い（2.5倍）",
          "なし"
        ]
      ]
    },
    "after": [
      "割合は、2026年12月16日の上限価格から当サイトで計算したものです。名称が1文字違うだけで段差が生じるため、申し込みの画面では型番まで照合します。"
    ],
    "src": [
      "kb"
    ]
  },
  {
    "h": "ドコモ版SO-52Dの修理受付とアップデート",
    "table": {
      "head": [
        "項目",
        "内容"
      ],
      "rows": [
        [
          "発売日",
          "2023年7月6日（生産終了）"
        ],
        [
          "修理受付",
          "受付可能（2028年3月末で終了予定）"
        ],
        [
          "最新のアップデート",
          "2026年7月6日に開始（セキュリティパッチレベルは2026年6月）"
        ],
        [
          "OSバージョンアップ",
          "2024年1月23日と2025年2月12日に実施。2025年2月の更新でAndroid 15に対応"
        ],
        [
          "アップデートの提供期間",
          "修理受付終了まで"
        ]
      ]
    },
    "after": [
      "修理を受け付けている間は、バッテリー交換も故障取扱拠点で依頼できます。交換の費用をかけて売る場合は、費用と査定額の差を先に確かめます。"
    ],
    "src": [
      "d",
      "du"
    ]
  },
  {
    "h": "Xperia 10 Vを見分けるための仕様",
    "table": {
      "head": [
        "項目",
        "SO-52D"
      ],
      "rows": [
        [
          "サイズ",
          "約155×68×8.3mm"
        ],
        [
          "重量",
          "約159g"
        ],
        [
          "画面",
          "約6.1インチ・有機EL・Full HD+"
        ],
        [
          "電池",
          "5,000mAh・着脱不可"
        ],
        [
          "外部メモリ",
          "microSDXC 最大1TB"
        ],
        [
          "SIM",
          "nanoSIM 1枚とeSIM 1回線"
        ],
        [
          "FeliCa",
          "対応"
        ],
        [
          "ワイヤレス充電",
          "非対応"
        ]
      ]
    },
    "src": [
      "ds"
    ]
  },
  {
    "h": "10 Vを送る前に確認する4項目",
    "numbered": true,
    "cards": [
      {
        "t": "microSDカードを取り出す",
        "d": "最大1TBのカードに対応しているため、写真や動画がカードに残っている場合があります。パソコン工房は、純正の付属品以外を取り外して送るよう案内しています。"
      },
      {
        "t": "eSIMの回線を移す",
        "d": "物理SIMを抜いても、eSIMの契約は端末に残ります。新しい端末への移行を確認してから消去します。"
      },
      {
        "t": "おサイフケータイを初期化する",
        "d": "au版の場合は、auショップでのメモリクリアで発行される書類のコピーを同封するよう案内されています。",
        "href": "/guide/osaifu-keitai/"
      },
      {
        "t": "送料の条件を確かめる",
        "d": "参考買取上限価格が12,000円以上で、指定の方法で送る場合は、パソコン工房が送料を負担します。10 Vの20件は、この条件に該当していました。",
        "href": "/kaitori/pc-koubou/"
      }
    ],
    "src": [
      "ds",
      "note",
      "guide",
      "kb"
    ]
  }
];

const faqs = [
  {
    "q": "ソフトバンク版のXperia 10 Vは安くなりますか？",
    "a": "パソコン工房の価格表では、A302SOもほかの型番と同じ金額でした。ソフトバンク版だけが低い行になるのは、次の世代の10 VIです（2026年12月16日確認）。なお、ソフトバンク版は買取の受付が一時停止中のため、再開まで申し込めません。"
  },
  {
    "q": "Xperia 10 Vは修理に出してから売るべきですか？",
    "a": "パソコン工房は、故障などで正常に動作しない端末を買取の対象外としています。ドコモ版は修理を受け付けていますが、費用を含めて比べる必要があります。"
  },
  {
    "q": "Fun Editionは高く売れますか？",
    "a": "価格表では、ドコモ版の通常の色と同額でした。"
  },
  {
    "q": "当サイトにXperia 10 Vの買取価格はありますか？",
    "a": "本ページには掲載しておりません。価格は変わるため、各社の公式ページをご確認ください。"
  }
];

const related = [
  {
    "href": "/android/xperia/",
    "label": "Xperiaの買取",
    "desc": "シリーズ別の件数と型番の見方"
  },
  {
    "href": "/android/xperia-10-vi/",
    "label": "Xperia 10 VIの買取",
    "desc": "同じXQ-ES44でも分かれる価格の行"
  },
  {
    "href": "/android/xperia-10-iv/",
    "label": "Xperia 10 IVの買取",
    "desc": "4つの型番の価格の行と修理受付"
  },
  {
    "href": "/android/xperia-ace-iii/",
    "label": "Xperia Ace IIIの買取",
    "desc": "価格の行とAndroid 14までのアップデート"
  },
  {
    "href": "/guide/osaifu-keitai/",
    "label": "おサイフケータイの初期化",
    "desc": "電子マネーの移行とメモリの消去"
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
          { name: "Xperia 10 Vの買取", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">XPERIA 10 V</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          Xperia 10 Vの買取｜型番で差がない価格の行と、前後の世代との段差
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          {"Xperia 10 Vは、どの会社で購入した端末でも買取価格の行が変わらない機種です。パソコン工房の価格表では、4つの型番の20件がすべて同じ金額でした。ドコモ版SO-52Dの修理受付は2028年3月末まで続く予定です。本ページは、パソコン工房とNTTドコモの公式ページを2026年12月16日に開いて確認したもので、買取店の金額は掲載しておりません。"}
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
          <h2 className="section-title mb-6">Xperia 10 Vの買取についてよくある質問</h2>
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
