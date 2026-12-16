import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "Xperia 10 VIの買取｜XQ-ES44はSIMフリー版と楽天モバイル版で別の行、SO-52E・SOG14・A402SOの扱い【2026年12月16日確認】";
const DESC =
  "Xperia 10 VI（エクスペリア テン マークシックス）の買取について、ゲオの15件の型番別の行、同じXQ-ES44でも楽天モバイル版が低い点、10 V・10 VIIとの仕様の違い、ドコモのサポート状況を整理しました（2026年12月16日確認）。";
const PATH = "/android/xperia-10-vi/";
const CHECKED = "2026年12月16日";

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
  datePublished: "2026-12-16",
  dateModified: "2026-12-16",
  mainEntityOfPage: `${SITE_URL}${PATH}`,
  author: { "@type": "Organization", name: OPERATOR.name },
  publisher: { "@type": "Organization", name: SITE_NAME },
};

const SRC: Record<string, { label: string; url: string }> = {
  "geo": {
    "label": "ゲオ「Xperia 10 VI」の買取価格の検索結果",
    "url": "https://buymobile.geo-online.co.jp/mitsumori/?search1=Xperia+10+VI"
  },
  "nico": {
    "label": "にこスマ買取「Xperia 10 VIの買取価格一覧」",
    "url": "https://www.nicosuma.com/sell/smartphone/xperia/xperia-10-vi"
  },
  "net": {
    "label": "ネットオフ「Xperia 10 VI 買取」",
    "url": "https://www.netoff.co.jp/mobilebuy/smartphone/xperia/xperia10/xperia10vi.html"
  },
  "crit": {
    "label": "ネットオフ「買取基準と減額目安」",
    "url": "https://www.netoff.co.jp/mobilebuy/criteria/"
  },
  "d": {
    "label": "NTTドコモ「Xperia 10 VI SO-52E サポート情報」",
    "url": "https://www.docomo.ne.jp/support/product/so52e/"
  },
  "ds": {
    "label": "NTTドコモ「Xperia 10 VI SO-52E サービス・機能とスペック」",
    "url": "https://www.docomo.ne.jp/support/product/so52e/spec.html"
  },
  "du": {
    "label": "NTTドコモ「Xperia 10 VI SO-52Eのソフトウェアアップデート情報」",
    "url": "https://www.docomo.ne.jp/support/product_update/so52e/"
  },
  "d5": {
    "label": "NTTドコモ「Xperia 10 V SO-52D サポート情報」",
    "url": "https://www.docomo.ne.jp/support/product/so52d/"
  },
  "d5s": {
    "label": "NTTドコモ「Xperia 10 V SO-52D サービス・機能とスペック」",
    "url": "https://www.docomo.ne.jp/support/product/so52d/spec.html"
  },
  "d7": {
    "label": "NTTドコモ「Xperia 10 VII SO-52F サポート情報」",
    "url": "https://www.docomo.ne.jp/support/product/so52f/"
  },
  "d7s": {
    "label": "NTTドコモ「Xperia 10 VII SO-52F サービス・機能とスペック」",
    "url": "https://www.docomo.ne.jp/support/product/so52f/spec.html"
  }
};

type Table = { head: string[]; rows: string[][] };
type Card = { t: string; d: string; href?: string };
type Sec = { h: string; paras?: string[]; table?: Table; cards?: Card[]; numbered?: boolean; after?: string[]; src: string[] };

const sections: Sec[] = [
  {
    "h": "Xperia 10 VIの15件は、SIMフリー版の3件だけ金額が異なります",
    "table": {
      "head": [
        "購入した会社",
        "型番",
        "件数",
        "金額の水準"
      ],
      "rows": [
        [
          "SIMフリー",
          "XQ-ES44",
          "3件",
          "高い"
        ],
        [
          "楽天モバイル",
          "XQ-ES44",
          "3件",
          "SIMフリー版より低い"
        ],
        [
          "docomo",
          "SO-52E",
          "3件",
          "楽天モバイル版と同じ"
        ],
        [
          "au",
          "SOG14",
          "3件",
          "楽天モバイル版と同じ"
        ],
        [
          "SoftBank",
          "A402SO",
          "3件",
          "楽天モバイル版と同じ"
        ]
      ]
    },
    "after": [
      "容量はすべて128GBで、ブラック・ブルー・ホワイトの色による差はありませんでした。中古の下限は、上限の80%です。"
    ],
    "src": [
      "geo"
    ]
  },
  {
    "h": "検索結果には、後継の10 VIIと10 VIIIも表示されます",
    "paras": [
      "ゲオで「Xperia 10 VI」を検索すると37件が表示され、そのうち22件は後継機種の10 VIIと10 VIIIです。どちらも10 VIより高い金額で、SIMフリー版とキャリア版の差はありませんでした。",
      "ローマ数字は、VIが6、VIIが7、VIIIが8にあたります。「I」の数で別の機種になるため、行を選ぶときは型番も照らし合わせます。"
    ],
    "table": {
      "head": [
        "機種",
        "件数",
        "型番"
      ],
      "rows": [
        [
          "Xperia 10 VI",
          "15件",
          "SO-52E・SOG14・A402SO・XQ-ES44"
        ],
        [
          "Xperia 10 VII",
          "11件",
          "SO-52F・SOG16・A502SO・XQ-FE44"
        ],
        [
          "Xperia 10 VIII",
          "11件",
          "SO-52G・SOG18・A602SO・XQ-GH44"
        ]
      ]
    },
    "src": [
      "geo"
    ]
  },
  {
    "h": "ドコモ版でみる10 V・10 VI・10 VIIの違い",
    "table": {
      "head": [
        "項目",
        "10 V（SO-52D）",
        "10 VI（SO-52E）",
        "10 VII（SO-52F）"
      ],
      "rows": [
        [
          "発売日",
          "2023年7月6日",
          "2024年7月5日",
          "2025年10月9日"
        ],
        [
          "高さ×幅",
          "約155mm×約68mm",
          "約155mm×約68mm",
          "約153mm×約72mm"
        ],
        [
          "重量",
          "約159g",
          "約164g",
          "約168g"
        ],
        [
          "RAM",
          "6GB",
          "6GB",
          "8GB"
        ],
        [
          "修理受付",
          "2028年3月末で終了予定",
          "受付可能（終了日の表示なし）",
          "受付可能（終了日の表示なし）"
        ]
      ]
    },
    "after": [
      "10 Vと10 VIは高さと幅が同じで、外形の寸法では区別できません。SO-52EはAndroid 15と16へのバージョンアップが提供され、2026年11月19日にもアップデートが配信されています。"
    ],
    "src": [
      "d5",
      "d5s",
      "d",
      "ds",
      "d7",
      "d7s",
      "du"
    ]
  },
  {
    "h": "電源を切ると充電できない症状がある場合",
    "paras": [
      "NTTドコモは、SO-52Eについて、電源を切った状態で充電すると端末が起動し、電源を切ったままの充電ができない場合があると案内しています。通話や通信への影響はなく、困っている場合は修理で対応するとしています。",
      "同じ症状が気になる場合は、売る前にドコモショップへ相談できます。ネットオフは、充電ができない端末を買い取れないとしており、本体の動作不良も最低保証の対象外です。査定を申し込むときに、症状を伝えます。"
    ],
    "src": [
      "d",
      "crit"
    ]
  },
  {
    "h": "ネットオフ・にこスマ買取で申し込む場合",
    "cards": [
      {
        "t": "ネットオフ",
        "d": "docomo・au・UQ mobile・SoftBankと、会社名の表示がない128GBの5つから選びます。会社名のない行は、同じページの価格の一覧ではXQ-ES44にあたります。UQ mobileの選択肢があり、楽天モバイルの選択肢はありませんでした。楽天モバイル版は、どの行に当たるかを申し込みの前に確認します。",
        "href": "/kaitori/netoff/"
      },
      {
        "t": "にこスマ買取",
        "d": "128GBの1行だけで、キャリアによる金額の変更はありません。割れと機能不良の有無で3つのグレードに分かれます。2026年12月16日の表示では、Aグレードの金額はゲオの中古の上限より低くなっていました。",
        "href": "/kaitori/nicosuma-kaitori/"
      }
    ],
    "src": [
      "net",
      "nico",
      "geo"
    ]
  },
  {
    "h": "Xperia 10 VIを送る前に済ませること",
    "numbered": true,
    "cards": [
      {
        "t": "購入した会社を思い出す",
        "d": "XQ-ES44の場合は、家電量販店などで購入したSIMフリー版か、楽天モバイルで購入した端末かを確認します。"
      },
      {
        "t": "microSDカードとSIMを抜く",
        "d": "SO-52Eは1.5TBまでのmicroSDXCに対応しています。eSIMを使っている場合は、回線の移行も済ませます。"
      },
      {
        "t": "おサイフケータイを空にする",
        "d": "ドコモは、Android 16に更新した後、モバイルSuicaなどが利用できない場合があると案内しています。残高の移行は早めに確かめます。",
        "href": "/guide/osaifu-keitai/"
      },
      {
        "t": "アカウントを削除して初期化する",
        "d": "Googleアカウントのロックが残ると、買い取れない状態として扱われます。",
        "href": "/guide/google-account-android/"
      }
    ],
    "src": [
      "geo",
      "ds",
      "du",
      "crit"
    ]
  }
];

const faqs = [
  {
    "q": "楽天モバイルのXperia 10 VIは、SIMフリー版と同じ金額ですか？",
    "a": "ゲオの一覧では異なります。型番は同じXQ-ES44ですが、楽天モバイル版はドコモ・au・ソフトバンク版と同じ金額で、SIMフリー版より低い行でした。"
  },
  {
    "q": "UQモバイルで購入したXperia 10 VIはどの行ですか？",
    "a": "ネットオフには「UQ mobile 128GB」の選択肢があります。ゲオの一覧には、UQモバイルと書かれた行はありませんでした。"
  },
  {
    "q": "Xperia 10 VIの修理はいつまで受けられますか？",
    "a": "ドコモ版SO-52Eは、2026年12月16日の確認では修理受付可能で、終了日の表示はありませんでした。"
  },
  {
    "q": "当サイトにXperia 10 VIの買取価格はありますか？",
    "a": "掲載しておりません。本ページでは、価格の行が分かれる条件を整理しています。"
  }
];

const related = [
  { href: "/android/xperia-10-v/", label: "Xperia 10 Vの買取", desc: "4つの型番20件が同額の価格の行と前後の世代との差" },
  {
    "href": "/android/xperia/",
    "label": "Xperiaの買取",
    "desc": "シリーズ別の価格一覧とドコモ版の修理受付"
  },
  {
    "href": "/android/xperia-10-iv/",
    "label": "Xperia 10 IVの買取",
    "desc": "型番別の価格の行と修理受付の期限"
  },
  {
    "href": "/android/xperia-5-iv/",
    "label": "Xperia 5 IVの買取",
    "desc": "SO-54C・SOG09・A204SOの価格の行"
  },
  {
    "href": "/android/xperia-1-v/",
    "label": "Xperia 1 Vの買取",
    "desc": "版ごとの価格の行と型番"
  },
  {
    "href": "/android/xperia-ace-iii/",
    "label": "Xperia Ace IIIの買取",
    "desc": "SO-53C・SOG08・A203SOの価格の行"
  },
  {
    "href": "/guide/osaifu-keitai/",
    "label": "おサイフケータイの移行手順",
    "desc": "初期化前に済ませる手続き"
  },
  {
    "href": "/android/kaitori-kakaku/",
    "label": "スマホの買取価格の調べ方",
    "desc": "各社の価格表示と減額の条件"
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
          { name: "Xperia 10 VIの買取", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">XPERIA 10 VI</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          Xperia 10 VIの買取｜SIMフリー版だけ高い価格の行と、10 V・10 VIIとの見分け方
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          {"Xperia 10 VIは、ゲオの一覧でSIMフリー版のXQ-ES44だけが高い金額です。楽天モバイル版も型番はXQ-ES44ですが、ドコモ版SO-52E・au版SOG14・ソフトバンク版A402SOと同じ、低いほうの行でした。型番だけで判断せず、購入した会社も確かめる必要があります。本ページは、ゲオ・にこスマ買取・ネットオフ・NTTドコモの公式ページを2026年12月16日に開いて確認したもので、買取店の金額は掲載しておりません。"}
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
          <h2 className="section-title mb-6">Xperia 10 VIの買取についてよくある質問</h2>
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
