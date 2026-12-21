import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "AQUOS sense5Gの買取｜ドコモ版SH-53Aは修理受付・アップデート配信が終了、Android 13への更新と仕様【2026年12月22日確認】";
const DESC =
  "AQUOS sense5Gの買取について、ドコモ版SH-53Aの発売日（2021年2月5日・2月12日）と仕様、2023年3月2日からのAndroid 13へのOSバージョンアップ、終了した故障修理受付とソフトウェアアップデートの配信を、NTTドコモの公式ページで整理しました（2026年12月22日確認）。";
const PATH = "/android/aquos-sense5g/";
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
    "label": "NTTドコモ「AQUOS sense5G SH-53A サポート情報」",
    "url": "https://www.docomo.ne.jp/support/product/sh53a/"
  },
  "dspec": {
    "label": "NTTドコモ「AQUOS sense5G SH-53A サービス・機能とスペック」",
    "url": "https://www.docomo.ne.jp/support/product/sh53a/spec.html"
  },
  "dupd": {
    "label": "NTTドコモ「AQUOS sense5G SH-53Aのソフトウェアアップデート情報」",
    "url": "https://www.docomo.ne.jp/support/product_update/sh53a/index.html"
  },
  "dos": {
    "label": "NTTドコモ「AQUOS sense5G SH-53Aのソフトウェアアップデート情報（2023年03月02日）」",
    "url": "https://www.docomo.ne.jp/support/product_update/sh53a/20230302.html"
  }
};

type Table = { head: string[]; rows: string[][] };
type Card = { t: string; d: string; href?: string };
type Sec = { h: string; paras?: string[]; table?: Table; cards?: Card[]; numbered?: boolean; after?: string[]; src: string[] };

const sections: Sec[] = [
  {
    "h": "ドコモ版SH-53Aは、故障修理受付とソフトウェアアップデートの配信を終了しています",
    "paras": [
      "NTTドコモのサポート情報では、SH-53Aについて、故障修理受付（オンライン修理を含む）とソフトウェアアップデートの配信などを終了したと案内しています。製品に関する問い合わせも、原則として受け付けていません。"
    ],
    "table": {
      "head": [
        "項目",
        "AQUOS sense5G SH-53A（ドコモの記載）"
      ],
      "rows": [
        [
          "故障修理受付",
          "終了（オンライン修理を含む）"
        ],
        [
          "ソフトウェアアップデートの配信",
          "終了"
        ],
        [
          "発売日（コーラルレッド・スカイブルー・イエローゴールド）",
          "2021年2月5日"
        ],
        [
          "発売日（ライトカッパー・ニュアンスブラック・オリーブシルバー・ライラック）",
          "2021年2月12日"
        ],
        [
          "生産",
          "生産終了"
        ]
      ]
    },
    "after": [
      "色によって発売日が1週間異なりますが、型番はどの色もSH-53Aです。画面割れや電池の消耗がある端末は、ドコモで修理できないため、故障したままの端末を受け付ける買取店の条件を確かめてから申し込みます。"
    ],
    "src": [
      "dsup"
    ]
  },
  {
    "h": "SH-53Aの仕様は、約5.8インチ・RAM 4GB／ROM 64GBです",
    "table": {
      "head": [
        "項目",
        "AQUOS sense5G SH-53A"
      ],
      "rows": [
        [
          "製造メーカー",
          "シャープ株式会社"
        ],
        [
          "ディスプレイ",
          "約5.8インチ（IGZO TFT・Full HD+）"
        ],
        [
          "高さ×幅×厚さ",
          "約148×71×8.9mm（最厚部 約10.2mm）"
        ],
        [
          "重量",
          "約178g"
        ],
        [
          "CPU",
          "Snapdragon 690 5G"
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
          "4570mAh（着脱不可）"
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
      "ドコモの仕様表のOS欄は、2022年6月30日時点の情報としてAndroid 12と記載されています。その後の更新は次の節のとおりです。ROMは64GBの1種類のため、容量で買取店の申し込み項目を選び分ける必要はありません。"
    ],
    "src": [
      "dspec"
    ]
  },
  {
    "h": "Android 13へのOSバージョンアップは、2023年3月2日から提供されました",
    "table": {
      "head": [
        "更新開始日",
        "対応方法",
        "主な内容"
      ],
      "rows": [
        [
          "2023年3月2日",
          "OSバージョンアップ",
          "Android 13に対応、セキュリティパッチレベルが2023年1月に"
        ],
        [
          "2024年7月17日",
          "品質改善",
          "「Clip Now」が動作しない場合がある事象の改善、セキュリティパッチレベルが2024年5月に"
        ]
      ]
    },
    "after": [
      "2024年7月17日の更新は、Android 13へのOSバージョンアップを済ませた端末が対象です。ドコモの案内では、最新のビルド番号は03.00.08で、「設定」→「デバイス情報」→「ビルド番号」で確かめられます。ドコモはソフトウェアアップデートの配信を終了しており、サポート期間の終了後に配信される更新を実施する場合は、利用者の責任で行うよう案内しています。"
    ],
    "src": [
      "dos",
      "dupd",
      "dsup"
    ]
  },
  {
    "h": "AQUOS sense5Gの発送前に済ませること",
    "numbered": true,
    "cards": [
      {
        "t": "型番がSH-53Aかを確かめる",
        "d": "SH-53Aはドコモ版の型番です。ほかの販路のAQUOS sense5Gは型番が異なるため、買取店の申し込みでは端末に表示される型番と同じ項目を選びます。",
        "href": "/android/youryou-kakunin/"
      },
      {
        "t": "ビルド番号を控える",
        "d": "ドコモの案内では最新のビルド番号は03.00.08です。「設定」→「デバイス情報」で確かめられます。"
      },
      {
        "t": "microSDカードとSIMを抜く",
        "d": "SH-53AはmicroSDXCカード（最大1TB）とnanoUIMに対応しています。カードに残った写真や動画は、初期化しても消えません。"
      },
      {
        "t": "Googleアカウントを削除してから初期化する",
        "d": "アカウントが残ったまま初期化すると、次の利用者が設定できない場合があります。",
        "href": "/guide/google-account-android/"
      }
    ],
    "src": [
      "dspec",
      "dupd"
    ]
  }
];

const faqs = [
  {
    "q": "当サイトにAQUOS sense5Gの買取価格はありますか？",
    "a": "買取店の金額は掲載しておりません。各社の公式の価格表で、型番（ドコモ版はSH-53A）が一致する行をご確認ください。"
  },
  {
    "q": "ドコモでAQUOS sense5Gを修理してから売れますか？",
    "a": "NTTドコモは、SH-53Aの故障修理受付（オンライン修理を含む）を終了しています（2026年12月22日確認）。故障がある場合は、故障したままの端末を受け付ける買取店の条件をご確認ください。"
  },
  {
    "q": "AQUOS sense5GはAndroid 13にできますか？",
    "a": "NTTドコモは、SH-53A向けに2023年3月2日からAndroid 13へのOSバージョンアップを提供しました。現在はソフトウェアアップデートの配信を終了しています（2026年12月22日確認）。"
  },
  {
    "q": "バッテリーは自分で交換できますか？",
    "a": "SH-53Aのバッテリー（4570mAh）は着脱できません。ドコモの故障修理受付も終了しています。"
  }
];

const related = [
  {
    "href": "/android/aquos/",
    "label": "AQUOSの買取",
    "desc": "シリーズ別・販路別の件数と、型番で見分ける購入先"
  },
  {
    "href": "/android/aquos-sense4/",
    "label": "AQUOS sense4の買取価格",
    "desc": "型番で分かれる3社の金額と修理受付の状況"
  },
  {
    "href": "/android/aquos-sense6/",
    "label": "AQUOS sense6の買取",
    "desc": "sense6sとの見分け方"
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
    "name": "AQUOS sense5Gの買取",
    "path": "/android/aquos-sense5g/"
  }
]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">AQUOS SENSE5G</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          AQUOS sense5Gの買取｜ドコモ版SH-53Aの修理受付の終了と、売る前に確かめること
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          {"AQUOS sense5Gのドコモ版（型番SH-53A）は、NTTドコモでの故障修理受付とソフトウェアアップデートの配信がすでに終了しています。修理してから売る方法はドコモでは選べないため、売る前に、いまの状態のまま確かめられる項目（型番・ビルド番号・付属品）をそろえておきます。本ページは、NTTドコモの公式ページを2026年12月22日に開いて確認したもので、買取店の金額は掲載しておりません。"}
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
          <h2 className="section-title mb-6">AQUOS sense5Gの買取についてよくある質問</h2>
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
