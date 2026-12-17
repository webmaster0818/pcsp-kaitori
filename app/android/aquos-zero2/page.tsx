import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import SoftbankStopNote from "@/components/SoftbankStopNote";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "AQUOS zero2の買取｜SH-01M・SHV47・906SHの価格の行、修理受付が終了した端末の売り方【2026年12月17日確認】";
const DESC =
  "AQUOS zero2の買取について、パソコン工房の価格表5件の型番・色、zero6・zero5G basicとの比較、ドコモ版の修理受付とアップデートの終了、microSD非対応端末のデータ移行を整理しました（2026年12月17日確認）。";
const PATH = "/android/aquos-zero2/";
const CHECKED = "2026年12月17日";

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
  datePublished: "2026-12-17",
  dateModified: "2026-12-17",
  mainEntityOfPage: `${SITE_URL}${PATH}`,
  author: { "@type": "Organization", name: OPERATOR.name },
  publisher: { "@type": "Organization", name: SITE_NAME },
};

const SRC: Record<string, { label: string; url: string }> = {
  "kb": {
    "label": "パソコン工房「Androidスマートフォン 買取価格表」",
    "url": "https://www.pc-koubou.jp/kaitori/re/androidsmartphone_pricelist.html"
  },
  "note": {
    "label": "パソコン工房「タブレット端末・スマートフォンの買取に関する注意事項」",
    "url": "https://www.pc-koubou.jp/kaitori/re/tabletcheck.html"
  },
  "guide": {
    "label": "パソコン工房「買取のお申し込みについて」",
    "url": "https://www.pc-koubou.jp/kaitori/re/shop_guide_kaitori.html"
  },
  "sell": {
    "label": "パソコン工房「Android端末を売る前に、これだけはやっておこう」",
    "url": "https://www.pc-koubou.jp/kaitori/re/android_sell.html"
  },
  "d": {
    "label": "NTTドコモ「AQUOS zero2 SH-01M サポート情報」",
    "url": "https://www.docomo.ne.jp/support/product/sh01m/"
  },
  "ds": {
    "label": "NTTドコモ「AQUOS zero2 SH-01M サービス・機能とスペック」",
    "url": "https://www.docomo.ne.jp/support/product/sh01m/spec.html"
  }
};

type Table = { head: string[]; rows: string[][] };
type Card = { t: string; d: string; href?: string };
type Sec = { h: string; paras?: string[]; table?: Table; cards?: Card[]; numbered?: boolean; after?: string[]; src: string[] };

const sections: Sec[] = [
  {
    "h": "AQUOS zero2の5件は、3社とも同じ金額です",
    "table": {
      "head": [
        "型番",
        "販売元",
        "アストロブラック",
        "ミスティホワイト"
      ],
      "rows": [
        [
          "SH-01M",
          "docomo",
          "あり",
          "あり"
        ],
        [
          "SHV47",
          "au",
          "あり",
          "あり"
        ],
        [
          "906SH",
          "SoftBank",
          "あり",
          "行なし"
        ]
      ]
    },
    "after": [
      "価格表では「docomo対応端末」のように販売元ごとの表記で、「SIMフリー」の文字はありません。国内版SIMフリーの行もありませんでした。"
    ],
    "src": [
      "kb"
    ]
  },
  {
    "h": "zeroシリーズでは、zero6より低くzero5G basicより高い行です",
    "table": {
      "head": [
        "機種",
        "zero2を1とした上限価格",
        "型番"
      ],
      "rows": [
        [
          "AQUOS zero5G basic",
          "0.5",
          "A002SH"
        ],
        [
          "AQUOS zero5G basic DX",
          "0.5",
          "SHG02"
        ],
        [
          "AQUOS zero2",
          "1",
          "SH-01M・SHV47・906SH"
        ],
        [
          "AQUOS zero6",
          "1.75",
          "SHG04・A102SH・SH-RM18"
        ]
      ]
    },
    "after": [
      "zero5G basicは名称の数字が大きいものの、zero2の半分の金額でした。機種名の数字の順に高くなるわけではありません。比率は当サイトで計算したものです。"
    ],
    "src": [
      "kb"
    ]
  },
  {
    "h": "ドコモ版SH-01Mは、修理もアップデートも受けられません",
    "paras": [
      "NTTドコモは、SH-01Mの故障修理受付（オンライン修理を含む）とソフトウェアアップデートの配信等を終了したと案内しています。製品に関する問い合わせも、原則として受け付けていません。",
      "パソコン工房では、電源が入らない端末や、故障で正常に動作しない端末は買取の対象外です。直してから売ることが難しいため、使わなくなった時点での売却が現実的です。"
    ],
    "src": [
      "d",
      "guide",
      "note"
    ]
  },
  {
    "h": "microSDカードが使えないため、データの移行が先になります",
    "paras": [
      "SH-01Mは、microSD・microSDHC・microSDXCのいずれにも対応していません。写真や動画はすべて本体の256GBに保存されているため、初期化の前にクラウドやパソコンへ移します。"
    ],
    "table": {
      "head": [
        "項目",
        "SH-01Mの仕様"
      ],
      "rows": [
        [
          "発売日",
          "2020年1月30日"
        ],
        [
          "サイズ・重量",
          "約158×74×8.8mm（最厚部 約9.5mm）・約141g"
        ],
        [
          "画面",
          "約6.4インチ・有機EL・Full HD+"
        ],
        [
          "メモリ",
          "RAM 8GB／ROM 256GB"
        ],
        [
          "電池",
          "3,130mAh・着脱不可"
        ],
        [
          "OS",
          "Android 10（Android 11対応）"
        ],
        [
          "SIM",
          "nanoUIM・SIMロック解除対応"
        ],
        [
          "USB",
          "Type-C・イヤホンマイクジャックなし"
        ],
        [
          "防水・防塵",
          "IPX5／IPX8・IP6X"
        ]
      ]
    },
    "src": [
      "ds"
    ]
  },
  {
    "h": "状態に合わせた手放し方",
    "cards": [
      {
        "t": "正常に動く場合",
        "d": "店舗への持ち込みが向いています。宅配では、上限価格が1点12,000円以上という送料無料の条件に届かないため、1台だけでは送料の負担が生じます。",
        "href": "/kaitori/pc-koubou/"
      },
      {
        "t": "画面の破損や水濡れがある場合",
        "d": "パソコン工房の買取の対象には当てはまりません。傷の程度で迷う場合は、送る前に問い合わせます。"
      },
      {
        "t": "電源が入らない場合",
        "d": "故障品を受け付ける買取店か、回収の窓口を利用します。",
        "href": "/situation/kowareta/"
      },
      {
        "t": "買取を断られた場合",
        "d": "小型家電の回収や、携帯電話ショップの回収で処分します。",
        "href": "/guide/sumaho-shobun/"
      }
    ],
    "src": [
      "guide",
      "note",
      "ds"
    ]
  },
  {
    "h": "査定に出す前の作業",
    "numbered": true,
    "cards": [
      {
        "t": "充電できるかを確かめる",
        "d": "長く使っていない端末は、電池が切れて起動しないことがあります。充電がなく動作を確認できない端末は、買取の対象外です。"
      },
      {
        "t": "契約していたSIMカードを探す",
        "d": "パソコン工房は、登録時のSIMカードを持つ契約者本人以外は、おサイフケータイのICアプリを削除できないと説明しています。",
        "href": "/guide/osaifu-keitai/"
      },
      {
        "t": "ネットワーク利用制限を調べる",
        "d": "SH-01Mはドコモ、SHV47はau、906SHはソフトバンクの確認ページを使います。"
      },
      {
        "t": "初期化してSIMカードを抜く",
        "d": "アカウントを外してから消去します。SIMカードは引き取りの対象になりません。",
        "href": "/guide/google-account-android/"
      }
    ],
    "src": [
      "note",
      "sell"
    ]
  }
];

const faqs = [
  {
    "q": "AQUOS zero2はまだ買い取ってもらえますか？",
    "a": "パソコン工房の価格表に、SH-01M・SHV47・906SHの行があります（2026年12月17日確認）。ただし、ソフトバンク版の906SHは買取の受付が一時停止中のため、再開まで申し込めません。正常に動作することなどの条件があります。"
  },
  {
    "q": "SIMロックを解除したほうがよいですか？",
    "a": "SH-01MはSIMロック解除に対応しています。価格表には解除済みの行がなく、金額への影響は確認できませんでした。"
  },
  {
    "q": "外箱がなくても売れますか？",
    "a": "パソコン工房は、外箱・内箱の欠品による減額は行っていないとしています。充電器などの付属品が欠けている場合は、減額の対象です。"
  },
  {
    "q": "当サイトにAQUOS zero2の買取価格はありますか？",
    "a": "掲載しておりません。公式の価格表で、型番の一致する行をご確認ください。"
  }
];

const related = [
  {
    "href": "/android/aquos-zero6/",
    "label": "AQUOS zero6の買取",
    "desc": "au・ソフトバンク・楽天モバイル版の価格の行"
  },
  {
    "href": "/android/aquos/",
    "label": "AQUOSの買取",
    "desc": "シリーズ別・販路別の内訳と型番の見分け方"
  },
  {
    "href": "/android/aquos-sense4/",
    "label": "AQUOS sense4の買取",
    "desc": "価格の行と型番の確認"
  },
  {
    "href": "/guide/sumaho-jumyou/",
    "label": "スマホの寿命",
    "desc": "買い替えの時期の考え方"
  },
  {
    "href": "/guide/data-shokyo/",
    "label": "売る前のデータ消去",
    "desc": "Androidの初期化の手順"
  },
  {
    "href": "/kaitori/pc-koubou/",
    "label": "パソコン工房の買取",
    "desc": "手数料・送料と申し込みの条件"
  },
  {
    "href": "/android/kaitori-kakaku/",
    "label": "スマホの買取価格の調べ方",
    "desc": "各社の価格表示と減額の条件"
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
          { name: "AQUOS zero2の買取", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">AQUOS ZERO2</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          AQUOS zero2の買取｜5件の価格の行と、修理受付が終わった端末を売る前の確認
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          {"AQUOS zero2は、ドコモ版が2020年1月30日に発売された約141gのスマートフォンで、現在も買取の価格表に掲載があります。パソコン工房では、ドコモ・au・ソフトバンク版の5件が同じ金額でした。ドコモ版は修理とアップデートが終了しているため、動作するうちに査定を受けることが大切です。本ページは、パソコン工房とNTTドコモの公式ページを2026年12月17日に開いて確認したもので、買取店の金額は掲載しておりません。"}
        </p>

        <SoftbankStopNote />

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
          <h2 className="section-title mb-6">AQUOS zero2の買取についてよくある質問</h2>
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
