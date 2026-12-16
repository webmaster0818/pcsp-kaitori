import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "OPPO A73の買取｜楽天モバイル版・mineo版・国内版SIMフリーの6件が同額、送料と修理受付の確認【2026年12月17日確認】";
const DESC =
  "OPPO A73（CPH2099）の買取について、パソコン工房の価格表6件の内訳、同じ金額の機種と高い機種の並び、Android 11で止まるアップデート、付属品と送料の注意点を整理しました（2026年12月17日確認）。";
const PATH = "/android/oppo-a73/";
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
  "rs": {
    "label": "楽天モバイル「OPPO A73 スペック詳細」",
    "url": "https://network.mobile.rakuten.co.jp/product/smartphone/a73/spec.html"
  },
  "ru": {
    "label": "楽天モバイル「OPPO A73のアップデート情報」",
    "url": "https://network.mobile.rakuten.co.jp/information/software/a73/"
  },
  "rp": {
    "label": "楽天モバイル「メーカー修理受付終了機種および終了予定機種一覧」",
    "url": "https://network.mobile.rakuten.co.jp/guide/service/repair-closed/"
  }
};

type Table = { head: string[]; rows: string[][] };
type Card = { t: string; d: string; href?: string };
type Sec = { h: string; paras?: string[]; table?: Table; cards?: Card[]; numbered?: boolean; after?: string[]; src: string[] };

const sections: Sec[] = [
  {
    "h": "OPPO A73の6件は、販売元が違っても同じ金額です",
    "table": {
      "head": [
        "価格表の表記",
        "型番",
        "色",
        "金額の水準"
      ],
      "rows": [
        [
          "楽天",
          "CPH2099",
          "ネービーブルー・ダイナミックオレンジ",
          "同じ"
        ],
        [
          "mineo",
          "CPH2099",
          "ネービーブルー・ダイナミックオレンジ",
          "同じ"
        ],
        [
          "国内版",
          "CPH2099",
          "ネービーブルー・ダイナミックオレンジ",
          "同じ"
        ]
      ]
    },
    "after": [
      "6件とも「SIMフリー」の表記があります。楽天モバイルの仕様表では、容量は4GB／64GBの1種類です。売る端末がOPPO A73と分かれば、色や購入先を調べなくても行が決まります。"
    ],
    "src": [
      "kb",
      "rs"
    ]
  },
  {
    "h": "OPPOの低価格帯では、A77・A54 5Gと同じ水準です",
    "paras": [
      "同じ価格表のOPPOのうち、A73と近い機種の上限価格を、A73を1として並べました。倍率は当サイトで計算しています。"
    ],
    "table": {
      "head": [
        "機種",
        "A73を1とした上限価格",
        "補足"
      ],
      "rows": [
        [
          "OPPO A54 5G",
          "1",
          "UQ mobile版のOPG02"
        ],
        [
          "OPPO A77",
          "1",
          "SIMフリー版のCPH2385"
        ],
        [
          "OPPO Reno3 A",
          "1または1.5",
          "ワイモバイル版だけが1"
        ],
        [
          "OPPO A3 5G",
          "2.75",
          "ワイモバイル版・楽天版・国内版が同額"
        ],
        [
          "OPPO A79 5G",
          "2.75",
          "ワイモバイル版・楽天版・国内版が同額"
        ],
        [
          "OPPO A5 5G",
          "3",
          "au版・ワイモバイル版・楽天版・国内版が同額"
        ]
      ]
    },
    "after": [
      "名称が「A」と数字だけの機種は、取り違えると金額が大きく変わります。A73には「5G」の付かない名称を選びます。"
    ],
    "src": [
      "kb"
    ]
  },
  {
    "h": "楽天モバイル版のアップデートは、2022年11月30日が最新です",
    "paras": [
      "楽天モバイルのアップデート情報では、OPPO A73の最新のOSバージョンはAndroid 11です。2021年10月11日にAndroid 11へのOSアップデートが提供され、その後はセキュリティの向上が続きました。"
    ],
    "table": {
      "head": [
        "更新開始日",
        "内容",
        "ビルド番号"
      ],
      "rows": [
        [
          "2020年12月16日",
          "一覧で最も古い更新",
          "CPH2099_11_A.29"
        ],
        [
          "2021年10月11日",
          "OSアップデート（ColorOS 11・Android 11）",
          "CPH2099_11_C.14"
        ],
        [
          "2022年9月29日",
          "セキュリティの向上",
          "CPH2099_11_C.22"
        ],
        [
          "2022年11月30日",
          "セキュリティの向上",
          "CPH2099_11_C.23"
        ]
      ]
    },
    "after": [
      "OPPO A73は、楽天モバイルの「メーカー修理受付終了機種および終了予定機種一覧」にも掲載されています。故障してからでは売却の選択肢が減るため、動作するうちに手続きを進めます。"
    ],
    "src": [
      "ru",
      "rp"
    ]
  },
  {
    "h": "箱の中に残っている付属品を探します",
    "table": {
      "head": [
        "楽天モバイル版の付属品",
        "数"
      ],
      "rows": [
        [
          "ACアダプター",
          "1"
        ],
        [
          "USB Type-Cデータケーブル",
          "1"
        ],
        [
          "イヤホン",
          "1"
        ],
        [
          "保護ケース・保護フィルム（貼付済み）",
          "各1"
        ],
        [
          "SIMカードスロット用ピン",
          "1"
        ],
        [
          "クイックガイド・安全ガイド",
          "各1"
        ]
      ]
    },
    "after": [
      "パソコン工房は、付属充電器が欠品の場合、査定金額が大幅に減額になることがあると案内しています。外箱・内箱の欠品では減額しないとしています。"
    ],
    "src": [
      "rs",
      "note",
      "sell"
    ]
  },
  {
    "h": "OPPO A73を売る方法",
    "cards": [
      {
        "t": "店舗に持ち込む",
        "d": "送料がかからない方法です。価格の低い機種では、送料の有無が手元に残る金額を左右します。",
        "href": "/kaitori/pc-koubou/"
      },
      {
        "t": "ほかの端末とまとめて宅配で送る",
        "d": "パソコン工房が送料を負担する条件は、1点あたりの参考買取上限価格が12,000円以上で、指定の方法で送る場合です。A73は単体では該当しません。条件に当てはまる端末と一緒に売る場合の扱いは、申し込みの前にご確認ください。"
      },
      {
        "t": "動作しない場合は、別の窓口を探す",
        "d": "パソコン工房では、正常に動作しない端末や電源が入らない端末は買取の対象外です。",
        "href": "/situation/kowareta/"
      },
      {
        "t": "金額より処分を優先する",
        "d": "携帯電話ショップなどの回収を利用する方法もあります。",
        "href": "/guide/sumaho-shobun/"
      }
    ],
    "src": [
      "guide",
      "note",
      "kb"
    ]
  },
  {
    "h": "A73ならではの確認事項",
    "numbered": true,
    "cards": [
      {
        "t": "eSIMの回線を移す",
        "d": "OPPO A73はnanoSIMとeSIMに対応しています。SIMカードを抜くだけでは、eSIMの契約は移りません。"
      },
      {
        "t": "microSDカードを抜く",
        "d": "最大256GBのmicroSDXCカードに対応しています。純正の付属品ではないため、取り外してから送ります。"
      },
      {
        "t": "おサイフケータイの手続きは不要",
        "d": "楽天モバイルの仕様表では、おサイフケータイとNFCは非対応です。"
      },
      {
        "t": "Googleアカウントを外して初期化する",
        "d": "指紋・顔認証に加えて、画面ロックの暗証番号も解除します。",
        "href": "/guide/google-account-android/"
      }
    ],
    "src": [
      "rs",
      "note"
    ]
  }
];

const faqs = [
  {
    "q": "楽天モバイル版とmineo版では、どちらが高く売れますか？",
    "a": "パソコン工房の価格表では、国内版も含めて同じ金額でした（2026年12月17日確認）。"
  },
  {
    "q": "OPPO A73はSIMロックの解除が必要ですか？",
    "a": "価格表の6件には、いずれも「SIMフリー」と記載されています。端末代金の支払いが終わっているかどうかは、別に確認が必要です。"
  },
  {
    "q": "ネットワーク利用制限はどこで確認しますか？",
    "a": "パソコン工房は、国内版SIMフリー端末について、ドコモ・au・ソフトバンクのすべての確認ページで「－」の判定になることを条件としています。"
  },
  {
    "q": "当サイトにOPPO A73の買取価格はありますか？",
    "a": "掲載しておりません。申し込む日に、公式の価格表でCPH2099の行をご確認ください。"
  }
];

const related = [
  { href: "/android/oppo-a3-5g/", label: "OPPO A3 5Gの買取", desc: "A402OP・CPH2639の6件が同額の価格の行と付属品" },
  {
    "href": "/android/oppo/",
    "label": "OPPOの買取",
    "desc": "シリーズ別の内訳とワイモバイル版の違い"
  },
  {
    "href": "/android/oppo-a5-2020/",
    "label": "OPPO A5 2020の買取",
    "desc": "UQモバイル版だけ低い価格の行"
  },
  {
    "href": "/android/oppo-reno5-a/",
    "label": "OPPO Reno5 Aの買取",
    "desc": "3つの型番で分かれる価格の行"
  },
  {
    "href": "/android/oppo-reno7-a/",
    "label": "OPPO Reno7 Aの買取",
    "desc": "型番の確認と買取店ごとの掲載状況"
  },
  {
    "href": "/guide/sumaho-jumyou/",
    "label": "スマホの寿命",
    "desc": "買い替えの時期の考え方"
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
          { name: "OPPO A73の買取", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">OPPO A73</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          OPPO A73の買取｜CPH2099の価格の行と、1台だけ送る前に確かめること
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          {"OPPO A73は、楽天モバイル版・mineo版・国内版のいずれも、型番がCPH2099で共通です。パソコン工房の買取価格表には6件の行があり、販売元と色による差はありませんでした。上限価格が送料無料の条件に届かないため、宅配で1台だけ送る場合は送料の確認が必要です。本ページは、パソコン工房と楽天モバイルの公式ページを2026年12月17日に開いて確認したもので、買取店の金額は掲載しておりません。"}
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
          <h2 className="section-title mb-6">OPPO A73の買取についてよくある質問</h2>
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
