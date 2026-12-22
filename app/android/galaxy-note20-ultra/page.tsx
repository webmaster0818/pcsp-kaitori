import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "Galaxy Note20 Ultraの買取｜ドコモ版SC-53Aの修理受付は終了、256GBの仕様とS20との違い【2026年12月23日確認】";
const DESC =
  "Galaxy Note20 Ultraの買取について、ドコモ版SC-53Aの修理受付とアップデート配信の終了、256GB・約6.9インチ・約1億800万画素の仕様、同じ2020年発売のGalaxy S20との違いをNTTドコモの公式ページで整理しました（2026年12月23日確認）。";
const PATH = "/android/galaxy-note20-ultra/";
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
    "label": "NTTドコモ「Galaxy Note20 Ultra 5G SC-53A サポート情報」",
    "url": "https://www.docomo.ne.jp/support/product/sc53a/index.html"
  },
  "dspec": {
    "label": "NTTドコモ「Galaxy Note20 Ultra 5G SC-53A サービス・機能とスペック」",
    "url": "https://www.docomo.ne.jp/support/product/sc53a/spec.html"
  },
  "list": {
    "label": "NTTドコモ「製品別サポート情報（2020年発売機種一覧）」",
    "url": "https://www.docomo.ne.jp/support/product/search_result.html?series=2020"
  },
  "s20spec": {
    "label": "NTTドコモ「Galaxy S20 5G SC-51A サービス・機能とスペック」",
    "url": "https://www.docomo.ne.jp/support/product/sc51a/spec.html"
  }
};

type Table = { head: string[]; rows: string[][] };
type Card = { t: string; d: string; href?: string };
type Sec = { h: string; paras?: string[]; table?: Table; cards?: Card[]; numbered?: boolean; after?: string[]; src: string[] };

const sections: Sec[] = [
  {
    "h": "ドコモの修理受付とアップデートの配信は終了しています",
    "table": {
      "head": [
        "項目",
        "SC-53Aについてのドコモの記載"
      ],
      "rows": [
        [
          "発売日",
          "2020年11月6日"
        ],
        [
          "生産",
          "終了"
        ],
        [
          "故障修理受付",
          "終了（オンライン修理を含む）"
        ],
        [
          "ソフトウェアアップデート",
          "配信等を終了"
        ],
        [
          "OS",
          "Android 10（Android 12対応）"
        ]
      ]
    },
    "after": [
      "バッテリーは着脱できない構造です。電池の減りが早い場合もドコモでの交換はできないため、充電の持ちや膨らみの有無を確かめ、申し込みの際に買取店へ伝えます。OSの記載は、仕様表の2022年8月31日時点の情報です。"
    ],
    "src": [
      "dsup",
      "dspec"
    ]
  },
  {
    "h": "SC-53AがNote20 Ultra、SC-51AとSC-52AはS20シリーズです",
    "table": {
      "head": [
        "ドコモの型番",
        "2020年発売のGalaxy"
      ],
      "rows": [
        [
          "SC-51A",
          "Galaxy S20 5G"
        ],
        [
          "SC-52A",
          "Galaxy S20+ 5G"
        ],
        [
          "SC-53A",
          "Galaxy Note20 Ultra 5G"
        ],
        [
          "SC-54A",
          "Galaxy A51 5G"
        ],
        [
          "SC-41A",
          "Galaxy A41"
        ],
        [
          "SC-42A",
          "Galaxy A21"
        ]
      ]
    },
    "after": [
      "いずれも末尾がAで、数字の部分だけが異なります。「Galaxyの20」と覚えている場合はS20・S20+と混同しやすいため、機種名ではなく型番で申し込みます。"
    ],
    "src": [
      "list"
    ]
  },
  {
    "h": "Galaxy S20より画面が大きく、容量は2倍です",
    "table": {
      "head": [
        "項目（ドコモ版）",
        "Note20 Ultra（SC-53A）",
        "Galaxy S20（SC-51A）"
      ],
      "rows": [
        [
          "ディスプレイ",
          "約6.9インチ",
          "約6.2インチ"
        ],
        [
          "高さ×幅×厚さ",
          "約165×77×8.1mm",
          "約152×69×7.9mm"
        ],
        [
          "重量",
          "約208g",
          "約163g"
        ],
        [
          "RAM／ROM",
          "12GB／256GB",
          "12GB／128GB"
        ],
        [
          "CPU",
          "Snapdragon 865 Plus",
          "Snapdragon 865"
        ],
        [
          "広角カメラ",
          "約1億800万画素",
          "約1200万画素"
        ],
        [
          "望遠カメラ",
          "約1200万画素",
          "約6400万画素"
        ],
        [
          "バッテリー",
          "4500mAh",
          "4000mAh"
        ],
        [
          "防水・防塵",
          "IPX5／IPX8・IP6X",
          "IPX5／IPX8・IP6X"
        ]
      ]
    },
    "after": [
      "Note20 Ultraの最厚部は約10.8mmです。S20より幅が約8mm、高さが約13mm大きいため、2機種を並べれば外観でも区別できます。"
    ],
    "src": [
      "dspec",
      "s20spec"
    ]
  },
  {
    "h": "Note20 Ultraを発送する前の手順",
    "numbered": true,
    "cards": [
      {
        "t": "microSDカードの抜き忘れを防ぐ",
        "d": "SC-53Aは最大1TBのmicroSDXCカードに対応しています。本体の初期化とは別に、カードを取り出して手元で保管します。"
      },
      {
        "t": "画面全体の表示を確かめる",
        "d": "約6.9インチの有機ELの画面に、焼き付きや線状の乱れがないかを、白い画面と黒い画面の両方で確認します。"
      },
      {
        "t": "Secure Folderの中身を確かめる",
        "d": "ドコモの仕様表には、指紋認証で解除できる機能としてSecure folderが記載されています。使っていた場合は、保存したデータも移します。",
        "href": "/guide/data-shokyo/"
      },
      {
        "t": "FeliCaのサービスを移してから初期化する",
        "d": "FeliCaに対応した機種です。電子マネーなどの引き継ぎを済ませてから、アカウントの削除と初期化に進みます。",
        "href": "/guide/osaifu-keitai/"
      }
    ],
    "src": [
      "dspec"
    ]
  }
];

const faqs = [
  {
    "q": "Galaxy Note20 Ultraの買取価格はわかりますか？",
    "a": "本ページには買取店の金額を掲載しておりません。各社の公式の価格表で、「Galaxy Note20 Ultra 5G」または型番SC-53Aの行をご確認ください。"
  },
  {
    "q": "Galaxy Note20 Ultraはドコモで修理できますか？",
    "a": "SC-53Aの故障修理受付は、オンライン修理を含めて終了しています（2026年12月23日確認）。"
  },
  {
    "q": "SC-53Aの容量は何GBですか？",
    "a": "ドコモの仕様表では、ROMは256GB、RAMは12GBです。"
  },
  {
    "q": "ドコモ版のNote20 UltraはSIMロックを解除できますか？",
    "a": "仕様表のSIMロック解除の欄は「対応」です。解除の状況の確かめ方は「ドコモのスマホの買取」のページで説明しています。"
  }
];

const related = [
  {
    "href": "/android/galaxy-s20/",
    "label": "Galaxy S20の買取",
    "desc": "SC-51A・SCG01の価格の行とS20+との違い"
  },
  {
    "href": "/android/galaxy-s23-ultra/",
    "label": "Galaxy S23 Ultraの買取",
    "desc": "型番と容量で分かれる価格の行"
  },
  {
    "href": "/android/galaxy-a51/",
    "label": "Galaxy A51 5Gの買取",
    "desc": "SC-54A・SCG07の価格の行と修理受付の終了"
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
    "name": "Galaxy Note20 Ultraの買取",
    "path": "/android/galaxy-note20-ultra/"
  }
]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">GALAXY NOTE20 ULTRA 5G</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          Galaxy Note20 Ultraの買取｜SC-53Aの仕様と、修理受付が終了した端末の売り方
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          {"ドコモ版のGalaxy Note20 Ultra 5G（SC-53A）は、2020年11月6日に発売された256GBのモデルです。故障修理の受付とソフトウェアアップデートの配信などは終了しているため、不具合のある端末は、ドコモで修理せずに現状のまま売ることになります。本ページは、NTTドコモの公式ページを2026年12月23日に確認した内容で、買取店の金額は掲載していません。"}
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
          <h2 className="section-title mb-6">Galaxy Note20 Ultraの買取についてよくある質問</h2>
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
