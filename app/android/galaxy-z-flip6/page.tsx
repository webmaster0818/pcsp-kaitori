import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "Galaxy Z Flip6の買取｜ドコモ版SC-54Eの修理受付は2029年1月末まで、Flip5との違い【2026年12月23日確認】";
const DESC =
  "Galaxy Z Flip6の買取について、ドコモ版SC-54Eの容量と仕様、折りたたんだ厚さやメモリなどFlip5（SC-54D）との違い、Android 17の配信、修理受付の終了予定をNTTドコモの公式ページで整理しました（2026年12月23日確認）。";
const PATH = "/android/galaxy-z-flip6/";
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
    "label": "NTTドコモ「Galaxy Z Flip6 SC-54E サポート情報」",
    "url": "https://www.docomo.ne.jp/support/product/sc54e/index.html"
  },
  "dspec": {
    "label": "NTTドコモ「Galaxy Z Flip6 SC-54E サービス・機能とスペック」",
    "url": "https://www.docomo.ne.jp/support/product/sc54e/spec.html"
  },
  "dupd": {
    "label": "NTTドコモ「Galaxy Z Flip6 SC-54Eのソフトウェアアップデート情報」",
    "url": "https://www.docomo.ne.jp/support/product_update/sc54e/"
  },
  "f5sup": {
    "label": "NTTドコモ「Galaxy Z Flip5 SC-54D サポート情報」",
    "url": "https://www.docomo.ne.jp/support/product/sc54d/index.html"
  },
  "f5spec": {
    "label": "NTTドコモ「Galaxy Z Flip5 SC-54D サービス・機能とスペック」",
    "url": "https://www.docomo.ne.jp/support/product/sc54d/spec.html"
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
    "h": "修理受付の終了予定は、Flip6が2029年1月末、Flip5が2028年1月末です",
    "table": {
      "head": [
        "機種（ドコモの型番）",
        "発売日",
        "修理受付"
      ],
      "rows": [
        [
          "Galaxy Z Flip6（SC-54E）",
          "2024年7月31日",
          "可能（2029年1月末で終了予定）"
        ],
        [
          "Galaxy Z Flip5（SC-54D）",
          "2023年9月1日",
          "可能（2028年1月末で終了予定）"
        ]
      ]
    },
    "after": [
      "どちらも生産は終了しています。店頭で修理するAndroidリペアコーナーの対象機種にも、2機種とも掲載されています。バッテリーの交換は、故障取扱拠点で本体を預かる方法です。"
    ],
    "src": [
      "dsup",
      "f5sup",
      "rep"
    ]
  },
  {
    "h": "開いた大きさは同じで、メモリとカメラの画素数が異なります",
    "table": {
      "head": [
        "項目（ドコモ版）",
        "Galaxy Z Flip6（SC-54E）",
        "Galaxy Z Flip5（SC-54D）"
      ],
      "rows": [
        [
          "開いた状態",
          "約165×72×6.9mm",
          "約165×72×6.9mm"
        ],
        [
          "閉じた状態",
          "約85×72×14.9mm",
          "約85×72×15.1mm"
        ],
        [
          "重量",
          "約187g",
          "約187g"
        ],
        [
          "メイン／サブの画面",
          "約6.7インチ／約3.4インチ",
          "約6.7インチ／約3.4インチ"
        ],
        [
          "RAM／ROM",
          "12GB／256GB",
          "8GB／256GB"
        ],
        [
          "広角カメラ",
          "約5000万画素",
          "約1200万画素"
        ],
        [
          "バッテリー",
          "4000mAh",
          "3700mAh"
        ],
        [
          "防水／防塵",
          "IPX8／IP4X",
          "IPX8／防塵の対応なし"
        ]
      ]
    },
    "after": [
      "重さと画面の大きさが同じため、手に持った感覚では区別しにくい2機種です。型番の末尾がEならFlip6、DならFlip5です。IP4Xは1mm以上の固体に対する保護性能で、ドコモは1mmより小さい塵や砂に対する防塵性能はないと注記しています。"
    ],
    "src": [
      "dspec",
      "f5spec"
    ]
  },
  {
    "h": "Android 17は2026年10月27日から配信されています",
    "table": {
      "head": [
        "更新開始日",
        "内容"
      ],
      "rows": [
        [
          "2025年6月23日",
          "Android 15に対応"
        ],
        [
          "2025年11月11日",
          "Android 16に対応"
        ],
        [
          "2026年10月27日",
          "Android 17に対応"
        ],
        [
          "2026年11月25日",
          "セキュリティパッチレベルが2026年10月に"
        ],
        [
          "2026年12月2日",
          "セキュリティパッチレベルが2026年11月に（最新）"
        ]
      ]
    },
    "after": [
      "更新は手動で行います。「設定」の「ソフトウェア更新」から確認でき、提供期間は修理受付の終了までと記載されています。"
    ],
    "src": [
      "dupd"
    ]
  },
  {
    "h": "折りたたみ端末を査定に出す前の手順",
    "numbered": true,
    "cards": [
      {
        "t": "閉じた状態でサブ画面を確かめる",
        "d": "約3.4インチのサブ画面の表示と操作を確認します。続けて本体を開き、メイン画面の折り目の周辺に表示の乱れがないかを見ます。"
      },
      {
        "t": "端末情報でSC-54Eかどうかを確認する",
        "d": "Galaxy Z Fold6のドコモ版はSC-55Eで、数字が1つ違います。"
      },
      {
        "t": "本体に保存したデータを移す",
        "d": "外部メモリには対応していません。写真や動画は、クラウドやパソコンへ移してから消去します。",
        "href": "/guide/data-shokyo/"
      },
      {
        "t": "eSIMと電子マネーを移行する",
        "d": "eSIMの回線と、おサイフケータイのサービスは、それぞれ引き継ぎの手続きが必要です。",
        "href": "/guide/osaifu-keitai/"
      }
    ],
    "src": [
      "dspec",
      "rep"
    ]
  }
];

const faqs = [
  {
    "q": "Galaxy Z Flip6の買取価格は掲載していますか？",
    "a": "買取店の金額は掲載しておりません。各社の公式の価格表で、型番SC-54Eの行をご確認ください。"
  },
  {
    "q": "Galaxy Z Flip6の容量は何GBですか？",
    "a": "ドコモ版SC-54Eの仕様表では、ROMは256GB、RAMは12GBです（2026年12月23日確認）。"
  },
  {
    "q": "SIMフリー版のGalaxy Z Flip6もドコモで修理できますか？",
    "a": "Androidリペアコーナーでは、国内販売のSIMフリーモデル（ドコモ以外のキャリア販売製品を除く）のGalaxy Z Flip6を、指定の7店舗で受け付けています。"
  },
  {
    "q": "画面が割れたGalaxy Z Flip6は売れますか？",
    "a": "受付の可否は買取店によって異なります。「壊れた端末の売り方」のページで、受付条件を確認できます。"
  }
];

const related = [
  { href: "/android/galaxy-z-flip5/", label: "Galaxy Z Flip5の買取", desc: "ドコモ版SC-54Dの修理受付の期限とFlip4との違い" },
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
    "href": "/android/galaxy-z-fold7/",
    "label": "Galaxy Z Fold7の買取",
    "desc": "ドコモ版の仕様と確認の手順"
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
    "href": "/guide/google-account-android/",
    "label": "Googleアカウントの削除",
    "desc": "Android端末を手放す前の手順"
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
    "name": "Galaxy Z Flip6の買取",
    "path": "/android/galaxy-z-flip6/"
  }
]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">GALAXY Z FLIP6</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          Galaxy Z Flip6の買取｜SC-54Eの修理受付の期限と、Flip5との見分け方
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          {"ドコモ版のGalaxy Z Flip6（SC-54E）は2024年7月31日に発売され、現在は生産終了です。修理受付は2029年1月末で終了する予定で、Flip5（SC-54D）の2028年1月末より1年長くなっています。容量は256GBの1種類です。本ページは、NTTドコモの公式ページを2026年12月23日に確認した内容で、買取店の金額は掲載していません。"}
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
          <h2 className="section-title mb-6">Galaxy Z Flip6の買取についてよくある質問</h2>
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
