import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "HUAWEIスマホの買取｜ゲオの価格一覧198件のシリーズ別内訳と、売る前の初期化の手順【2026年12月7日確認】";
const DESC =
  "HUAWEIのスマホの買取について、ゲオの「HUAWEI」の検索結果をスマートフォン198件・ウェアラブル127件・タブレット32件に分け、P・nova・Mateなどのシリーズ別と販路別に集計しました。にこスマ買取の掲載10機種と、HUAWEI公式サポートの初期化の手順も掲載しています（2026年12月7日確認）。";
const PATH = "/android/huawei/";
const CHECKED = "2026年12月7日";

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
  datePublished: "2026-12-07",
  dateModified: "2026-12-07",
  mainEntityOfPage: `${SITE_URL}${PATH}`,
  author: { "@type": "Organization", name: OPERATOR.name },
  publisher: { "@type": "Organization", name: SITE_NAME },
};

const SRC: Record<string, { label: string; url: string }> = {
  "geo": {
    "label": "ゲオ「HUAWEI」の買取価格の検索結果",
    "url": "https://buymobile.geo-online.co.jp/mitsumori/?search1=HUAWEI"
  },
  "nico": {
    "label": "にこスマ買取「HUAWEIの買取価格」",
    "url": "https://www.nicosuma.com/sell/smartphone/huawei"
  },
  "reset": {
    "label": "HUAWEI サポート「購入時の状態に戻したい（EMUI9.XXの場合）」",
    "url": "https://consumer.huawei.com/jp/support/content/ja-jp00747241/"
  },
  "id": {
    "label": "HUAWEI サポート「HUAWEI ID を削除するにはどうすればいいですか？」",
    "url": "https://consumer.huawei.com/jp/support/content/ja-jp00714393/"
  }
};

type Table = { head: string[]; rows: string[][] };
type Card = { t: string; d: string; href?: string };
type Sec = { h: string; paras?: string[]; table?: Table; cards?: Card[]; numbered?: boolean; after?: string[]; src: string[] };

const sections: Sec[] = [
  {
    "h": "ゲオの「HUAWEI」のうち、スマートフォンは198件でした",
    "paras": [
      "ゲオで「HUAWEI」を検索した結果は全358件と表示され、一覧から読み取れた357件を製品の種類とシリーズで分けました。スマートフォンは198件で、残りはHUAWEI WATCHなどのウェアラブル127件と、MediaPad・MatePadなどのタブレット32件です。スマートフォンではPシリーズが86件で最も多く、novaシリーズが47件で続きます。"
    ],
    "table": {
      "head": [
        "シリーズ",
        "件数",
        "ゲオに行がある主な機種"
      ],
      "rows": [
        [
          "Pシリーズ",
          "86件",
          "P40 Pro 5G・P40 lite 5G・P30・P30 Pro・P30 lite・P20・P20 Pro・P20 lite・P10・P9・P8 lite"
        ],
        [
          "nova",
          "47件",
          "nova 5T・nova 3・nova 2・nova lite 3・nova lite 2・nova lite（novaのうちnova liteは24件）"
        ],
        [
          "Mate",
          "19件",
          "Mate 30 Pro 5G・Mate 20 Pro・Mate 20 lite・Mate 10 Pro・Mate 10 lite・Mate 9"
        ],
        [
          "honor",
          "17件",
          "honor9・honor8・honor6 Plus"
        ],
        [
          "Nexus 6P",
          "11件",
          "Nexus 6P"
        ],
        [
          "Ascend",
          "10件",
          "Ascend P7・Ascend Mate7・Ascend G620S・Ascend G6"
        ],
        [
          "その他",
          "8件",
          "GR5・STREAM S 302HW・Y6"
        ]
      ]
    },
    "after": [
      "販路の内訳は、SIMフリー版を含む「その他」が129件、au/UQ mobileが27件、SoftBank/Y!mobileが24件、楽天モバイルが14件、docomoが4件でした。同じ機種でも、P20 liteのようにSIMフリー版（ANE-LX2J）とキャリア版（HWV32など）で行が分かれています。"
    ],
    "src": [
      "geo"
    ]
  },
  {
    "h": "HUAWEIスマホの価格を掲載している買取の窓口",
    "cards": [
      {
        "t": "ゲオ",
        "d": "スマートフォン198件に加えて、ウェアラブルとタブレットの行も同じ検索結果に表示されます。型番と販路で行が分かれ、未使用の金額と中古の上限・下限が表示されています。",
        "href": "/kaitori/geo-kaitori/"
      },
      {
        "t": "にこスマ買取",
        "d": "HUAWEIのモデル一覧は10機種でした（P30 lite・P30 Pro・nova lite 3・Mate 20 Pro・P20 lite・P20 Pro・nova lite 2・nova lite・P9 lite PREMIUM・P9 lite）。容量ごとに、グレードによる金額の幅が表示されています。",
        "href": "/kaitori/nicosuma-kaitori/"
      }
    ],
    "after": [
      "にこスマ買取の一覧にない機種（P40・nova 5T・Mate 30 Pro 5Gなど）は、ゲオなど型番で行を掲載している窓口で探すことになります。"
    ],
    "src": [
      "geo",
      "nico"
    ]
  },
  {
    "h": "HUAWEI公式サポートが案内する初期化の手順",
    "paras": [
      "HUAWEI公式サポートは、携帯電話を他人に譲渡するときや処分するときは、初期化して購入時の状態に戻すことができると案内しています。EMUI9.XXの場合は「設定」→「システム」→「リセット」→「端末をリセット」と進み、画面ロックのPINまたはパスワードを入力して初期化します。",
      "初期化はACアダプタに接続した状態か、バッテリー残量が十分ある状態で行うよう記載されています。この操作はやり直しができず、本体が起動しない場合は初期化できないため、相談窓口へ問い合わせるよう案内されています。"
    ],
    "src": [
      "reset"
    ]
  },
  {
    "h": "HUAWEIスマホを売る前の手順",
    "numbered": true,
    "cards": [
      {
        "t": "データをバックアップする",
        "d": "HUAWEI公式サポートは、初期化の前にバックアップが必要かどうかを確認するよう案内しています。"
      },
      {
        "t": "Googleアカウントを端末から削除する",
        "d": "Googleのサービスに対応した機種では、アカウントを残したまま初期化すると、受け取った側で端末の保護が働きます。",
        "href": "/guide/google-account-android/"
      },
      {
        "t": "HUAWEI IDの扱いを決める",
        "d": "HUAWEI IDの「削除」はアカウントそのものを削除する手続きで、クラウドに保存されたデータや購入済みのコンテンツにアクセスできなくなると記載されています。ウェアラブルなどで使い続ける場合は、削除の前に影響をご確認ください。"
      },
      {
        "t": "端末をリセットして型番を控える",
        "d": "設定のリセットから初期化し、申し込みの際は型番（ANE-LX2J・HWV32など）で行を選びます。"
      }
    ],
    "src": [
      "reset",
      "id"
    ]
  }
];

const faqs = [
  {
    "q": "当サイトにHUAWEIスマホの買取価格は掲載されていますか？",
    "a": "買取店の金額は掲載しておりません。状態や在庫で日々変わるためです。本ページでは、各社の価格ページにどのシリーズ・型番の行があるかを整理しています。"
  },
  {
    "q": "ゲオで行が多いHUAWEIのシリーズはどれですか？",
    "a": "スマートフォン198件のうち、Pシリーズが86件、novaシリーズが47件、Mateシリーズが19件でした（2026年12月7日確認）。"
  },
  {
    "q": "HUAWEI IDは削除してから売るべきですか？",
    "a": "HUAWEI公式サポートでは、HUAWEI IDを削除するとクラウドに保存されたデータや購入済みのコンテンツに一切アクセスできなくなると案内しています。HUAWEI製のウェアラブルなどで同じIDを使っている場合は、削除する前に影響をご確認ください（2026年12月7日確認）。"
  },
  {
    "q": "電源が入らないHUAWEIスマホは初期化できますか？",
    "a": "HUAWEI公式サポートでは、本体が起動しない場合は初期化できないため、相談窓口へ問い合わせるよう案内しています。にこスマ買取では、電源が入らない端末は機能不良品（Cグレード）の扱いです（2026年12月7日確認）。"
  }
];

const related = [
  {
    "href": "/android/htc/",
    "label": "HTCスマホの買取",
    "desc": "価格一覧14件の機種別内訳とDesire 22 proの仕様"
  },
  {
    "href": "/android/",
    "label": "Androidスマホの買取",
    "desc": "メーカー別の売却前の準備と条件比較"
  },
  {
    "href": "/android/oppo/",
    "label": "OPPOの買取",
    "desc": "価格一覧165件のシリーズ別内訳とワイモバイル版の違い"
  },
  {
    "href": "/android/zenfone/",
    "label": "ZenFone（ゼンフォン）の買取",
    "desc": "価格一覧297件の世代別内訳と型番で行を選ぶ方法"
  },
  {
    "href": "/guide/data-shokyo/",
    "label": "売却前のデータ消去手順",
    "desc": "Androidのアカウント削除と初期化の順番"
  },
  {
    "href": "/kaitori/nicosuma-kaitori/",
    "label": "にこスマ買取",
    "desc": "グレード別の査定と申し込みの条件"
  },
  {
    "href": "/situation/kowareta/",
    "label": "壊れたスマホの買取",
    "desc": "起動しない・画面割れ・水没の端末の売り方"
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
          { name: "HUAWEIスマホの買取", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">HUAWEI</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          HUAWEIスマホの買取｜価格一覧のシリーズ別内訳と、売る前の初期化
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          {"HUAWEIのスマホは、P・nova・Mateなど複数のシリーズがあり、同じ機種でもSIMフリー版とキャリア版で型番が分かれます。本ページでは、ゲオ・にこスマ買取の買取価格のページと、HUAWEI公式サポートのページを2026年12月7日に開いて確認した内容を整理しています。HUAWEIスマホの買取店の金額は日々変わるため、当サイトでは掲載しておりません。"}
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
          <h2 className="section-title mb-6">HUAWEIスマホの買取についてよくある質問</h2>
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
