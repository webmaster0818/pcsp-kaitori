import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "Xperia XZ2 Premiumの買取｜ドコモ版SO-04Kは2018年7月27日発売、4Kディスプレイと2色の仕様【2026年12月22日確認】";
const DESC =
  "Xperia XZ2 Premiumの買取について、ドコモ版SO-04Kの発売日（2018年7月27日）、2色のカラー、約5.8インチ4K・RAM 6GB・約236gの仕様、同梱のテレビアンテナケーブル、終了した修理受付をNTTドコモの公式ページで整理しました（2026年12月22日確認）。";
const PATH = "/android/xperia-xz2-premium/";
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
    "label": "NTTドコモ「Xperia XZ2 Premium SO-04K サポート情報」",
    "url": "https://www.docomo.ne.jp/support/product/so04k/index.html"
  },
  "dspec": {
    "label": "NTTドコモ「Xperia XZ2 Premium SO-04K サービス・機能とスペック」",
    "url": "https://www.docomo.ne.jp/support/product/so04k/spec.html"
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
    "h": "SO-04Kの発売日・色と、終了したサポート",
    "paras": [
      "NTTドコモのサポート情報によると、SO-04Kは生産を終えており、故障修理受付（オンライン修理を含む）とソフトウェアアップデートの配信などは終了しています。製品についての問い合わせも、原則として受け付けていないと書かれています。"
    ],
    "table": {
      "head": [
        "項目",
        "Xperia XZ2 Premium SO-04K（ドコモの記載）"
      ],
      "rows": [
        [
          "発売日",
          "2018年7月27日"
        ],
        [
          "製造メーカー",
          "ソニーモバイルコミュニケーションズ株式会社"
        ],
        [
          "カラー",
          "Chrome Black／Chrome Silver"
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
    "after": [
      "色は2色です。無印のXperia XZ2（SO-03K）は4色で、Chromeの名前が付く色はありません。色と型番の両方が合えば、申し込みの選択を誤りにくくなります。"
    ],
    "src": [
      "dsup",
      "dspec"
    ]
  },
  {
    "h": "SO-04Kの仕様は、約5.8インチ4K・約236g・3400mAhです",
    "table": {
      "head": [
        "項目",
        "Xperia XZ2 Premium SO-04K"
      ],
      "rows": [
        [
          "ディスプレイ",
          "約5.8インチ（TFT・4K 2160×3840）"
        ],
        [
          "高さ×幅×厚さ",
          "約158×80×11.9mm"
        ],
        [
          "質量",
          "約236g"
        ],
        [
          "CPU",
          "Qualcomm SDM845"
        ],
        [
          "メモリ",
          "RAM 6GB／ROM 64GB"
        ],
        [
          "外部メモリ",
          "microSDXC（UHS-I・最大512GB）"
        ],
        [
          "バッテリー",
          "3400mAh（着脱不可）"
        ],
        [
          "USB",
          "USB Type-C（USB3.1 SuperSpeed Gen1）"
        ],
        [
          "通信",
          "LTE・PREMIUM 4G（受信最大988Mbps）・3G（FOMAハイスピード）"
        ],
        [
          "防水・防塵",
          "IPX5／IPX8・IP6X"
        ]
      ]
    },
    "after": [
      "通信方式の欄には3G（FOMAハイスピード）も載っていますが、NTTドコモはFOMAとiモードの提供を2026年3月31日で終えたと案内しています。現在の通信はLTE（4G）が前提です。"
    ],
    "src": [
      "dspec",
      "term"
    ]
  },
  {
    "h": "テレビの視聴に使うケーブルSO01は同梱品です",
    "paras": [
      "ドコモの仕様表では、ワンセグとフルセグの両方の欄で、必要物品が「3.5mmイヤホン変換・テレビアンテナケーブルSO01（同梱）」となっています。連続視聴時間はワンセグが約620分、フルセグが約570分です。箱や同梱のケーブルが残っているなら、付属品として受け付けるかを申し込み前に買取店へ確かめます。"
    ],
    "src": [
      "dspec"
    ]
  },
  {
    "h": "Xperia XZ2 Premiumを手放す前の準備",
    "numbered": true,
    "cards": [
      {
        "t": "型番SO-04Kと色を確かめる",
        "d": "無印のXZ2（SO-03K）やXZ2 Compact（SO-05K）と名前が似ています。端末情報の型番で区別します。",
        "href": "/android/youryou-kakunin/"
      },
      {
        "t": "同梱のケーブルSO01を探す",
        "d": "テレビ視聴用の3.5mmイヤホン変換・テレビアンテナケーブルSO01は購入時の同梱品です。"
      },
      {
        "t": "microSDカードとnanoUIMを抜く",
        "d": "SO-04KはmicroSDXC（最大512GB）とnanoUIMに対応しています。"
      },
      {
        "t": "Googleアカウントを削除して初期化する",
        "d": "アカウントを残したまま初期化すると、次の持ち主が使い始められないことがあります。",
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
    "q": "Xperia XZ2 Premiumの買取価格はこのページで分かりますか？",
    "a": "買取金額は時期と端末の状態で変わるため、このページでは型番と仕様、申し込み前の確認事項を扱っています。金額は、各社の公式の価格表でドコモ版の型番SO-04Kの行をご確認ください。"
  },
  {
    "q": "Xperia XZ2 PremiumとXperia XZ2はどう見分けますか？",
    "a": "ドコモ版の型番はXZ2 PremiumがSO-04K、XZ2がSO-03Kです。SO-04Kの色はChrome BlackとChrome Silverの2色です（2026年12月22日確認）。"
  },
  {
    "q": "Xperia XZ2 Premiumはドコモで修理できますか？",
    "a": "NTTドコモは、SO-04Kの故障修理受付（オンライン修理を含む）を終了しています（2026年12月22日確認）。"
  },
  {
    "q": "Xperia XZ2 PremiumのOSはどこまで上げられますか？",
    "a": "NTTドコモの仕様表では、SO-04KはAndroid 8.0で発売され、Android 10に対応したと記載されています。ソフトウェアアップデートの配信はすでに終わっています（2026年12月22日確認）。"
  }
];

const related = [
  {
    "href": "/android/xperia/",
    "label": "Xperiaの買取",
    "desc": "シリーズ別の件数と型番で行を選ぶ方法"
  },
  {
    "href": "/android/xperia-xz2/",
    "label": "Xperia XZ2の買取",
    "desc": "ドコモ版SO-03Kの4色の仕様と同梱品"
  },
  {
    "href": "/android/xperia-xz2-compact/",
    "label": "Xperia XZ2 Compactの買取",
    "desc": "ドコモ版SO-05Kの約5.0インチの仕様と4色"
  },
  {
    "href": "/guide/docomo-sumaho/",
    "label": "ドコモのスマホの買取",
    "desc": "SIMロック・ネットワーク利用制限の確認"
  },
  {
    "href": "/guide/imei-shirabekata/",
    "label": "IMEIの調べ方",
    "desc": "＊＃06＃・設定画面・SIMトレイ・外箱での確認"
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
    "name": "Xperia XZ2 Premiumの買取",
    "path": "/android/xperia-xz2-premium/"
  }
]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">XPERIA XZ2 PREMIUM</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          Xperia XZ2 Premiumの買取｜ドコモ版SO-04Kの仕様と、無印XZ2との見分け方
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          {"Xperia XZ2 Premiumのドコモ版は型番SO-04Kで、2018年7月27日に発売されました。ドコモの仕様表では、約5.8インチの4K（2160×3840）ディスプレイ、RAM 6GB、約236gと記載されています。同じ年に出た無印のXperia XZ2（SO-03K）とは型番と色が違うため、申し込みでは型番で選びます。NTTドコモの故障修理受付とアップデートの配信は終了しています。本ページはNTTドコモの公式ページを2026年12月22日に開いて確かめたもので、買取店の金額は掲載していません。"}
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
          <h2 className="section-title mb-6">Xperia XZ2 Premiumの買取についてよくある質問</h2>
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
