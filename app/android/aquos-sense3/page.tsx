import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "AQUOS sense3の買取｜ドコモ版SH-02Mは2019年11月1日発売、修理受付の終了と4000mAhの仕様【2026年12月22日確認】";
const DESC =
  "AQUOS sense3の買取について、ドコモ版SH-02Mの発売日（2019年11月1日）と仕様（約5.5インチ・RAM 4GB／ROM 64GB・4000mAh）、終了した故障修理受付とソフトウェアアップデートの配信をNTTドコモの公式ページで整理しました（2026年12月22日確認）。";
const PATH = "/android/aquos-sense3/";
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
    "label": "NTTドコモ「AQUOS sense3 SH-02M サポート情報」",
    "url": "https://www.docomo.ne.jp/support/product/sh02m/"
  },
  "dspec": {
    "label": "NTTドコモ「AQUOS sense3 SH-02M サービス・機能とスペック」",
    "url": "https://www.docomo.ne.jp/support/product/sh02m/spec.html"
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
    "h": "ドコモ版SH-02Mは、故障修理受付・ソフトウェアアップデートの配信ともに終了しています",
    "paras": [
      "NTTドコモはSH-02Mについて、故障修理受付（オンライン修理を含む）とソフトウェアアップデートの配信などを終了したと案内しています。サポート期間の終了後に更新が配信される場合でも、実施は利用者の責任で行うよう求めています。"
    ],
    "table": {
      "head": [
        "項目",
        "AQUOS sense3 SH-02M（ドコモの記載）"
      ],
      "rows": [
        [
          "発売日",
          "2019年11月1日"
        ],
        [
          "製造メーカー",
          "シャープ株式会社"
        ],
        [
          "生産",
          "生産終了"
        ],
        [
          "故障修理受付",
          "終了（オンライン修理を含む）"
        ],
        [
          "OS",
          "Android 9（Android 11対応）"
        ]
      ]
    },
    "after": [
      "故障修理受付が終了しているため、電池の持ちが短くなった端末も、ドコモで電池を交換してから売る方法は選べません。バッテリーは着脱できない仕様のため、そのままの状態で申し込み、電池の状態は買取店の申し込みの項目に沿って伝えます。"
    ],
    "src": [
      "dsup",
      "dspec"
    ]
  },
  {
    "h": "SH-02Mの仕様は、約5.5インチ・4000mAhのバッテリーです",
    "table": {
      "head": [
        "項目",
        "AQUOS sense3 SH-02M"
      ],
      "rows": [
        [
          "ディスプレイ",
          "約5.5インチ（TFT〈IGZO〉・Full HD+）"
        ],
        [
          "高さ×幅×厚さ",
          "約147×70×8.9mm（最厚部 約9.8mm）"
        ],
        [
          "重量",
          "約167g"
        ],
        [
          "CPU",
          "Snapdragon630"
        ],
        [
          "メモリ",
          "RAM 4GB／ROM 64GB"
        ],
        [
          "外部メモリ",
          "microSDXC（最大512GB）"
        ],
        [
          "バッテリー",
          "4000mAh（着脱不可）"
        ],
        [
          "イヤホンマイクジャック",
          "あり"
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
      "sense5G（SH-53A）と比べると、画面は約5.5インチと小さく、5Gには対応していません。ROMはどちらも64GBです。"
    ],
    "src": [
      "dspec"
    ]
  },
  {
    "h": "3G（FOMA）の項目がありますが、FOMAは2026年3月31日に終了しています",
    "paras": [
      "SH-02Mの仕様表には4G（LTE）と3G（FOMAハイスピード）の項目があります。NTTドコモは、FOMAとiモードのサービスを2026年3月31日で終了したと案内しています。SH-02MはVoLTEに対応した機種です。"
    ],
    "src": [
      "dspec",
      "term"
    ]
  },
  {
    "h": "AQUOS sense3の発送前に済ませること",
    "numbered": true,
    "cards": [
      {
        "t": "型番がSH-02Mかを確かめる",
        "d": "SH-02Mはドコモ版の型番です。ほかの販路のAQUOS sense3は型番が異なるため、端末情報に表示される型番で申し込みの項目を選びます。",
        "href": "/android/youryou-kakunin/"
      },
      {
        "t": "Androidのバージョンを確かめる",
        "d": "ドコモの仕様表ではAndroid 11対応です。端末がAndroid 9や10のままか、更新済みかを控えておきます。"
      },
      {
        "t": "microSDカードを抜く",
        "d": "SH-02MはmicroSDXCカード（最大512GB）に対応しています。カードは本体の初期化では消去されないため、抜いてから発送します。"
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
    "q": "当サイトにAQUOS sense3の買取価格はありますか？",
    "a": "買取店の金額は掲載しておりません。各社の公式の価格表で、型番（ドコモ版はSH-02M）が一致する行をご確認ください。"
  },
  {
    "q": "ドコモでAQUOS sense3の電池を交換できますか？",
    "a": "NTTドコモは、SH-02Mの故障修理受付（オンライン修理を含む）を終了しています（2026年12月22日確認）。バッテリーは着脱できない仕様です。"
  },
  {
    "q": "AQUOS sense3は5Gに対応していますか？",
    "a": "ドコモの仕様表では、SH-02Mの通信方式は4G（LTE）と3G（FOMAハイスピード）です。5Gに対応したのは後継のAQUOS sense5Gです（2026年12月22日確認）。"
  },
  {
    "q": "AQUOS sense3はAndroid 11にできますか？",
    "a": "NTTドコモの仕様表では、SH-02MはAndroid 9で発売され、Android 11に対応したと記載されています。現在はソフトウェアアップデートの配信を終了しています（2026年12月22日確認）。"
  }
];

const related = [
  { href: "/android/galaxy-a20/", label: "Galaxy A20の買取", desc: "ドコモ版SC-02Mの32GBとA41との違い" },
  {
    "href": "/android/aquos-sense2/",
    "label": "AQUOS sense2の買取",
    "desc": "ドコモ版SH-01Lの仕様と4色・Android 10対応"
  },
  {
    "href": "/android/aquos-sense5g/",
    "label": "AQUOS sense5Gの買取",
    "desc": "ドコモ版SH-53Aの修理受付の終了とAndroid 13への更新"
  },
  {
    "href": "/android/aquos-sense4/",
    "label": "AQUOS sense4の買取価格",
    "desc": "型番で分かれる3社の金額と修理受付の状況"
  },
  {
    "href": "/android/aquos/",
    "label": "AQUOSの買取",
    "desc": "シリーズ別・販路別の件数と、型番で見分ける購入先"
  },
  {
    "href": "/guide/docomo-sumaho/",
    "label": "ドコモのスマホの買取",
    "desc": "SIMロック・ネットワーク利用制限の確認"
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
    "name": "AQUOS sense3の買取",
    "path": "/android/aquos-sense3/"
  }
]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">AQUOS SENSE3</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          AQUOS sense3の買取｜ドコモ版SH-02Mの仕様と、サポートが終わった端末の売り方
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          {"AQUOS sense3のドコモ版は型番SH-02Mで、2019年11月1日に発売されました。NTTドコモでの故障修理受付とソフトウェアアップデートの配信は終了しており、端末はAndroid 11までの対応です。後継のsense4・sense5Gとは型番で区別できます。本ページは、NTTドコモの公式ページを2026年12月22日に開いて確認したもので、買取店の金額は掲載しておりません。"}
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
          <h2 className="section-title mb-6">AQUOS sense3の買取についてよくある質問</h2>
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
