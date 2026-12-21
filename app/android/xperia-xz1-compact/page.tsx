import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "Xperia XZ1 Compactの買取｜ドコモ版SO-02Kは2017年11月17日発売、約4.6インチ・約143gの仕様【2026年12月22日確認】";
const DESC =
  "Xperia XZ1 Compactの買取について、ドコモ版SO-02Kの発売日（2017年11月17日）、4色のカラー、約4.6インチ・RAM 4GB／ROM 32GB・2700mAhの仕様、Android 9までのOS、終了した故障修理受付をNTTドコモの公式ページで整理しました（2026年12月22日確認）。";
const PATH = "/android/xperia-xz1-compact/";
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
    "label": "NTTドコモ「Xperia XZ1 Compact SO-02K サポート情報」",
    "url": "https://www.docomo.ne.jp/support/product/so02k/index.html"
  },
  "dspec": {
    "label": "NTTドコモ「Xperia XZ1 Compact SO-02K サービス・機能とスペック」",
    "url": "https://www.docomo.ne.jp/support/product/so02k/spec.html"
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
    "h": "SO-02Kは2017年11月17日発売で、ドコモのサポートは終わっています",
    "paras": [
      "NTTドコモの製品別サポート情報では、SO-02Kの故障修理受付（オンライン修理を含む）とソフトウェアアップデートの配信などを終了したと示されています。2018年発売のXZ2世代より古い機種で、OSはAndroid 9までです。"
    ],
    "table": {
      "head": [
        "項目",
        "Xperia XZ1 Compact SO-02K（ドコモの記載）"
      ],
      "rows": [
        [
          "発売日",
          "2017年11月17日"
        ],
        [
          "製造メーカー",
          "ソニーモバイルコミュニケーションズ株式会社"
        ],
        [
          "カラー",
          "White Silver／Black／Horizon Blue／Twilight Pink"
        ],
        [
          "OS",
          "Android 8.0（Android 9対応）"
        ],
        [
          "故障修理受付・ソフトウェアアップデートの配信",
          "終了"
        ]
      ]
    },
    "after": [
      "買取店の申し込みでOSのバージョンを聞かれたときは、初期化の前に設定画面で表示を確かめておきます。"
    ],
    "src": [
      "dsup",
      "dspec"
    ]
  },
  {
    "h": "SO-02Kの仕様は、約4.6インチ・RAM 4GB／ROM 32GBです",
    "table": {
      "head": [
        "項目",
        "Xperia XZ1 Compact SO-02K"
      ],
      "rows": [
        [
          "ディスプレイ",
          "約4.6インチ（TFT・HD 720×1280）"
        ],
        [
          "高さ×幅×厚さ",
          "約129×65×9.3mm（最厚部 約9.5mm）"
        ],
        [
          "質量",
          "約143g"
        ],
        [
          "CPU",
          "Snapdragon 835（Qualcomm MSM8998）"
        ],
        [
          "メモリ",
          "RAM 4GB／ROM 32GB"
        ],
        [
          "外部メモリ",
          "microSDXC（UHS-I・最大512GB）"
        ],
        [
          "バッテリー",
          "2700mAh（着脱不可）"
        ],
        [
          "USB",
          "Type-C（USB2.0 High Speed）"
        ],
        [
          "通信",
          "LTE・PREMIUM 4G（受信最大644Mbps）・3G（FOMAハイスピード）"
        ],
        [
          "防水・防塵",
          "IPX5／IPX8・IP6X"
        ]
      ]
    },
    "after": [
      "本体の保存容量はROM 32GBで、XZ2 Compact（SO-05K）の64GBの半分です。3G（FOMA）は、NTTドコモが2026年3月31日に提供を終了したと案内しており、いまはLTE（4G）で通信します。"
    ],
    "src": [
      "dspec",
      "term"
    ]
  },
  {
    "h": "ワンセグの視聴にはテレビアンテナケーブルSO01が必要です",
    "paras": [
      "ドコモの仕様表のワンセグの欄には「テレビアンテナケーブル（SO01）の使用が必須となります」と書かれ、連続視聴時間は約850分です。購入時の箱やケーブルが残っている場合は、付属品として査定に含めるかを買取店に確かめておきます。"
    ],
    "src": [
      "dspec"
    ]
  },
  {
    "h": "Xperia XZ1 Compactを売る前のチェック",
    "numbered": true,
    "cards": [
      {
        "t": "型番SO-02Kを端末情報で確かめる",
        "d": "後継のXZ2 Compact（SO-05K）と名前が近いため、型番で世代を区別します。",
        "href": "/android/youryou-kakunin/"
      },
      {
        "t": "写真などを別の端末へ移す",
        "d": "ROMが32GBのため、写真や動画をmicroSDカードに保存している場合があります。カードも忘れずに抜きます。",
        "href": "/guide/data-shokyo/"
      },
      {
        "t": "IMEIを控える",
        "d": "ネットワーク利用制限の確認に使う番号です。",
        "href": "/guide/imei-shirabekata/"
      },
      {
        "t": "Googleアカウントを削除してから初期化する",
        "d": "アカウントが残ったままだと、初期化後に次の利用者が設定できないことがあります。",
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
    "q": "Xperia XZ1 Compactの買取価格はありますか？",
    "a": "当サイトは買取店の金額を掲載していません。各社の公式の価格表で、ドコモ版の型番SO-02Kの行をご確認ください。"
  },
  {
    "q": "Xperia XZ1 CompactはAndroid 10にできますか？",
    "a": "NTTドコモの仕様表では、SO-02KのOSは「Android 8.0（Android 9対応）」で、Android 10の記載はありません。アップデートの配信も終了しています（2026年12月22日確認）。"
  },
  {
    "q": "Xperia XZ1 Compactはドコモで修理できますか？",
    "a": "NTTドコモは、SO-02Kの故障修理受付（オンライン修理を含む）を終了しています（2026年12月22日確認）。"
  },
  {
    "q": "Xperia XZ1 Compactの色は何色ありますか？",
    "a": "NTTドコモの仕様表では、White Silver・Black・Horizon Blue・Twilight Pinkの4色です（2026年12月22日確認）。"
  }
];

const related = [
  {
    "href": "/android/xperia/",
    "label": "Xperiaの買取",
    "desc": "シリーズ別の件数と型番で行を選ぶ方法"
  },
  {
    "href": "/android/xperia-xz2-compact/",
    "label": "Xperia XZ2 Compactの買取",
    "desc": "ドコモ版SO-05Kの約5.0インチの仕様と4色"
  },
  {
    "href": "/android/xperia-xz2/",
    "label": "Xperia XZ2の買取",
    "desc": "ドコモ版SO-03Kの4色の仕様と同梱品"
  },
  {
    "href": "/guide/docomo-sumaho/",
    "label": "ドコモのスマホの買取",
    "desc": "SIMロック・ネットワーク利用制限の確認"
  },
  {
    "href": "/guide/sumaho-jumyou/",
    "label": "スマホの寿命",
    "desc": "平均使用年数と耐用年数の目安"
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
    "name": "Xperia XZ1 Compactの買取",
    "path": "/android/xperia-xz1-compact/"
  }
]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">XPERIA XZ1 COMPACT</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          Xperia XZ1 Compactの買取｜ドコモ版SO-02Kの仕様と、売る前に確かめること
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          {"Xperia XZ1 Compactのドコモ版の型番はSO-02Kで、2017年11月17日の発売です。ドコモの仕様表では約4.6インチ・約143gで、OSはAndroid 8.0からAndroid 9までの対応とされています。故障修理受付とソフトウェアアップデートの配信は終了しました。本ページはNTTドコモの公式ページを2026年12月22日に開いて確かめた事実だけを載せており、買取店の金額は扱っていません。"}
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
          <h2 className="section-title mb-6">Xperia XZ1 Compactの買取についてよくある質問</h2>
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
