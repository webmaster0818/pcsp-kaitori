import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "Xperia 10 IIIの買取｜ドコモ版SO-52Bは2021年6月18日発売の5G対応機、修理受付終了と仕様【2026年12月22日確認】";
const DESC =
  "Xperia 10 IIIの買取について、ドコモ版SO-52Bの発売日（2021年6月18日）、5G対応・RAM 6GB／ROM 128GB・4500mAhの仕様、終了した故障修理受付とソフトウェアアップデートの配信をNTTドコモの公式ページで整理しました（2026年12月22日確認）。";
const PATH = "/android/xperia-10-iii/";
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
  "dsup": {
    "label": "NTTドコモ「Xperia 10 III SO-52B サポート情報」",
    "url": "https://www.docomo.ne.jp/support/product/so52b/index.html"
  },
  "dspec": {
    "label": "NTTドコモ「Xperia 10 III SO-52B サービス・機能とスペック」",
    "url": "https://www.docomo.ne.jp/support/product/so52b/spec.html"
  }
};

type Table = { head: string[]; rows: string[][] };
type Card = { t: string; d: string; href?: string };
type Sec = { h: string; paras?: string[]; table?: Table; cards?: Card[]; numbered?: boolean; after?: string[]; src: string[] };

const sections: Sec[] = [
  {
    "h": "SO-52Bは生産終了で、ドコモの修理とアップデートの配信は終わっています",
    "paras": [
      "NTTドコモの製品サポートページには、SO-52Bについて故障修理受付（オンライン修理を含む）とソフトウェアアップデートの配信などを終了したと書かれています。サポート期間の終了後にアップデートが配信される場合は、お客さまの責任で実施するよう案内されています。"
    ],
    "table": {
      "head": [
        "項目",
        "Xperia 10 III SO-52B（ドコモの記載）"
      ],
      "rows": [
        [
          "発売日",
          "2021年6月18日（生産終了）"
        ],
        [
          "製造メーカー",
          "ソニー株式会社"
        ],
        [
          "OS",
          "Android 12（Android 11の端末はバージョンアップが必要）"
        ],
        [
          "故障修理受付",
          "終了（オンライン修理を含む）"
        ],
        [
          "ソフトウェアアップデートの配信",
          "終了"
        ]
      ]
    },
    "after": [
      "仕様表のOS欄はAndroid 12で、Android 11のまま使っている端末はバージョンアップが必要という注記があります（2022年7月31日時点の情報と記載）。初期化の前に、設定画面でAndroidのバージョンを控えておくと、買取店の申し込み項目で迷いません。"
    ],
    "src": [
      "dsup",
      "dspec"
    ]
  },
  {
    "h": "SO-52Bの仕様は、約6.0インチ有機EL・約169g・4500mAhです",
    "table": {
      "head": [
        "項目",
        "Xperia 10 III SO-52B"
      ],
      "rows": [
        [
          "ディスプレイ",
          "約6.0インチ（有機EL・Full HD+）"
        ],
        [
          "高さ×幅×厚さ",
          "約154×68×8.3mm（最厚部 約9.1mm）"
        ],
        [
          "重量",
          "約169g"
        ],
        [
          "CPU",
          "Snapdragon 690"
        ],
        [
          "メモリ",
          "RAM 6GB／ROM 128GB"
        ],
        [
          "外部メモリ",
          "microSDXC（最大1TB）"
        ],
        [
          "バッテリー",
          "4500mAh（着脱不可）"
        ],
        [
          "5G",
          "対応（最大受信2.1Gbps）"
        ],
        [
          "3G",
          "非対応（仕様表は「-」）"
        ],
        [
          "ワンセグ・フルセグ",
          "非対応（仕様表は「-」）"
        ],
        [
          "防水・防塵",
          "IPX5／IPX8・IP6X"
        ]
      ]
    },
    "after": [
      "SO-52Bの通信は5Gと4G（LTE）で、3Gの欄は「-」です。テレビ（ワンセグ・フルセグ）の欄も「-」で、FMラジオ（ワイドFM）は対応と記載されています。イヤホンマイクジャックもあります。"
    ],
    "src": [
      "dspec"
    ]
  },
  {
    "h": "Xperia 10 IIIを送る前の確認",
    "numbered": true,
    "cards": [
      {
        "t": "端末情報で型番SO-52Bを確かめる",
        "d": "Xperia 10 II（SO-41A）や10 IV以降と名称が似ています。申し込みの機種名は、端末情報に出る型番に合わせて選びます。",
        "href": "/android/youryou-kakunin/"
      },
      {
        "t": "IMEIを手元に控える",
        "d": "ネットワーク利用制限の照会や、査定後の問い合わせで使う15桁の番号です。",
        "href": "/guide/imei-shirabekata/"
      },
      {
        "t": "microSDXCカードを外す",
        "d": "SO-52Bは最大1TBのmicroSDXCカードに対応しています。カードの中のデータは本体の初期化では消えないため、抜いてから送ります。"
      },
      {
        "t": "Googleアカウントを外して初期化する",
        "d": "端末にアカウントが残ると、受け取った側で初期設定が進まない場合があります。",
        "href": "/guide/google-account-android/"
      }
    ],
    "src": [
      "dspec"
    ]
  }
];

const faqs = [
  {
    "q": "このページにXperia 10 IIIの買取金額は載っていますか？",
    "a": "買取金額は時期と端末の状態で変わるため、このページでは型番と仕様、申し込み前の確認事項を扱っています。金額は、各社の公式の価格表でドコモ版の型番SO-52Bの行をご確認ください。"
  },
  {
    "q": "Xperia 10 IIIは5Gで使えますか？",
    "a": "NTTドコモの仕様表では、SO-52Bは5G対応（最大受信2.1Gbps）と記載されています。3Gの欄は「-」です（2026年12月22日確認）。"
  },
  {
    "q": "Xperia 10 IIIはドコモで修理してもらえますか？",
    "a": "NTTドコモは、SO-52Bの故障修理受付（オンライン修理を含む）を終了しています（2026年12月22日確認）。"
  },
  {
    "q": "Xperia 10 IIIでテレビは見られますか？",
    "a": "NTTドコモの仕様表では、SO-52Bのワンセグ・フルセグの欄は「-」です。FMラジオ（ワイドFM）は対応と記載されています（2026年12月22日確認）。"
  }
];

const related = [
  {
    "href": "/android/xperia/",
    "label": "Xperiaの買取",
    "desc": "シリーズ別の件数と型番で行を選ぶ方法"
  },
  {
    "href": "/android/xperia-10-ii/",
    "label": "Xperia 10 IIの買取",
    "desc": "ドコモ版SO-41Aの仕様と修理受付の終了"
  },
  {
    "href": "/android/xperia-10-iv/",
    "label": "Xperia 10 IVの買取",
    "desc": "XQ-CC44とキャリア版で分かれる価格の行"
  },
  {
    "href": "/guide/docomo-sumaho/",
    "label": "ドコモのスマホの買取",
    "desc": "SIMロック・ネットワーク利用制限の確認"
  },
  {
    "href": "/guide/data-shokyo/",
    "label": "データ消去の方法",
    "desc": "売る前に端末のデータを消す手順"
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
    "name": "Xperia 10 IIIの買取",
    "path": "/android/xperia-10-iii/"
  }
]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">XPERIA 10 III</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          Xperia 10 IIIの買取｜ドコモ版SO-52Bの仕様と、5G非対応の10 IIとの違い
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          {"Xperia 10 IIIのドコモ版は型番SO-52Bで、発売日は2021年6月18日です。NTTドコモは故障修理受付とソフトウェアアップデートの配信を終えています。一つ前のXperia 10 II（SO-41A）は5G非対応ですが、SO-52Bはドコモの仕様表で5G対応となっており、申し込みでは世代と型番を取り違えないことが大切です。本ページはNTTドコモの公式ページを2026年12月22日に開いて確かめた内容です。買取金額は各社の公式の価格表でご確認ください。"}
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
          <h2 className="section-title mb-6">Xperia 10 IIIの買取についてよくある質問</h2>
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
