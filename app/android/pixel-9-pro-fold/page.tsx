import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import SoftbankStopNote from "@/components/SoftbankStopNote";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "Pixel 9 Pro Foldの買取｜256GBと512GBの2段の価格の行、ドコモの修理受付の期限と2画面の確認【2026年12月17日確認】";
const DESC =
  "Pixel 9 Pro Foldの買取について、パソコン工房の価格表11件の内訳、初代Pixel Fold・10 Pro Fold・Galaxy Z Foldとの比較、ドコモの修理受付の期限、売る前の2画面の確認を整理しました（2026年12月17日確認）。";
const PATH = "/android/pixel-9-pro-fold/";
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
  "spec": {
    "label": "Google Pixel ヘルプ（技術仕様）",
    "url": "https://support.google.com/pixelphone/answer/7158570?hl=ja"
  },
  "upd": {
    "label": "Google Pixel ヘルプ（アップデートの提供期間）",
    "url": "https://support.google.com/pixelphone/answer/4457705?hl=ja"
  },
  "rel": {
    "label": "Google Pixel ヘルプ（販売開始日）",
    "url": "https://support.google.com/pixelphone/answer/15738422?hl=ja"
  },
  "rst": {
    "label": "Google Pixel ヘルプ（出荷時の設定へのリセット）",
    "url": "https://support.google.com/pixelphone/answer/4596836?hl=ja"
  },
  "d": {
    "label": "NTTドコモ「Google Pixel 9 Pro Fold サポート情報」",
    "url": "https://www.docomo.ne.jp/support/product/pixel9profold/"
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
    "h": "Pixel 9 Pro Foldの11件は、容量で2段に分かれます",
    "table": {
      "head": [
        "容量",
        "色",
        "販売元",
        "件数",
        "価格の行"
      ],
      "rows": [
        [
          "256GB",
          "Obsidian",
          "docomo・au・SoftBank・国内版SIMフリー",
          "4件",
          "低い行"
        ],
        [
          "256GB",
          "Porcelain",
          "au・SoftBank・国内版SIMフリー",
          "3件",
          "低い行（Obsidianと同じ）"
        ],
        [
          "512GB",
          "Obsidian",
          "docomo・au・SoftBank・国内版SIMフリー",
          "4件",
          "高い行（約1.09倍）"
        ]
      ]
    },
    "after": [
      "型番はすべてGC15Sで、メモリは16GBです。Porcelainのドコモ版と、Porcelainの512GBの行はありませんでした。倍率は当サイトで計算しています。"
    ],
    "src": [
      "kb"
    ]
  },
  {
    "h": "ほかの折りたたみ端末と比べた上限価格",
    "paras": [
      "同じ価格表の256GBどうしで、9 Pro Foldを基準に比べました。"
    ],
    "table": {
      "head": [
        "機種（256GB）",
        "9 Pro Foldとの比較"
      ],
      "rows": [
        [
          "Google Pixel Fold（初代）",
          "約0.6倍"
        ],
        [
          "Google Pixel 9 Pro Fold",
          "基準"
        ],
        [
          "Google Pixel 10 Pro Fold",
          "約1.24倍"
        ],
        [
          "Galaxy Z Fold4",
          "約0.6倍"
        ],
        [
          "Galaxy Z Fold5",
          "0.7倍"
        ],
        [
          "Galaxy Z Fold6",
          "約1.03倍"
        ],
        [
          "Galaxy Z Fold7",
          "約1.47倍"
        ]
      ]
    },
    "after": [
      "9 Pro Foldは、Galaxy Z Fold6と近い水準でした。初代のPixel Foldとは別の行のため、申し込みの画面では「9 Pro」の表記まで照合します。"
    ],
    "src": [
      "kb"
    ]
  },
  {
    "h": "画面が2枚あるため、確認する箇所も増えます",
    "table": {
      "head": [
        "項目",
        "折りたたんだ状態",
        "広げた状態"
      ],
      "rows": [
        [
          "画面",
          "6.3インチ（外側）",
          "8インチ（内側）"
        ],
        [
          "画面のガラス",
          "Corning Gorilla Glass Victus 2",
          "超薄型ガラス"
        ],
        [
          "高さ×幅",
          "155.2×77.1mm",
          "155.2×150.2mm"
        ],
        [
          "厚さ",
          "10.5mm",
          "5.1mm"
        ]
      ]
    },
    "after": [
      "重量は257g、標準バッテリー容量は4,650mAhです。前面のカメラは外側と内側に1つずつあります。防水はIPX8で、Googleの仕様に防塵の等級の記載はありません。",
      "パソコン工房は、破損や故障、水濡れなどで正常に動作しない端末を買取の対象外としています。内側と外側の両方の画面について、表示とタッチ操作を確かめてから申し込みます。"
    ],
    "src": [
      "spec",
      "note"
    ]
  },
  {
    "h": "ドコモ版の修理受付は2028年12月末まで、アップデートは2031年9月まで",
    "table": {
      "head": [
        "項目",
        "内容"
      ],
      "rows": [
        [
          "ドコモの発売日",
          "2024年9月4日（生産終了）"
        ],
        [
          "ドコモの修理受付",
          "受付可能（2028年12月末で終了予定）"
        ],
        [
          "店頭での即時修理",
          "Androidリペアコーナーの対象機種に掲載"
        ],
        [
          "バッテリーの交換",
          "故障取扱拠点で本体を預かって交換"
        ],
        [
          "Googleのアップデート",
          "米国での販売開始（2024年9月）から7年間"
        ]
      ]
    },
    "after": [
      "アップデートの期間の終わりは、当サイトの計算で2031年9月が目安です。修理の受付がアップデートより先に終わるため、画面やヒンジに不安がある場合は、2028年末までの売却を一つの区切りとして検討できます。"
    ],
    "src": [
      "d",
      "rep",
      "upd",
      "rel"
    ]
  },
  {
    "h": "Pixel 9 Pro Foldを送る前の手順",
    "numbered": true,
    "cards": [
      {
        "t": "分割払いの残りを確認する",
        "d": "パソコン工房は、購入時のローン残債が残っている端末を買取の対象外としています。"
      },
      {
        "t": "ネットワーク利用制限を調べる",
        "d": "購入した会社の確認ページでIMEIを入力します。▲や×の判定の端末は売却できません。"
      },
      {
        "t": "nanoSIMを抜き、eSIMを移す",
        "d": "Googleの仕様では、nanoSIM 1枚とeSIM 1回線に対応しています。"
      },
      {
        "t": "70%以上充電してからリセットする",
        "d": "Googleは、出荷時の設定に戻す前に70%以上充電し、アカウントと画面ロックを確認するよう案内しています。",
        "href": "/guide/google-account-android/"
      },
      {
        "t": "ケースを外して梱包する",
        "d": "パソコン工房は、カバーなど純正の付属品以外のものを取り外してから送るよう案内しています。",
        "href": "/guide/takuhai-nagare/"
      }
    ],
    "src": [
      "note",
      "guide",
      "spec",
      "rst"
    ]
  }
];

const faqs = [
  {
    "q": "ドコモ版のPixel 9 Pro Foldは安くなりますか？",
    "a": "パソコン工房の価格表では、容量が同じなら、au・SoftBank・国内版SIMフリーと同じ金額でした（2026年12月17日確認）。このうちSoftBank版は、買取の受付が一時停止中です。"
  },
  {
    "q": "送料はかかりますか？",
    "a": "パソコン工房は、参考買取上限価格が1点12,000円以上の商品を指定の方法で送る場合、送料を負担するとしています。11件ともこの条件に該当していました。"
  },
  {
    "q": "内側の画面が映らない端末も売れますか？",
    "a": "パソコン工房では、正常に動作しない端末は対象外です。故障品を受け付ける窓口を探すか、修理の費用と比べて判断します。"
  },
  {
    "q": "当サイトにPixel 9 Pro Foldの買取価格はありますか？",
    "a": "掲載しておりません。価格は更新されるため、公式の価格表で容量が一致する行をご確認ください。"
  }
];

const related = [
  { href: "/android/pixel-10-pro-fold/", label: "Pixel 10 Pro Foldの買取", desc: "256GB・512GBの確認と9 Pro Foldとの違い" },
  {
    "href": "/android/pixel-fold/",
    "label": "Google Pixel Foldの買取",
    "desc": "4世代の価格の行とアップデートの期間"
  },
  {
    "href": "/android/pixel-9/",
    "label": "Pixel 9の買取",
    "desc": "9・9a・9 Proの見分け方"
  },
  {
    "href": "/android/pixel/",
    "label": "Google Pixelの買取",
    "desc": "世代別の件数と価格の行"
  },
  {
    "href": "/android/galaxy-z-fold6/",
    "label": "Galaxy Z Fold6の買取",
    "desc": "容量別の価格の行"
  },
  {
    "href": "/android/galaxy-z-fold4/",
    "label": "Galaxy Z Fold4の買取",
    "desc": "価格の行と修理受付"
  },
  {
    "href": "/kaitori/pc-koubou/",
    "label": "パソコン工房の買取",
    "desc": "手数料・送料と申し込みの条件"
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
          { name: "ホーム", path: "/" },
          { name: "Androidスマホの買取", path: "/android/" },
          { name: "Pixel 9 Pro Foldの買取", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">PIXEL 9 PRO FOLD</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          Pixel 9 Pro Foldの買取｜容量で決まる2段の価格の行と、折りたたみ端末の確認箇所
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          {"Pixel 9 Pro Foldの買取価格は、パソコン工房の価格表では256GBと512GBの2段です。販売元と色による差はなく、512GBは256GBの約1.09倍でした。ドコモは修理受付を2028年12月末で終了する予定と案内しています。本ページは、パソコン工房・Google・NTTドコモの公式ページを2026年12月17日に開いて確認したもので、買取店の金額は掲載しておりません。"}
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
          <h2 className="section-title mb-6">Pixel 9 Pro Foldの買取についてよくある質問</h2>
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
