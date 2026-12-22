import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "AQUOS wish5の買取｜ドコモ版SH-52Fの仕様とwish4との違い、Android 16対応【2026年12月22日確認】";
const DESC =
  "AQUOS wish5の買取について、ドコモ版SH-52Fの発売日（2025年6月26日）と仕様、AQUOS wish4（SH-52E）との違い、Android 16への更新、修理受付の状況をNTTドコモの公式ページで整理しました（2026年12月22日確認）。";
const PATH = "/android/aquos-wish5/";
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
    "label": "NTTドコモ「AQUOS wish5 SH-52F サポート情報」",
    "url": "https://www.docomo.ne.jp/support/product/sh52f/index.html"
  },
  "dspec": {
    "label": "NTTドコモ「AQUOS wish5 SH-52F スペックとサービス・機能」",
    "url": "https://www.docomo.ne.jp/product/sh52f/spec.html"
  },
  "dprod": {
    "label": "NTTドコモ「AQUOS wish5 SH-52F」",
    "url": "https://www.docomo.ne.jp/product/sh52f/"
  },
  "dupd": {
    "label": "NTTドコモ「AQUOS wish5 SH-52Fのソフトウェアアップデート情報」",
    "url": "https://www.docomo.ne.jp/support/product_update/sh52f/"
  },
  "w4": {
    "label": "NTTドコモ「AQUOS wish4 SH-52E サービス・機能とスペック」",
    "url": "https://www.docomo.ne.jp/support/product/sh52e/spec.html"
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
    "h": "SH-52FはROM 64GBの1種類で、microSDカードを使えます",
    "table": {
      "head": [
        "項目",
        "AQUOS wish5 SH-52F"
      ],
      "rows": [
        [
          "発売日",
          "2025年6月26日"
        ],
        [
          "製造メーカー",
          "シャープ株式会社"
        ],
        [
          "メモリ",
          "RAM 4GB／ROM 64GB"
        ],
        [
          "外部メモリ",
          "microSDXC（最大2TB）"
        ],
        [
          "ディスプレイ",
          "約6.6インチ（TFT・HD+）"
        ],
        [
          "高さ×幅×厚さ",
          "約166×76×8.8mm"
        ],
        [
          "重量",
          "約187g"
        ],
        [
          "CPU",
          "Dimensity 6300"
        ],
        [
          "バッテリー",
          "5000mAh（着脱不可）"
        ],
        [
          "ワイヤレス充電（Qi）",
          "非対応（仕様表は「-」）"
        ]
      ]
    },
    "after": [
      "ドコモ版の容量は1種類のため、申し込みで容量の行を迷うことはありません。色はミソラ・ナデシコ・ワカバ・ユキ・スミが製品ページに載っており、このうちスミを除く4色は生産終了と案内されています。"
    ],
    "src": [
      "dspec",
      "dprod",
      "dsup"
    ]
  },
  {
    "h": "wish4（SH-52E）との差は、CPUと防水の等級に表れます",
    "table": {
      "head": [
        "項目（ドコモ版）",
        "wish5（SH-52F）",
        "wish4（SH-52E）"
      ],
      "rows": [
        [
          "発売日",
          "2025年6月26日",
          "2024年7月4日"
        ],
        [
          "画面",
          "約6.6インチ・HD+",
          "約6.6インチ・HD+"
        ],
        [
          "メモリ",
          "RAM 4GB／ROM 64GB",
          "RAM 4GB／ROM 64GB"
        ],
        [
          "CPU",
          "Dimensity 6300",
          "Dimensity 700"
        ],
        [
          "防水",
          "IPX5／IPX8／IPX9",
          "IPX5／IPX8"
        ],
        [
          "重量",
          "約187g",
          "約190g"
        ],
        [
          "microSDXC",
          "最大2TB",
          "最大1TB"
        ]
      ]
    },
    "after": [
      "高さは約1mm、重さは約3gしか変わりません。ケースを付けたままでは区別しにくいため、「設定」の「デバイス情報」で型番を見ます。"
    ],
    "src": [
      "dspec",
      "w4"
    ]
  },
  {
    "h": "Android 16への更新は、2026年3月2日に始まりました",
    "paras": [
      "NTTドコモは、SH-52F向けのAndroid 16へのOSバージョンアップを2026年3月2日から提供しています。最新の更新は2026年11月25日の品質改善で、セキュリティパッチレベルが2026年10月になり、ビルド番号は02.00.09です。"
    ],
    "after": [
      "新しいソフトウェアは自動でダウンロードされ、午前2時から6時の間に書き換えられます。更新の提供期間は修理受付の終了までです。"
    ],
    "src": [
      "dupd"
    ]
  },
  {
    "h": "修理受付は可能、店頭即時修理の窓口は1店舗に限られます",
    "paras": [
      "ドコモのサポート情報は、SH-52Fを「修理受付可能」と表示しています。その場で修理するAndroidリペアコーナーでは、AQUOS wish5の受付はドコモショップルミネ池袋店のみです。"
    ],
    "after": [
      "近くに窓口がない場合は、直さずに故障品として受け付ける買取店を探す方法もあります。"
    ],
    "src": [
      "dsup",
      "rep"
    ]
  },
  {
    "h": "AQUOS wish5を発送する前に",
    "numbered": true,
    "cards": [
      {
        "t": "microSDカードを抜く",
        "d": "本体が64GBのため、写真をカードに保存している場合があります。カードは手元に残します。",
        "href": "/guide/data-shokyo/"
      },
      {
        "t": "ジュニアモードの設定を見直す",
        "d": "SH-52Fには、使うアプリや時間を保護者が管理できるジュニアモードがあります。お子さまが使っていた端末は、管理の設定が残っていないかを確かめます。"
      },
      {
        "t": "Googleアカウントを削除する",
        "d": "家族のアカウントで使っていた場合も、登録しているすべてのアカウントを外してから初期化します。",
        "href": "/guide/google-account-android/"
      },
      {
        "t": "付属品の有無を確かめる",
        "d": "ドコモの製品ページは、本機種の同梱品はないと記しています。充電器がなくても、購入時から欠けたことにはなりません。"
      }
    ],
    "src": [
      "dprod",
      "dspec"
    ]
  }
];

const faqs = [
  {
    "q": "AQUOS wish5の買取価格は掲載していますか？",
    "a": "掲載していません。各社の公式の価格表で、ドコモ版の型番SH-52Fが一致する行をご確認ください。"
  },
  {
    "q": "AQUOS wish5に充電器は付属していましたか？",
    "a": "ドコモ版SH-52Fの同梱品はありません。充電には別売のACアダプタが必要と案内されています（2026年12月22日確認）。"
  },
  {
    "q": "AQUOS wish5はAndroid 16に対応していますか？",
    "a": "対応しています。NTTドコモは2026年3月2日からOSバージョンアップを提供しています。"
  },
  {
    "q": "AQUOS wish5はワイヤレス充電に対応していますか？",
    "a": "ドコモの仕様表では、ワイヤレス充電（Qi）の欄は「-」です。"
  }
];

const related = [
  {
    "href": "/android/aquos-wish4/",
    "label": "AQUOS wish4の買取",
    "desc": "5つの型番15件の価格の行と修理受付の期限"
  },
  {
    "href": "/android/aquos-wish2/",
    "label": "AQUOS wish2の買取",
    "desc": "SH-51C・SHG08・A204SHの価格一覧"
  },
  {
    "href": "/android/aquos/",
    "label": "AQUOSの買取",
    "desc": "シリーズ別に型番で価格の行を選ぶ方法"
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
    "href": "/guide/imei-shirabekata/",
    "label": "IMEIの調べ方",
    "desc": "＊＃06＃・設定画面・SIMトレイ・外箱での確認"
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
    "name": "AQUOS wish5の買取",
    "path": "/android/aquos-wish5/"
  }
]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">AQUOS WISH5</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          AQUOS wish5の買取｜SH-52Fの仕様と、wish4との見分け方
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          {"AQUOS wish5のドコモ版は型番SH-52Fで、2025年6月26日に発売されました。前の世代のAQUOS wish4とは画面サイズもメモリも同じため、型番で区別するのが確実です。2026年12月22日時点でドコモの修理受付は可能とされ、終了予定の時期は表示されていません。同日にNTTドコモの公式ページを確認した内容で、買取店の金額は掲載していません。"}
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
          <h2 className="section-title mb-6">AQUOS wish5の買取についてよくある質問</h2>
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
