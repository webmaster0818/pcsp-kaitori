import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "Galaxy Z Flip5の買取｜ドコモ版SC-54Dは2028年1月末まで修理受付、Flip4との違い【2026年12月23日確認】";
const DESC =
  "Galaxy Z Flip5の買取について、ドコモ版SC-54Dの容量、サブ画面の大きさで見分けるFlip4（SC-54C）との違い、2026年11月に始まったAndroid 17の配信、修理受付の終了予定をNTTドコモの公式ページで整理しました（2026年12月23日確認）。";
const PATH = "/android/galaxy-z-flip5/";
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
    "label": "NTTドコモ「Galaxy Z Flip5 SC-54D サポート情報」",
    "url": "https://www.docomo.ne.jp/support/product/sc54d/index.html"
  },
  "dspec": {
    "label": "NTTドコモ「Galaxy Z Flip5 SC-54D サービス・機能とスペック」",
    "url": "https://www.docomo.ne.jp/support/product/sc54d/spec.html"
  },
  "dupd": {
    "label": "NTTドコモ「Galaxy Z Flip5 SC-54Dのソフトウェアアップデート情報」",
    "url": "https://www.docomo.ne.jp/support/product_update/sc54d/"
  },
  "f4sup": {
    "label": "NTTドコモ「Galaxy Z Flip4 SC-54C サポート情報」",
    "url": "https://www.docomo.ne.jp/support/product/sc54c/index.html"
  },
  "f4spec": {
    "label": "NTTドコモ「Galaxy Z Flip4 SC-54C サービス・機能とスペック」",
    "url": "https://www.docomo.ne.jp/support/product/sc54c/spec.html"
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
    "h": "Flip4との違いは、サブ画面の大きさと容量に表れます",
    "table": {
      "head": [
        "項目（ドコモ版）",
        "Galaxy Z Flip5（SC-54D）",
        "Galaxy Z Flip4（SC-54C）"
      ],
      "rows": [
        [
          "サブ画面",
          "約3.4インチ（748×720）",
          "約1.9インチ（512×260）"
        ],
        [
          "メイン画面",
          "約6.7インチ",
          "約6.7インチ"
        ],
        [
          "閉じた厚さ",
          "約15.1mm",
          "約15.9mm"
        ],
        [
          "重量",
          "約187g",
          "約187g"
        ],
        [
          "RAM／ROM",
          "8GB／256GB",
          "8GB／128GB"
        ],
        [
          "CPU",
          "Snapdragon 8 Gen 2 Mobile Platform for Galaxy",
          "Snapdragon 8+ Gen1"
        ],
        [
          "バッテリー",
          "3700mAh",
          "3700mAh"
        ],
        [
          "広角・超広角カメラ",
          "約1200万画素・約1200万画素",
          "約1200万画素・約1200万画素"
        ],
        [
          "発売日",
          "2023年9月1日",
          "2022年9月29日"
        ]
      ]
    },
    "after": [
      "重さ、メイン画面の大きさ、カメラの画素数は同じです。ドコモ版の容量は機種ごとに1種類のため、機種を特定できれば容量も決まります。次の世代のFlip6との比較は「Galaxy Z Flip6の買取」のページに掲載しています。"
    ],
    "src": [
      "dspec",
      "f4spec"
    ]
  },
  {
    "h": "修理受付は、Flip4より4か月長い2028年1月末までの予定です",
    "table": {
      "head": [
        "項目",
        "Flip5（SC-54D）",
        "Flip4（SC-54C）"
      ],
      "rows": [
        [
          "生産",
          "終了",
          "終了"
        ],
        [
          "修理受付の終了予定",
          "2028年1月末",
          "2027年9月末"
        ],
        [
          "Androidリペアコーナー",
          "対象機種に掲載",
          "対象機種に掲載"
        ],
        [
          "バッテリーの交換",
          "本体を預かって交換",
          "本体を預かって交換"
        ]
      ]
    },
    "after": [
      "リペアコーナーは、一部のドコモショップに併設された修理の窓口です。基板の交換が必要な修理などは、預かり修理の案内になる場合があります。画面や開閉部に不具合がある場合は、修理の見積もりと、現状のまま売る場合の条件を比べて判断します。"
    ],
    "src": [
      "dsup",
      "f4sup",
      "rep"
    ]
  },
  {
    "h": "Android 17は2026年11月24日に配信が始まりました",
    "table": {
      "head": [
        "更新開始日",
        "SC-54Dの更新内容"
      ],
      "rows": [
        [
          "2023年12月5日",
          "Android 14に対応"
        ],
        [
          "2025年6月26日",
          "Android 15に対応"
        ],
        [
          "2025年11月19日",
          "Android 16に対応"
        ],
        [
          "2026年11月24日",
          "Android 17に対応"
        ],
        [
          "2026年12月2日",
          "品質改善・セキュリティパッチレベルが2026年11月に（最新）"
        ]
      ]
    },
    "after": [
      "自動更新には対応していないため、更新するには「設定」の「ソフトウェア更新」から操作します。最新の更新の提供期間は「修理受付終了まで」と記載されています。"
    ],
    "src": [
      "dupd"
    ]
  },
  {
    "h": "Galaxy Z Flip5を査定に出す前に確かめること",
    "numbered": true,
    "cards": [
      {
        "t": "サブ画面と型番の両方で機種を確認する",
        "d": "約3.4インチのサブ画面を確認したうえで、「設定」の「端末情報」でSC-54Dの表示を確かめます。末尾がCであればFlip4です。"
      },
      {
        "t": "防塵に対応していない点を踏まえて状態を見る",
        "d": "防水はIPX8ですが、仕様表の防塵の欄は「-」です。開閉部に砂やほこりが付いていないか、開閉の動きに引っかかりがないかを確認します。"
      },
      {
        "t": "写真と動画を本体の外へ移す",
        "d": "microSDカードは使えません。256GBの本体に保存したデータは、消去の前に別の場所へ移します。",
        "href": "/guide/data-shokyo/"
      },
      {
        "t": "nanoSIMを抜き、eSIMの回線も移す",
        "d": "nanoSIMとeSIMを1回線ずつ使える機種です。カードを抜いても、eSIMの回線は端末に残ります。"
      }
    ],
    "src": [
      "dspec",
      "dsup"
    ]
  }
];

const faqs = [
  {
    "q": "Galaxy Z Flip5の買取価格は掲載していますか？",
    "a": "買取店の金額は掲載しておりません。各社の公式の価格表で、型番SC-54Dの行をご確認ください。"
  },
  {
    "q": "ドコモ版のGalaxy Z Flip5に512GBはありますか？",
    "a": "ドコモの仕様表に記載されているROMは256GBです（2026年12月23日確認）。"
  },
  {
    "q": "SIMフリー版のGalaxy Z Flip5もドコモの店頭で修理できますか？",
    "a": "Androidリペアコーナーでは、国内販売のSIMフリーモデル（ドコモ以外のキャリア販売製品を除く）のGalaxy Z Flip5を、指定の7店舗で受け付けています。"
  },
  {
    "q": "ドコモのGalaxy Z Flip5の修理受付はいつ終了しますか？",
    "a": "2028年1月末で終了する予定です。終了後は、故障した端末をドコモで直してから売る方法が選べなくなります。"
  }
];

const related = [
  { href: "/android/galaxy-z-flip4/", label: "Galaxy Z Flip4の買取", desc: "ドコモ版SC-54Cの修理の負担額とFlip3との違い" },
  {
    "href": "/android/galaxy-z-flip6/",
    "label": "Galaxy Z Flip6の買取",
    "desc": "ドコモ版SC-54Eの修理受付の期限とFlip5との違い"
  },
  {
    "href": "/android/galaxy-z-flip3/",
    "label": "Galaxy Z Flip3 5Gの買取",
    "desc": "ドコモ版とau版の価格の行と修理受付の終了"
  },
  {
    "href": "/android/galaxy-z-fold6/",
    "label": "Galaxy Z Fold6の買取",
    "desc": "容量・型番の価格の行と画面割れの行"
  },
  {
    "href": "/android/galaxy/",
    "label": "Galaxyの買取価格の調べ方",
    "desc": "シリーズ別・販路別の件数とSamsung公式の買取り"
  },
  {
    "href": "/situation/kowareta/",
    "label": "壊れた端末の売り方",
    "desc": "画面割れ・電源が入らない端末の受付条件"
  },
  {
    "href": "/guide/osaifu-keitai/",
    "label": "おサイフケータイの移行",
    "desc": "初期化の前に済ませる順番"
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
    "name": "Galaxy Z Flip5の買取",
    "path": "/android/galaxy-z-flip5/"
  }
]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">GALAXY Z FLIP5</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          Galaxy Z Flip5の買取｜サブ画面で見分けるFlip4との違いと、SC-54Dの修理受付の期限
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          {"Galaxy Z Flip5のドコモ版は型番がSC-54Dで、容量は256GBです。閉じたときに外側へ表示されるサブ画面が約3.4インチあり、約1.9インチのFlip4（SC-54C）とは外観で区別できます。生産は終了していますが、ドコモの修理受付は2028年1月末まで続く予定です。本ページは、NTTドコモの公式ページを2026年12月23日に確認した内容で、買取店の金額は掲載していません。"}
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
          <h2 className="section-title mb-6">Galaxy Z Flip5の買取についてよくある質問</h2>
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
