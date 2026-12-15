import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "HPパソコンの買取｜買取店の対象メーカーの記載、ゲオの検索結果23件の内訳、日本HPの無償回収の対象【2026年12月7日確認】";
const DESC =
  "HP（日本HP）のパソコンを売る前に確認したい、買取店の対象メーカーの記載（PC WRAP・パソコン工房）、ゲオの「HP」の検索結果23件のうちHP製品は3件という内訳、売らない場合の日本HPの回収（2003年10月以降出荷の個人向けPCはマークの有無に関わらず追加費用なし）を整理しました（2026年12月7日確認）。";
const PATH = "/pc/hp/";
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
  "wrap": {
    "label": "PC WRAP「パソコン買取」",
    "url": "https://purchase.pcwrap.com/"
  },
  "pck": {
    "label": "パソコン工房「宅配買取」",
    "url": "https://www.pc-koubou.jp/kaitori/re/"
  },
  "geo": {
    "label": "ゲオ「HP」の買取価格の検索結果",
    "url": "https://buymobile.geo-online.co.jp/mitsumori/?search1=HP"
  },
  "hp": {
    "label": "日本HP「個人向けPCのリサイクル（個人のお客様）」",
    "url": "https://jp.ext.hp.com/hp-information/supplies-recycling/hardware/"
  },
  "pl": {
    "label": "パソコン3R推進協会「メーカー等受付窓口一覧」",
    "url": "https://www.pc3r.jp/home/partner_list.html"
  }
};

type Table = { head: string[]; rows: string[][] };
type Card = { t: string; d: string; href?: string };
type Sec = { h: string; paras?: string[]; table?: Table; cards?: Card[]; numbered?: boolean; after?: string[]; src: string[] };

const sections: Sec[] = [
  {
    "h": "HPを対象メーカーに挙げているのはPC WRAPとパソコン工房です",
    "paras": [
      "PC WRAPの査定依頼フォームでは、メーカー名の選択肢にHPがあります。パソコン工房の宅配買取の買取商品一覧でも、「Windowsパソコン（10以降のOS搭載機種）」の欄にHPの名称があります。",
      "ゲオのモバイル買取で「HP」を検索した結果は23件でしたが、HP製品はAndroidタブレットのHP SlateBook10 x2の3件のみでした。HPのノートパソコン・デスクトップパソコンは、ゲオの検索結果には表示されません。"
    ],
    "table": {
      "head": [
        "買取店",
        "HPの扱い（各社ページの記載）",
        "受付の方法"
      ],
      "rows": [
        [
          "PC WRAP",
          "査定依頼フォームのメーカー名にHP",
          "宅配のみ（直接持ち込みの受付なし）"
        ],
        [
          "パソコン工房",
          "買取商品一覧の「Windowsパソコン（10以降のOS搭載機種）」にHP",
          "宅配買取"
        ],
        [
          "ゲオ",
          "検索結果23件のうちHP製品はSlateBook10 x2の3件",
          "モバイル買取（スマートフォン・タブレット）"
        ]
      ]
    },
    "src": [
      "wrap",
      "pck",
      "geo"
    ]
  },
  {
    "h": "ゲオの「HP」の検索結果23件の内訳",
    "paras": [
      "ゲオの検索結果には、HP以外のメーカーの機種も表示されます。23件のうちHP製品は3件で、残りの20件はHEADWOLF・Apple・ASUSの機種でした。"
    ],
    "table": {
      "head": [
        "表示された機種（ゲオの表記）",
        "件数",
        "HP製品か"
      ],
      "rows": [
        [
          "HP SlateBook10 x2（64GB・16GB、Wi-Fiモデル）",
          "3件",
          "HP製品"
        ],
        [
          "HEADWOLF のタブレット（HPad・FPadなど）",
          "5件",
          "他社製品"
        ],
        [
          "iPhone12・iPhone11 Pro Max・iPad Pro 12.9インチ 第3世代",
          "13件",
          "他社製品（Apple）"
        ],
        [
          "AirPods Pro 第3世代（型番MFHP4J）",
          "1件",
          "他社製品（Apple）"
        ],
        [
          "MeMOPad7 ME572CL",
          "1件",
          "他社製品（ASUS）"
        ]
      ]
    },
    "after": [
      "ゲオで売れるかどうかを調べる際は、メーカー名だけでなく、端末の正式な製品名で検索してください。"
    ],
    "src": [
      "geo"
    ]
  },
  {
    "h": "PC WRAPの宅配買取の条件",
    "paras": [
      "PC WRAPは、査定額が3,001円以上の場合は送料無料・着払いで受け付け、3,000円以下の場合は元払いでの発送を求めています。着払いで送った場合は、送料を査定額から相殺するとしています。",
      "古い機種や非メーカー品、故障しているパソコンも買取の対象としており、査定依頼の際にCPU・HDD・メモリなどの詳細なスペックを知らせるよう案内しています。CRT（ブラウン管）モニタ、プリンター、ルーター、マザーボードやメモリ・ストレージなどのパーツ類は買取の対象外です。引き取ったパソコンは、最初にデータ消去作業を行うとしています。"
    ],
    "src": [
      "wrap"
    ]
  },
  {
    "h": "売らない場合は、日本HPの個人向けPCのリサイクルに申し込めます",
    "paras": [
      "日本HPは、2003年10月以降に出荷された個人向けPC製品（Spectre、ENVY、Pavilion、HP（個人向け）、OMEN、VICTUS、Omni）について、PCリサイクルマークの有無に関わらず追加費用の負担なくリサイクルを受け付けるとしています。申し込みフォームのPCリサイクルマークの項目では、ラベルがない場合も「リサイクルマークあり」を選ぶよう案内しています。",
      "法人向けパソコン（Proシリーズ、Eliteシリーズなど）を個人が家庭で使っていた場合も、同じ個人向けの申し込みページから申し込みます。反対に、個人向けパソコンを法人が使っていた場合は、法人のお客様のページから申し込みます。"
    ],
    "table": {
      "head": [
        "項目",
        "日本HPの記載"
      ],
      "rows": [
        [
          "回収の対象",
          "ノートブックPC、デスクトップPC（本体）、一体型PC、液晶・CRTモニター、付属のアクセサリ（キーボード、マウスなど）。CompaqブランドとDECブランドを含む"
        ],
        [
          "対象外",
          "ワークステーション、プリンター、スキャナ、サーバーなど。PC付属の取扱説明書・CD-ROMなども対象外"
        ],
        [
          "データ",
          "回収したPCはハードディスクに穴をあけて破壊。データの削除は利用者の責任"
        ],
        [
          "問い合わせ",
          "パソコン3R推進協会内 パソコンリサイクル受付センター（044-540-0576、平日10:00〜17:00）"
        ]
      ]
    },
    "src": [
      "hp",
      "pl"
    ]
  },
  {
    "h": "HPのパソコンを売る前の手順",
    "numbered": true,
    "cards": [
      {
        "t": "製品名と型番を控える",
        "d": "PC WRAPの査定依頼では、メーカー・型番・動作状態・外観の状態・付属品の有無などを入力します。HPのパソコンは、本体のラベルや底面に製品名が記載されています。"
      },
      {
        "t": "OSのバージョンを確かめる",
        "d": "パソコン工房の買取商品一覧の対象は「10以降のOS搭載機種」です。",
        "href": "/pc/"
      },
      {
        "t": "データを消去する",
        "d": "買取店がデータ消去を行う場合でも、手放す前に自分で初期化しておくと、手元を離れたあとの心配を減らせます。日本HPの回収でも、データの削除は利用者の責任とされています。",
        "href": "/guide/pc-storage-shokyo/"
      },
      {
        "t": "付属品をそろえる",
        "d": "PC WRAPの査定依頼では、キーボード・付属品の有無も入力項目です。"
      }
    ],
    "src": [
      "wrap",
      "pck",
      "hp"
    ]
  }
];

const faqs = [
  {
    "q": "当サイトにHPパソコンの買取価格は掲載されていますか？",
    "a": "買取店の金額は掲載しておりません。構成と状態で分かれ、日々更新されるためです。本ページでは、各社の対象の記載と、売らない場合の回収の窓口を整理しています。"
  },
  {
    "q": "ゲオでHPのノートパソコンは売れますか？",
    "a": "ゲオのモバイル買取で「HP」を検索した結果は23件で、HP製品はAndroidタブレットのHP SlateBook10 x2の3件のみでした（2026年12月7日確認）。パソコンは、パソコンの買取を受け付けている会社の条件をご確認ください。"
  },
  {
    "q": "PCリサイクルマークがないHPのパソコンは有料ですか？",
    "a": "日本HPは、2003年10月以降に出荷された個人向けPC製品は、PCリサイクルマークの有無に関わらず追加費用の負担なくリサイクルを受け付けるとしています。対象のシリーズはSpectre、ENVY、Pavilion、HP（個人向け）、OMEN、VICTUS、Omniです（2026年12月7日確認）。"
  },
  {
    "q": "会社で使っていたHPのパソコンは個人向けの回収に出せますか？",
    "a": "日本HPのページでは、法人が利用していた個人向けパソコンは個人向けの仕組みの対象外で、法人のお客様のページから申し込むよう案内しています（2026年12月7日確認）。"
  }
];

const related = [
  {
    "href": "/pc/",
    "label": "Windows PC・ノートPCの買取",
    "desc": "データ消去の責任と売却前の判断"
  },
  {
    "href": "/pc/dell/",
    "label": "DELL（デル）の買取",
    "desc": "対象に挙げる買取店の記載と回収の窓口"
  },
  {
    "href": "/pc/lenovo/",
    "label": "Lenovo（レノボ）の買取",
    "desc": "PCの受付状況とタブレットの価格一覧の内訳"
  },
  {
    "href": "/pc/dynabook/",
    "label": "dynabook（ダイナブック）の買取",
    "desc": "買取店の「東芝」の記載とメーカー回収"
  },
  {
    "href": "/kaitori/pcwrap/",
    "label": "PC WRAP（ピーシーラップ）",
    "desc": "送料・返送料・入金・データ消去の条件"
  },
  {
    "href": "/guide/pc-storage-shokyo/",
    "label": "PCのストレージ消去",
    "desc": "売却前のデータ消去の方法"
  },
  {
    "href": "/situation/kowareta/",
    "label": "壊れた・起動しない端末の売り方",
    "desc": "起動しないPCのデータリスクと処分先"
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
          { name: "HPパソコンの買取", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">HP</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          HPパソコンの買取｜買取店ごとの対象の記載と、売らない場合の日本HPの回収
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          {"HP（日本HP）のパソコンは、買取店の対象メーカーとして名前が挙がっている一方、スマートフォン中心の買取店では検索してもHP製品がほとんど表示されません。本ページでは、PC WRAP、パソコン工房、ゲオ、日本HP、パソコン3R推進協会の公式ページを2026年12月7日に開いて確認した内容を整理しています。HPパソコンの買取店の金額は当サイトでは掲載しておりません。"}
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
          <h2 className="section-title mb-6">HPパソコンの買取についてよくある質問</h2>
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
