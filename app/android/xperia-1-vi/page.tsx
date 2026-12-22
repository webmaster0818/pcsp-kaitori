import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import SoftbankStopNote from "@/components/SoftbankStopNote";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "Xperia 1 VIの買取｜SIMフリー版XQ-EC44はメモリと容量で3段、キャリア版は1つの価格の行【2026年12月16日確認】";
const DESC =
  "Xperia 1 VIの買取について、パソコン工房の価格表16件をメモリ・容量別に整理しました。XQ-EC44の3つの構成、1 V・1 VIIとの価格の違い、ドコモ版のAndroid 16対応と修理受付も掲載しています（2026年12月16日確認）。";
const PATH = "/android/xperia-1-vi/";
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
    "label": "NTTドコモ「Xperia 1 VI SO-51E サポート情報」",
    "url": "https://www.docomo.ne.jp/support/product/so51e/"
  },
  "ds": {
    "label": "NTTドコモ「Xperia 1 VI SO-51E サービス・機能とスペック」",
    "url": "https://www.docomo.ne.jp/support/product/so51e/spec.html"
  },
  "du": {
    "label": "NTTドコモ「Xperia 1 VI SO-51Eのソフトウェアアップデート情報」",
    "url": "https://www.docomo.ne.jp/support/product_update/so51e/"
  }
};

type Table = { head: string[]; rows: string[][] };
type Card = { t: string; d: string; href?: string };
type Sec = { h: string; paras?: string[]; table?: Table; cards?: Card[]; numbered?: boolean; after?: string[]; src: string[] };

const sections: Sec[] = [
  {
    "h": "Xperia 1 VIの16件は、3つの構成で金額が決まります",
    "table": {
      "head": [
        "メモリ／容量",
        "型番",
        "件数",
        "価格の行"
      ],
      "rows": [
        [
          "12GB／256GB",
          "SO-51E・SOG13・A401SO・XQ-EC44",
          "10件",
          "基準"
        ],
        [
          "12GB／512GB",
          "XQ-EC44",
          "4件",
          "基準の約1.08倍"
        ],
        [
          "16GB／512GB",
          "XQ-EC44",
          "2件",
          "基準の約1.14倍"
        ]
      ]
    },
    "after": [
      "16GB／512GBの行は、ブラックとカーキグリーンの2色だけです。プラチナシルバーとスカーレットの512GBは、12GBの行に当たります。同じ構成の中では、色と販売元による差はありません。倍率は当サイトで計算しました。"
    ],
    "src": [
      "kb"
    ]
  },
  {
    "h": "色で販売元が分かる組み合わせがあります",
    "paras": [
      "価格表の16件を色で分けると、カーキグリーンとスカーレットは国内版SIMフリーのXQ-EC44だけでした。キャリア版は、ブラックとプラチナシルバーの2色です。"
    ],
    "table": {
      "head": [
        "色",
        "キャリア版",
        "XQ-EC44"
      ],
      "rows": [
        [
          "ブラック",
          "あり",
          "あり（3つの構成すべて）"
        ],
        [
          "プラチナシルバー",
          "あり",
          "あり（12GBの2構成）"
        ],
        [
          "カーキグリーン",
          "なし",
          "あり（3つの構成すべて）"
        ],
        [
          "スカーレット",
          "なし",
          "あり（12GBの2構成）"
        ]
      ]
    },
    "after": [
      "ブラックのXQ-EC44は3つの構成があるため、色だけでは行を決められません。設定画面でメモリと容量を確かめます。"
    ],
    "src": [
      "kb"
    ]
  },
  {
    "h": "Xperia 1 V・1 VIIとの違い",
    "cards": [
      {
        "t": "1 Vより高く、「Gaming」の行はありません",
        "d": "12GB／256GBどうしを比べると、1 VIは1 Vの約1.46倍でした。1 Vには、ソフトバンク版A301SOに「Gaming」と表記された、わずかに高い行がありますが、1 VIにはこの区別がありません。",
        "href": "/android/xperia-1-v/"
      },
      {
        "t": "1 VIIは同じ3つの構成で、より高い行です",
        "d": "1 VIIのXQ-FS44も、12GB／256GB、12GB／512GB、16GB／512GBの3段です。12GB／256GBどうしでは、1 VIIが1 VIの約1.23倍でした。"
      }
    ],
    "src": [
      "kb"
    ]
  },
  {
    "h": "ドコモ版SO-51Eのサポート状況と仕様",
    "table": {
      "head": [
        "項目",
        "内容"
      ],
      "rows": [
        [
          "発売日",
          "2024年6月7日（生産終了）"
        ],
        [
          "修理受付",
          "受付可能（2029年3月末で終了予定）"
        ],
        [
          "OS",
          "2025年11月27日の更新でAndroid 16に対応"
        ],
        [
          "最新のアップデート",
          "2026年12月10日に開始（セキュリティパッチレベルは2026年11月）"
        ],
        [
          "画面・重量",
          "約6.5インチ・FHD+・約192g"
        ],
        [
          "電池",
          "5,000mAh・着脱不可・ワイヤレス充電（Qi）対応"
        ],
        [
          "外部メモリ",
          "microSDXC 最大1.5TB"
        ],
        [
          "SIM",
          "nanoSIM 1枚とeSIM 1回線"
        ]
      ]
    },
    "after": [
      "ドコモは、電源を切った状態で充電すると端末が起動する場合があると案内しています。通話・通信への影響はなく、修理にも対応しています。査定の前に同じ症状がある場合は、事前に申告します。"
    ],
    "src": [
      "d",
      "ds",
      "du"
    ]
  },
  {
    "h": "Xperia 1 VIを売る前の手順",
    "numbered": true,
    "cards": [
      {
        "t": "メモリと容量を記録する",
        "d": "XQ-EC44は、申し込みの画面で構成を選び間違えると査定額が変わります。設定画面の表示を控えておきます。"
      },
      {
        "t": "ローンの残債を確認する",
        "d": "パソコン工房は、購入時のローン残債が残っている端末を買取の対象外としています。2024年の発売のため、分割払いが続いていないかを確かめます。"
      },
      {
        "t": "microSDとeSIMの移行を済ませる",
        "d": "カードのデータとeSIMの回線は、本体を初期化する前に移します。"
      },
      {
        "t": "アカウントと画面ロックを外して初期化する",
        "d": "端末ロックが残っている端末は買取の対象外で、着払いで返送されます。",
        "href": "/guide/google-account-android/"
      }
    ],
    "src": [
      "kb",
      "note",
      "guide",
      "ds"
    ]
  }
];

const faqs = [
  {
    "q": "ドコモ版とSIMフリー版では、どちらが高く売れますか？",
    "a": "12GB／256GBどうしであれば、パソコン工房の価格表では同額です（2026年12月16日確認）。SIMフリー版の512GBは、キャリア版にない高い行です。"
  },
  {
    "q": "512GBのメモリが12GBか16GBか分かりません。",
    "a": "設定画面の端末情報で確認します。プラチナシルバーとスカーレットは、価格表では12GBの行だけでした。"
  },
  {
    "q": "送料はかかりますか？",
    "a": "パソコン工房は、参考買取上限価格が12,000円以上の商品を指定の方法で送る場合、送料を負担するとしています。1 VIの16件はこの条件に該当していました。"
  },
  {
    "q": "当サイトにXperia 1 VIの買取価格はありますか？",
    "a": "本ページには掲載しておりません。申し込む日の公式の価格表をご確認ください。"
  }
];

const related = [
  { href: "/android/xperia-1-vii/", label: "Xperia 1 VIIの買取", desc: "ドコモ版SO-51Fの無償交換の対象確認と仕様" },
  {
    "href": "/android/xperia/",
    "label": "Xperiaの買取",
    "desc": "シリーズ別の件数と型番の見方"
  },
  {
    "href": "/android/xperia-1-v/",
    "label": "Xperia 1 Vの買取",
    "desc": "型番と容量で分かれる価格の行"
  },
  {
    "href": "/android/xperia-5-iv/",
    "label": "Xperia 5 IVの買取",
    "desc": "型番別の価格の行"
  },
  {
    "href": "/android/xperia-10-vi/",
    "label": "Xperia 10 VIの買取",
    "desc": "同じXQ-ES44でも分かれる価格の行"
  },
  {
    "href": "/android/youryou-kakunin/",
    "label": "Androidの容量を確認する方法",
    "desc": "設定画面の見方"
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
          { name: "Xperia 1 VIの買取", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">XPERIA 1 VI</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          Xperia 1 VIの買取｜メモリと容量で3段に分かれる価格の行
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          {"Xperia 1 VIを売るときは、容量だけでなくメモリの確認が必要です。パソコン工房の価格表では、12GB／256GB、12GB／512GB、16GB／512GBの順に高くなります。ドコモ・au・ソフトバンク版は12GB／256GBのみで、SIMフリー版の同じ構成と同額でした。本ページは、パソコン工房とNTTドコモの公式ページを2026年12月16日に開いて確認したもので、買取店の金額は掲載しておりません。"}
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
          <h2 className="section-title mb-6">Xperia 1 VIの買取についてよくある質問</h2>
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
