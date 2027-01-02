import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "Xperia XZ2 Compactの買取｜ドコモ版SO-05Kは2018年6月22日発売、約5.0インチ・4色の仕様【2026年12月22日確認】";
const DESC =
  "Xperia XZ2 Compactの買取について、ドコモ版SO-05Kの発売日（2018年6月22日）、4色のカラー、約5.0インチ・約168g・2760mAhの仕様、終了した故障修理受付をNTTドコモの公式ページで整理しました（2026年12月22日確認）。";
const PATH = "/android/xperia-xz2-compact/";
const CHECKED = "2026年12月22日";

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
  datePublished: "2026-12-22",
  dateModified: "2027-01-02",
  mainEntityOfPage: `${SITE_URL}${PATH}`,
  author: { "@type": "Organization", name: OPERATOR.name },
  publisher: { "@type": "Organization", name: SITE_NAME },
};

const SRC: Record<string, { label: string; url: string }> = {
  "dsup": {
    "label": "NTTドコモ「Xperia XZ2 Compact SO-05K サポート情報」",
    "url": "https://www.docomo.ne.jp/support/product/so05k/index.html"
  },
  "dspec": {
    "label": "NTTドコモ「Xperia XZ2 Compact SO-05K サービス・機能とスペック」",
    "url": "https://www.docomo.ne.jp/support/product/so05k/spec.html"
  },
  "term": {
    "label": "NTTドコモ「サイトご利用にあたって」（FOMA・iモードの提供終了の記載）",
    "url": "https://www.docomo.ne.jp/utility/term/"
  }
};

type Table = { head: string[]; rows: string[][] };
type Card = { t: string; d: string; href?: string };
type Sec = { h: string; paras?: string[]; table?: Table; cards?: Card[]; numbered?: boolean; after?: string[]; src: string[] };

const sections: Sec[] = [
  {
    "h": "SO-05Kのサポートは終了し、修理には出せません",
    "paras": [
      "NTTドコモのサポート情報は、SO-05Kを生産終了とし、故障修理受付（オンライン修理を含む）やソフトウェアアップデートの配信などを終えたと案内しています。画面割れや電池の膨らみがある端末は、その状態のまま受け付けている買取店を選ぶことになります。"
    ],
    "table": {
      "head": [
        "項目",
        "Xperia XZ2 Compact SO-05K（ドコモの記載）"
      ],
      "rows": [
        [
          "発売日",
          "2018年6月22日"
        ],
        [
          "製造メーカー",
          "ソニーモバイルコミュニケーションズ株式会社"
        ],
        [
          "カラー",
          "White Silver／Black／Coral Pink／Moss Green"
        ],
        [
          "OS",
          "Android 8.0（Android 10対応）"
        ],
        [
          "故障修理受付・ソフトウェアアップデートの配信",
          "終了"
        ]
      ]
    },
    "src": [
      "dsup",
      "dspec"
    ]
  },
  {
    "h": "SO-05Kの仕様は、約5.0インチ・約168g・RAM 4GBです",
    "table": {
      "head": [
        "項目",
        "Xperia XZ2 Compact SO-05K"
      ],
      "rows": [
        [
          "ディスプレイ",
          "約5.0インチ（TFT・Full HD+ 1080×2160）"
        ],
        [
          "高さ×幅×厚さ",
          "約135×65×12.1mm"
        ],
        [
          "質量",
          "約168g"
        ],
        [
          "CPU",
          "Qualcomm SDM845"
        ],
        [
          "メモリ",
          "RAM 4GB／ROM 64GB"
        ],
        [
          "外部メモリ",
          "microSDXC（UHS-I・最大512GB）"
        ],
        [
          "バッテリー",
          "2760mAh（着脱不可）"
        ],
        [
          "通信",
          "LTE・PREMIUM 4G（受信最大644Mbps）・3G（FOMAハイスピード）"
        ],
        [
          "SIM",
          "nanoUIM"
        ],
        [
          "防水・防塵",
          "IPX5／IPX8・IP6X"
        ]
      ]
    },
    "after": [
      "CPUはXperia XZ2 Premium（SO-04K）と同じQualcomm SDM845ですが、RAMは4GBで、画面も小さくなっています。仕様表にある3G（FOMA）は、NTTドコモが2026年3月31日に提供を終えたサービスです。"
    ],
    "src": [
      "dspec",
      "term"
    ]
  },
  {
    "h": "ワンセグ用のケーブルSO01が同梱されています",
    "paras": [
      "SO-05Kの仕様表のワンセグの欄には、必要物品として「3.5mmイヤホン変換・テレビアンテナケーブルSO01（同梱）」が書かれており、連続視聴時間は約740分です。フルセグの欄には視聴時間などの記載がありません。ケーブルが手元にあれば、本体と一緒に送れるかを買取店に確かめます。"
    ],
    "src": [
      "dspec"
    ]
  },
  {
    "h": "Xperia XZ2 Compactの申し込み前にすること",
    "numbered": true,
    "cards": [
      {
        "t": "型番がSO-05Kかを確かめる",
        "d": "同じ名前のXZ1 Compact（SO-02K）など、世代の違うCompactと取り違えないよう型番で確かめます。",
        "href": "/android/youryou-kakunin/"
      },
      {
        "t": "ネットワーク利用制限を照会する",
        "d": "IMEIを使って、ドコモのネットワーク利用制限の状態を確かめておきます。",
        "href": "/guide/imei-shirabekata/"
      },
      {
        "t": "SIMとmicroSDカードを抜く",
        "d": "nanoUIMとmicroSDXC（最大512GB）のスロットを空にしてから梱包します。"
      },
      {
        "t": "アカウントを外して初期化する",
        "d": "Googleアカウントを削除してから初期化すると、受け取った側で設定が止まりません。",
        "href": "/guide/google-account-android/"
      }
    ],
    "src": [
      "dspec"
    ]
  }
];

const faqs = [
  {
    "q": "Xperia XZ2 Compactの買取金額は載っていますか？",
    "a": "買取金額は時期と端末の状態で変わるため、このページでは型番と仕様、申し込み前の確認事項を扱っています。金額は、各社の公式の価格表でドコモ版の型番SO-05Kの行をご確認ください。"
  },
  {
    "q": "Xperia XZ2 Compactのドコモ版は何色ですか？",
    "a": "NTTドコモの仕様表では、White Silver・Black・Coral Pink・Moss Greenの4色です（2026年12月22日確認）。"
  },
  {
    "q": "Xperia XZ2 Compactの修理はドコモで受け付けていますか？",
    "a": "NTTドコモは、SO-05Kの故障修理受付（オンライン修理を含む）を終了しています（2026年12月22日確認）。"
  },
  {
    "q": "Xperia XZ2 CompactはAndroid 10にできますか？",
    "a": "NTTドコモの仕様表では、SO-05KのOSは「Android 8.0（Android 10対応）」です。アップデートの配信はすでに終了しています（2026年12月22日確認）。"
  }
];

const related = [
  {
    "href": "/android/xperia/",
    "label": "Xperiaの買取",
    "desc": "シリーズ別の件数と型番で行を選ぶ方法"
  },
  {
    "href": "/android/xperia-xz2-premium/",
    "label": "Xperia XZ2 Premiumの買取",
    "desc": "ドコモ版SO-04Kの4Kディスプレイと2色"
  },
  {
    "href": "/android/xperia-xz1-compact/",
    "label": "Xperia XZ1 Compactの買取",
    "desc": "ドコモ版SO-02Kの約4.6インチの仕様"
  },
  {
    "href": "/guide/docomo-sumaho/",
    "label": "ドコモのスマホの買取",
    "desc": "SIMロック・ネットワーク利用制限の確認"
  },
  {
    "href": "/situation/kowareta/",
    "label": "壊れた端末の売り方",
    "desc": "画面割れ・電源が入らない端末の受付条件"
  },
  {
    "href": "/guide/sumaho-shobun/",
    "label": "スマホの処分方法",
    "desc": "ショップの無料回収と小型家電回収"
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
    "name": "Xperia XZ2 Compactの買取",
    "path": "/android/xperia-xz2-compact/"
  }
]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">XPERIA XZ2 COMPACT</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          Xperia XZ2 Compactの買取｜ドコモ版SO-05Kの仕様と、査定に出す前の準備
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          {"Xperia XZ2 Compactのドコモ版はSO-05Kという型番で、2018年6月22日に発売されました。約5.0インチ・約168gの小型機で、色はWhite Silver・Black・Coral Pink・Moss Greenの4色です。ドコモでの故障修理受付とソフトウェアアップデートの配信は終わっているため、壊れている場合も修理してから売る道はありません。本ページは2026年12月22日にNTTドコモの公式ページを開いてまとめたもので、買取店の金額は掲載していません。"}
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
          <h2 className="section-title mb-6">Xperia XZ2 Compactの買取についてよくある質問</h2>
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
