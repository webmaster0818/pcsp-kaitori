import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import SoftbankStopNote from "@/components/SoftbankStopNote";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "Pixel 10 Proの買取｜21件の価格の行は容量だけで2段、10 Pro XL・9 Proとの差【2026年12月17日確認】";
const DESC =
  "Pixel 10 Proの買取について、パソコン工房の価格表21件の色・販売元の内訳、Pixel 10・10 Pro XL・9 Proとの価格差、XLとの見分け方、2032年までのアップデートを整理しました（2026年12月17日確認）。";
const PATH = "/android/pixel-10-pro/";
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
    "label": "NTTドコモ「Google Pixel 10 Pro サポート情報」",
    "url": "https://www.docomo.ne.jp/support/product/pixel10pro/"
  },
  "ds": {
    "label": "NTTドコモ「Google Pixel 10 Pro サービス・機能とスペック」",
    "url": "https://www.docomo.ne.jp/support/product/pixel10pro/spec.html"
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
    "h": "Pixel 10 Proの21件は、256GBと512GBの2段です",
    "table": {
      "head": [
        "色",
        "256GBの販売元",
        "512GBの販売元"
      ],
      "rows": [
        [
          "Obsidian",
          "docomo・au・SoftBank・楽天・国内版",
          "docomo・au・SoftBank・楽天・国内版"
        ],
        [
          "Moonstone",
          "docomo・au・SoftBank・楽天・国内版",
          "行なし"
        ],
        [
          "Porcelain",
          "SoftBank・楽天・国内版",
          "行なし"
        ],
        [
          "Jade",
          "au・SoftBank・国内版",
          "行なし"
        ]
      ]
    },
    "after": [
      "256GBの16件、512GBの5件は、それぞれ同じ金額でした。512GBの行はObsidianだけです。Googleの仕様には128GBと1TBの記載もありますが、価格表に行はありませんでした。該当する端末は、申し込む前に買取店へお問い合わせください。"
    ],
    "src": [
      "kb",
      "spec"
    ]
  },
  {
    "h": "Pixel 10シリーズと9 Proの中での位置",
    "paras": [
      "256GBどうしの上限価格を、10 Proを基準に並べました。倍率は当サイトで計算しています。"
    ],
    "table": {
      "head": [
        "機種（256GB）",
        "10 Proとの比較",
        "画面"
      ],
      "rows": [
        [
          "Pixel 10a",
          "約0.75倍",
          "6.3インチ"
        ],
        [
          "Pixel 9 Pro",
          "約0.86倍",
          "6.3インチ"
        ],
        [
          "Pixel 10",
          "約0.88倍",
          "6.3インチ"
        ],
        [
          "Pixel 10 Pro",
          "基準",
          "6.3インチ"
        ],
        [
          "Pixel 10 Pro XL",
          "約1.08倍",
          "6.8インチ"
        ],
        [
          "Pixel 10 Pro Fold",
          "約1.35倍",
          "内側8インチ"
        ]
      ]
    },
    "after": [
      "256GBのPixel 10と10 Proの差は約1割です。10 Proの512GBは、9 Proの512GBの約1.24倍でした。パソコン工房の価格表には、2026年12月17日の確認時点で、Pixel 11シリーズの行がありませんでした。別の買取店のゲオでは、2026年12月7日に確認した検索結果に、Pixel 11の世代の行が103件ありました（「Google Pixelの買取価格の調べ方」のページに内訳を掲載しています）。"
    ],
    "src": [
      "kb",
      "spec"
    ]
  },
  {
    "h": "10 Pro XLとは、大きさと重量で見分けます",
    "table": {
      "head": [
        "項目",
        "Pixel 10 Pro",
        "Pixel 10 Pro XL"
      ],
      "rows": [
        [
          "画面",
          "6.3インチ",
          "6.8インチ"
        ],
        [
          "サイズ",
          "152.8×72.0×8.6mm",
          "162.8×76.6×8.5mm"
        ],
        [
          "重量",
          "207g",
          "232g"
        ],
        [
          "標準バッテリー容量",
          "4,870mAh",
          "5,200mAh"
        ],
        [
          "メモリ",
          "16GB",
          "16GB"
        ],
        [
          "価格表の型番",
          "GN4F5",
          "GYPW4"
        ]
      ]
    },
    "after": [
      "色の名称は4色とも共通のため、色では判断できません。設定アプリのデバイス情報で、機種名に「XL」が付いているかを確かめます。"
    ],
    "src": [
      "spec",
      "kb"
    ]
  },
  {
    "h": "アップデートと修理の期間には余裕があります",
    "paras": [
      "Googleは、Pixel 8以降について、米国のGoogle Storeでの販売開始日から7年間、OSとセキュリティのアップデートを提供するとしています。10 Proの販売開始は2025年8月のため、当サイトの計算では2032年8月が目安です。",
      "ドコモ版は2025年8月28日に発売され、生産は終了していますが、修理は受付可能です。終了の予定日は記載されていませんでした。店頭のAndroidリペアコーナーで受け付けるのは、バッテリー交換を伴わない修理のみで、バッテリーの交換は本体を預ける形になります。"
    ],
    "src": [
      "upd",
      "rel",
      "d",
      "rep"
    ]
  },
  {
    "h": "発売から日が浅い端末で確認すること",
    "numbered": true,
    "cards": [
      {
        "t": "購入プログラムと分割払いの契約を確認する",
        "d": "端末の返却を前提とする購入プログラムを利用している場合は、先に契約の内容を確かめます。パソコン工房は、ローン残債が残っている端末を買取の対象外としています。"
      },
      {
        "t": "ネットワーク利用制限を調べる",
        "d": "支払いが完了していても「制限の可能性がある」と判定される場合があり、その端末は買取の対象外です。"
      },
      {
        "t": "おサイフケータイのデータを消す",
        "d": "ドコモ版の10 Proは、おサイフケータイに対応しています。ICアプリが残っている端末は、買取を断られるか、大幅な減額になります。",
        "href": "/guide/osaifu-keitai/"
      },
      {
        "t": "消去には時間の余裕を見る",
        "d": "リセットには最長で1時間ほどかかる場合があります。アカウントのパスワードを再設定した直後は、24時間経ってから行います。",
        "href": "/guide/google-account-android/"
      }
    ],
    "src": [
      "note",
      "guide",
      "ds",
      "rst"
    ]
  }
];

const faqs = [
  {
    "q": "楽天モバイル版のPixel 10 Proは金額が違いますか？",
    "a": "パソコン工房の価格表では、楽天版もほかの販売元と同じ金額でした（2026年12月17日確認）。"
  },
  {
    "q": "Pixel 10と10 Proでは、どちらが高く売れますか？",
    "a": "同じ256GBであれば、10 Proのほうが約1.14倍の上限価格でした。"
  },
  {
    "q": "Jadeなどの色で金額は変わりますか？",
    "a": "価格表では、容量が同じなら4色とも同じ金額でした。"
  },
  {
    "q": "当サイトにPixel 10 Proの買取価格はありますか？",
    "a": "掲載しておりません。新しい機種は価格が動きやすいため、申し込む日の公式の価格表をご確認ください。"
  }
];

const related = [
  { href: "/android/pixel-11-pro/", label: "Pixel 11 Proの買取", desc: "容量で変わるメモリとPro XL・10 Proとの違い" },
  { href: "/android/pixel-10-pro-xl/", label: "Pixel 10 Pro XLの買取", desc: "18件の価格の行と外寸が同じ9 Pro XLとの見分け方" },
  {
    "href": "/android/pixel-10/",
    "label": "Pixel 10の買取",
    "desc": "購入した会社で分かれる価格の行"
  },
  {
    "href": "/android/pixel-9/",
    "label": "Pixel 9の買取",
    "desc": "9・9a・9 Proの見分け方"
  },
  {
    "href": "/android/pixel-8-pro/",
    "label": "Pixel 8 Proの買取",
    "desc": "容量別の行と7年間のアップデート"
  },
  {
    "href": "/android/pixel/",
    "label": "Google Pixelの買取",
    "desc": "世代別の件数と価格の行"
  },
  {
    "href": "/android/youryou-kakunin/",
    "label": "Androidの容量を確認する方法",
    "desc": "設定画面の見方"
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
          { name: "Pixel 10 Proの買取", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">PIXEL 10 PRO</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          Pixel 10 Proの買取｜256GBと512GBの価格の行と、10 Pro XLとの見分け方
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          {"Pixel 10 Proの買取価格は、パソコン工房の価格表では容量だけで決まります。512GBは256GBの約1.13倍で、ドコモ・au・ソフトバンク・楽天モバイル・国内版SIMフリーの間に差はありません。名称の似た10 Pro XLとは別の行です。本ページは、パソコン工房・Google・NTTドコモの公式ページを2026年12月17日に開いて確認したもので、買取店の金額は掲載しておりません。"}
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
          <h2 className="section-title mb-6">Pixel 10 Proの買取についてよくある質問</h2>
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
