import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "レッツノート（Let's note）の買取｜対象に名前がある買取店と、リカバリーでのSSD消去・売らない場合の回収窓口【2026年12月6日確認】";
const DESC =
  "パナソニックのレッツノート（Let's note）を売る前に確認したい、買取店の対象メーカーの記載（パソコン工房・PC WRAP）、Windows 10のサポート終了、パナソニック コネクトのリカバリーイメージでのSSD消去、売らない場合のPCリサイクルの窓口を整理しました（2026年12月6日確認）。";
const PATH = "/pc/letsnote/";
const CHECKED = "2026年12月6日";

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
  datePublished: "2026-12-06",
  dateModified: "2026-12-06",
  mainEntityOfPage: `${SITE_URL}${PATH}`,
  author: { "@type": "Organization", name: OPERATOR.name },
  publisher: { "@type": "Organization", name: SITE_NAME },
};

const SRC: Record<string, { label: string; url: string }> = {
  "rec": {
    "label": "パナソニック コネクト パソコンサポート「リサイクル情報」",
    "url": "https://jp-pc-support.connect.panasonic.com/supplement/recycle"
  },
  "w11": {
    "label": "パナソニック コネクト パソコンサポート「Windows 11 サポート情報」",
    "url": "https://jp-pc-support.connect.panasonic.com/windows/11"
  },
  "pck": {
    "label": "パソコン工房「宅配買取」",
    "url": "https://www.pc-koubou.jp/kaitori/re/"
  },
  "wrap": {
    "label": "PC WRAP「パソコン買取」",
    "url": "https://www.pcwrap.com/purchase/"
  },
  "pl": {
    "label": "パソコン3R推進協会「メーカー等受付窓口一覧」",
    "url": "https://www.pc3r.jp/home/partner_list.html"
  },
  "ms": {
    "label": "Microsoft Learn「Windows 10 Home and Pro」ライフサイクル",
    "url": "https://learn.microsoft.com/ja-jp/lifecycle/products/windows-10-home-and-pro"
  }
};

type Table = { head: string[]; rows: string[][] };
type Card = { t: string; d: string; href?: string };
type Sec = { h: string; paras?: string[]; table?: Table; cards?: Card[]; numbered?: boolean; after?: string[]; src: string[] };

const sections: Sec[] = [
  {
    "h": "パソコン工房とPC WRAPは、対象メーカーにPanasonicを挙げています",
    "paras": [
      "パソコン工房の宅配買取は、買取商品一覧の「Windowsパソコン（10以降のOS搭載機種）」に、SONY・富士通・NEC・東芝・Panasonic・HP・lenovo・ASUS・Acer等を掲載しています。PC WRAPの査定依頼フォームでも、メーカー名の選択肢にPanasonicがあります。",
      "レッツノートの名称そのものは、どちらのページにも記載がありませんでした。メーカー名の記載で対象を確かめ、型番（CF-で始まる品番）を控えてから申し込みます。"
    ],
    "table": {
      "head": [
        "買取店",
        "対象の記載",
        "受付の方法",
        "送料などの条件"
      ],
      "rows": [
        [
          "パソコン工房",
          "Windowsパソコン（10以降のOS搭載機種）にPanasonicを掲載",
          "宅配買取（本人確認書類が必要）",
          "手数料・送料無料の条件は同社の宅配買取のページに記載"
        ],
        [
          "PC WRAP",
          "査定依頼フォームのメーカー名にPanasonic",
          "宅配のみ（直接持ち込みの受付なし）",
          "査定額3,001円以上は送料無料・着払い、3,000円以下は元払い"
        ]
      ]
    },
    "src": [
      "pck",
      "wrap"
    ]
  },
  {
    "h": "Windows 10のままのレッツノートは、パソコン工房の対象の確認が必要です",
    "paras": [
      "Microsoftのライフサイクルのページでは、Windows 10 Home・Proのサポートは2025年10月14日に終了しています。パソコン工房の対象は「10以降のOS搭載機種」と記載されていますが、Windows 10のままの機種の扱いは、申し込み前にパソコン工房へご確認ください。",
      "パナソニック コネクトのパソコンサポートは、Windows 10からWindows 11へのアップグレード／アップデートに関する情報を「Windows 11 サポート情報」のページで案内しています。アップグレードの際は、このページを必ず確認するよう記載されています。"
    ],
    "src": [
      "ms",
      "pck",
      "w11"
    ]
  },
  {
    "h": "レッツノートを売る前の手順",
    "numbered": true,
    "cards": [
      {
        "t": "型番を控える",
        "d": "PC WRAPの査定依頼では、メーカー・型番・動作状態・外観の状態・付属品の有無などを入力します。メーカーや型番がわかる書類やメモを用意しておくよう案内されています。"
      },
      {
        "t": "バックアップを取り、Officeの再インストールに備える",
        "d": "パナソニック コネクトのパソコンサポートは、Microsoft Officeの再インストールの手順をPDFで案内しています。新しいパソコンで使う場合に備えて、プロダクトキーやアカウントを確かめておきます。",
        "href": "/guide/data-shokyo/"
      },
      {
        "t": "リカバリーディスクでSSDのデータを消去する",
        "d": "パナソニック コネクトのリカバリーイメージダウンロードサービスでは、リカバリーディスクを作成でき、リカバリーディスクを使ってSSDのデータを消去することもできると案内されています。",
        "href": "/guide/pc-storage-shokyo/"
      },
      {
        "t": "付属品をそろえる",
        "d": "PC WRAPは、マウス・キーボード・リカバリーCD等の付属品の同梱を求めています。ACアダプターなど購入時の付属品をまとめておきます。"
      }
    ],
    "src": [
      "wrap",
      "w11"
    ]
  },
  {
    "h": "売らない場合は、パナソニック コネクトのPCリサイクルを利用できます",
    "paras": [
      "パナソニック コネクトは、家庭用パソコン・ディスプレイと事業系パソコン・ディスプレイのリサイクルを、一般社団法人パソコン3R推進協会（PC3R）のスキームで運営しています。家庭用パソコンの回収申込みは、パソコン3R推進協会のサイトで受け付けています。",
      "PCリサイクルマークは2003年10月以降に販売された家庭向けパソコンに貼付されており、マークの付いたパソコンは回収再資源化費用の負担なく廃棄できます。マークは本体裏面（底面）の品番や製造番号が記載されたバーコード付近に表示されています。パソコン3R推進協会の受付窓口一覧では、パナソニック コネクト（株）の問い合わせ窓口はパソコンリサイクル受付センター（電話044-540-0576、月〜金10:00〜17:00）です。"
    ],
    "src": [
      "rec",
      "pl"
    ]
  }
];

const faqs = [
  {
    "q": "当サイトにレッツノートの買取価格は掲載されていますか？",
    "a": "買取店の価格は掲載しておりません。型番・構成・状態で分かれ、日々更新されるためです。本ページでは、各社の対象の記載と、売る前の準備・回収の窓口を整理しています。"
  },
  {
    "q": "法人名義のレッツノートはどう処分しますか？",
    "a": "パナソニック コネクトのリサイクル情報では、法人名義のパソコンは事業系パソコンリサイクルの申込み方法を案内しています。事業系PCリサイクルでは「資産滅却報告書」を発行しているとしています（2026年12月6日確認）。"
  },
  {
    "q": "SSDやHDDを交換したレッツノートもリサイクルできますか？",
    "a": "パナソニック コネクトのFAQでは、部品が交換されていても同社が販売したパソコンであればリサイクル可能としています。ただし、改造や分解をして元の外観を保っていないものは受け付けられない場合があるとしています（2026年12月6日確認）。"
  },
  {
    "q": "リサイクルに出したパソコンのHDDはどう扱われますか？",
    "a": "パナソニック コネクトのFAQでは、パソコンリサイクルでハードディスク（HDD）の物理破壊を実施しているとしています（2026年12月6日確認）。"
  }
];

const related = [
  {
    "href": "/pc/",
    "label": "Windows PC・ノートPCの買取",
    "desc": "データ消去の責任と売却前の判断"
  },
  {
    "href": "/pc/vaio/",
    "label": "VAIOの買取",
    "desc": "ソニー製とVAIO株式会社製の見分け方と回収窓口"
  },
  {
    "href": "/pc/lenovo/",
    "label": "Lenovo（レノボ）の買取",
    "desc": "PCの受付状況とタブレットの価格一覧の内訳"
  },
  {
    "href": "/pc/dell/",
    "label": "DELL（デル）の買取",
    "desc": "買取店ごとの対象の記載とゲオの検索結果、回収の窓口"
  },
  {
    "href": "/guide/pc-storage-shokyo/",
    "label": "PCのストレージ消去",
    "desc": "売却前のデータ消去の方法"
  },
  {
    "href": "/kaitori/pcwrap/",
    "label": "PC WRAP（ピーシーラップ）",
    "desc": "送料・返送料・入金・データ消去の条件"
  },
  {
    "href": "/situation/houjin/",
    "label": "法人のPC・スマホの処分",
    "desc": "データ消去証明と台数対応の確認事項"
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
          { name: "Windows PC・ノートPCの買取", path: "/pc/" },
          { name: "レッツノート（Let's note）の買取", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">LET'S NOTE</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          レッツノート（Let's note）の買取｜買取店の対象メーカーの記載と、売る前のデータ消去・回収の窓口
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          {"レッツノートは、パナソニック コネクト株式会社のパソコンサポートが案内しているノートパソコンです。本ページでは、パナソニック コネクト、パソコン3R推進協会、パソコン工房、PC WRAP、Microsoftの公式ページを2026年12月6日に開いて確認した内容を整理しています。レッツノートの買取店の金額は当サイトでは掲載しておりません。"}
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
          <h2 className="section-title mb-6">レッツノートの買取についてよくある質問</h2>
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
