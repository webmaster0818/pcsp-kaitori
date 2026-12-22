import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "Pixel 9aの買取｜128GB・256GBの2容量、ドコモの修理受付は2030年1月末まで【2026年12月22日確認】";
const DESC =
  "Pixel 9aの買取について、128GB・256GBの容量と4色、外寸が近いPixel 10aとの見分け方、7年間のアップデート、ドコモの修理受付の終了予定（2030年1月末）を公式ページで整理しました（2026年12月22日確認）。";
const PATH = "/android/pixel-9a/";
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
  "gspec": {
    "label": "Google Pixel ヘルプ「Google Pixel のハードウェア仕様」",
    "url": "https://support.google.com/pixelphone/answer/7158570?hl=ja"
  },
  "gupd": {
    "label": "Google Pixel ヘルプ「Google Pixel にソフトウェア アップデートが提供されるタイミング」",
    "url": "https://support.google.com/pixelphone/answer/4457705?hl=ja"
  },
  "dsup": {
    "label": "NTTドコモ「Google Pixel 9a サポート情報」",
    "url": "https://www.docomo.ne.jp/support/product/pixel9a/index.html"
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
    "h": "Pixel 9aの容量は128GBと256GB、色は4色です",
    "table": {
      "head": [
        "項目",
        "Google Pixel 9a（Googleの仕様）"
      ],
      "rows": [
        [
          "ストレージ",
          "128GB／256GB"
        ],
        [
          "メモリ",
          "8GB RAM"
        ],
        [
          "カラー",
          "Obsidian／Porcelain／Iris／Peony"
        ],
        [
          "ディスプレイ",
          "6.3インチ（1,080×2,424・pOLED）"
        ],
        [
          "高さ×幅×厚さ",
          "154.7×73.3×8.9mm"
        ],
        [
          "重量",
          "185.9g"
        ],
        [
          "プロセッサ",
          "Google Tensor G4"
        ],
        [
          "バッテリー",
          "標準5,100mAh（最小5,000mAh）"
        ],
        [
          "防塵・防水",
          "IP68に準拠"
        ],
        [
          "SIM",
          "nanoSIM×1、eSIM×1"
        ]
      ]
    },
    "after": [
      "Googleは、容量と色の提供状況が地域と販売経路で異なると注記しています。申し込みの前に、設定画面で実際の容量を確かめます。"
    ],
    "src": [
      "gspec"
    ]
  },
  {
    "h": "Pixel 10aとは画面サイズも容量も同じで、外寸の差は1mm未満です",
    "table": {
      "head": [
        "項目",
        "Pixel 9a",
        "Pixel 10a"
      ],
      "rows": [
        [
          "ディスプレイ",
          "6.3インチ",
          "6.3インチ"
        ],
        [
          "ストレージ",
          "128GB／256GB",
          "128GB／256GB"
        ],
        [
          "高さ×幅×厚さ",
          "154.7×73.3×8.9mm",
          "153.9×73.0×9.0mm"
        ],
        [
          "重量",
          "185.9g",
          "183g"
        ],
        [
          "プロセッサ",
          "Google Tensor G4",
          "Google Tensor G4"
        ],
        [
          "カバーガラス",
          "Gorilla Glass 3",
          "Gorilla Glass 7i"
        ],
        [
          "ピーク輝度",
          "2,700ニト",
          "3,000ニト"
        ]
      ]
    },
    "after": [
      "手に持った大きさだけで2機種を区別するのは難しいため、設定アプリの端末情報に表示される機種名を申し込みに使います。"
    ],
    "src": [
      "gspec"
    ]
  },
  {
    "h": "アップデートは7年間、ドコモの修理受付は2030年1月末までの予定です",
    "table": {
      "head": [
        "項目",
        "公式の記載"
      ],
      "rows": [
        [
          "OS・セキュリティのアップデート",
          "米国のGoogle Storeでの販売開始日から7年間"
        ],
        [
          "ドコモでの発売日",
          "2025年4月16日（生産終了）"
        ],
        [
          "ドコモの修理受付",
          "可能（2030年1月末で終了予定）"
        ],
        [
          "ドコモの店頭即時修理",
          "Androidリペアコーナーの対象機種に掲載"
        ],
        [
          "バッテリー",
          "取り外し不可（交換は故障取扱拠点で預かり）"
        ]
      ]
    },
    "after": [
      "修理受付の終了予定は、アップデートの提供期間より先に来ます。画面割れなどの故障を直してから手放したい場合は、この時期が一つの区切りになります。"
    ],
    "src": [
      "gupd",
      "dsup",
      "rep"
    ]
  },
  {
    "h": "Pixel 9aを送る前の確認",
    "numbered": true,
    "cards": [
      {
        "t": "容量を設定画面で見る",
        "d": "128GBと256GBは外観に違いが出ないため、ストレージの表示で確かめます。",
        "href": "/android/youryou-kakunin/"
      },
      {
        "t": "eSIMの回線を移す",
        "d": "Pixel 9aはnanoSIMとeSIMを1つずつ使えます。eSIMで契約している回線は、初期化の前に次の端末へ移します。"
      },
      {
        "t": "Googleアカウントを削除する",
        "d": "アカウントを残したまま初期化すると、受け取った側で設定を進められない場合があります。",
        "href": "/guide/google-account-android/"
      },
      {
        "t": "ケーブルとSIM取り出しツールを探す",
        "d": "Googleの仕様では、1mのUSB-C - USB-Cケーブル（USB 2.0）とSIM取り出しツールが付属品です。付属品の扱いは買取店の条件で確かめます。"
      }
    ],
    "src": [
      "gspec"
    ]
  }
];

const faqs = [
  {
    "q": "Pixel 9aの買取価格はどこで確認できますか？",
    "a": "当サイトでは金額を掲載していません。各社の公式の価格表で、Pixel 9aの容量（128GB・256GB）と販売経路が一致する行をご確認ください。"
  },
  {
    "q": "Pixel 9aのアップデートはいつまで提供されますか？",
    "a": "Googleは、Pixel 8以降の機種について、米国のGoogle Storeでの販売開始日から7年間と案内しています。Pixel 9aも対象に含まれます（2026年12月22日確認）。"
  },
  {
    "q": "ドコモで買ったPixel 9aは修理できますか？",
    "a": "修理受付は可能で、2030年1月末で終了予定です（2026年12月22日確認）。"
  },
  {
    "q": "Pixel 9aとPixel 9は同じ機種として申し込めますか？",
    "a": "別の機種です。Pixel 9シリーズの見分け方は「Pixel 9の買取」のページで整理しています。"
  }
];

const related = [
  { href: "/android/pixel-10a/", label: "Pixel 10aの買取", desc: "色ごとの容量とPixel 9aとの違い" },
  {
    "href": "/android/pixel-9/",
    "label": "Pixel 9の買取",
    "desc": "9・9a・9 Pro・XL・Foldの見分け方"
  },
  {
    "href": "/android/pixel-10/",
    "label": "Pixel 10の買取",
    "desc": "10a・10 Proとの違いと価格の行"
  },
  {
    "href": "/android/pixel-7a/",
    "label": "Google Pixel 7aの買取",
    "desc": "128GBのみの仕様とキャリアで分かれる価格の行"
  },
  {
    "href": "/android/pixel/",
    "label": "Google Pixelの買取価格の調べ方",
    "desc": "世代別の件数とアップデート期間の区分"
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
    "name": "Pixel 9aの買取",
    "path": "/android/pixel-9a/"
  }
]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">PIXEL 9A</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          Pixel 9aの買取｜容量の確認と、Pixel 10aとの見分け方
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          {"Pixel 9aを売るときは、128GBと256GBのどちらかを先に確かめます。Googleの仕様ではストレージが2種類あり、ドコモも両方の容量を取り扱っていました。ドコモでは2025年4月16日に発売されて現在は生産終了、修理受付は2030年1月末で終了予定です。本ページはGoogleとNTTドコモの公式ページを2026年12月22日に確認した内容で、買取店の金額は掲載していません。"}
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
          <h2 className="section-title mb-6">Pixel 9aの買取についてよくある質問</h2>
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
