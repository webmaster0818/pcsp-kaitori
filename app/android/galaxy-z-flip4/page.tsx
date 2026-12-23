import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "Galaxy Z Flip4の買取｜ドコモ版SC-54Cの修理の負担額と2027年9月末の期限、Flip3との違い【2026年12月23日確認】";
const DESC =
  "Galaxy Z Flip4の買取について、ドコモ版SC-54Cの修理受付の終了予定、修理してから売る場合の負担額、サブ画面の大きさが同じFlip3（SC-54B）との見分け方、Android 16までの更新をNTTドコモの公式ページで整理しました（2026年12月23日確認）。";
const PATH = "/android/galaxy-z-flip4/";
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
    "label": "NTTドコモ「Galaxy Z Flip4 SC-54C サポート情報」",
    "url": "https://www.docomo.ne.jp/support/product/sc54c/index.html"
  },
  "dspec": {
    "label": "NTTドコモ「Galaxy Z Flip4 SC-54C サービス・機能とスペック」",
    "url": "https://www.docomo.ne.jp/support/product/sc54c/spec.html"
  },
  "dupd": {
    "label": "NTTドコモ「Galaxy Z Flip4 SC-54Cのソフトウェアアップデート情報」",
    "url": "https://www.docomo.ne.jp/support/product_update/sc54c/"
  },
  "f3sup": {
    "label": "NTTドコモ「Galaxy Z Flip3 5G SC-54B サポート情報」",
    "url": "https://www.docomo.ne.jp/support/product/sc54b/index.html"
  },
  "f3spec": {
    "label": "NTTドコモ「Galaxy Z Flip3 5G SC-54B サービス・機能とスペック」",
    "url": "https://www.docomo.ne.jp/support/product/sc54b/spec.html"
  },
  "f5upd": {
    "label": "NTTドコモ「Galaxy Z Flip5 SC-54Dのソフトウェアアップデート情報」",
    "url": "https://www.docomo.ne.jp/support/product_update/sc54d/"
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
    "h": "修理してから売る場合の、ドコモの負担額",
    "table": {
      "head": [
        "補償サービスの加入",
        "故障受付基本料",
        "修理代金（税込）"
      ],
      "rows": [
        [
          "加入（月額330円〜605円・860円）",
          "無料",
          "上限4,400円"
        ],
        [
          "加入（月額825円〜2,880円。860円を除く）",
          "無料",
          "上限5,500円"
        ],
        [
          "未加入",
          "11,000円（税込）",
          "見積り"
        ]
      ]
    },
    "after": [
      "Androidリペアコーナーで即時修理を受ける場合の金額です。保証対象内の故障であれば無料になります。水濡れや改造などの状態によっては受け付けられないことがあります。未加入の場合は基本料だけで11,000円かかるため、修理の見積もりと、故障したまま売る場合の査定額を比べて決めます。"
    ],
    "src": [
      "rep"
    ]
  },
  {
    "h": "Flip3とは、サブ画面では見分けられません",
    "table": {
      "head": [
        "項目（ドコモ版）",
        "Galaxy Z Flip4（SC-54C）",
        "Galaxy Z Flip3 5G（SC-54B）"
      ],
      "rows": [
        [
          "サブ画面",
          "約1.9インチ（512×260）",
          "約1.9インチ（512×260）"
        ],
        [
          "メイン画面",
          "約6.7インチ",
          "約6.7インチ"
        ],
        [
          "閉じた高さ×幅×厚さ",
          "約85×72×15.9mm",
          "約86×72×15.9mm"
        ],
        [
          "重量",
          "約187g",
          "約184g"
        ],
        [
          "RAM／ROM",
          "8GB／128GB",
          "8GB／128GB"
        ],
        [
          "CPU",
          "Snapdragon 8+ Gen1",
          "Snapdragon 888"
        ],
        [
          "バッテリー",
          "3700mAh",
          "3300mAh"
        ],
        [
          "SIM",
          "nanoSIM／eSIM",
          "nanoSIM"
        ],
        [
          "発売日",
          "2022年9月29日",
          "2021年10月6日"
        ],
        [
          "ドコモの修理受付",
          "2027年9月末で終了予定",
          "終了（一部店舗の即時修理を除く）"
        ]
      ]
    },
    "after": [
      "仕様表の数値から当サイトで計算すると、大きさの差は約1mm、重さの差は約3gで、容量は同じです。外観での判断は難しいため、「設定」の「端末情報」で型番の末尾がCであることを確かめます。サブ画面が約3.4インチの端末は、次の世代のFlip5です。",
      "Flip3は預かり修理が終了していますが、指定の店舗で修理部品を用意できる場合に限り、即時修理に対応すると案内されています。"
    ],
    "src": [
      "dspec",
      "f3spec",
      "dsup",
      "f3sup",
      "rep"
    ]
  },
  {
    "h": "OSの更新はAndroid 16まで、直近の配信は2026年12月10日です",
    "table": {
      "head": [
        "更新開始日",
        "SC-54Cの更新内容"
      ],
      "rows": [
        [
          "2022年12月5日",
          "Android 13に対応"
        ],
        [
          "2024年1月24日",
          "Android 14に対応"
        ],
        [
          "2025年7月7日",
          "Android 15に対応"
        ],
        [
          "2025年11月25日",
          "Android 16に対応"
        ],
        [
          "2026年12月10日",
          "品質改善・セキュリティパッチレベルが2026年11月に（最新）"
        ]
      ]
    },
    "after": [
      "Flip5にはAndroid 17が配信されていますが、SC-54Cの更新履歴にAndroid 17への対応は記載されていません（2026年12月23日確認）。更新は、端末本体のほか、パソコンの「Smart Switch」でも行えます。"
    ],
    "src": [
      "dupd",
      "f5upd"
    ]
  },
  {
    "h": "Galaxy Z Flip4を査定に出す前の点検",
    "numbered": true,
    "cards": [
      {
        "t": "折り目の部分を指でなぞって見る",
        "d": "開いた状態で、画面の中央に線状の表示の乱れや、保護フィルムの浮きがないかを確かめます。浮きがある場合も、はがさずに状態を買取店へ伝えます。"
      },
      {
        "t": "サブ画面を閉じたまま操作する",
        "d": "約1.9インチのサブ画面に時刻や通知が表示され、タッチに反応するかを確認します。メイン画面とは別の部品です。"
      },
      {
        "t": "eSIMの回線を確かめる",
        "d": "Flip3にはなかったeSIMに対応しています。カードの抜き忘れだけでなく、eSIMの移行が済んでいるかも確認します。"
      },
      {
        "t": "本体のデータをすべて移す",
        "d": "microSDカードは使えないため、写真や動画は128GBの本体にあります。移し終えてから消去します。",
        "href": "/guide/data-shokyo/"
      }
    ],
    "src": [
      "dspec"
    ]
  }
];

const faqs = [
  {
    "q": "Galaxy Z Flip4は、いつまでドコモで修理できますか？",
    "a": "SC-54Cの修理受付は、2027年9月末で終了する予定です（2026年12月23日確認）。"
  },
  {
    "q": "ドコモ版のGalaxy Z Flip4に256GBはありますか？",
    "a": "ドコモの仕様表に記載されているROMは128GBです。256GBは、次の世代のFlip5（SC-54D）の容量です。"
  },
  {
    "q": "Galaxy Z Flip4のバッテリーは交換できますか？",
    "a": "ご自身では取り外せません。サポート情報では、故障取扱拠点で本体を預かって交換すると案内されています。"
  },
  {
    "q": "SIMフリー版のGalaxy Z Flip4も、ドコモの即時修理の対象ですか？",
    "a": "国内販売のSIMフリーモデルの対象機種として掲載されているのは、Z FlipシリーズではFlip5・Flip6・Flip7です。Flip4は、ドコモで購入した端末（SC-54C）などが対象です。"
  }
];

const related = [
  {
    "href": "/android/galaxy-z-flip5/",
    "label": "Galaxy Z Flip5の買取",
    "desc": "ドコモ版SC-54Dの修理受付の期限とサブ画面の違い"
  },
  {
    "href": "/android/galaxy-z-flip3/",
    "label": "Galaxy Z Flip3 5Gの買取",
    "desc": "ドコモ版とau版の価格の行と修理受付の終了"
  },
  {
    "href": "/android/galaxy-z-flip6/",
    "label": "Galaxy Z Flip6の買取",
    "desc": "ドコモ版SC-54Eの修理受付の期限とFlip5との違い"
  },
  {
    "href": "/android/galaxy-z-fold4/",
    "label": "Galaxy Z Fold4の買取",
    "desc": "SC-55C・SCG16の価格の行とAndroid 16対応"
  },
  {
    "href": "/situation/kowareta/",
    "label": "壊れた端末の売り方",
    "desc": "画面割れ・電源が入らない端末の受付条件"
  },
  {
    "href": "/android/galaxy/",
    "label": "Galaxyの買取価格の調べ方",
    "desc": "シリーズ別・販路別の件数とSamsung公式の買取り"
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
    "name": "Galaxy Z Flip4の買取",
    "path": "/android/galaxy-z-flip4/"
  }
]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">GALAXY Z FLIP4</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          Galaxy Z Flip4の買取｜修理してから売る場合の負担額と、Flip3（SC-54B）との見分け方
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          {"Galaxy Z Flip4のドコモ版（SC-54C）は、2027年9月末まで修理を受け付ける予定です。ドコモの補償サービスに加入していれば、即時修理の修理代金は上限5,500円（税込）までのため、画面割れなどがある端末は、直してから売る方法も比べられます。前の世代のFlip3はサブ画面の大きさが同じため、型番で区別します。以下は、2026年12月23日にNTTドコモの公式ページで確認した内容です。買取店の金額は扱っていません。"}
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
          <h2 className="section-title mb-6">Galaxy Z Flip4の買取についてよくある質問</h2>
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
