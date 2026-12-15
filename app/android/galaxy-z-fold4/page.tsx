import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "Galaxy Z Fold4の買取｜SC-55C・SCG16の2件の価格の行と、ドコモ版のAndroid 16対応【2026年12月7日確認】";
const DESC =
  "Galaxy Z Fold4の買取について、ゲオの検索結果（ドコモ版SC-55C・au版SCG16の2件、いずれも256GB）、ネットオフ・にこスマ買取の掲載の形式、ドコモのスペック表とアップデート情報を整理しました。買取店の金額は掲載しておりません（2026年12月7日確認）。";
const PATH = "/android/galaxy-z-fold4/";
const CHECKED = "2026年12月7日";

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
  datePublished: "2026-12-07",
  dateModified: "2026-12-07",
  mainEntityOfPage: `${SITE_URL}${PATH}`,
  author: { "@type": "Organization", name: OPERATOR.name },
  publisher: { "@type": "Organization", name: SITE_NAME },
};

const SRC: Record<string, { label: string; url: string }> = {
  "geo": {
    "label": "ゲオ「Galaxy Z Fold4」の買取価格の検索結果",
    "url": "https://buymobile.geo-online.co.jp/mitsumori/?search1=Galaxy+Z+Fold4"
  },
  "net": {
    "label": "ネットオフ「Galaxy Z Fold4買取」",
    "url": "https://www.netoff.co.jp/mobilebuy/smartphone/galaxy/galaxyz/galaxyzfold4.html"
  },
  "nico": {
    "label": "にこスマ買取「Galaxy Z Fold4の買取価格一覧」",
    "url": "https://www.nicosuma.com/sell/smartphone/galaxy/galaxy-z-fold4"
  },
  "spec": {
    "label": "NTTドコモ「Galaxy Z Fold4 SC-55C サービス・機能とスペック」",
    "url": "https://www.docomo.ne.jp/support/product/sc55c/spec.html"
  },
  "upd": {
    "label": "NTTドコモ「Galaxy Z Fold4 SC-55C 製品アップデート情報」",
    "url": "https://www.docomo.ne.jp/support/product_update/sc55c/"
  }
};

type Table = { head: string[]; rows: string[][] };
type Card = { t: string; d: string; href?: string };
type Sec = { h: string; paras?: string[]; table?: Table; cards?: Card[]; numbered?: boolean; after?: string[]; src: string[] };

const sections: Sec[] = [
  {
    "h": "ゲオの「Galaxy Z Fold4」の検索結果は2件で、ドコモ版とau版の金額は同じでした",
    "paras": [
      "ゲオで「Galaxy Z Fold4」を検索した結果は2件で、ドコモ版SC-55Cとau版SCG16のいずれも256GB・グレイグリーンの行でした。2件の未使用・中古の金額は同じで、中古の下限は上限の80%でした。ソフトバンク版やSIMフリー版の行は表示されませんでした。"
    ],
    "table": {
      "head": [
        "機種（ゲオの表記）",
        "型番",
        "容量",
        "販路・色"
      ],
      "rows": [
        [
          "Galaxy Z Fold4",
          "SC-55C",
          "256GB",
          "docomo（グレイグリーン）"
        ],
        [
          "Galaxy Z Fold4",
          "SCG16",
          "256GB",
          "au/UQ mobile（グレイグリーン）"
        ]
      ]
    },
    "after": [
      "検索結果の絞り込みに表示された色はグレイグリーンのみでした。ほかの色の端末は、行の型番と容量が一致しているかを確かめたうえで、色の違いによる扱いを申し込み前にゲオへご確認ください。"
    ],
    "src": [
      "geo"
    ]
  },
  {
    "h": "Galaxy Z Fold4の価格を掲載している買取の窓口",
    "cards": [
      {
        "t": "ゲオ",
        "d": "ドコモ版SC-55Cとau版SCG16の2件で、いずれも256GBです。未使用と中古で金額が分かれ、中古は上限と下限の幅で表示されています。",
        "href": "/kaitori/geo-kaitori/"
      },
      {
        "t": "ネットオフ",
        "d": "Galaxy Z Fold4のページでは、docomo 256GBとau 256GBを選ぶ形式です。状態は「未開封品」「美品 キズなし」「使用感小 画面キズなし」「キズあり」「目立つキズあり」の5段階で、カラーによる買取価格の違いはないと記載されています。ページに表示された平均買取価格は、docomo版とau版で同じ金額でした。",
        "href": "/kaitori/netoff/"
      },
      {
        "t": "にこスマ買取",
        "d": "256GBの1行で、Aグレード（良品）・Bグレード（本体割れ品）・Cグレード（機能不良品）の3段階の金額が表示されています。キャリアによる金額の変更はなく、付属品の有無で金額は変わらないと記載されています。Aグレードの金額は、ゲオの中古の下限と同じ金額でした。",
        "href": "/kaitori/nicosuma-kaitori/"
      }
    ],
    "after": [
      "にこスマ買取のGalaxyのモデル一覧には、Galaxy Z Fold3 5GとGalaxy Z Fold5は並んでいましたが、Galaxy Z Fold4の名前はありませんでした。Fold4の価格ページ自体は表示されます。"
    ],
    "src": [
      "geo",
      "net",
      "nico"
    ]
  },
  {
    "h": "ドコモ版SC-55Cの仕様とアップデート",
    "paras": [
      "NTTドコモのスペック表では、SC-55Cの発売日は2022年9月29日、製造メーカーはサムスン電子株式会社です。メインディスプレイは約7.6インチ、サブディスプレイは約6.2インチで、microSDには対応していません。",
      "製品アップデート情報では、2025年7月7日にAndroid 15、2025年11月25日にAndroid 16へのOSバージョンアップが提供され、2026年12月1日には品質改善のアップデート（セキュリティパッチレベル2026年10月）が提供されています。2026年12月1日のアップデートの提供期間は「修理受付終了まで」と記載されています。"
    ],
    "table": {
      "head": [
        "項目",
        "ドコモの記載（SC-55C）"
      ],
      "rows": [
        [
          "発売日",
          "2022年9月29日"
        ],
        [
          "RAM／ROM",
          "12GB／256GB"
        ],
        [
          "外部メモリ",
          "microSD非対応"
        ],
        [
          "ディスプレイ",
          "メイン約7.6インチ／サブ約6.2インチ（いずれも有機EL）"
        ],
        [
          "SIM",
          "nanoSIM×1、eSIM×1"
        ],
        [
          "防水",
          "IPX8（防塵は非対応）"
        ],
        [
          "重量",
          "約263g"
        ],
        [
          "OSバージョンアップ",
          "2025年7月7日 Android 15、2025年11月25日 Android 16"
        ],
        [
          "最新のアップデート",
          "2026年12月1日（品質改善・提供期間は修理受付終了まで）"
        ]
      ]
    },
    "src": [
      "spec",
      "upd"
    ]
  },
  {
    "h": "Galaxy Z Fold4を売る前の手順",
    "numbered": true,
    "cards": [
      {
        "t": "型番と容量を確かめる",
        "d": "設定の端末情報で、型番がSC-55C（ドコモ版）かSCG16（au版）かを確かめます。ゲオの行は型番ごとに分かれています。"
      },
      {
        "t": "画面と本体の状態を確かめる",
        "d": "にこスマ買取では本体の割れがBグレード、電源が入らない・ディスプレイが動作しないなどの機能不良がCグレードです。ネットオフは画面のキズ・変色・輝度ムラの有無で状態を分けています。",
        "href": "/situation/kowareta/"
      },
      {
        "t": "Googleアカウントを削除して初期化する",
        "d": "初期化の前にGoogleアカウントを端末から削除しておくと、受け取った側で端末の保護が働くことを避けられます。",
        "href": "/guide/google-account-android/"
      },
      {
        "t": "おサイフケータイの残高を移す",
        "d": "電子マネーやポイントは、初期化の前に移行や残高の確認を済ませます。",
        "href": "/guide/osaifu-keitai/"
      }
    ],
    "src": [
      "geo",
      "net",
      "nico"
    ]
  }
];

const faqs = [
  {
    "q": "当サイトにGalaxy Z Fold4の買取価格は掲載されていますか？",
    "a": "買取店の金額は掲載しておりません。状態や在庫で日々変わるためです。本ページでは、各社の価格ページにどの型番・容量の行があるかと、金額の示し方を整理しています。"
  },
  {
    "q": "ドコモ版とau版で買取の金額は違いますか？",
    "a": "ゲオの検索結果では、SC-55C（ドコモ版）とSCG16（au版）の金額は同じでした。ネットオフの平均買取価格もdocomo版とau版で同じ金額で、にこスマ買取はキャリアによる金額の変更はないと記載しています（2026年12月7日確認）。"
  },
  {
    "q": "画面が割れたGalaxy Z Fold4も売れますか？",
    "a": "にこスマ買取は、本体が割れている端末をBグレード（本体割れ品）として金額を表示しています。ネットオフの状態の区分はキズの程度によるもので、ヒビ割れ・破損は「目立つキズあり」の対象外と記載されています（2026年12月7日確認）。"
  },
  {
    "q": "Galaxy Z Fold4のドコモ版はAndroid 16に対応していますか？",
    "a": "NTTドコモの製品アップデート情報では、SC-55Cは2025年11月25日にAndroid 16へのOSバージョンアップが提供されています（2026年12月7日確認）。"
  }
];

const related = [
  {
    "href": "/android/galaxy/",
    "label": "Galaxyの買取価格の調べ方",
    "desc": "価格一覧のシリーズ別・販路別の内訳"
  },
  {
    "href": "/android/galaxy-z-fold6/",
    "label": "Galaxy Z Fold6の買取",
    "desc": "容量・型番の価格の行と「画面割れ」の行"
  },
  {
    "href": "/android/galaxy-s23/",
    "label": "Galaxy S23の買取",
    "desc": "3つの販路の価格の行と型番の見分け方"
  },
  {
    "href": "/kaitori/geo-kaitori/",
    "label": "ゲオ",
    "desc": "モバイル買取の受付の条件"
  },
  {
    "href": "/guide/google-account-android/",
    "label": "Googleアカウントの削除",
    "desc": "Android端末を手放す前の手順"
  },
  {
    "href": "/situation/kowareta/",
    "label": "壊れた・起動しない端末の売り方",
    "desc": "画面割れ・起動しない端末の売り先"
  },
  {
    "href": "/android/galaxy-z-flip3/",
    "label": "Galaxy Z Flip3 5Gの買取",
    "desc": "ドコモ版SC-54B・au版SCG12の価格の行と終了した修理受付"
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
          { name: "ホーム", path: "/" },
          { name: "Androidスマホの買取", path: "/android/" },
          { name: "Galaxyの買取価格の調べ方", path: "/android/galaxy/" },
          { name: "Galaxy Z Fold4の買取", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">Galaxy Z Fold4</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          Galaxy Z Fold4の買取｜ドコモ版・au版の価格の行と、売る前に確かめる仕様
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          {"Galaxy Z Fold4は、ドコモ版（SC-55C）とau版（SCG16）が販売された折りたたみスマートフォンです。本ページでは、ゲオ・ネットオフ・にこスマ買取の買取価格のページと、NTTドコモのスペック表・製品アップデート情報を2026年12月7日に開いて確認した内容を整理しています。Galaxy Z Fold4の買取店の金額は日々変わるため、当サイトでは掲載しておりません。"}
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
          <h2 className="section-title mb-6">Galaxy Z Fold4の買取についてよくある質問</h2>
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
