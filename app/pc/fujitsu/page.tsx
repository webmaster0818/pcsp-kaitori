import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "富士通パソコン（FMV・LIFEBOOK）の買取｜対象に挙げる2社の条件と、売らない場合の無償回収の窓口【2026年12月27日確認】";
const DESC =
  "富士通のパソコンを売る前に、PC WRAPと高く売れるドットコムの対象の記載（ESPRIMO・LIFEBOOKなどのシリーズ名）、送料・データ消去の条件、富士通パソコンリサイクル受付センターへの回収の申し込み方を整理しました（2026年12月27日確認）。";
const PATH = "/pc/fujitsu/";
const CHECKED = "2026年12月27日";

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
  datePublished: "2026-12-27",
  dateModified: "2026-12-27",
  mainEntityOfPage: `${SITE_URL}${PATH}`,
  author: { "@type": "Organization", name: OPERATOR.name },
  publisher: { "@type": "Organization", name: SITE_NAME },
};

const SRC: Record<string, { label: string; url: string }> = {
  "wrap": {
    "label": "PC WRAP「パソコン買取」",
    "url": "https://purchase.pcwrap.com/"
  },
  "taka": {
    "label": "高く売れるドットコム「富士通（FUJITSU）買取」",
    "url": "https://www.takakuureru.com/pc/desktop-pc/fujitsu/"
  },
  "pc3r": {
    "label": "一般社団法人 パソコン3R推進協会（メーカー受付窓口一覧・リサイクルの手順・PCリサイクルマークについて・梱包と回収について・データ消去について）",
    "url": "https://www.pc3r.jp/"
  }
};

type Table = { head: string[]; rows: string[][] };
type Card = { t: string; d: string; href?: string };
type Sec = { h: string; paras?: string[]; table?: Table; cards?: Card[]; numbered?: boolean; after?: string[]; src: string[] };

const sections: Sec[] = [
  {
    "h": "富士通のパソコンは、PC WRAPと高く売れるドットコムが買取の対象に挙げています",
    "paras": [
      "PC WRAPの査定依頼フォームでは、メーカー名の選択肢に「Fujitsu」があります。高く売れるドットコムには富士通の買取ページがあり、デスクトップのESPRIMO、ノートのLIFEBOOKなど、シリーズ名を挙げて買取の対象を示しています。"
    ],
    "table": {
      "head": [
        "買取店",
        "富士通の記載",
        "受付の方法",
        "送料・査定料"
      ],
      "rows": [
        [
          "PC WRAP",
          "メーカー名の選択肢に「Fujitsu」",
          "宅配のみ（直接持ち込みの受付なし）",
          "査定は無料。査定額3,001円以上は送料無料・着払い、3,000円以下は元払い"
        ],
        [
          "高く売れるドットコム",
          "富士通の買取ページあり（シリーズ名は次の表）",
          "宅配・出張・店頭",
          "送料・査定料は無料と記載"
        ]
      ]
    },
    "after": [
      "どちらのページにも、富士通の機種ごとの買取額の一覧は見当たりませんでした。金額は、型番と状態を伝えて査定で確かめることになります。"
    ],
    "src": [
      "wrap",
      "taka"
    ]
  },
  {
    "h": "高く売れるドットコムが名前を挙げている富士通のシリーズ",
    "paras": [
      "高く売れるドットコムの富士通のページで、買取の対象として名前が挙がっているのは次のシリーズです。載っていない商品も問い合わせるよう案内されているため、一覧にないFMVも査定の対象になる可能性があります。"
    ],
    "table": {
      "head": [
        "種類",
        "シリーズ名"
      ],
      "rows": [
        [
          "ESPRIMO（エスプリモ）",
          "FH・EH・DHシリーズ"
        ],
        [
          "LIFEBOOK（ライフブック）",
          "AH・UH・SHシリーズ"
        ],
        [
          "STYLISTIC",
          "QHシリーズ"
        ],
        [
          "ARROWS Tab",
          "Wi-Fiシリーズ"
        ],
        [
          "そのほか",
          "らくらくパソコンシリーズ、Floral Kissシリーズ"
        ]
      ]
    },
    "src": [
      "taka"
    ]
  },
  {
    "h": "古い機種や故障した富士通のパソコンも、PC WRAPは買取対象としています",
    "paras": [
      "PC WRAPは、よくある質問で、古い機種や故障しているパソコンも買い取ると回答しています。査定を頼むときに、CPU・ストレージ・メモリなどの詳しいスペックを伝えるよう求めています。",
      "査定のあとの減額については、申し込み時の情報と動作確認の結果に大きな違いがなければ行わないとしています。著しく違う場合は、再見積もりか、送料を利用者が負担しての返却になります。動かない部分や外観の傷は、申し込みの時点で書いておくと、金額の食い違いを防ぎやすくなります。"
    ],
    "src": [
      "wrap"
    ]
  },
  {
    "h": "売らない場合は、富士通パソコンリサイクル受付センターに回収を申し込めます",
    "paras": [
      "パソコン3R推進協会の窓口一覧（令和8年12月現在）では、富士通ブランドのパソコンの回収は、富士通クライアントコンピューティング株式会社の「富士通パソコンリサイクル受付センター」が受け付けています。",
      "本体にPCリサイクルマークが付いていれば、新たな料金を払わずに回収してもらえます。マークは2003年10月以降に販売された家庭向けのパソコンに付いているもので、付いていないパソコンは回収再資源化料金がかかります。"
    ],
    "table": {
      "head": [
        "項目",
        "協会の記載"
      ],
      "rows": [
        [
          "窓口",
          "富士通パソコンリサイクル受付センター"
        ],
        [
          "インターネット申込",
          "azby.fmworld.net/recycle/（24時間受付）"
        ],
        [
          "電話",
          "045-514-2188（月〜金 10:00〜17:00。土・日・祝祭日と、年末年始など会社指定の休日を除く）"
        ],
        [
          "対象機器",
          "デスクトップパソコン、ノートパソコン、ディスプレイ、ディスプレイ一体型パソコン"
        ],
        [
          "送り方",
          "申し込み後に届く「エコゆうパック伝票」を貼り、戸口集荷を頼むか郵便局へ持ち込む（コンビニ・簡易郵便局は不可）"
        ],
        [
          "梱包",
          "1台ずつ、郵送の途中で破れない程度に包む。キーボードやマウスなどの標準添付品は同じ箱や袋に入れる"
        ]
      ]
    },
    "after": [
      "本体とディスプレイのメーカーが違うときは、それぞれのメーカーに申し込みます。"
    ],
    "src": [
      "pc3r"
    ]
  },
  {
    "h": "富士通のパソコンを売る前の手順",
    "numbered": true,
    "cards": [
      {
        "t": "型番を控える",
        "d": "PC WRAPは、メーカーや型番が分かる書類やメモを用意すると入力しやすいと案内しています。回収を申し込むときも型番の入力欄があります。"
      },
      {
        "t": "データを消去する",
        "d": "パソコン3R推進協会は、「ごみ箱」に捨てる操作や初期化、リカバリーで工場出荷状態に戻す操作だけでは、ハードディスクのデータを読み取られる可能性があるとしています。PC WRAPと高く売れるドットコムは、引き取ったあとにデータ消去を行うと記載しています。",
        "href": "/guide/pc-storage-shokyo/"
      },
      {
        "t": "付属品をそろえる",
        "d": "PC WRAPは、マウス・キーボード・リカバリCDなどの付属品を同梱するよう求めています。"
      },
      {
        "t": "本人確認書類を用意する",
        "d": "PC WRAPに送るときは、運転免許証・マイナンバーカード・住民票などのコピーと、記入した買取申込書を同封します。"
      }
    ],
    "src": [
      "wrap",
      "taka",
      "pc3r"
    ]
  }
];

const faqs = [
  {
    "q": "当サイトに富士通のパソコンの買取価格は掲載されていますか？",
    "a": "掲載しておりません。確認した2社のページに、富士通の機種ごとの買取額の一覧が見当たらなかったためです（2026年12月27日確認）。本ページでは、対象の記載と申し込みの条件、売らない場合の回収の窓口を整理しています。"
  },
  {
    "q": "動かない富士通のパソコンも売れますか？",
    "a": "PC WRAPは、故障しているパソコンも買取対象と回答しています。金額は状態によって変わるため、動かない部分を書いて査定を依頼してください（2026年12月27日確認）。"
  },
  {
    "q": "富士通のパソコンの回収は無料ですか？",
    "a": "PCリサイクルマークが付いていれば、新たな料金はかかりません。マークのないパソコンは回収再資源化料金が必要で、金額はメーカーに確認するよう案内されています（2026年12月27日確認）。"
  },
  {
    "q": "年末年始でも申し込めますか？",
    "a": "高く売れるドットコムは、2026年12月31日から2027年1月2日まで店舗の窓口を休み、インターネットの申し込みと電話の自動音声は24時間受け付けるとしています。富士通の回収は、インターネットからの申し込みは24時間でき、対応は休み明けになります。"
  }
];

const related = [
  {
    "href": "/pc/",
    "label": "Windows PC・ノートPCの買取",
    "desc": "データ消去の責任と売却前の判断"
  },
  {
    "href": "/pc/nec/",
    "label": "NECパソコンの買取",
    "desc": "買取店の対象の記載とNECの回収窓口"
  },
  {
    "href": "/pc/dynabook/",
    "label": "dynabook（ダイナブック）の買取",
    "desc": "買取店の「東芝」の記載とdynabookリサイクルセンターの回収"
  },
  {
    "href": "/kaitori/pcwrap/",
    "label": "PC WRAP（ピーシーラップ）",
    "desc": "送料・返送料・入金・データ消去の条件"
  },
  {
    "href": "/guide/furui-pc/",
    "label": "古いパソコンの買取",
    "desc": "CPUの世代・OS・製造年の条件の比較"
  },
  {
    "href": "/guide/pc-shobun/",
    "label": "パソコンの処分方法",
    "desc": "メーカーの無償回収と小型家電回収の窓口"
  },
  {
    "href": "/guide/pc-storage-shokyo/",
    "label": "PCのストレージ消去",
    "desc": "売却前のデータ消去の方法"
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
          { name: "Windows PC・ノートPCの買取", path: "/pc/" },
          { name: "富士通パソコンの買取", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">FUJITSU</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          富士通パソコン（FMV・LIFEBOOK）の買取｜対象に挙げる2社の条件と、売らない場合の無償回収の窓口
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          {"富士通のパソコンは、PC WRAPと高く売れるドットコムが買取の対象に挙げています。売らない場合は、PCリサイクルマークが付いていれば富士通の窓口が無償で回収します。本ページは、2026年12月27日に買取店2社とパソコン3R推進協会のページを開いて確認した内容です。"}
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
          <h2 className="section-title mb-6">富士通パソコンの買取についてよくある質問</h2>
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
