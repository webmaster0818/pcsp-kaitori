import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "Galaxy S24 Ultraの買取｜ドコモ版SC-52EはAndroid 17に対応、修理受付は2028年12月末まで【2026年12月22日確認】";
const DESC =
  "Galaxy S24 Ultraの買取について、ドコモ版SC-52Eの発売日（2024年4月11日）、容量3種類、Android 15から17までの更新、修理受付の終了予定をNTTドコモの公式ページで整理しました（2026年12月22日確認）。";
const PATH = "/android/galaxy-s24-ultra/";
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
  "dsup": {
    "label": "NTTドコモ「Galaxy S24 Ultra SC-52E サポート情報」",
    "url": "https://www.docomo.ne.jp/support/product/sc52e/"
  },
  "dspec": {
    "label": "NTTドコモ「Galaxy S24 Ultra SC-52E サービス・機能とスペック」",
    "url": "https://www.docomo.ne.jp/support/product/sc52e/spec.html"
  },
  "dupd": {
    "label": "NTTドコモ「Galaxy S24 Ultra SC-52Eのソフトウェアアップデート情報」",
    "url": "https://www.docomo.ne.jp/support/product_update/sc52e/"
  },
  "d17": {
    "label": "NTTドコモ「SC-52Eのソフトウェアアップデート情報（2026年10月27日）」",
    "url": "https://www.docomo.ne.jp/support/product_update/sc52e/20261027.html"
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
    "h": "修理受付は2028年12月末まで、更新は販売開始から7年の対応です",
    "table": {
      "head": [
        "項目",
        "SC-52E（ドコモの記載）"
      ],
      "rows": [
        [
          "発売日",
          "2024年4月11日（生産終了）"
        ],
        [
          "製造メーカー",
          "サムスン電子株式会社"
        ],
        [
          "修理受付",
          "可能（2028年12月末で終了予定）"
        ],
        [
          "ソフトウェアアップデート",
          "販売開始から7年の対応"
        ],
        [
          "店頭即時修理",
          "Androidリペアコーナーの対象機種に掲載"
        ]
      ]
    },
    "after": [
      "ドコモは、部品交換などによる修理は7年より早く終わる場合があるとも案内しています。更新が続いていても修理の窓口が先に閉じるため、故障がある端末は2028年12月末という時期を目安にします。"
    ],
    "src": [
      "dsup",
      "rep"
    ]
  },
  {
    "h": "OSはAndroid 15・16・17の順に更新されてきました",
    "table": {
      "head": [
        "更新開始日",
        "対応したOS"
      ],
      "rows": [
        [
          "2025年6月23日",
          "Android 15"
        ],
        [
          "2025年11月11日",
          "Android 16"
        ],
        [
          "2026年10月27日",
          "Android 17"
        ]
      ]
    },
    "after": [
      "直近の更新は2026年12月1日で、セキュリティパッチレベルが2026年11月になります。この更新はAndroid 17へ上げた端末が対象です。更新中は電話を含むすべての機能が使えないため、発送の直前ではなく日を空けて済ませておきます。"
    ],
    "src": [
      "dupd",
      "d17"
    ]
  },
  {
    "h": "SC-52Eの仕様は、約6.8インチ・約233g・ROM 3種類です",
    "table": {
      "head": [
        "項目",
        "Galaxy S24 Ultra SC-52E"
      ],
      "rows": [
        [
          "ディスプレイ",
          "約6.8インチ（有機EL・Quad HD+）"
        ],
        [
          "高さ×幅×厚さ",
          "約162×79×8.6mm"
        ],
        [
          "重量",
          "約233g"
        ],
        [
          "メモリ",
          "RAM 12GB／ROM 256GB・512GB・1TB"
        ],
        [
          "外部メモリ",
          "非対応（仕様表は「-」）"
        ],
        [
          "CPU",
          "Snapdragon 8 Gen 3 for Galaxy"
        ],
        [
          "広角カメラ",
          "約2億画素（F値1.7）"
        ],
        [
          "望遠カメラ",
          "約5000万画素（F値3.4）・約1000万画素（F値2.4）"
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
      "背面のカメラは4つあります。レンズごとに傷や曇りがないかを見て、カメラアプリで倍率を切り替えながら写りを確かめておくと、申告の内容と実物の差を減らせます。"
    ],
    "src": [
      "dspec"
    ]
  },
  {
    "h": "Galaxy S24 Ultraを申し込む前の確認",
    "numbered": true,
    "cards": [
      {
        "t": "S24・S24 FEと取り違えない",
        "d": "ドコモ版のGalaxy S24はSC-51E、S24 UltraはSC-52Eです。",
        "href": "/android/galaxy-s24/"
      },
      {
        "t": "IMEIを控える",
        "d": "ネットワーク利用制限の照会に使う番号です。分割払いの状況もあわせて確かめます。",
        "href": "/guide/imei-shirabekata/"
      },
      {
        "t": "eSIMを移す",
        "d": "nanoSIMとeSIMの併用のほか、eSIMを2つ使う設定にも対応しています。使っている回線の数だけ移行が必要です。"
      },
      {
        "t": "アカウントを外して初期化する",
        "d": "Googleアカウントの削除を終えてから、設定画面で初期化します。",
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
    "q": "Galaxy S24 Ultraの買取価格はわかりますか？",
    "a": "本ページでは買取店の金額を扱っていません。各社の公式の価格表で、SC-52Eと容量が一致する行をご確認ください。"
  },
  {
    "q": "Galaxy S24 UltraはAndroid 17に更新できますか？",
    "a": "NTTドコモは、SC-52E向けに2026年10月27日からAndroid 17へのOSバージョンアップを提供しています（2026年12月22日確認）。"
  },
  {
    "q": "Galaxy S24 Ultraはいつまで修理できますか？",
    "a": "ドコモの修理受付は2028年12月末で終了予定です（2026年12月22日確認）。"
  },
  {
    "q": "Galaxy S24 Ultraの重さはどのくらいですか？",
    "a": "ドコモの仕様表では、電池を含めて約233gです。"
  }
];

const related = [
  {
    "href": "/android/galaxy-s25-ultra/",
    "label": "Galaxy S25 Ultraの買取",
    "desc": "ドコモ版SC-52Fの容量3種類とS24 Ultraとの違い"
  },
  {
    "href": "/android/galaxy-s24/",
    "label": "Galaxy S24の買取",
    "desc": "SC-51E・SCG25・SM-S921Qで分かれる価格の行"
  },
  {
    "href": "/android/galaxy-s23-ultra/",
    "label": "Galaxy S23 Ultraの買取",
    "desc": "容量で分かれる価格の行"
  },
  {
    "href": "/android/galaxy/",
    "label": "Galaxyの買取価格の調べ方",
    "desc": "シリーズ別・販路別の件数とSamsung公式の買取り"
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
    "name": "Galaxy S24 Ultraの買取",
    "path": "/android/galaxy-s24-ultra/"
  }
]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">GALAXY S24 ULTRA</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          Galaxy S24 Ultraの買取｜SC-52Eの更新状況と修理受付の期限
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          {"Galaxy S24 Ultraのドコモ版SC-52Eは、2024年4月11日に発売された機種です。生産は終了しましたが、修理受付は2028年12月末まで続く予定で、2026年10月27日にはAndroid 17の配信も始まりました。売る前に確かめたいのは、容量（256GB・512GB・1TB）、更新の状態、故障の有無の3点です。NTTドコモの公式ページを2026年12月22日に確認した内容で、買取店の金額は掲載していません。"}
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
          <h2 className="section-title mb-6">Galaxy S24 Ultraの買取についてよくある質問</h2>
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
