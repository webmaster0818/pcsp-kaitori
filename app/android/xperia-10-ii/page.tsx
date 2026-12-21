import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "Xperia 10 IIの買取｜ドコモ版SO-41Aは2020年6月25日発売、修理受付の終了とAndroid 11対応の仕様【2026年12月22日確認】";
const DESC =
  "Xperia 10 IIの買取について、ドコモ版SO-41Aの発売日（2020年6月25日）と仕様（約6.0インチ有機EL・RAM 4GB／ROM 64GB・3600mAh）、終了した故障修理受付とソフトウェアアップデートの配信をNTTドコモの公式ページで整理しました（2026年12月22日確認）。";
const PATH = "/android/xperia-10-ii/";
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
    "label": "NTTドコモ「Xperia 10 II SO-41A サポート情報」",
    "url": "https://www.docomo.ne.jp/support/product/so41a/index.html"
  },
  "dspec": {
    "label": "NTTドコモ「Xperia 10 II SO-41A サービス・機能とスペック」",
    "url": "https://www.docomo.ne.jp/support/product/so41a/spec.html"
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
    "h": "ドコモ版SO-41Aは、故障修理受付とソフトウェアアップデートの配信を終了しています",
    "paras": [
      "NTTドコモのサポート情報では、SO-41Aは生産終了で、故障修理受付（オンライン修理を含む）とソフトウェアアップデートの配信などを終了したと記載されています。製品に関する問い合わせも、原則として受け付けていません。"
    ],
    "table": {
      "head": [
        "項目",
        "Xperia 10 II SO-41A（ドコモの記載）"
      ],
      "rows": [
        [
          "発売日",
          "2020年6月25日"
        ],
        [
          "製造メーカー",
          "ソニーモバイルコミュニケーションズ株式会社"
        ],
        [
          "OS",
          "Android 10（Android 11対応）"
        ],
        [
          "故障修理受付",
          "終了（オンライン修理を含む）"
        ],
        [
          "ソフトウェアアップデートの配信",
          "終了"
        ]
      ]
    },
    "after": [
      "画面や電池に不具合がある場合も、ドコモで修理してから売る方法は選べません。故障がある端末は、その状態を受け付ける買取店の条件を先に確かめます。"
    ],
    "src": [
      "dsup",
      "dspec"
    ]
  },
  {
    "h": "SO-41Aの仕様は、約6.0インチの有機EL・約151gです",
    "table": {
      "head": [
        "項目",
        "Xperia 10 II SO-41A"
      ],
      "rows": [
        [
          "ディスプレイ",
          "約6.0インチ（有機EL・Full HD+）"
        ],
        [
          "高さ×幅×厚さ",
          "約157×69×8.2mm（最厚部 約9.1mm）"
        ],
        [
          "重量",
          "約151g"
        ],
        [
          "CPU",
          "Snapdragon 665"
        ],
        [
          "メモリ",
          "RAM 4GB／ROM 64GB"
        ],
        [
          "外部メモリ",
          "microSDXC（最大1TB）"
        ],
        [
          "バッテリー",
          "3600mAh（着脱不可）"
        ],
        [
          "イヤホンマイクジャック",
          "あり"
        ],
        [
          "5G",
          "非対応（4G〈LTE〉・3G）"
        ],
        [
          "SIM",
          "nanoUIM（SIMロック解除対応）"
        ],
        [
          "防水・防塵",
          "IPX5／IPX8・IP6X"
        ]
      ]
    },
    "after": [
      "ドコモの仕様表では5Gの欄が「-」で、通信は4G（LTE）と3Gです。3G（FOMA）は、NTTドコモが2026年3月31日に提供を終了したと案内しています。SO-41AはVoLTEに対応しています。"
    ],
    "src": [
      "dspec",
      "term"
    ]
  },
  {
    "h": "Xperia 10 IIの発送前に済ませること",
    "numbered": true,
    "cards": [
      {
        "t": "型番がSO-41Aかを確かめる",
        "d": "Xperia 10 IVやXperia 10 Vなど、名称の近い後継機は型番が異なります。端末情報に表示される型番で、買取店の申し込みの項目を選びます。",
        "href": "/android/youryou-kakunin/"
      },
      {
        "t": "IMEIを控える",
        "d": "ネットワーク利用制限の確認や、買取店とのやり取りで使う15桁の番号です。",
        "href": "/guide/imei-shirabekata/"
      },
      {
        "t": "microSDカードとSIMを抜く",
        "d": "SO-41AはmicroSDXCカード（最大1TB）とnanoUIMに対応しています。カード内の写真は、本体を初期化しても残ります。"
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
    "q": "当サイトにXperia 10 IIの買取価格はありますか？",
    "a": "買取店の金額は掲載しておりません。各社の公式の価格表で、型番（ドコモ版はSO-41A）が一致する行をご確認ください。"
  },
  {
    "q": "Xperia 10 IIは5Gに対応していますか？",
    "a": "NTTドコモの仕様表では、SO-41Aの5Gの欄は「-」で、通信は4G（LTE）と3Gです（2026年12月22日確認）。"
  },
  {
    "q": "ドコモでXperia 10 IIを修理できますか？",
    "a": "NTTドコモは、SO-41Aの故障修理受付（オンライン修理を含む）を終了しています（2026年12月22日確認）。"
  },
  {
    "q": "Xperia 10 IIはAndroid 11にできますか？",
    "a": "NTTドコモの仕様表では、SO-41AはAndroid 10で発売され、Android 11に対応したと記載されています。現在はソフトウェアアップデートの配信を終了しています（2026年12月22日確認）。"
  }
];

const related = [
  {
    "href": "/android/xperia-10-iii/",
    "label": "Xperia 10 IIIの買取",
    "desc": "ドコモ版SO-52Bの5G対応の仕様と修理受付の終了"
  },
  {
    "href": "/android/xperia/",
    "label": "Xperiaの買取",
    "desc": "シリーズ別の件数と型番で行を選ぶ方法"
  },
  {
    "href": "/android/xperia-10-iv/",
    "label": "Xperia 10 IVの買取",
    "desc": "XQ-CC44とキャリア版で分かれる価格の行"
  },
  {
    "href": "/android/xperia-10-v/",
    "label": "Xperia 10 Vの買取",
    "desc": "4つの型番20件が同額の価格の行と前後の世代との差"
  },
  {
    "href": "/guide/docomo-sumaho/",
    "label": "ドコモのスマホの買取",
    "desc": "SIMロック・ネットワーク利用制限の確認"
  },
  {
    "href": "/guide/google-account-android/",
    "label": "Googleアカウントの削除",
    "desc": "Androidを初期化する前の手順"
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
    "name": "Xperia 10 IIの買取",
    "path": "/android/xperia-10-ii/"
  }
]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">XPERIA 10 II</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          Xperia 10 IIの買取｜ドコモ版SO-41Aの仕様と、後継のXperia 10 IVとの見分け方
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          {"Xperia 10 IIのドコモ版は型番SO-41Aで、2020年6月25日に発売されました。NTTドコモの故障修理受付とソフトウェアアップデートの配信は終了しており、OSはAndroid 11までの対応です。名称が近いXperia 10 IV・10 V・10 VIとは型番が異なるため、申し込みの前に端末情報で型番を確かめます。本ページは、NTTドコモの公式ページを2026年12月22日に開いて確認したもので、買取店の金額は掲載しておりません。"}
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
          <h2 className="section-title mb-6">Xperia 10 IIの買取についてよくある質問</h2>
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
