import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "IMEIの調べ方｜＊＃06＃・設定画面・SIMトレイ・外箱での確認と、IMEI2の扱い【2026年12月17日確認】";
const DESC =
  "スマホのIMEI（製造番号）の調べ方を、電話番号の入力画面・iPhoneとAndroidの設定画面・SIMトレイや背面の印字・外箱の4つに分けて整理しました。IMEI1とIMEI2の使い分け、ネットワーク利用制限の確認での注意点も掲載しています（2026年12月17日確認）。";
const PATH = "/guide/imei-shirabekata/";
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
  "faq": {
    "label": "au「IMEIとは何ですか？／スマートフォン・タブレットのIMEIを確認したい」",
    "url": "https://www.au.com/support/faq/details/00/0000/000003/pg00000300/"
  },
  "nw": {
    "label": "au「ネットワーク利用制限携帯電話機について」",
    "url": "https://www.au.com/support/service/mobile/network-riyoseigen/"
  }
};

type Table = { head: string[]; rows: string[][] };
type Card = { t: string; d: string; href?: string };
type Sec = { h: string; paras?: string[]; table?: Table; cards?: Card[]; numbered?: boolean; after?: string[]; src: string[] };

const sections: Sec[] = [
  {
    "h": "IMEIは、画面・本体・外箱の4つの方法で確かめられます",
    "table": {
      "head": [
        "方法",
        "手順・場所",
        "注意点"
      ],
      "rows": [
        [
          "電話番号の入力画面",
          "発信画面で「*#06#」と入力（iPhone・Android）",
          "一部の機種では確認できない"
        ],
        [
          "設定画面（iPhone・iPad）",
          "「設定」→「一般」→「情報」",
          "－"
        ],
        [
          "設定画面（Android）",
          "「設定」→「デバイス情報」、「設定」→「端末情報」→「ステータス（ステータス情報）」、「設定」→「システム」→「端末情報」など",
          "機種によって表示が異なる"
        ],
        [
          "本体の印字・外箱",
          "SIMトレイ、端末の背面、外箱やシール",
          "一部の機種は印字がない"
        ]
      ]
    },
    "after": [
      "画面が割れて操作できない端末や、電源が入らない端末でも、SIMトレイや背面の印字、購入時の外箱が残っていれば確かめられます。"
    ],
    "src": [
      "faq"
    ]
  },
  {
    "h": "IMEI1とIMEI2が表示される場合は、IMEI1を使います",
    "paras": [
      "デュアルSIMに対応した端末では、SIMごとに識別番号が割り当てられるため、「IMEI（IMEI1）」と「IMEI2」の2つが表示されます。auは、ネットワーク利用制限の確認や端末補償サービスの利用では「IMEI（IMEI1）」の番号を使うよう案内しています。",
      "IMEIは、国際移動体装置識別番号（International Mobile Equipment Identifier）の頭文字を取ったもので、端末ごとに割り振られた固有の番号です。"
    ],
    "src": [
      "faq"
    ]
  },
  {
    "h": "ネットワーク利用制限の確認で知っておくこと",
    "paras": [
      "auの確認サイトでは、IMEI（製造番号）15桁を入力すると、その端末がネットワーク利用制限の対象かどうかを確かめられます。auは、中古の端末や譲渡された端末は、契約や取得方法にかかわらず利用制限されている可能性があるとして、事前の確認を求めています。"
    ],
    "table": {
      "head": [
        "項目",
        "auの案内"
      ],
      "rows": [
        [
          "確認できる状況",
          "確認した日の前日時点の登録状況"
        ],
        [
          "修理でIMEIが変わった場合",
          "交換の情報が反映されるまで、確認できないことがある"
        ],
        [
          "iPhone 5",
          "MEID（半角数字14桁）で確認"
        ],
        [
          "電池パックを外せる機種",
          "電池パックを外した場所のシールで確認できる"
        ]
      ]
    },
    "after": [
      "制限の「×」「△」の意味と、買取店ごとの扱いは、赤ロムのページで整理しています。"
    ],
    "src": [
      "nw"
    ]
  },
  {
    "h": "売る前にIMEIを使う場面",
    "numbered": true,
    "cards": [
      {
        "t": "IMEIを控える",
        "d": "初期化や発送の前に、15桁の番号をメモに残しておきます。2つ表示される端末は、IMEI1を控えます。"
      },
      {
        "t": "販売した携帯電話会社の確認サイトで制限を確かめる",
        "d": "auの端末は、auの確認サイトにIMEIを入力します。ドコモ・ソフトバンクの端末は、それぞれの案内に従って確認します。",
        "href": "/guide/akarom/"
      },
      {
        "t": "画面が操作できない端末は、SIMトレイの印字を見る",
        "d": "故障・破損で操作できない場合も、SIMトレイや背面の印字で番号を確かめられます。",
        "href": "/situation/kowareta/"
      }
    ],
    "src": [
      "faq",
      "nw"
    ]
  }
];

const faqs = [
  {
    "q": "IMEIは何桁ですか？",
    "a": "auの確認サイトでは、IMEI（製造番号）15桁を入力して確認します。iPhone 5はMEID（半角数字14桁）での確認です（2026年12月17日確認）。"
  },
  {
    "q": "「*#06#」と入力しても表示されません。",
    "a": "auは、一部の機種では確認できない場合があるとしています。設定画面の端末情報、SIMトレイや背面の印字、外箱で確かめてください。"
  },
  {
    "q": "IMEIが2つ表示されるのはなぜですか？",
    "a": "デュアルSIM対応の端末では、SIMごとに識別番号が割り当てられるためです。ネットワーク利用制限の確認には「IMEI（IMEI1）」を使います。"
  },
  {
    "q": "当サイトでIMEIからネットワーク利用制限を調べられますか？",
    "a": "当サイトでは照会を行っておりません。端末を販売した携帯電話会社の確認サイトをご利用ください。"
  }
];

const related = [
  {
    "href": "/guide/akarom/",
    "label": "赤ロムのスマホの買取",
    "desc": "ネットワーク利用制限の「×」「△」と買取店の扱い"
  },
  {
    "href": "/guide/au-sumaho/",
    "label": "auのスマホの買取",
    "desc": "SIMロック解除の設定変更とネットワーク利用制限"
  },
  {
    "href": "/guide/docomo-sumaho/",
    "label": "ドコモのスマホの買取",
    "desc": "SIMロック・ネットワーク利用制限の確認"
  },
  {
    "href": "/guide/softbank-sumaho/",
    "label": "ソフトバンクのスマホの買取",
    "desc": "SIMロック解除の条件とネットワーク利用制限"
  },
  {
    "href": "/situation/kowareta/",
    "label": "壊れた端末の売り方",
    "desc": "画面割れ・電源が入らない端末の受付条件"
  },
  {
    "href": "/guide/data-shokyo/",
    "label": "売る前のデータ消去の手順",
    "desc": "iPhone・Android・Windows・Mac別の初期化"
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
    "name": "IMEIの調べ方",
    "path": "/guide/imei-shirabekata/"
  }
]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">IMEI</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          IMEI（製造番号）の調べ方｜スマホを売る前に控えておく15桁の番号
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          {"IMEIは、電話番号の入力画面で「*#06#」と入力すると表示されます。auは、iPhoneでは「設定」→「一般」→「情報」、Androidでは「設定」→「デバイス情報」などからも確認できると案内しています。画面を操作できない端末は、SIMトレイや本体背面の印字、外箱で確かめます。デュアルSIM対応の端末で2つ表示される場合は、ネットワーク利用制限の確認に「IMEI（IMEI1）」を使います。本ページは、au（KDDI）の公式ページを2026年12月17日に開いて確認した内容です。"}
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
          <h2 className="section-title mb-6">IMEIの調べ方についてよくある質問</h2>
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
