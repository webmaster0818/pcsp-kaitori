import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "Pixel 11 Proの買取｜256GBはメモリ12GB・512GB以上は16GB、Pro XL・10 Proとの違い【2026年12月24日確認】";
const DESC =
  "Pixel 11 Proの買取について、容量で変わるメモリの大きさ、Pro XL・10 Proとの仕様の違い、日本を含むモデル番号GM45K、カメラと背面ライトの点検、初期化の準備をGoogleの公式ヘルプで整理しました（2026年12月24日確認）。";
const PATH = "/android/pixel-11-pro/";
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
    "h": "256GBのメモリは12GB、512GBと1TBは16GBです",
    "table": {
      "head": [
        "容量",
        "Pixel 11 Pro",
        "Pixel 11 Pro XL",
        "Pixel 10 Pro"
      ],
      "rows": [
        [
          "128GB",
          "なし",
          "なし",
          "16GB"
        ],
        [
          "256GB",
          "12GB",
          "12GB",
          "16GB"
        ],
        [
          "512GB",
          "16GB",
          "16GB",
          "16GB"
        ],
        [
          "1TB",
          "16GB",
          "16GB",
          "16GB"
        ]
      ]
    },
    "after": [
      "容量を確かめれば、メモリの大きさも決まります。Pixel 10 Proの容量は、Googleが米国以外向けとして記載しているものです。日本で販売された容量とは異なる場合があります。"
    ],
    "src": [
      "spec"
    ]
  },
  {
    "h": "11 Proと11 Pro XLの主な違いは、画面の大きさ・重量・電池です",
    "paras": [
      "色・カメラ・メモリ・プロセッサは共通です。申し込みで「XL」の有無を選び違えないよう、画面の大きさかモデル番号で確かめます。"
    ],
    "table": {
      "head": [
        "項目",
        "Pixel 11 Pro",
        "Pixel 11 Pro XL"
      ],
      "rows": [
        [
          "画面",
          "6.3インチ",
          "6.8インチ"
        ],
        [
          "高さ×幅×厚さ",
          "152.7×71.9×8.4mm",
          "162.7×76.5×8.5mm"
        ],
        [
          "重量",
          "204g",
          "226g"
        ],
        [
          "標準バッテリー容量",
          "4,850mAh",
          "5,115mAh"
        ],
        [
          "モデル番号（日本を含む米国以外）",
          "GM45K",
          "G4HCD"
        ],
        [
          "モデル番号（米国）",
          "G7SWN",
          "GBC0H"
        ],
        [
          "色",
          "Canyon・Olive・Fog・Obsidian",
          "Canyon・Olive・Fog・Obsidian"
        ]
      ]
    },
    "after": [
      "高さの差は10.0mm、重量の差は22gです（当サイトの計算）。"
    ],
    "src": [
      "spec"
    ]
  },
  {
    "h": "Pixel 10 Proとは、色と背面のライトで見分けます",
    "table": {
      "head": [
        "項目",
        "Pixel 11 Pro",
        "Pixel 10 Pro"
      ],
      "rows": [
        [
          "高さ×幅×厚さ",
          "152.7×71.9×8.4mm",
          "152.8×72.0×8.6mm"
        ],
        [
          "重量",
          "204g",
          "207g"
        ],
        [
          "色",
          "Canyon・Olive・Fog・Obsidian",
          "Moonstone・Jade・Porcelain・Obsidian"
        ],
        [
          "背面のライト（HiLight）",
          "搭載",
          "記載なし"
        ],
        [
          "温度センサー",
          "記載なし",
          "搭載"
        ],
        [
          "超解像ズーム Pro",
          "最大120倍",
          "最大100倍"
        ],
        [
          "ワイヤレス充電",
          "最大25W（Qi2.2）",
          "最大15W（Qi2）"
        ],
        [
          "プロセッサ",
          "Google Tensor G6",
          "Google Tensor G5"
        ],
        [
          "米国での販売開始",
          "2026年8月",
          "2025年8月"
        ]
      ]
    },
    "after": [
      "寸法の差は0.1〜0.2mmのため、手に持っただけでは区別がつきません。色の名前で共通するのはObsidianだけです。Obsidianの端末は、背面のライトの有無か設定画面の機種名で確かめます。"
    ],
    "src": [
      "spec",
      "rel"
    ]
  },
  {
    "h": "11 Proで点検しておきたい箇所",
    "cards": [
      {
        "t": "背面の3つのカメラ",
        "d": "広角50MP、ウルトラワイド48MP、5倍望遠48MPの3つです。0.5倍・1倍・5倍で1枚ずつ撮り、黒い点やぼやけがないかを見ます。"
      },
      {
        "t": "背面のライト（HiLight）",
        "d": "画面を見ずに重要な通知を確認できるライトです。初期化すると通知の設定も消えるため、点灯するかは消去の前に確かめます。"
      },
      {
        "t": "マット加工の背面とフレーム",
        "d": "背面はマット加工のガラス、フレームはポリッシュ仕上げのアルミニウムです。Obsidianのフレームはマット仕上げです。ケースを外し、角の傷や欠けを明るい場所で見ます。"
      },
      {
        "t": "割れや故障がある場合",
        "d": "画面割れや電源が入らない端末は、店によって受付の条件が異なります。申し込む前に条件を確認します。",
        "href": "/situation/kowareta/"
      }
    ],
    "src": [
      "spec"
    ]
  },
  {
    "h": "初期化には最長1時間ほどかかります",
    "paras": [
      "Googleは、下取りを利用する場合、設定アプリの「すべてのデータを消去（出荷時リセット）」を使うよう案内しています。"
    ],
    "table": {
      "head": [
        "項目",
        "Googleの案内"
      ],
      "rows": [
        [
          "充電",
          "70％以上"
        ],
        [
          "通信",
          "Wi-Fiまたはモバイル ネットワークに接続"
        ],
        [
          "かかる時間",
          "最長で1時間ほど"
        ],
        [
          "確認する情報",
          "Googleアカウントのユーザー名・パスワードと画面ロック"
        ],
        [
          "パスワードを再設定した場合",
          "24時間経ってから初期化"
        ]
      ]
    },
    "after": [
      "パスワードを忘れて再設定すると、初期化まで24時間待つ必要があります。申し込みや発送の前日までに、ログインできるかを確かめます。FeliCaのサービスとeSIMの回線は、初期化の前に次の端末へ移します。"
    ],
    "src": [
      "rst",
      "spec"
    ]
  }
];

const faqs = [
  {
    "q": "Pixel 11 Proの256GBと512GBは、容量以外も違いますか？",
    "a": "メモリが異なります。256GBは12GB、512GBは16GBです（2026年12月24日確認）。"
  },
  {
    "q": "Pixel 11 Proのモデル番号は何ですか？",
    "a": "日本を含む米国以外の国ではGM45K、米国ではG7SWNです。Pro XLは、日本を含む米国以外の国でG4HCDです。"
  },
  {
    "q": "Pixel 11 Proのアップデートはいつまでですか？",
    "a": "Googleは、米国のGoogle Storeでの販売開始日から7年間としています。販売開始は2026年8月のため、2033年8月ごろまでの計算です。"
  },
  {
    "q": "当サイトにPixel 11 Proの買取価格は掲載されていますか？",
    "a": "掲載しておりません。金額は各社の公式ページで、「XL」の有無と容量を選んで確認します。"
  }
];

const related = [
  {
    "href": "/android/pixel-11/",
    "label": "Pixel 11の買取",
    "desc": "寸法が同じPixel 10との見分け方とモデル番号"
  },
  {
    "href": "/android/pixel-10-pro/",
    "label": "Pixel 10 Proの買取",
    "desc": "容量で2段に分かれる価格の行とXLとの違い"
  },
  {
    "href": "/android/pixel-fold/",
    "label": "Google Pixel Foldの買取",
    "desc": "初代と9・10・11 Pro Foldの価格の行"
  },
  {
    "href": "/android/pixel/",
    "label": "Google Pixelの買取",
    "desc": "世代別の件数と価格の行"
  },
  {
    "href": "/guide/osaifu-keitai/",
    "label": "おサイフケータイの移し方",
    "desc": "初期化の前に済ませる順番"
  },
  {
    "href": "/guide/google-account-android/",
    "label": "Googleアカウントの確認と削除",
    "desc": "売る前に外しておくアカウント"
  },
  {
    "href": "/guide/data-shokyo/",
    "label": "売る前のデータ消去",
    "desc": "Androidの初期化の手順"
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
    "name": "Pixel 11 Proの買取",
    "path": "/android/pixel-11-pro/"
  }
]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">PIXEL 11 PRO</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          Pixel 11 Proの買取｜容量で変わるメモリと、Pro XL・10 Proとの見分け方
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          {"Pixel 11 Proは、容量によってメモリの大きさが変わります。256GBは12GB、512GBと1TBは16GBです。1つ前の10 Proは全容量が16GBだったため、256GBどうしでは11 Proのほうがメモリは少なくなっています。Googleの公式ヘルプを2026年12月24日に確認してまとめました。買取店の金額は扱っていません。"}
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
          <h2 className="section-title mb-6">Pixel 11 Proの買取についてよくある質問</h2>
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
