import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "Xperia XZ2の買取｜ドコモ版SO-03Kは2018年5月31日発売、4色の仕様と同梱のイヤホン変換ケーブル【2026年12月22日確認】";
const DESC =
  "Xperia XZ2の買取について、ドコモ版SO-03Kの発売日（2018年5月31日）、4色のカラーと仕様（約5.7インチ・RAM 4GB／ROM 64GB）、同梱のイヤホン変換ケーブル、終了した故障修理受付をNTTドコモの公式ページで整理しました（2026年12月22日確認）。";
const PATH = "/android/xperia-xz2/";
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
  dateModified: "2026-12-22",
  mainEntityOfPage: `${SITE_URL}${PATH}`,
  author: { "@type": "Organization", name: OPERATOR.name },
  publisher: { "@type": "Organization", name: SITE_NAME },
};

const SRC: Record<string, { label: string; url: string }> = {
  "dsup": {
    "label": "NTTドコモ「Xperia XZ2 SO-03K サポート情報」",
    "url": "https://www.docomo.ne.jp/support/product/so03k/index.html"
  },
  "dspec": {
    "label": "NTTドコモ「Xperia XZ2 SO-03K サービス・機能とスペック」",
    "url": "https://www.docomo.ne.jp/support/product/so03k/spec.html"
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
    "h": "ドコモ版SO-03Kは2018年5月31日発売で、サポートは終了しています",
    "paras": [
      "NTTドコモは、SO-03Kについて故障修理受付（オンライン修理を含む）とソフトウェアアップデートの配信などを終了したと案内しています。仕様表のOS欄は「Android 8.0（Android 10対応）」です。"
    ],
    "table": {
      "head": [
        "項目",
        "Xperia XZ2 SO-03K（ドコモの記載）"
      ],
      "rows": [
        [
          "発売日",
          "2018年5月31日"
        ],
        [
          "製造メーカー",
          "ソニーモバイルコミュニケーションズ株式会社"
        ],
        [
          "カラー",
          "Deep Green／Liquid Black／Liquid Silver／Ash Pink"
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
      "カラーは4色です。買取店の申し込みで色を選ぶ項目がある場合は、本体の色に合わせて選びます。"
    ],
    "src": [
      "dsup",
      "dspec"
    ]
  },
  {
    "h": "SO-03Kの仕様は、約5.7インチ・約198g・3060mAhです",
    "table": {
      "head": [
        "項目",
        "Xperia XZ2 SO-03K"
      ],
      "rows": [
        [
          "ディスプレイ",
          "約5.7インチ（TFT・Full HD+ 1080×2160）"
        ],
        [
          "高さ×幅×厚さ",
          "約153×72×11.1mm"
        ],
        [
          "質量",
          "約198g"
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
          "3060mAh（着脱不可）"
        ],
        [
          "USB",
          "USB Type-C（USB3.1 SuperSpeed Gen1）"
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
      "仕様表の通信方式には、LTE・PREMIUM 4Gと3G（FOMAハイスピード）が並んでいます。NTTドコモは、FOMAとiモードの提供を2026年3月31日に終了したと案内しています。"
    ],
    "src": [
      "dspec",
      "term"
    ]
  },
  {
    "h": "同梱のイヤホン変換・テレビアンテナケーブルSO01",
    "paras": [
      "ドコモの仕様表のテレビ（ワンセグ・フルセグ）の欄には、必要物品として「イヤホン変換・テレビアンテナケーブルSO01（同梱）」と記載されています。購入時の箱や同梱品が残っている場合は、買取店が付属品として扱うかを申し込み前に確かめます。"
    ],
    "src": [
      "dspec"
    ]
  },
  {
    "h": "Xperia XZ2の発送前に済ませること",
    "numbered": true,
    "cards": [
      {
        "t": "型番がSO-03Kかを確かめる",
        "d": "名称に「XZ2」を含む別の機種と取り違えないよう、端末情報に表示される型番で区別します。",
        "href": "/android/youryou-kakunin/"
      },
      {
        "t": "同梱品をそろえる",
        "d": "イヤホン変換・テレビアンテナケーブルSO01など、購入時の同梱品が残っていれば一緒にまとめます。"
      },
      {
        "t": "microSDカードとSIMを抜く",
        "d": "SO-03KはmicroSDXCカード（最大512GB）とnanoUIMに対応しています。"
      },
      {
        "t": "Googleアカウントを削除してから初期化する",
        "d": "アカウントが残ったまま初期化すると、次の利用者が設定できない場合があります。",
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
    "q": "当サイトにXperia XZ2の買取価格はありますか？",
    "a": "買取店の金額は掲載しておりません。各社の公式の価格表で、型番（ドコモ版はSO-03K）が一致する行をご確認ください。"
  },
  {
    "q": "Xperia XZ2のドコモ版は何色ありますか？",
    "a": "NTTドコモの仕様表では、Deep Green・Liquid Black・Liquid Silver・Ash Pinkの4色です（2026年12月22日確認）。"
  },
  {
    "q": "ドコモでXperia XZ2を修理できますか？",
    "a": "NTTドコモは、SO-03Kの故障修理受付（オンライン修理を含む）を終了しています（2026年12月22日確認）。"
  },
  {
    "q": "Xperia XZ2はAndroid 10にできますか？",
    "a": "NTTドコモの仕様表では、SO-03KはAndroid 8.0で発売され、Android 10に対応したと記載されています。現在はソフトウェアアップデートの配信を終了しています（2026年12月22日確認）。"
  }
];

const related = [
  {
    "href": "/android/xperia-xz2-premium/",
    "label": "Xperia XZ2 Premiumの買取",
    "desc": "ドコモ版SO-04Kの4Kディスプレイと2色"
  },
  {
    "href": "/android/xperia/",
    "label": "Xperiaの買取",
    "desc": "シリーズ別の件数と型番で行を選ぶ方法"
  },
  {
    "href": "/android/xperia-1/",
    "label": "Xperia 1（初代）の買取",
    "desc": "ドコモ版SO-03Lの仕様と修理受付の終了"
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
    "name": "Xperia XZ2の買取",
    "path": "/android/xperia-xz2/"
  }
]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">XPERIA XZ2</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          Xperia XZ2の買取｜ドコモ版SO-03Kの仕様と、付属品をそろえて売る前の確認
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          {"Xperia XZ2のドコモ版は型番SO-03Kで、2018年5月31日に発売されました。NTTドコモでの故障修理受付とソフトウェアアップデートの配信は終了しています。仕様表には同梱品としてイヤホン変換・テレビアンテナケーブルSO01が記載されているため、手元に残っていれば本体と一緒に送れるかを買取店の条件で確かめます。本ページは、NTTドコモの公式ページを2026年12月22日に開いて確認したもので、買取店の金額は掲載しておりません。"}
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
          <h2 className="section-title mb-6">Xperia XZ2の買取についてよくある質問</h2>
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
