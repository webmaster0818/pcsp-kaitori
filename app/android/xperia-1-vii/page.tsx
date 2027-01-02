import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "Xperia 1 VIIの買取｜ドコモ版SO-51Fの無償交換の対象確認とAndroid 17対応【2026年12月22日確認】";
const DESC =
  "Xperia 1 VIIの買取について、ドコモ版SO-51Fの一部製品で案内された無償交換・修理、発売日（2025年6月5日）と仕様、1 VIとの違い、Android 17の配信をNTTドコモの公式ページで整理しました（2026年12月22日確認）。";
const PATH = "/android/xperia-1-vii/";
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
  dateModified: "2027-01-02",
  mainEntityOfPage: `${SITE_URL}${PATH}`,
  author: { "@type": "Organization", name: OPERATOR.name },
  publisher: { "@type": "Organization", name: SITE_NAME },
};

const SRC: Record<string, { label: string; url: string }> = {
  "n1": {
    "label": "NTTドコモ「『Xperia 1 VII SO-51F』一部製品における故障対応について」",
    "url": "https://www.docomo.ne.jp/info/notice/page/250716_00.html"
  },
  "n2": {
    "label": "NTTドコモ「『Xperia 1 VII SO-51F』の販売再開について」",
    "url": "https://www.docomo.ne.jp/info/notice/page/250821_00.html"
  },
  "n3": {
    "label": "NTTドコモ「『モスグリーン』の販売再開について」",
    "url": "https://www.docomo.ne.jp/info/notice/page/251031_00.html"
  },
  "dsup": {
    "label": "NTTドコモ「Xperia 1 VII SO-51F サポート情報」",
    "url": "https://www.docomo.ne.jp/support/product/so51f/index.html"
  },
  "dspec": {
    "label": "NTTドコモ「Xperia 1 VII SO-51F スペックとサービス・機能」",
    "url": "https://www.docomo.ne.jp/product/so51f/spec.html"
  },
  "dprod": {
    "label": "NTTドコモ「Xperia 1 VII SO-51F」",
    "url": "https://www.docomo.ne.jp/product/so51f/"
  },
  "dupd": {
    "label": "NTTドコモ「Xperia 1 VII SO-51Fのソフトウェアアップデート情報」",
    "url": "https://www.docomo.ne.jp/support/product_update/so51f/"
  },
  "v6": {
    "label": "NTTドコモ「Xperia 1 VI SO-51E サービス・機能とスペック」",
    "url": "https://www.docomo.ne.jp/support/product/so51e/spec.html"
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
    "h": "一部の製品は、無償の交換・修理の対象と案内されています",
    "table": {
      "head": [
        "時期",
        "ドコモの案内"
      ],
      "rows": [
        [
          "2025年7月4日",
          "事象を公表"
        ],
        [
          "2025年7月16日",
          "一部の製造ロットの不備で基板が故障する場合があると公表。無償で交換または修理"
        ],
        [
          "2025年8月27日",
          "製造工程の不備の解消を受けて販売を再開"
        ],
        [
          "2025年11月5日",
          "オンライン限定色「モスグリーン」の販売を再開"
        ],
        [
          "2026年4月1日以降",
          "問い合わせ先は「ドコモの携帯電話専用窓口」"
        ]
      ]
    },
    "after": [
      "対象かどうかは、ソニーが提供するIMEIでの確認プログラムで調べると案内されています。対象の利用者にはSMSで交換方法が届いています。交換の受付が現在も続いているかは、ドコモの窓口でご確認ください。",
      "電源が入らなくなるとデータを移せなくなるおそれがあります。対象の端末は、売却の手続きより先にバックアップを済ませます。"
    ],
    "src": [
      "n1",
      "n2",
      "n3"
    ]
  },
  {
    "h": "SO-51Fの仕様は、ROM 256GB・約6.5インチ・約197gです",
    "table": {
      "head": [
        "項目",
        "Xperia 1 VII SO-51F"
      ],
      "rows": [
        [
          "発売日",
          "2025年6月5日"
        ],
        [
          "製造メーカー",
          "ソニー株式会社"
        ],
        [
          "カラー",
          "スレートブラック／オーキッドパープル／モスグリーン"
        ],
        [
          "ディスプレイ",
          "約6.5インチ（有機EL・FHD+）"
        ],
        [
          "高さ×幅×厚さ",
          "約162×74×8.2mm"
        ],
        [
          "重量",
          "約197g"
        ],
        [
          "メモリ",
          "RAM 12GB／ROM 256GB"
        ],
        [
          "外部メモリ",
          "microSDXC（最大2TB）"
        ],
        [
          "バッテリー",
          "5000mAh（着脱不可）"
        ],
        [
          "防水・防塵",
          "IPX5／IPX8・IP6X"
        ]
      ]
    },
    "after": [
      "モスグリーンは、ドコモではオンラインショップだけで販売された色です。ドコモ版の容量は256GBの1種類です。"
    ],
    "src": [
      "dspec",
      "dprod"
    ]
  },
  {
    "h": "1 VI（SO-51E）とは外寸が同じで、超広角カメラが変わりました",
    "table": {
      "head": [
        "項目（ドコモ版）",
        "1 VII（SO-51F）",
        "1 VI（SO-51E）"
      ],
      "rows": [
        [
          "発売日",
          "2025年6月5日",
          "2024年6月7日"
        ],
        [
          "高さ×幅×厚さ",
          "約162×74×8.2mm",
          "約162×74×8.2mm"
        ],
        [
          "重量",
          "約197g",
          "約192g"
        ],
        [
          "超広角カメラ",
          "約4800万画素",
          "約1200万画素"
        ],
        [
          "CPU",
          "Snapdragon 8 Elite",
          "Snapdragon 8 Gen 3"
        ],
        [
          "メモリ",
          "RAM 12GB／ROM 256GB",
          "RAM 12GB／ROM 256GB"
        ]
      ]
    },
    "after": [
      "大きさと容量では区別できない組み合わせです。端末の設定にある「デバイス情報」で、型番がSO-51FかSO-51Eかを見ます。"
    ],
    "src": [
      "dspec",
      "v6"
    ]
  },
  {
    "h": "Android 17は2026年12月1日から、修理受付も可能です",
    "paras": [
      "NTTドコモは、2026年12月1日からSO-51F向けにAndroid 17へのOSバージョンアップを提供しています。更新時間の目安は端末本体で約18分、提供期間は修理受付の終了までです。Android 16は2025年10月30日に配信されました。"
    ],
    "after": [
      "更新すると、以前のソフトウェアには戻せません。修理受付は可能と表示され、終了予定の時期は載っていません。店頭即時修理のAndroidリペアコーナーでは、ドコモショップ恵比寿店のみが受付店舗です。"
    ],
    "src": [
      "dupd",
      "dsup",
      "rep"
    ]
  },
  {
    "h": "Xperia 1 VIIを売る手順",
    "numbered": true,
    "cards": [
      {
        "t": "IMEIで交換の対象かを調べる",
        "d": "IMEIは設定画面や「＊＃06＃」の発信で表示できます。対象であれば、ドコモの窓口に相談してから売却を検討します。",
        "href": "/guide/imei-shirabekata/"
      },
      {
        "t": "電源の動作を見る",
        "d": "電源が落ちる、再起動を繰り返すといった症状がある場合は、買取店の申告欄に書きます。",
        "href": "/situation/kowareta/"
      },
      {
        "t": "microSDカードとSIMを抜く",
        "d": "SO-51FはmicroSDXCカードに対応しています。eSIMの回線は次の端末に移します。"
      },
      {
        "t": "アカウントを削除して初期化する",
        "d": "Googleアカウントの削除は、初期化の前に行います。",
        "href": "/guide/google-account-android/"
      }
    ],
    "src": [
      "n1",
      "dspec"
    ]
  }
];

const faqs = [
  {
    "q": "Xperia 1 VIIの買取価格はこのページで確認できますか？",
    "a": "買取金額は時期と端末の状態で変わるため、このページでは型番と仕様、申し込み前の確認事項を扱っています。金額は、各社の公式の価格表でドコモ版の型番SO-51Fの行をご確認ください。"
  },
  {
    "q": "無償交換の対象かどうかはどう調べますか？",
    "a": "ドコモは、ソニーのお知らせにある確認方法を参照するよう案内しています。IMEIで調べる確認プログラムが用意されています。"
  },
  {
    "q": "Xperia 1 VIIはすべて交換の対象ですか？",
    "a": "すべてではありません。ドコモは、対象を「Xperia 1 VII SO-51F」の一部製品としています（2026年12月22日確認）。"
  },
  {
    "q": "Xperia 1 VIIに充電器は付属していましたか？",
    "a": "ドコモの製品ページでは、SO-51Fの同梱品はないと記されています。"
  }
];

const related = [
  {
    "href": "/android/xperia-1-vi/",
    "label": "Xperia 1 VIの買取",
    "desc": "SIMフリー版XQ-EC44の3段の価格の行"
  },
  {
    "href": "/android/xperia-1-v/",
    "label": "Xperia 1 Vの買取",
    "desc": "型番と容量で分かれる価格の行"
  },
  {
    "href": "/android/xperia/",
    "label": "Xperiaの買取",
    "desc": "シリーズ別の件数とドコモ版の修理受付"
  },
  {
    "href": "/guide/imei-shirabekata/",
    "label": "IMEIの調べ方",
    "desc": "＊＃06＃・設定画面・SIMトレイ・外箱での確認"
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
  {
    "name": "ホーム",
    "path": "/"
  },
  {
    "name": "Androidスマホの買取",
    "path": "/android/"
  },
  {
    "name": "Xperia 1 VIIの買取",
    "path": "/android/xperia-1-vii/"
  }
]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">XPERIA 1 VII</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          Xperia 1 VIIの買取｜SO-51Fの無償交換の対象と、売る前の確認
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          {"Xperia 1 VII（ドコモ版SO-51F）を売る前に確かめたいのは、基板の故障に関する無償交換の対象かどうかです。NTTドコモは2025年7月16日、一部の製造ロットで電源が落ちる、再起動する、電源が入らないといった事象が起こる場合があるとして、無償で交換または修理すると案内しました。本ページは、NTTドコモの公式ページを2026年12月22日に確認した内容で、買取店の金額は掲載していません。"}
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
          <h2 className="section-title mb-6">Xperia 1 VIIの買取についてよくある質問</h2>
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
