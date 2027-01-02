import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "AQUOS sense2の買取｜ドコモ版SH-01Lは2018年12月14日発売、Android 10対応と4色の仕様【2026年12月22日確認】";
const DESC =
  "AQUOS sense2の買取について、ドコモ版SH-01Lの発売日（2018年12月14日）、4色のカラー、約5.5インチIGZO・RAM 3GB／ROM 32GB・2700mAhの仕様、終了した故障修理受付をNTTドコモの公式ページで整理しました（2026年12月22日確認）。";
const PATH = "/android/aquos-sense2/";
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
    "label": "NTTドコモ「AQUOS sense2 SH-01L サポート情報」",
    "url": "https://www.docomo.ne.jp/support/product/sh01l/index.html"
  },
  "dspec": {
    "label": "NTTドコモ「AQUOS sense2 SH-01L サービス・機能とスペック」",
    "url": "https://www.docomo.ne.jp/support/product/sh01l/spec.html"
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
    "h": "SH-01Lは生産終了で、ドコモでの修理とアップデートの配信は終わっています",
    "paras": [
      "NTTドコモの製品サポートページは、SH-01Lについて故障修理受付（オンライン修理を含む）とソフトウェアアップデートの配信などを終了したと示しています。製品に関する問い合わせも、原則として受け付けていません。"
    ],
    "table": {
      "head": [
        "項目",
        "AQUOS sense2 SH-01L（ドコモの記載）"
      ],
      "rows": [
        [
          "発売日",
          "2018年12月14日（生産終了）"
        ],
        [
          "製造メーカー",
          "シャープ株式会社"
        ],
        [
          "カラー",
          "Champagne Gold／Silky White／Nuance Black／Blossom Pink"
        ],
        [
          "OS",
          "Android 8.1.0（Android 9・Android 10対応）"
        ],
        [
          "故障修理受付・ソフトウェアアップデートの配信",
          "終了"
        ]
      ]
    },
    "after": [
      "色は4色で、買取店の申し込みに色の項目があれば本体の色に合わせます。OSはAndroid 10まで上げられる機種のため、更新済みかどうかを初期化の前に設定画面で確かめておきます。"
    ],
    "src": [
      "dsup",
      "dspec"
    ]
  },
  {
    "h": "SH-01Lの仕様は、約5.5インチIGZO・約155g・RAM 3GBです",
    "table": {
      "head": [
        "項目",
        "AQUOS sense2 SH-01L"
      ],
      "rows": [
        [
          "ディスプレイ",
          "約5.5インチ（TFT〈IGZO〉・FHD+ 1080×2160）"
        ],
        [
          "高さ×幅×厚さ",
          "約148×71×8.4mm（最厚部 約9.4mm）"
        ],
        [
          "質量",
          "約155g"
        ],
        [
          "CPU",
          "Qualcomm SDM450"
        ],
        [
          "メモリ",
          "RAM 3GB／ROM 32GB"
        ],
        [
          "外部メモリ",
          "microSDXC（最大512GB）"
        ],
        [
          "バッテリー",
          "2700mAh（着脱不可）"
        ],
        [
          "USB",
          "USB Type-C（USB2.0 High Speed）"
        ],
        [
          "防水・防塵",
          "IPX5／IPX8・IP6X"
        ],
        [
          "MIL規格（mil-std-810G）",
          "対応（9項目）"
        ]
      ]
    },
    "after": [
      "後継のAQUOS sense3（SH-02M）は、ドコモの仕様表でRAM 4GB／ROM 64GB・4000mAhです。SH-01LはRAM 3GB／ROM 32GB・2700mAhで、名称が一つ違うだけでも中身は異なります。"
    ],
    "src": [
      "dspec"
    ]
  },
  {
    "h": "通信は4G（LTE）で、仕様表の3G（FOMA）は終了しています",
    "paras": [
      "SH-01Lの仕様表にはLTE・PREMIUM 4Gと3G（FOMAハイスピード）が載っており、VoLTE（HD+）に対応しています。NTTドコモは、FOMAとiモードの提供を2026年3月31日に終えたと案内しているため、いまの通信はLTEで行います。5Gの項目はありません。"
    ],
    "src": [
      "dspec",
      "term"
    ]
  },
  {
    "h": "AQUOS sense2を送る前の手順",
    "numbered": true,
    "cards": [
      {
        "t": "型番SH-01Lを確かめる",
        "d": "ドコモ版の型番はSH-01Lです。ドコモ以外の販路のAQUOS sense2は型番が異なる場合があるため、端末情報の表示で申し込みの機種を選びます。",
        "href": "/android/youryou-kakunin/"
      },
      {
        "t": "写真をバックアップしてmicroSDカードを抜く",
        "d": "ROMが32GBのため、写真をmicroSDXCカード（最大512GB）に保存していることがあります。カードは本体から外して手元に残します。",
        "href": "/guide/data-shokyo/"
      },
      {
        "t": "IMEIを控える",
        "d": "ネットワーク利用制限の照会や、買取店への問い合わせで使います。",
        "href": "/guide/imei-shirabekata/"
      },
      {
        "t": "Googleアカウントを削除してから初期化する",
        "d": "アカウントが残ると、受け取った側で初期設定が進まない場合があります。",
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
    "q": "AQUOS sense2の買取価格はこのページにありますか？",
    "a": "買取金額は時期と端末の状態で変わるため、このページでは型番と仕様、申し込み前の確認事項を扱っています。金額は、各社の公式の価格表でドコモ版の型番SH-01Lの行をご確認ください。"
  },
  {
    "q": "AQUOS sense2はAndroid 10にできますか？",
    "a": "NTTドコモの仕様表では、SH-01LのOSは「Android 8.1.0（Android 9、Android 10対応）」です。アップデートの配信はすでに終了しています（2026年12月22日確認）。"
  },
  {
    "q": "AQUOS sense2はドコモで修理できますか？",
    "a": "NTTドコモは、SH-01Lの故障修理受付（オンライン修理を含む）を終了しています（2026年12月22日確認）。"
  },
  {
    "q": "AQUOS sense2のドコモ版は何色ですか？",
    "a": "NTTドコモの仕様表では、Champagne Gold・Silky White・Nuance Black・Blossom Pinkの4色です（2026年12月22日確認）。"
  }
];

const related = [
  { href: "/android/aquos-r2/", label: "AQUOS R2の買取", desc: "ドコモ版SH-03Kの3色とR3との見分け方" },
  {
    "href": "/android/aquos/",
    "label": "AQUOSの買取",
    "desc": "シリーズ別に型番で価格の行を選ぶ方法"
  },
  {
    "href": "/android/aquos-sense3/",
    "label": "AQUOS sense3の買取",
    "desc": "ドコモ版SH-02Mの仕様と修理受付の終了"
  },
  {
    "href": "/android/aquos-sense4/",
    "label": "AQUOS sense4の買取",
    "desc": "型番で分かれる3社の金額と修理受付の状況"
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
    "name": "AQUOS sense2の買取",
    "path": "/android/aquos-sense2/"
  }
]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">AQUOS SENSE2</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          AQUOS sense2の買取｜ドコモ版SH-01Lの仕様と、sense3との違い
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          {"AQUOS sense2のドコモ版は型番SH-01Lで、2018年12月14日に発売されたシャープ製の機種です。ドコモの仕様表ではOSがAndroid 8.1.0で、Android 9とAndroid 10に対応したと記されています。故障修理受付とソフトウェアアップデートの配信はすでに終了しました。本ページはNTTドコモの公式ページを2026年12月22日に開いて確かめた内容で、買取店の金額は掲載していません。"}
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
          <h2 className="section-title mb-6">AQUOS sense2の買取についてよくある質問</h2>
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
