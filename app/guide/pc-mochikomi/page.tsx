import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import DosparaStopNote from "@/components/DosparaStopNote";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "パソコンの持ち込み買取｜予約・本人確認書類・査定時間を4社の公式ページで比較【2026年12月15日確認】";
const DESC =
  "パソコンを店に持ち込んで売る方法を、ドスパラ・パソコン工房・ハードオフ・パソコン買取.comの公式ページで比較しました。予約の要否、使える本人確認書類、査定にかかる時間、持ち込みを受け付けていない店も整理しています（2026年12月15日確認）。";
const PATH = "/guide/pc-mochikomi/";
const CHECKED = "2026年12月15日";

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
  datePublished: "2026-12-15",
  dateModified: "2026-12-15",
  mainEntityOfPage: `${SITE_URL}${PATH}`,
  author: { "@type": "Organization", name: OPERATOR.name },
  publisher: { "@type": "Organization", name: SITE_NAME },
};

const SRC: Record<string, { label: string; url: string }> = {
  "doss": {
    "label": "ドスパラ「店頭買取の流れ」",
    "url": "https://www.dospara.co.jp/used-buy/flow-shop.html"
  },
  "dos": {
    "label": "ドスパラ「中古買取」（買取対象商品について）",
    "url": "https://www.dospara.co.jp/used-buy.html"
  },
  "kou": {
    "label": "パソコン工房買取（買取商品一覧・店舗での買取）",
    "url": "https://www.pc-koubou.jp/kaitori/re/"
  },
  "hsell": {
    "label": "ハードオフグループ「売りたい」（店頭買取について）",
    "url": "https://www.hardoff.co.jp/sell/"
  },
  "hall": {
    "label": "ハードオフグループ「買取品目」",
    "url": "https://www.hardoff.co.jp/sell/all-items/"
  },
  "hfaq": {
    "label": "ハードオフグループ「よくあるご質問」",
    "url": "https://www.hardoff.co.jp/faq/"
  },
  "pasm": {
    "label": "パソコン買取.com「弊社までお持込」",
    "url": "https://www.pasokai.com/individual/service/service2.html"
  },
  "pas": {
    "label": "パソコン買取.com トップページ（買取・引取できるもの）",
    "url": "https://www.pasokai.com/"
  },
  "wrap": {
    "label": "PC WRAP「買取」（よくある質問）",
    "url": "https://purchase.pcwrap.com/"
  },
  "mkn": {
    "label": "Mac買取ネット「よくある質問」",
    "url": "https://www.mac-kaitori.net/faq"
  }
};

type Table = { head: string[]; rows: string[][] };
type Card = { t: string; d: string; href?: string };
type Sec = { h: string; paras?: string[]; table?: Table; cards?: Card[]; numbered?: boolean; after?: string[]; src: string[] };

const sections: Sec[] = [
  {
    "h": "パソコンを持ち込める4社の比較",
    "table": {
      "head": [
        "買取店",
        "受付・予約",
        "査定の時間",
        "支払い"
      ],
      "rows": [
        [
          "ドスパラ",
          "各店舗の営業時間。持ち込み後、その場で査定開始",
          "パソコンは最短60分から（目安）",
          "その場で現金。銀行振込も可（手数料200円を差し引き）"
        ],
        [
          "パソコン工房",
          "全国の店舗。一部店舗では取り扱えない商品がある",
          "時間の記載なし",
          "現金買取。金額により振込になる場合がある"
        ],
        [
          "ハードオフ",
          "事前の予約は不要",
          "スタッフがその場で査定",
          "査定後に買取金額を渡すと記載"
        ],
        [
          "パソコン買取.com",
          "東京都足立区の1か所。10:00～11:30、13:00～17:00。日曜・祝日は休み、土曜は隔週営業",
          "事前に査定フォームで依頼（24時間以内に連絡）",
          "簡単な検品の後、その場で買取額を手渡し"
        ]
      ]
    },
    "after": [
      "ドスパラは、混雑状況や点数・状態によって後日の対応になる場合があるとしています。急ぐ場合は、営業終了の直前を避けて持ち込みます。"
    ],
    "src": [
      "doss",
      "dos",
      "kou",
      "hsell",
      "hall",
      "pasm"
    ]
  },
  {
    "h": "持ち込みに必要な本人確認書類",
    "paras": [
      "持ち込みの買取で使える書類を公式ページに記載している3社を比べると、次のとおりです。ハードオフの書類は、本ページで確認した範囲には記載がないため、店舗にご確認ください。"
    ],
    "table": {
      "head": [
        "書類",
        "ドスパラ（店舗）",
        "パソコン工房（店舗）",
        "パソコン買取.com（持込）"
      ],
      "rows": [
        [
          "運転免許証",
          "可",
          "可",
          "可（両面のコピー）"
        ],
        [
          "マイナンバーカード",
          "可（通知カードは不可）",
          "可",
          "記載なし"
        ],
        [
          "在留カード",
          "可",
          "可",
          "記載なし"
        ],
        [
          "住民票の写し",
          "可（発行から3か月以内）",
          "可（発行後3か月以内）",
          "記載なし"
        ],
        [
          "パスポート",
          "可（2020年2月4日以降に申請したものは不可）",
          "可（現住所を確認できない場合は補助書類が必要）",
          "可（コピー）"
        ]
      ]
    },
    "after": [
      "ドスパラは、宅配買取の書類の一覧にはマイナンバーカードを載せていません。店舗と宅配で使える書類が違う点に注意が必要です。現住所が書類と異なる場合は、公共料金の領収書（発行から6か月以内・本人名義）を補完書類として使えます。パソコン買取.comは「買取り申込書兼買取同意書」も必要で、用意できない場合は来社後に記入できます。"
    ],
    "src": [
      "doss",
      "kou",
      "pasm"
    ]
  },
  {
    "h": "持ち込む前に確かめる、対象のパソコン",
    "table": {
      "head": [
        "買取店",
        "対象の条件",
        "動かないパソコン"
      ],
      "rows": [
        [
          "ドスパラ",
          "Windows 11に対応している商品（Intel 第8世代以降のCPU搭載）",
          "対象外"
        ],
        [
          "パソコン工房",
          "Windows 10以降、macOS 12以降の搭載機種",
          "対象外"
        ],
        [
          "ハードオフ",
          "基本的に製造後7年以内（オーディオ製品を除く）",
          "ジャンクは店頭買取のみ。買い取れない場合がある"
        ],
        [
          "パソコン買取.com",
          "パソコンであれば引取不可の品はないと記載",
          "対象"
        ]
      ]
    },
    "after": [
      "条件に合わないパソコンは、持ち込んでも買い取られない場合があります。重いデスクトップを運ぶ前に、公式ページか店舗への問い合わせで対象かどうかを確かめます。"
    ],
    "src": [
      "dos",
      "kou",
      "hfaq",
      "hall",
      "pasm",
      "pas"
    ]
  },
  {
    "h": "持ち込みの当日までの手順",
    "numbered": true,
    "cards": [
      {
        "t": "買取の対象か調べる",
        "d": "CPUの世代、OS、製造年を控えます。古い機種の場合は、年式の条件を先に見ておきます。",
        "href": "/guide/furui-pc/"
      },
      {
        "t": "データを保存して初期化する",
        "d": "店頭で預ける前に、写真や書類を保存し、パソコンを初期化します。",
        "href": "/guide/data-shokyo/"
      },
      {
        "t": "付属品と本人確認書類をそろえる",
        "d": "純正のACアダプターなど、動作の確認に要るものを一緒に持っていきます。ドスパラの店頭買取では、梱包は不要です。"
      },
      {
        "t": "余裕のある時間に持ち込む",
        "d": "ドスパラは、当日対応の目安を営業終了の1時間前までの持ち込みとしています。"
      },
      {
        "t": "査定の金額に納得したら売却する",
        "d": "ドスパラは動作チェックと査定の後に最終的な金額を伝え、納得した場合に支払うとしています。18歳未満の場合、ドスパラは保護者の承諾が必要で、パソコン工房は買い取れないとしています。"
      }
    ],
    "src": [
      "doss",
      "kou"
    ]
  },
  {
    "h": "持ち込みを受け付けていない店",
    "paras": [
      "PC WRAPは、直接の持ち込みを受け付けておらず、指定の住所へ送るよう案内しています。Macの宅配買取専門のMac買取ネットも、持ち込みには対応していません。重くて持ち込めないデスクトップは、宅配や出張を選ぶ方法があります。ハードオフは、パソコンの出張買取と宅配買取にも対応しています。"
    ],
    "cards": [
      {
        "t": "宅配買取の流れと梱包方法",
        "d": "自宅から送る場合の梱包と発送の注意点です。",
        "href": "/guide/takuhai-nagare/"
      },
      {
        "t": "PC WRAP",
        "d": "宅配買取専門の条件です。",
        "href": "/kaitori/pcwrap/"
      },
      {
        "t": "Mac買取ネット",
        "d": "Macの宅配買取の条件です。",
        "href": "/kaitori/mac-kaitori-net/"
      }
    ],
    "src": [
      "wrap",
      "mkn",
      "hall"
    ]
  }
];

const faqs = [
  {
    "q": "予約なしで持ち込めますか？",
    "a": "ハードオフは事前の予約は不要と記載しています。ドスパラの「店頭買取の流れ」には、予約を求める記載はありませんでした。パソコン買取.comは、先に査定フォームから依頼する流れです（2026年12月15日確認）。"
  },
  {
    "q": "その日に現金で受け取れますか？",
    "a": "ドスパラは、動作チェックと査定が終わり、金額に納得した場合にその場で支払うとしています。混雑や確認事項の有無により後日になる場合があります。パソコン工房は現金買取と記載していますが、金額によって振込になる場合があります。"
  },
  {
    "q": "パスポートは本人確認書類に使えますか？",
    "a": "ドスパラでは、2020年2月4日以降に申請したパスポートは現住所の記載欄がないため使えません。パソコン工房は、住所が確認できない場合は公共料金の領収書などの補助書類が必要です。"
  },
  {
    "q": "デスクトップパソコンも持ち込めますか？",
    "a": "ドスパラとパソコン工房は、デスクトップも買取の対象です。ドスパラの店頭買取は梱包が不要です。"
  }
];

const related = [
  {
    "href": "/guide/furui-pc/",
    "label": "古いパソコンの買取",
    "desc": "年式・OSの条件を5社の公式ページで比較"
  },
  {
    "href": "/kaitori/dospara-kaitori/",
    "label": "ドスパラ中古買取",
    "desc": "宅配・店頭の条件"
  },
  {
    "href": "/kaitori/pc-koubou/",
    "label": "パソコン工房買取",
    "desc": "宅配・店頭の条件"
  },
  {
    "href": "/kaitori/hardoff/",
    "label": "ハードオフ",
    "desc": "店頭・宅配の条件"
  },
  {
    "href": "/kaitori/pasokai/",
    "label": "パソコン買取.com",
    "desc": "宅配・持込・出張の条件"
  },
  {
    "href": "/guide/honnin-kakunin/",
    "label": "買取の本人確認書類",
    "desc": "使える書類と注意点"
  },
  {
    "href": "/pc/",
    "label": "Windows PC・ノートPCの買取",
    "desc": "掲載サービスの条件と売却前の判断"
  },
  {
    "href": "/mac/",
    "label": "Macの買取",
    "desc": "Mac製品の買取の窓口"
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
          { name: "パソコンの持ち込み買取", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">BRING-IN</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          パソコンの持ち込み買取｜予約・本人確認書類・査定時間の比較
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          {"パソコンを持ち込んで売れる店には、ドスパラ、パソコン工房、ハードオフ、パソコン買取.comがあります。ドスパラはパソコンの査定時間の目安を最短60分からとし、当日の対応は営業終了の1時間前までの持ち込みを目安としています。ハードオフは予約不要です。本人確認書類が必要で、使える書類は店によって異なります。本ページは、各社の公式ページを2026年12月15日に開いて確認した内容です。"}
        </p>
        <DosparaStopNote />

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
          <h2 className="section-title mb-6">パソコンの持ち込み買取についてよくある質問</h2>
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
