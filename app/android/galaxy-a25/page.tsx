import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "Galaxy A25 5Gの買取｜ドコモ版SC-53Fの仕様・Android 17への更新と修理の受付状況【2026年12月17日確認】";
const DESC =
  "Galaxy A25 5Gの買取について、ドコモ版SC-53Fの発売日（2025年2月27日）と仕様、2026年11月24日から提供されているAndroid 17へのOSバージョンアップ、修理受付とAndroidリペアコーナーの対象を、NTTドコモの公式ページで整理しました（2026年12月17日確認）。";
const PATH = "/android/galaxy-a25/";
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
  "dsup": {
    "label": "NTTドコモ「Galaxy A25 5G SC-53F サポート情報」",
    "url": "https://www.docomo.ne.jp/support/product/sc53f/"
  },
  "dspec": {
    "label": "NTTドコモ「Galaxy A25 5G SC-53F スペックとサービス・機能」",
    "url": "https://www.docomo.ne.jp/product/sc53f/spec.html"
  },
  "dupd": {
    "label": "NTTドコモ「Galaxy A25 5G SC-53Fのソフトウェアアップデート情報（2026年11月24日）」",
    "url": "https://www.docomo.ne.jp/support/product_update/sc53f/20261124.html"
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
    "h": "ドコモ版SC-53Fの仕様は、ROM 64GB・6.7インチです",
    "table": {
      "head": [
        "項目",
        "Galaxy A25 5G SC-53F"
      ],
      "rows": [
        [
          "発売日",
          "2025年2月27日"
        ],
        [
          "製造メーカー",
          "サムスン電子株式会社"
        ],
        [
          "画面",
          "約6.7インチ（TFT・HD+）"
        ],
        [
          "高さ×幅×厚さ",
          "約168×78×8.5mm"
        ],
        [
          "重量",
          "約210g"
        ],
        [
          "メモリ",
          "RAM 4GB／ROM 64GB"
        ],
        [
          "外部メモリ",
          "microSDXC（最大1.5TB）"
        ],
        [
          "バッテリー",
          "5000mAh（着脱不可）"
        ],
        [
          "SIM",
          "nanoSIM×1、eSIM×1"
        ],
        [
          "防水・防塵",
          "IPX5／IPX8・IP6X"
        ]
      ]
    },
    "after": [
      "ドコモ版の仕様表に記載されたROMは64GBの1種類です。microSDXCカードに対応しているため、写真や動画をカードに保存していた端末は、発送の前にカードを抜いておきます。"
    ],
    "src": [
      "dspec"
    ]
  },
  {
    "h": "Android 17へのOSバージョンアップは、2026年11月24日から提供されています",
    "table": {
      "head": [
        "項目",
        "内容"
      ],
      "rows": [
        [
          "更新開始日",
          "2026年11月24日"
        ],
        [
          "主な内容",
          "Android 17に対応、セキュリティパッチレベルが2026年10月に"
        ],
        [
          "提供期間",
          "修理受付終了まで"
        ],
        [
          "所要時間の目安",
          "端末本体（Wi-Fi）約23分／パソコン約24分"
        ]
      ]
    },
    "after": [
      "端末本体で更新する場合は、「設定」→「ソフトウェア更新」→「ダウンロードおよびインストール」の順に操作します。パソコンから更新する場合は「Smart Switch」を使います。所要時間は、ひとつ前のソフトウェアバージョンから更新する場合の目安です。"
    ],
    "src": [
      "dupd"
    ]
  },
  {
    "h": "修理受付は可能で、店頭の即時修理の対象にも掲載されています",
    "paras": [
      "ドコモのサポート情報では、SC-53Fは「修理受付可能」と表示されており、2026年12月17日時点で終了予定の時期は記載されていません。バッテリーは取り外しできず、交換は故障取扱拠点で本体を預けて行います。"
    ],
    "table": {
      "head": [
        "区分",
        "Androidリペアコーナーでの扱い"
      ],
      "rows": [
        [
          "ドコモで購入したSC-53F",
          "Aシリーズの対象機種に掲載"
        ],
        [
          "国内販売のSIMフリーモデル",
          "メーカーブランドとして、指定の7店舗で対象（ドコモ以外のキャリア販売製品を除く）"
        ]
      ]
    },
    "after": [
      "画面割れなどの故障がある端末は、修理してから売るか、故障したまま売るかを選べます。故障した端末の受付条件は、壊れた端末の売り方のページで整理しています。"
    ],
    "src": [
      "dsup",
      "rep"
    ]
  },
  {
    "h": "Galaxy A25 5Gの発送前に済ませること",
    "numbered": true,
    "cards": [
      {
        "t": "型番がSC-53Fかを確かめる",
        "d": "SC-53Fはドコモ版の型番です。設定アプリの端末情報で型番を確かめ、買取店の申し込みでは同じ型番の項目を選びます。",
        "href": "/android/youryou-kakunin/"
      },
      {
        "t": "IMEIを控える",
        "d": "ネットワーク利用制限の確認や、買取店とのやり取りで使う15桁の番号です。調べ方は別のページにまとめています。",
        "href": "/guide/imei-shirabekata/"
      },
      {
        "t": "microSDカードとSIMを抜く",
        "d": "SC-53FはnanoSIMとeSIMに対応しています。eSIMを使っている場合は、初期化の前に新しい端末へ回線を移します。"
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
    "q": "当サイトにGalaxy A25 5Gの買取価格はありますか？",
    "a": "買取店の金額は掲載しておりません。各社の公式の価格表で、型番（ドコモ版はSC-53F）が一致する行をご確認ください。"
  },
  {
    "q": "Android 17へのOSバージョンアップはいつから提供されていますか？",
    "a": "NTTドコモは、SC-53F向けに2026年11月24日から提供しています。提供期間は修理受付の終了までです（2026年12月17日確認）。"
  },
  {
    "q": "バッテリーは自分で交換できますか？",
    "a": "SC-53Fのバッテリーは着脱できません。ドコモでは、故障取扱拠点で本体を預かって交換すると案内しています。"
  },
  {
    "q": "SIMフリー版のGalaxy A25 5Gも店頭で修理できますか？",
    "a": "ドコモのAndroidリペアコーナーでは、国内販売のSIMフリーモデル（ドコモ以外のキャリア販売製品を除く）のGalaxy A25 5Gが、指定の7店舗で対象とされています（2026年12月17日確認）。"
  }
];

const related = [
  {
    "href": "/android/galaxy-a55/",
    "label": "Galaxy A55 5Gの買取",
    "desc": "ドコモ版SC-53E・au版SCG27の価格の行とAndroid 17対応"
  },
  {
    "href": "/android/galaxy-a23/",
    "label": "Galaxy A23 5Gの買取",
    "desc": "4つの販路の価格の行と最後のアップデート"
  },
  {
    "href": "/android/galaxy/",
    "label": "Galaxyの買取価格の調べ方",
    "desc": "シリーズ別・販路別の件数とSamsung公式の買取り"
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
    "name": "Galaxy A25 5Gの買取",
    "path": "/android/galaxy-a25/"
  }
]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">GALAXY A25 5G</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          Galaxy A25 5Gの買取｜ドコモ版SC-53Fの見分け方と、売る前に確かめること
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          {"Galaxy A25 5Gを売る前に確かめるのは、型番（ドコモ版はSC-53F）と、Android 17へのOSバージョンアップの状況です。NTTドコモでは2025年2月27日に発売され、2026年12月17日時点で修理受付が可能です。Android 17へのOSバージョンアップは2026年11月24日から提供されており、提供期間は修理受付の終了までとされています。本ページは、NTTドコモの公式ページを2026年12月17日に開いて確認したもので、買取店の金額は掲載しておりません。"}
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
          <h2 className="section-title mb-6">Galaxy A25 5Gの買取についてよくある質問</h2>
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
