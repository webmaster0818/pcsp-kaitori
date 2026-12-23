import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "Pixel 11の買取｜縦横の寸法が同じPixel 10との見分け方、日本を含むモデル番号GUJ0N【2026年12月24日確認】";
const DESC =
  "Pixel 11の買取について、縦横の寸法が同じPixel 10との見分け方、256GB・512GBの容量、日本を含むモデル番号GUJ0N、11 Proとの違い、アップデートの提供期間をGoogleの公式ヘルプで整理しました（2026年12月24日確認）。";
const PATH = "/android/pixel-11/";
const CHECKED = "2026年12月24日";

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
  datePublished: "2026-12-24",
  dateModified: "2026-12-24",
  mainEntityOfPage: `${SITE_URL}${PATH}`,
  author: { "@type": "Organization", name: OPERATOR.name },
  publisher: { "@type": "Organization", name: SITE_NAME },
};

const SRC: Record<string, { label: string; url: string }> = {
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
  }
};

type Table = { head: string[]; rows: string[][] };
type Card = { t: string; d: string; href?: string };
type Sec = { h: string; paras?: string[]; table?: Table; cards?: Card[]; numbered?: boolean; after?: string[]; src: string[] };

const sections: Sec[] = [
  {
    "h": "Pixel 11とPixel 10は、寸法も画面の大きさも同じです",
    "table": {
      "head": [
        "項目",
        "Pixel 11",
        "Pixel 10"
      ],
      "rows": [
        [
          "高さ×幅×厚さ",
          "152.8×72.0×8.6mm",
          "152.8×72.0×8.6mm"
        ],
        [
          "画面",
          "6.3インチ",
          "6.3インチ"
        ],
        [
          "重量",
          "197g",
          "204g"
        ],
        [
          "容量（米国以外）",
          "256GB・512GB",
          "128GB・256GB"
        ],
        [
          "メモリ",
          "12GB",
          "12GB"
        ],
        [
          "色",
          "Frost・Pistachio・Hibiscus・Obsidian",
          "Indigo・Frost・Lemongrass・Obsidian"
        ],
        [
          "標準バッテリー容量",
          "4,985mAh",
          "4,970mAh"
        ],
        [
          "プロセッサ",
          "Google Tensor G6",
          "Google Tensor G5"
        ],
        [
          "出荷時のOS",
          "Android 17",
          "Android 16"
        ]
      ]
    },
    "after": [
      "PistachioとHibiscusはPixel 11だけ、IndigoとLemongrassはPixel 10だけの色です。FrostとObsidianは両方にあるため、この2色の端末は設定画面の機種名で確かめます。容量が128GBならPixel 10、512GBならPixel 11です。256GBは両方にあります。"
    ],
    "src": [
      "spec"
    ]
  },
  {
    "h": "日本を含むモデル番号はGUJ0N、米国のモデルはGPQQ7です",
    "paras": [
      "Pixel 10には日本専用のモデル番号がありました。Pixel 11では、日本とその他の国が同じ番号にまとめられています。"
    ],
    "table": {
      "head": [
        "販売地域",
        "Pixel 11",
        "Pixel 10"
      ],
      "rows": [
        [
          "日本",
          "GUJ0N（その他の国と共通）",
          "GL066"
        ],
        [
          "米国・日本以外の国",
          "GUJ0N",
          "GK2MP"
        ],
        [
          "米国",
          "GPQQ7",
          "GLBW0"
        ]
      ]
    },
    "after": [
      "GUJ0Nだけでは、日本で購入した端末か、米国以外の海外で購入した端末かを区別できません。購入時の領収書や注文履歴を残している場合は、査定に出す前に購入先を確かめます。米国のモデルは、SIMカードを使わずeSIMだけに対応しています。"
    ],
    "src": [
      "spec"
    ]
  },
  {
    "h": "Pixel 11と11 Proは、色と背面の仕上げで区別できます",
    "table": {
      "head": [
        "項目",
        "Pixel 11",
        "Pixel 11 Pro"
      ],
      "rows": [
        [
          "画面の大きさ",
          "6.3インチ",
          "6.3インチ"
        ],
        [
          "重量",
          "197g",
          "204g"
        ],
        [
          "容量",
          "256GB・512GB",
          "256GB・512GB・1TB"
        ],
        [
          "背面の仕上げ",
          "ポリッシュ加工",
          "マット加工"
        ],
        [
          "色",
          "Frost・Pistachio・Hibiscus・Obsidian",
          "Canyon・Olive・Fog・Obsidian"
        ],
        [
          "背面のカメラ",
          "広角48MP・ウルトラワイド13MP・望遠10.8MP",
          "広角50MP・ウルトラワイド48MP・望遠48MP"
        ],
        [
          "前面のカメラ",
          "10.5MP",
          "42MP"
        ],
        [
          "背面のライト（HiLight）",
          "記載なし",
          "搭載"
        ]
      ]
    },
    "after": [
      "名前が共通する色はObsidianだけで、背面はPixel 11がポリッシュ加工、11 Proがマット加工です。表の「MP」はメガピクセルを表します。"
    ],
    "src": [
      "spec"
    ]
  },
  {
    "h": "アップデートの提供は、2033年8月ごろまで続く計算です",
    "table": {
      "head": [
        "機種",
        "米国での販売開始",
        "提供期間",
        "終わる時期の目安（当サイトの計算）"
      ],
      "rows": [
        [
          "Pixel 11",
          "2026年8月",
          "7年間",
          "2033年8月ごろ"
        ],
        [
          "Pixel 10a",
          "2026年3月",
          "7年間",
          "2033年3月ごろ"
        ],
        [
          "Pixel 10",
          "2025年8月",
          "7年間",
          "2032年8月ごろ"
        ]
      ]
    },
    "after": [
      "Googleは、Pixel 8以降のOSとセキュリティのアップデートを、米国のGoogle Storeでの販売開始日から7年間提供するとしています。購入した日から数えるわけではありません。Pixel 11の保証期間は、日本では1年と記載されています。"
    ],
    "src": [
      "upd",
      "rel",
      "spec"
    ]
  },
  {
    "h": "Pixel 11を査定に出す前の準備",
    "numbered": true,
    "cards": [
      {
        "t": "機種名と容量を画面で確かめる",
        "d": "箱や外見だけでは、Pixel 10と取り違えるおそれがあります。256GBか512GBかも、ストレージの画面の合計容量で確認します。",
        "href": "/android/youryou-kakunin/"
      },
      {
        "t": "nanoSIMを抜き、eSIMの回線を移す",
        "d": "米国以外のPixel 11は、nanoSIM 1枚とeSIM 1回線に対応しています。eSIMで契約している場合は、消去の前に次の端末へ回線を移します。"
      },
      {
        "t": "おサイフケータイのサービスを移す",
        "d": "Pixel 11はFeliCaに対応しています。Googleは、有効にするには日本の国内ネットワークで初期設定が必要としています。登録したサービスは、初期化の前に移します。",
        "href": "/guide/osaifu-keitai/"
      },
      {
        "t": "SIM取り出しツールとケーブルをそろえる",
        "d": "米国以外の同梱品は、1mのUSB-Cケーブルと、SIM取り出しツールです。充電器は同梱品に記載されていません。箱と一緒に保管しているかを確かめます。"
      },
      {
        "t": "Googleアカウントを確認してから消去する",
        "d": "消去の前に、アカウントのユーザー名とパスワード、画面ロックの番号を確かめます。",
        "href": "/guide/google-account-android/"
      }
    ],
    "src": [
      "spec",
      "rst"
    ]
  }
];

const faqs = [
  {
    "q": "Pixel 11に128GBのモデルはありますか？",
    "a": "Googleの仕様表に記載されている容量は、256GBと512GBです（2026年12月24日確認）。128GBの端末であれば、Pixel 10など別の機種の可能性があります。"
  },
  {
    "q": "Pixel 11のモデル番号は何ですか？",
    "a": "日本を含む米国以外の国ではGUJ0N、米国ではGPQQ7です。"
  },
  {
    "q": "海外で購入したPixel 11は、モデル番号で見分けられますか？",
    "a": "米国のGPQQ7は区別できます。GUJ0Nは日本とその他の国で共通のため、番号だけでは購入した国がわかりません。"
  },
  {
    "q": "当サイトにPixel 11の買取価格は掲載されていますか？",
    "a": "掲載しておりません。金額は各社の公式ページで、機種名と容量を選んで確認します。"
  }
];

const related = [
  {
    "href": "/android/pixel-11-pro/",
    "label": "Pixel 11 Proの買取",
    "desc": "容量で変わるメモリとPro XL・10 Proとの違い"
  },
  {
    "href": "/android/pixel-10/",
    "label": "Pixel 10の買取",
    "desc": "購入した会社で分かれる価格の行"
  },
  {
    "href": "/android/pixel-10a/",
    "label": "Pixel 10aの買取",
    "desc": "色ごとの容量とPixel 9aとの違い"
  },
  {
    "href": "/android/pixel/",
    "label": "Google Pixelの買取",
    "desc": "世代別の件数と価格の行"
  },
  {
    "href": "/android/kaitori-kakaku/",
    "label": "スマホの買取価格の調べ方",
    "desc": "各社の価格表示と減額の条件"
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
  {
    "name": "ホーム",
    "path": "/"
  },
  {
    "name": "Androidスマホの買取",
    "path": "/android/"
  },
  {
    "name": "Pixel 11の買取",
    "path": "/android/pixel-11/"
  }
]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">PIXEL 11</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          Pixel 11の買取｜Pixel 10・11 Proとの見分け方と、売る前に確かめるモデル番号
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          {"Pixel 11は、1つ前のPixel 10と高さ・幅・厚さが同じで、外見の寸法では区別できません。査定を申し込む前に、設定画面の機種名と容量を確かめる必要があります。容量は256GBと512GBで、Pixel 10にあった128GBはありません。Googleの公式ヘルプを2026年12月24日に確認してまとめました。買取店の金額は扱っていません。"}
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
          <h2 className="section-title mb-6">Pixel 11の買取についてよくある質問</h2>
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
