import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "Galaxy S10の買取｜ドコモの修理受付は終了、SC-03L・SCV41・SM-G973Cの価格の行とS10+との違い【2026年12月16日確認】";
const DESC =
  "Galaxy S10の買取について、ゲオの検索結果28件に混ざるS10+とGalaxy Tab S10の内訳、型番SC-03L・SCV41・SM-G973Cの扱い、ドコモの修理受付の終了、S10+との仕様の違いを整理しました（2026年12月16日確認）。";
const PATH = "/android/galaxy-s10/";
const CHECKED = "2026年12月16日";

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
  datePublished: "2026-12-16",
  dateModified: "2026-12-16",
  mainEntityOfPage: `${SITE_URL}${PATH}`,
  author: { "@type": "Organization", name: OPERATOR.name },
  publisher: { "@type": "Organization", name: SITE_NAME },
};

const SRC: Record<string, { label: string; url: string }> = {
  "geo": {
    "label": "ゲオ「Galaxy S10」の買取価格の検索結果",
    "url": "https://buymobile.geo-online.co.jp/mitsumori/?search1=Galaxy+S10"
  },
  "nico": {
    "label": "にこスマ買取「Galaxy S10の買取価格一覧」",
    "url": "https://www.nicosuma.com/sell/smartphone/galaxy/galaxy-s10"
  },
  "net": {
    "label": "ネットオフ「Galaxy S10 買取」",
    "url": "https://www.netoff.co.jp/mobilebuy/smartphone/galaxy/galaxys/galaxys10.html"
  },
  "crit": {
    "label": "ネットオフ「買取基準と減額目安」",
    "url": "https://www.netoff.co.jp/mobilebuy/criteria/"
  },
  "d": {
    "label": "NTTドコモ「Galaxy S10 SC-03L サポート情報」",
    "url": "https://www.docomo.ne.jp/support/product/sc03l/"
  },
  "ds": {
    "label": "NTTドコモ「Galaxy S10 SC-03L サービス・機能とスペック」",
    "url": "https://www.docomo.ne.jp/support/product/sc03l/spec.html"
  },
  "dp": {
    "label": "NTTドコモ「Galaxy S10+ SC-04L サービス・機能とスペック」",
    "url": "https://www.docomo.ne.jp/support/product/sc04l/spec.html"
  },
  "dq": {
    "label": "NTTドコモ「Galaxy S10+ SC-04L サポート情報」",
    "url": "https://www.docomo.ne.jp/support/product/sc04l/"
  },
  "do": {
    "label": "NTTドコモ「Galaxy S10+ (Olympic Games Edition) SC-05L サポート情報」",
    "url": "https://www.docomo.ne.jp/support/product/sc05l/"
  }
};

type Table = { head: string[]; rows: string[][] };
type Card = { t: string; d: string; href?: string };
type Sec = { h: string; paras?: string[]; table?: Table; cards?: Card[]; numbered?: boolean; after?: string[]; src: string[] };

const sections: Sec[] = [
  {
    "h": "ゲオで「Galaxy S10」を検索した結果の内訳",
    "table": {
      "head": [
        "表示された機種",
        "型番",
        "件数",
        "S10との金額の比較"
      ],
      "rows": [
        [
          "Galaxy S10",
          "SC-03L（docomo）",
          "3件",
          "—"
        ],
        [
          "Galaxy S10",
          "SCV41（au）",
          "3件",
          "SC-03Lと同じ"
        ],
        [
          "Galaxy S10",
          "SM-G973C（楽天モバイル）",
          "2件",
          "SC-03Lと同じ"
        ],
        [
          "Galaxy S10+",
          "SC-04L・SC-05L（docomo）、SCV42（au）",
          "4件",
          "S10より低い"
        ],
        [
          "Galaxy Tab S10シリーズ",
          "SM-X400・SM-X520・SM-X820・SM-X920ほか",
          "15件",
          "タブレットのため別の機種"
        ],
        [
          "GALAXY Tab S 10.5",
          "SM-T800",
          "1件",
          "タブレットのため別の機種"
        ]
      ]
    },
    "src": [
      "geo"
    ],
    "after": [
      "S10本体は128GBの8件で、型番・色による金額の差はありませんでした。検索結果の先頭にはタブレットのGalaxy Tab S10が表示されるため、機種名に「Tab」や「+」が付いていない行を選びます。"
    ]
  },
  {
    "h": "ドコモ版SC-03Lは、修理とアップデートの提供が終了しています",
    "paras": [
      "NTTドコモの製品別サポート情報には、Galaxy S10 SC-03Lについて「故障修理受付（オンライン修理含む）・ソフトウェアアップデートの配信等を終了しております」と記載されています。S10+のSC-04LとSC-05Lも同じ扱いです。",
      "電池や画面をドコモの修理で直してから売る方法は取れません。ネットオフは、メーカー以外での修理や電池の交換がされているものを減額率60〜80%の区分に挙げており、売る目的で修理に出す前に、現在の状態の見積もりを確かめる順番が適しています。この減額率は、発売から1年以内のAndroid端末の目安です。"
    ],
    "src": [
      "d",
      "dq",
      "do",
      "crit"
    ]
  },
  {
    "h": "Galaxy S10とS10+の仕様の違い（ドコモ版）",
    "table": {
      "head": [
        "項目",
        "Galaxy S10（SC-03L）",
        "Galaxy S10+（SC-04L）"
      ],
      "rows": [
        [
          "発売日",
          "2019年6月1日",
          "2019年6月1日"
        ],
        [
          "高さ×幅",
          "約150mm×約70mm",
          "約158mm×約74mm"
        ],
        [
          "重さ",
          "約158g",
          "約175g"
        ],
        [
          "バッテリー容量",
          "3300mAh",
          "4000mAh"
        ],
        [
          "カラー",
          "プリズムホワイト・プリズムブラック・プリズムブルー",
          "プリズムブラック"
        ]
      ]
    },
    "after": [
      "SC-03LはROM 128GB・RAM 8GBで、microSDXCは512GBまで、SIMはnanoUIMです。ドコモ版のプリズムブルーはS10のみの色で、S10+にはありません。ドコモからは、2019年7月24日に「Galaxy S10+ (Olympic Games Edition)」（SC-05L・Prism White）も発売されています。"
    ],
    "src": [
      "ds",
      "dp",
      "do"
    ]
  },
  {
    "h": "Galaxy S10の価格を調べられる窓口",
    "cards": [
      {
        "t": "にこスマ買取",
        "d": "128GBの1行で、良品・本体割れ品・機能不良品の3つのグレードに金額が付いています。割れや不具合がある端末も行があり、付属品の有無では金額が変わりません。S10+は別のページです。",
        "href": "/kaitori/nicosuma-kaitori/"
      },
      {
        "t": "ネットオフ",
        "d": "「docomo 128GB」と「au 128GB」から選ぶ形式で、楽天モバイル版の選択肢はありませんでした。最低保証の対象と表示され、S10+は別のページに分かれています。",
        "href": "/kaitori/netoff/"
      },
      {
        "t": "ゲオ",
        "d": "3つの販路の行があり、楽天モバイル版も掲載されています。中古の下限は上限の80%です。",
        "href": "/kaitori/geo-kaitori/"
      }
    ],
    "src": [
      "nico",
      "net",
      "geo"
    ]
  },
  {
    "h": "Galaxy S10を売る前の確認",
    "numbered": true,
    "cards": [
      {
        "t": "端末情報で型番を見る",
        "d": "SC-03L・SCV41・SM-G973CならS10です。SC-04L・SC-05L・SCV42はS10+にあたります。"
      },
      {
        "t": "microSDカードを抜く",
        "d": "S10は外部メモリに対応しています。写真の保存先にしていたカードが残っていないことを確かめます。"
      },
      {
        "t": "おサイフケータイの中身を移す",
        "d": "SC-03LはFeliCaに対応しています。ネットオフは、おサイフケータイのメモリが残っている端末を買取の対象外としています。",
        "href": "/guide/osaifu-keitai/"
      },
      {
        "t": "アカウントを外して初期化する",
        "d": "Googleアカウントに加えて、Samsungアカウントを使っている場合はそのサインアウトも済ませます。",
        "href": "/guide/google-account-android/"
      }
    ],
    "src": [
      "geo",
      "ds",
      "crit"
    ]
  }
];

const faqs = [
  {
    "q": "Galaxy S10はまだ修理できますか？",
    "a": "ドコモ版SC-03Lは、故障修理の受付が終了しています（NTTドコモ、2026年12月16日確認）。"
  },
  {
    "q": "Galaxy S10+のほうが高く売れますか？",
    "a": "2026年12月16日のゲオの一覧では、S10+の行はS10の行より低い金額でした。金額は日々変わるため、申し込む前に両方の行をご確認ください。"
  },
  {
    "q": "楽天モバイルで買ったGalaxy S10も売れますか？",
    "a": "ゲオには楽天モバイル版SM-G973Cの行があり、ドコモ版・au版と同じ金額でした。ネットオフの選択肢は、docomoとauの2つです。"
  },
  {
    "q": "当サイトにGalaxy S10の買取価格は掲載されていますか？",
    "a": "掲載しておりません。本ページでは、価格の行の分かれ方と修理の受付状況を整理しています。"
  }
];

const related = [
  { href: "/android/galaxy-s9/", label: "Galaxy S9の買取", desc: "ドコモ版SC-02KとS9+の見分け方" },
  { href: "/android/galaxy-s20/", label: "Galaxy S20の買取", desc: "SC-51A・SCG01の6件が同額の価格の行と修理受付の終了" },
  {
    "href": "/android/galaxy/",
    "label": "Galaxyの買取価格の調べ方",
    "desc": "シリーズごとの価格の行と型番の見方"
  },
  {
    "href": "/android/galaxy-s22/",
    "label": "Galaxy S22の買取",
    "desc": "SC-51C・SCG13とS22 Ultraの見分け方"
  },
  {
    "href": "/android/galaxy-s23/",
    "label": "Galaxy S23の買取",
    "desc": "S23 Ultra・S23 FEとの見分け方"
  },
  {
    "href": "/android/kaitori-kakaku/",
    "label": "スマホの買取価格の調べ方",
    "desc": "各社の価格表示と減額の条件"
  },
  {
    "href": "/guide/docomo-sumaho/",
    "label": "ドコモのスマホの買取",
    "desc": "SIMロック・ネットワーク利用制限の確認"
  },
  {
    "href": "/guide/sumaho-jumyou/",
    "label": "スマホの寿命",
    "desc": "修理受付とアップデートの期間の調べ方"
  },
  {
    "href": "/guide/data-shokyo/",
    "label": "売る前のデータ消去",
    "desc": "Androidの初期化の手順"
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
          { name: "ホーム", path: "/" },
          { name: "Androidスマホの買取", path: "/android/" },
          { name: "Galaxy S10の買取", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">GALAXY S10</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          Galaxy S10の買取｜3つの型番で同じ価格の行と、S10+・Tab S10を取り違えない確認方法
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          {"Galaxy S10は、ドコモ版SC-03L・au版SCV41・楽天モバイル版SM-G973Cの3つの型番があり、ゲオの一覧ではどれも同じ金額でした。画面の大きいGalaxy S10+は、S10より低い金額の別の行です。ドコモは、SC-03Lの故障修理受付とソフトウェアアップデートの配信を終了しています。本ページは、ゲオ・にこスマ買取・ネットオフ・NTTドコモの公式ページを2026年12月16日に開いて確認したもので、買取店の金額は掲載しておりません。"}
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
          <h2 className="section-title mb-6">Galaxy S10の買取についてよくある質問</h2>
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
