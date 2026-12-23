import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "Pixel 10の買取｜楽天モバイル版・SIMフリー版とキャリア版で分かれる価格の行、10a・10 Proとの違い【2026年12月16日確認】";
const DESC =
  "Pixel 10の買取について、ゲオの検索結果136件の機種別の内訳、楽天モバイル版・SIMフリー版が高い39件の行、10a・10 Pro・10 Pro XLとの見分け方、アップデートの提供期間を整理しました（2026年12月16日確認）。";
const PATH = "/android/pixel-10/";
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
    "label": "ゲオ「Pixel 10」の買取価格の検索結果",
    "url": "https://buymobile.geo-online.co.jp/mitsumori/?search1=Pixel+10"
  },
  "nico": {
    "label": "にこスマ買取「Pixel 10の買取価格一覧」",
    "url": "https://www.nicosuma.com/sell/smartphone/pixel/pixel-10"
  },
  "net": {
    "label": "ネットオフ「Google Pixel 10 買取」",
    "url": "https://www.netoff.co.jp/mobilebuy/smartphone/googlepixel/googlepixel10/googlepixel10.html"
  },
  "crit": {
    "label": "ネットオフ「買取基準と減額目安」",
    "url": "https://www.netoff.co.jp/mobilebuy/criteria/"
  },
  "spec": {
    "label": "Google Pixel ヘルプ（技術仕様）",
    "url": "https://support.google.com/pixelphone/answer/7158570?hl=ja"
  },
  "upd": {
    "label": "Google Pixel ヘルプ（アップデートの提供期間）",
    "url": "https://support.google.com/pixelphone/answer/4457705?hl=ja"
  },
  "rel": {
    "label": "Google Pixel ヘルプ「お使いの Google Pixel の販売開始日を確認する」",
    "url": "https://support.google.com/pixelphone/answer/15738422?hl=ja"
  },
  "rst": {
    "label": "Google Pixel ヘルプ「Google Pixel を出荷時の設定にリセットする方法」",
    "url": "https://support.google.com/pixelphone/answer/4596836?hl=ja"
  },
  "d": {
    "label": "NTTドコモ「Google Pixel 10 サポート情報」",
    "url": "https://www.docomo.ne.jp/support/product/pixel10/"
  },
  "dp": {
    "label": "NTTドコモ「Google Pixel 10 Pro サポート情報」",
    "url": "https://www.docomo.ne.jp/support/product/pixel10pro/"
  },
  "da": {
    "label": "NTTドコモ「Google Pixel 10a サポート情報」",
    "url": "https://www.docomo.ne.jp/support/product/pixel10a/"
  }
};

type Table = { head: string[]; rows: string[][] };
type Card = { t: string; d: string; href?: string };
type Sec = { h: string; paras?: string[]; table?: Table; cards?: Card[]; numbered?: boolean; after?: string[]; src: string[] };

const sections: Sec[] = [
  {
    "h": "Pixel 10の39件は、楽天モバイル版とSIMフリー版が高い金額です",
    "table": {
      "head": [
        "購入した会社",
        "128GB",
        "256GB",
        "金額の水準"
      ],
      "rows": [
        [
          "SIMフリー",
          "4件",
          "4件",
          "高い"
        ],
        [
          "楽天モバイル",
          "4件",
          "4件",
          "SIMフリーと同じ"
        ],
        [
          "docomo",
          "4件",
          "4件",
          "SIMフリーより低い"
        ],
        [
          "au",
          "4件",
          "3件",
          "docomoと同じ"
        ],
        [
          "SoftBank",
          "4件",
          "4件",
          "docomoと同じ"
        ]
      ]
    },
    "after": [
      "インディゴ・オブシディアン・フロスト・レモングラスの4色で、色による差はありませんでした。auの256GBにはレモングラスの行がありません。会社による差は、256GBより128GBのほうが大きくなっていました。"
    ],
    "src": [
      "geo"
    ]
  },
  {
    "h": "検索結果136件に含まれるPixel 10シリーズの内訳",
    "paras": [
      "ゲオで「Pixel 10」を検索すると、シリーズの5機種が同じ一覧に並びます。会社による差があるのはPixel 10だけでした。"
    ],
    "table": {
      "head": [
        "機種",
        "件数",
        "容量",
        "購入した会社による差"
      ],
      "rows": [
        [
          "Pixel 10",
          "39件",
          "128GB・256GB",
          "あり"
        ],
        [
          "Pixel 10a",
          "47件",
          "128GB・256GB",
          "なし"
        ],
        [
          "Pixel 10 Pro",
          "21件",
          "256GB・512GB",
          "なし"
        ],
        [
          "Pixel 10 Pro XL",
          "18件",
          "256GB・512GB",
          "なし"
        ],
        [
          "Pixel 10 Pro Fold",
          "11件",
          "256GB・512GB",
          "なし"
        ]
      ]
    },
    "after": [
      "Pixel 10 ProとPro XLは、容量が同じなら2機種が同じ金額でした。中古の下限は、136件とも上限の80%です。"
    ],
    "src": [
      "geo"
    ]
  },
  {
    "h": "にこスマ買取・ネットオフでの行の分かれ方",
    "cards": [
      {
        "t": "にこスマ買取",
        "d": "128GBと256GBの2行で、キャリアによる金額の変更はありません。2026年12月16日の表示を比べると、128GBのキャリア版は、にこスマ買取のAグレードがゲオの中古の上限を上回っていました。SIMフリー版・楽天モバイル版と、256GBのすべての版は、ゲオの上限のほうが高い金額です。",
        "href": "/kaitori/nicosuma-kaitori/"
      },
      {
        "t": "ネットオフ",
        "d": "docomo・au・SoftBank・楽天モバイル・会社名の表示がない行のそれぞれに、128GBと256GBの選択肢があります。色による買取価格の違いはなく、最低保証の対象と表示されています。",
        "href": "/kaitori/netoff/"
      }
    ],
    "src": [
      "nico",
      "net",
      "geo"
    ]
  },
  {
    "h": "Pixel 10と10 Proは、画面の大きさでは見分けられません",
    "table": {
      "head": [
        "項目",
        "Pixel 10",
        "Pixel 10 Pro"
      ],
      "rows": [
        [
          "画面",
          "6.3インチ",
          "6.3インチ"
        ],
        [
          "メモリ",
          "12GB",
          "16GB"
        ],
        [
          "重量",
          "204g",
          "207g"
        ],
        [
          "標準バッテリー容量",
          "4,970mAh",
          "4,870mAh"
        ],
        [
          "ドコモ版の発売日",
          "2025年8月28日（生産終了）",
          "2025年8月28日（生産終了）"
        ]
      ]
    },
    "after": [
      "画面はどちらも6.3インチで、重量の差は3gです。設定画面の機種名で確かめます。ドコモのPixel 10aは2026年4月14日の発売で、3機種とも修理受付可能と表示されていました。",
      "Googleは、Pixel 8以降について、米国のGoogle Storeでの販売開始日から7年間アップデートを提供するとしています。Pixel 10の販売開始は2025年8月です。"
    ],
    "src": [
      "spec",
      "d",
      "dp",
      "da",
      "upd",
      "rel"
    ]
  },
  {
    "h": "Pixel 10を手放す前の準備",
    "numbered": true,
    "cards": [
      {
        "t": "購入した会社と容量を確かめる",
        "d": "128GBか256GBか、どの会社で購入したかで行が決まります。楽天モバイル版は、キャリア版とは別の行を選びます。"
      },
      {
        "t": "nanoSIMを抜き、eSIMを移す",
        "d": "Googleの仕様では、米国以外のPixel 10はnanoSIM 1枚とeSIM 1回線に対応しています。eSIMで契約している場合は、消去の前に新しい端末へ回線を移します。"
      },
      {
        "t": "FeliCaのサービスを移す",
        "d": "ネットオフは、おサイフケータイのメモリが残っている端末を買い取れないとしています。",
        "href": "/guide/osaifu-keitai/"
      },
      {
        "t": "アカウントを確認して消去する",
        "d": "Googleは、出荷時の設定に戻す前に、アカウントのユーザー名・パスワードと画面ロックの確認を求めています。パスワードを再設定したばかりの場合は、24時間経ってから消去するよう案内しています。",
        "href": "/guide/google-account-android/"
      }
    ],
    "src": [
      "geo",
      "spec",
      "crit",
      "rst"
    ]
  }
];

const faqs = [
  {
    "q": "楽天モバイルで購入したPixel 10は安くなりますか？",
    "a": "ゲオの一覧では、楽天モバイル版はSIMフリー版と同じ金額で、ドコモ・au・ソフトバンク版より高くなっていました（2026年12月16日確認）。"
  },
  {
    "q": "Pixel 10aもキャリア版のほうが安いですか？",
    "a": "ゲオのPixel 10aの47件では、同じ容量なら購入した会社による差はありませんでした。"
  },
  {
    "q": "画面が割れたPixel 10も申し込めますか？",
    "a": "にこスマ買取は、本体が割れている端末をBグレード、機能不良がある端末をCグレードとして金額を表示しています。ネットワーク利用制限が「×」の端末は対象外です。"
  },
  {
    "q": "当サイトにPixel 10の買取価格は掲載されていますか？",
    "a": "掲載しておりません。各社の価格は更新されるため、本ページでは行の分かれ方と確認の手順を整理しています。"
  }
];

const related = [
  { href: "/android/pixel-11/", label: "Pixel 11の買取", desc: "寸法が同じPixel 10との見分け方とモデル番号GUJ0N" },
  { href: "/android/pixel-10a/", label: "Pixel 10aの買取", desc: "色ごとの容量とPixel 9aとの違い" },
  { href: "/android/pixel-10-pro-xl/", label: "Pixel 10 Pro XLの買取", desc: "18件の価格の行と外寸が同じ9 Pro XLとの見分け方" },
  { href: "/android/pixel-10-pro/", label: "Pixel 10 Proの買取", desc: "21件が容量で2段に分かれる価格の行とXLとの違い" },
  {
    "href": "/android/pixel/",
    "label": "Google Pixelの買取",
    "desc": "世代別の件数と価格の行"
  },
  {
    "href": "/android/pixel-9/",
    "label": "Pixel 9の買取",
    "desc": "9・9a・9 Proの見分け方"
  },
  {
    "href": "/android/pixel-8/",
    "label": "Pixel 8の買取",
    "desc": "価格の行とアップデートの期間"
  },
  {
    "href": "/android/pixel-fold/",
    "label": "Google Pixel Foldの買取",
    "desc": "初代と9・10・11 Pro Foldの価格の行"
  },
  {
    "href": "/android/kaitori-kakaku/",
    "label": "スマホの買取価格の調べ方",
    "desc": "各社の価格表示と減額の条件"
  },
  {
    "href": "/kaitori/geo-kaitori/",
    "label": "ゲオの買取",
    "desc": "価格表示の見方と申し込みの方法"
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
          { name: "Pixel 10の買取", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">PIXEL 10</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          Pixel 10の買取｜購入した会社で分かれる価格の行と、10a・10 Proとの見分け方
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          {"Pixel 10は、同じ容量でも購入した会社によって買取価格の行が分かれます。ゲオの39件では、楽天モバイル版とSIMフリー版が、ドコモ・au・ソフトバンク版より高い金額でした。一方、Pixel 10aや10 Proでは、この差がありません。本ページは、ゲオ・にこスマ買取・ネットオフ・Google・NTTドコモの公式ページを2026年12月16日に開いて確認したもので、買取店の金額は掲載しておりません。"}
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
          <h2 className="section-title mb-6">Pixel 10の買取についてよくある質問</h2>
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
