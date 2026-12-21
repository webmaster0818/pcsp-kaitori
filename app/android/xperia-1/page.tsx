import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "Xperia 1の買取｜ドコモ版SO-03Lは修理受付が終了、4K有機ELの仕様とXperia 1 V・VIとの違い【2026年12月22日確認】";
const DESC =
  "初代Xperia 1の買取について、ドコモ版SO-03Lの発売日（2019年6月14日）と仕様（約6.5インチ4K有機EL・RAM 6GB／ROM 64GB）、終了した故障修理受付とソフトウェアアップデートの配信、終了したFOMAとの関係をNTTドコモの公式ページで整理しました（2026年12月22日確認）。";
const PATH = "/android/xperia-1/";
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
    "label": "NTTドコモ「Xperia 1 SO-03L サポート情報」",
    "url": "https://www.docomo.ne.jp/support/product/so03l/"
  },
  "dspec": {
    "label": "NTTドコモ「Xperia 1 SO-03L サービス・機能とスペック」",
    "url": "https://www.docomo.ne.jp/support/product/so03l/spec.html"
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
    "h": "ドコモ版SO-03Lは2019年6月14日発売で、故障修理受付は終了しています",
    "paras": [
      "NTTドコモのサポート情報では、SO-03Lは生産終了で、故障修理受付（オンライン修理を含む）とソフトウェアアップデートの配信などを終了したと案内しています。製品に関する問い合わせも、原則として受け付けていません。"
    ],
    "table": {
      "head": [
        "項目",
        "Xperia 1 SO-03L（ドコモの記載）"
      ],
      "rows": [
        [
          "発売日",
          "2019年6月14日"
        ],
        [
          "製造メーカー",
          "ソニーモバイルコミュニケーションズ株式会社"
        ],
        [
          "故障修理受付",
          "終了（オンライン修理を含む）"
        ],
        [
          "ソフトウェアアップデートの配信",
          "終了"
        ],
        [
          "OS",
          "Android 9（Android 11対応）"
        ]
      ]
    },
    "after": [
      "ドコモの仕様表では、発売時のOSはAndroid 9で、Android 11に対応したと記載されています。売る前に「設定」の端末情報でAndroidのバージョンを確かめておくと、買取店の申し込みで状態を伝えやすくなります。"
    ],
    "src": [
      "dsup",
      "dspec"
    ]
  },
  {
    "h": "SO-03Lの仕様は、約6.5インチの4K有機EL・RAM 6GB／ROM 64GBです",
    "table": {
      "head": [
        "項目",
        "Xperia 1 SO-03L"
      ],
      "rows": [
        [
          "ディスプレイ",
          "約6.5インチ（有機EL・4K 1644×3840）"
        ],
        [
          "高さ×幅×厚さ",
          "約167×72×8.2mm（最厚部 約9.0mm）"
        ],
        [
          "重量",
          "約178g"
        ],
        [
          "CPU",
          "Snapdragon855"
        ],
        [
          "メモリ",
          "RAM 6GB／ROM 64GB"
        ],
        [
          "外部メモリ",
          "microSDXC（最大512GB）"
        ],
        [
          "バッテリー",
          "3200mAh（着脱不可）"
        ],
        [
          "USB",
          "USB Type-C（USB3.1 SuperSpeed Gen1）"
        ],
        [
          "イヤホンマイクジャック",
          "なし"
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
      "ドコモの仕様表に記載されたROMは64GBの1種類です。イヤホンマイクジャックの項目は「-」（非搭載）と記載されています。"
    ],
    "src": [
      "dspec"
    ]
  },
  {
    "h": "3G（FOMA）は2026年3月31日に提供が終了しています",
    "paras": [
      "SO-03Lの仕様表には、LTE・PREMIUM 4Gに加えて3G（FOMAハイスピード）の項目があります。NTTドコモは、FOMAとiモードのサービスを2026年3月31日に終了したと案内しています。SO-03LはVoLTEに対応しているため、ドコモの回線では4G（LTE）で通話・通信を行います。"
    ],
    "src": [
      "dspec",
      "term"
    ]
  },
  {
    "h": "Xperia 1の発送前に済ませること",
    "numbered": true,
    "cards": [
      {
        "t": "型番がSO-03Lかを確かめる",
        "d": "Xperia 1 V・Xperia 1 VIなど、名称に「Xperia 1」を含む後継機は型番が異なります。設定アプリの端末情報で型番を確かめます。",
        "href": "/android/youryou-kakunin/"
      },
      {
        "t": "IMEIを控える",
        "d": "ネットワーク利用制限の確認や、買取店とのやり取りで使う15桁の番号です。",
        "href": "/guide/imei-shirabekata/"
      },
      {
        "t": "microSDカードとSIMを抜く",
        "d": "SO-03LはmicroSDXCカード（最大512GB）とnanoUIMに対応しています。"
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
    "q": "当サイトにXperia 1の買取価格はありますか？",
    "a": "買取店の金額は掲載しておりません。各社の公式の価格表で、型番（ドコモ版はSO-03L）が一致する行をご確認ください。"
  },
  {
    "q": "Xperia 1とXperia 1 Vは同じ機種ですか？",
    "a": "別の機種です。初代Xperia 1のドコモ版は型番SO-03Lで、2019年6月14日に発売されました（2026年12月22日確認）。Xperia 1 Vは別のページで整理しています。"
  },
  {
    "q": "ドコモでXperia 1を修理できますか？",
    "a": "NTTドコモは、SO-03Lの故障修理受付（オンライン修理を含む）を終了しています（2026年12月22日確認）。"
  },
  {
    "q": "Xperia 1はAndroid 11にできますか？",
    "a": "NTTドコモの仕様表では、SO-03LはAndroid 9で発売され、Android 11に対応したと記載されています。現在はソフトウェアアップデートの配信を終了しています（2026年12月22日確認）。"
  }
];

const related = [
  {
    "href": "/android/xperia/",
    "label": "Xperiaの買取",
    "desc": "シリーズ別の件数と型番で行を選ぶ方法"
  },
  {
    "href": "/android/xperia-xz2/",
    "label": "Xperia XZ2の買取",
    "desc": "ドコモ版SO-03Kの4色の仕様と同梱品"
  },
  {
    "href": "/android/xperia-1-v/",
    "label": "Xperia 1 Vの買取",
    "desc": "キャリア版256GBとSIMフリー版512GBの価格の行"
  },
  {
    "href": "/android/xperia-1-vi/",
    "label": "Xperia 1 VIの買取",
    "desc": "メモリと容量で3段に分かれるXQ-EC44の価格の行"
  },
  {
    "href": "/guide/docomo-sumaho/",
    "label": "ドコモのスマホの買取",
    "desc": "SIMロック・ネットワーク利用制限の確認"
  },
  {
    "href": "/guide/google-account-android/",
    "label": "Googleアカウントの削除",
    "desc": "Androidを初期化する前の手順"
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
    "name": "Xperia 1の買取",
    "path": "/android/xperia-1/"
  }
]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">XPERIA 1</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          Xperia 1（初代）の買取｜ドコモ版SO-03Lの仕様と、修理受付が終わった端末を売る前の確認
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          {"Xperia 1（初代）は、NTTドコモでは型番SO-03Lとして2019年6月14日に発売された機種です。後継のXperia 1 VやXperia 1 VIとは別の機種のため、買取店に申し込む際は名称だけでなく型番で区別します。SO-03Lは、ドコモでの故障修理受付とソフトウェアアップデートの配信が終了しています。本ページは、NTTドコモの公式ページを2026年12月22日に開いて確認したもので、買取店の金額は掲載しておりません。"}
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
          <h2 className="section-title mb-6">Xperia 1の買取についてよくある質問</h2>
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
