import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "AQUOS R5Gの買取｜ドコモ版SH-51Aは256GB・テレビアンテナケーブル同梱、R6との違い【2026年12月23日確認】";
const DESC =
  "AQUOS R5Gの買取について、ドコモ版SH-51Aの容量と仕様、同梱のテレビアンテナケーブル、次の世代のAQUOS R6（SH-51B）との違い、修理受付とアップデート配信の終了をNTTドコモの公式ページで整理しました（2026年12月23日確認）。";
const PATH = "/android/aquos-r5g/";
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
    "label": "NTTドコモ「AQUOS R5G SH-51A サポート情報」",
    "url": "https://www.docomo.ne.jp/support/product/sh51a/index.html"
  },
  "dspec": {
    "label": "NTTドコモ「AQUOS R5G SH-51A サービス・機能とスペック」",
    "url": "https://www.docomo.ne.jp/support/product/sh51a/spec.html"
  },
  "r6sup": {
    "label": "NTTドコモ「AQUOS R6 SH-51B サポート情報」",
    "url": "https://www.docomo.ne.jp/support/product/sh51b/index.html"
  },
  "r6spec": {
    "label": "NTTドコモ「AQUOS R6 SH-51B サービス・機能とスペック」",
    "url": "https://www.docomo.ne.jp/support/product/sh51b/spec.html"
  },
  "list": {
    "label": "NTTドコモ「製品別サポート情報（SHARP製品一覧）」",
    "url": "https://www.docomo.ne.jp/support/product/search_result.html?maker=sh&category=android_smartphone"
  }
};

type Table = { head: string[]; rows: string[][] };
type Card = { t: string; d: string; href?: string };
type Sec = { h: string; paras?: string[]; table?: Table; cards?: Card[]; numbered?: boolean; after?: string[]; src: string[] };

const sections: Sec[] = [
  {
    "h": "SH-51Aの容量は256GBで、テレビアンテナケーブルが同梱品です",
    "table": {
      "head": [
        "項目",
        "AQUOS R5G SH-51A"
      ],
      "rows": [
        [
          "RAM／ROM",
          "12GB／256GB"
        ],
        [
          "外部メモリ",
          "microSDXC（最大1TB）"
        ],
        [
          "ディスプレイ",
          "約6.5インチ（Pro IGZO・Quad HD+）"
        ],
        [
          "CPU",
          "Snapdragon 865"
        ],
        [
          "ワンセグ・フルセグ",
          "対応（同梱のテレビアンテナケーブルSH01を使用）"
        ],
        [
          "イヤホンマイクジャック",
          "あり"
        ],
        [
          "ワイヤレス充電（Qi）",
          "対応の記載なし（「-」）"
        ],
        [
          "防水・防塵",
          "IPX5／IPX8・IP6X"
        ]
      ]
    },
    "after": [
      "付属品の有無を査定に反映するかどうかは、買取店によって異なります。アンテナケーブルが見つかった場合は、箱などと一緒にまとめておき、申し込みの付属品の欄に沿って伝えます。"
    ],
    "src": [
      "dspec"
    ]
  },
  {
    "h": "次の世代のR6は容量が128GBで、R5Gのほうが大きくなっています",
    "table": {
      "head": [
        "項目（ドコモ版）",
        "AQUOS R5G（SH-51A）",
        "AQUOS R6（SH-51B）"
      ],
      "rows": [
        [
          "ROM",
          "256GB",
          "128GB"
        ],
        [
          "RAM",
          "12GB",
          "12GB"
        ],
        [
          "ディスプレイ",
          "約6.5インチ（TFT）",
          "約6.6インチ（有機EL）"
        ],
        [
          "高さ×幅×厚さ",
          "約162×75×8.9mm",
          "約162×74×9.5mm"
        ],
        [
          "重量",
          "約189g",
          "約207g"
        ],
        [
          "バッテリー",
          "3730mAh",
          "5000mAh"
        ],
        [
          "アウトカメラ",
          "約1220万・約4800万・約1220万画素とToF",
          "約2020万画素とToF"
        ],
        [
          "ワンセグ・フルセグ",
          "対応",
          "対応の記載なし（「-」）"
        ],
        [
          "発売日",
          "2020年3月25日",
          "2021年6月25日"
        ]
      ]
    },
    "after": [
      "型番は末尾のAとBだけが異なります。見た目では、画素数の記載があるカメラがR5Gに3つ、R6に1つある点が手がかりになります。"
    ],
    "src": [
      "dspec",
      "r6spec"
    ]
  },
  {
    "h": "R5Gの修理受付は終了し、R6は2027年8月末まで続く予定です",
    "table": {
      "head": [
        "機種",
        "ドコモの修理受付",
        "仕様表のOS"
      ],
      "rows": [
        [
          "AQUOS R5G（SH-51A）",
          "終了（オンライン修理を含む）",
          "Android 10（Android 11対応）"
        ],
        [
          "AQUOS R6（SH-51B）",
          "可能（2027年8月末で終了予定）",
          "Android 13"
        ]
      ]
    },
    "after": [
      "SH-51Aは、ソフトウェアアップデートの配信等も終了しています。画面割れや充電の不良がある端末は、故障品を受け付ける買取店の条件を先に確認します。"
    ],
    "src": [
      "dsup",
      "r6sup",
      "dspec",
      "r6spec"
    ]
  },
  {
    "h": "AQUOS R5Gを売る前の手順",
    "numbered": true,
    "cards": [
      {
        "t": "型番がSH-51Aかを見る",
        "d": "ドコモのAQUOSには、SH-51B（R6）、SH-51C（wish2）、SH-51D（R8 pro）、SH-51E（R9）と、数字が同じ型番が並んでいます。末尾の1文字まで確認します。"
      },
      {
        "t": "カメラを1つずつ切り替えて撮影する",
        "d": "標準・超広角・望遠の3種類があります。それぞれで試し撮りをして、曇りやピントの不良がないかを見ます。"
      },
      {
        "t": "写真や動画の保存先を調べる",
        "d": "本体とmicroSDカードの両方を確認し、必要なデータを移してからカードを抜きます。",
        "href": "/guide/data-shokyo/"
      },
      {
        "t": "アカウントを削除してから初期化する",
        "d": "Googleアカウントを端末から削除したあとに、出荷時の状態へ戻します。",
        "href": "/guide/google-account-android/"
      }
    ],
    "src": [
      "list",
      "dspec"
    ]
  }
];

const faqs = [
  {
    "q": "AQUOS R5Gの買取価格は確認できますか？",
    "a": "買取店の金額は掲載しておりません。各社の公式の価格表で、「AQUOS R5G」またはSH-51Aの行をご確認ください。"
  },
  {
    "q": "テレビアンテナケーブルがなくても売れますか？",
    "a": "付属品の扱いは買取店によって異なります。付属品がない場合の減額の有無を、申し込みの前に買取店の案内でご確認ください。"
  },
  {
    "q": "AQUOS R5Gはおサイフケータイに対応していますか？",
    "a": "ドコモの仕様表では、SH-51Aはおサイフケータイ（FeliCa）に対応しています。手放す前に、サービスごとの引き継ぎを済ませます。"
  },
  {
    "q": "AQUOS R5GのAndroidはどこまで更新できますか？",
    "a": "ドコモの仕様表には、2021年4月29日時点の情報として、Android 11対応と記載されています。ソフトウェアアップデートの配信等は終了しています（2026年12月23日確認）。"
  }
];

const related = [
  { href: "/android/aquos-r3/", label: "AQUOS R3の買取", desc: "ドコモ版SH-04Lの仕様とR5Gとの違い" },
  {
    "href": "/android/aquos-r6/",
    "label": "AQUOS R6の買取",
    "desc": "3つの型番の価格の行と修理受付の終了日"
  },
  {
    "href": "/android/aquos-r2/",
    "label": "AQUOS R2の買取",
    "desc": "ドコモ版SH-03Kの3色とR3との違い"
  },
  {
    "href": "/android/aquos-sense5g/",
    "label": "AQUOS sense5Gの買取",
    "desc": "ドコモ版SH-53Aの修理受付の終了とAndroid 13への更新"
  },
  {
    "href": "/android/aquos/",
    "label": "AQUOSの買取",
    "desc": "シリーズ別・販路別の内訳と型番の見分け方"
  },
  {
    "href": "/guide/osaifu-keitai/",
    "label": "おサイフケータイの移行",
    "desc": "初期化の前に済ませる順番"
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
    "name": "AQUOS R5Gの買取",
    "path": "/android/aquos-r5g/"
  }
]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">AQUOS R5G</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          AQUOS R5Gの買取｜SH-51Aの付属品の確認と、R6（SH-51B）との違い
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          {"AQUOS R5Gのドコモ版（SH-51A）は、2020年3月25日に発売された256GBのスマートフォンです。テレビ放送の視聴に使うアンテナケーブルが同梱されていたため、本体と一緒に保管しているかを確かめておきます。ドコモの修理受付とソフトウェアアップデートの配信などは終了しています。本ページは、NTTドコモの公式ページを2026年12月23日に確認した内容で、買取店の金額は掲載していません。"}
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
          <h2 className="section-title mb-6">AQUOS R5Gの買取についてよくある質問</h2>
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
