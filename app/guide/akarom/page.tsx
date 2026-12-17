import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "赤ロム（ネットワーク利用制限×）のスマホは買取できるか｜買取5社の「×」「△」の扱いと、制限がかかる理由【2026年12月15日確認】";
const DESC =
  "赤ロム（ネットワーク利用制限「×」）のスマホの買取について、ゲオ・にこスマ買取・ブックオフ・古本市場（フルモバ）・大黒屋の公式の記載を整理しました。「△」の扱いの違い、ドコモ・au・ソフトバンクが説明する制限の理由、IMEIでの確かめ方も掲載しています（2026年12月15日確認）。";
const PATH = "/guide/akarom/";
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
  "geo": {
    "label": "ゲオ「買取できない商品について」",
    "url": "https://buymobile.geo-online.co.jp/guide/unsalable.html"
  },
  "nico": {
    "label": "にこスマ買取「iPhone 15 Proの買取価格一覧」（グレード表）",
    "url": "https://www.nicosuma.com/sell/smartphone/iphone/iphone-15-pro"
  },
  "bo": {
    "label": "ブックオフ「スマホ・タブレットが高く売れるためにお売りいただく前のご準備」",
    "url": "https://www.bookoff.co.jp/sell/mobilephone/prepare/"
  },
  "bo2": {
    "label": "ブックオフ「スマホ・タブレット買取」",
    "url": "https://www.bookoff.co.jp/sell/mobilephone/"
  },
  "furu": {
    "label": "フルモバ（古本市場）「買取前の準備」",
    "url": "https://furumoba.jp/preparation"
  },
  "dk": {
    "label": "大黒屋 携帯買取館「よくある質問」",
    "url": "https://kaitori.e-daikoku.com/mobile/faq/"
  },
  "au": {
    "label": "au「ネットワーク利用制限携帯電話機について」",
    "url": "https://www.au.com/support/service/mobile/network-riyoseigen/"
  },
  "sb": {
    "label": "ソフトバンク「中古携帯電話を利用する際の注意事項を確認する／ネットワーク利用制限」",
    "url": "https://www.softbank.jp/mobile/support/3g/restriction/"
  },
  "dc": {
    "label": "NTTドコモ「ネットワーク利用制限の対象拡大に関するお知らせ」",
    "url": "https://www.docomo.ne.jp/info/notice/page/160517_00_m.html"
  }
};

type Table = { head: string[]; rows: string[][] };
type Card = { t: string; d: string; href?: string };
type Sec = { h: string; paras?: string[]; table?: Table; cards?: Card[]; numbered?: boolean; after?: string[]; src: string[] };

const sections: Sec[] = [
  {
    "h": "買取5社の公式ページでは、ネットワーク利用制限「×」の端末は買い取らない扱いでした",
    "paras": [
      "5社の公式ページに記載されている、ネットワーク利用制限の扱いを当サイトで整理すると、次のとおりです。"
    ],
    "table": {
      "head": [
        "買取店",
        "「×」（赤ロム）",
        "「△」",
        "公式ページの記載"
      ],
      "rows": [
        [
          "ゲオ",
          "スマホは「×」の表記での記載なし。契約不履行（料金滞納等）の端末は買取不可",
          "Apple Watch・スマートウォッチは「△」「✕」とも買取不可",
          "「不正購入・盗難・契約不履行（料金滞納等）の端末」は査定・買取を断ると記載"
        ],
        [
          "にこスマ買取",
          "買取不可",
          "記載なし",
          "Aグレード（良品）・Bグレード（本体割れ品）・Cグレード（機能不良品）のいずれも「ネットワーク利用制限が×ではない」ことが条件"
        ],
        [
          "ブックオフ",
          "買取不可",
          "減額の対象",
          "「ネットワーク利用制限が『◯』と『△』の端末のみお売りいただけます」と記載"
        ],
        [
          "古本市場（フルモバ）",
          "買取不可",
          "減額の対象",
          "「△」は支払残債があるなど一定の制限がかかる可能性がある端末のため、買取金額減額の対象と記載"
        ],
        [
          "大黒屋 携帯買取館",
          "買取不可",
          "【利用制限△】価格での買取（キャリアにより条件あり）",
          "ドコモ・au・ソフトバンクの端末代金の残債がある端末について、確認サイトで「○」か「△」であれば買取可能と記載"
        ]
      ]
    },
    "after": [
      "フルモバは、確認サイトの表示を「◯」（端末代金支払済）は買取可能、「△」（端末代金未完済・保証サービス加入中）は買取可能（減額の可能性あり・一部買取不可）、「×」（支払停滞中・利用制限中）と「-」（製造番号の誤入力・本体交換製品・未反映など）は買取不可と整理しています。"
    ],
    "src": [
      "geo",
      "nico",
      "bo",
      "bo2",
      "furu",
      "dk"
    ]
  },
  {
    "h": "ネットワーク利用制限がかかる理由",
    "paras": [
      "携帯電話会社は、不正に契約・取得された端末が犯罪に使われることを防ぐため、ネットワーク利用制限を行っています。各社の公式ページの記載は次のとおりです。"
    ],
    "cards": [
      {
        "t": "ドコモ",
        "d": "「ドコモの分割払い」等を利用し、代金滞納となる恐れがある、または代金滞納となった携帯電話機を対象にしています。2016年6月以降に分割払い等で購入した携帯電話機は、分割払いの期間中は「△」と表示されます。新しく購入した携帯電話機も、購入から一定期間は「△」と表示されます。"
      },
      {
        "t": "au",
        "d": "販売店での窃盗（盗難）や詐欺などの犯罪行為で不正に入手された携帯電話機と、本人確認書類の偽造や申込書の虚偽の申告など、不正な契約で入手された携帯電話機を対象としています。中古や譲渡された携帯電話機を使う場合は、事前の確認を求めています。"
      },
      {
        "t": "ソフトバンク",
        "d": "窃盗（盗難）や詐欺などで不正に取得された場合、申込書の記入内容に虚偽がある場合、請求書等の郵便物が届かない場合、分割支払金を含む代金債務の履行がない、またはその恐れが高い場合などに、利用を制限する場合があるとしています。表示が「△」や「✕」の場合は、これらに該当している可能性があると記載されています。"
      }
    ],
    "after": [
      "ソフトバンクは、利用制限を実施した携帯電話機の利用制限解除はしないと案内しています。水濡れ・全損保証サービスや盗難・紛失保証サービスを利用した後は、旧携帯電話機が見つかった場合でも利用制限を解除しないとしています。"
    ],
    "src": [
      "dc",
      "au",
      "sb"
    ]
  },
  {
    "h": "売る前に、製造番号（IMEI）で制限の状況を確かめる",
    "numbered": true,
    "paras": [
      "ドコモ・au・ソフトバンクは、それぞれネットワーク利用制限の確認サイトを公開しています。各社の案内による確かめ方は、次のとおりです。"
    ],
    "cards": [
      {
        "t": "製造番号（IMEI）を調べる",
        "d": "ソフトバンクは、iPhone・Androidとも電話アプリのダイヤルキーで「＊＃06＃」を入力すると、「35」から始まる15桁の製造番号（IMEI）が表示されると案内しています。auは、端末の設定メニューの機種情報や、本体の刻印・シールでも確認できるとしています。",
        "href": "/guide/imei-shirabekata/"
      },
      {
        "t": "端末を販売した携帯電話会社の確認サイトに入力する",
        "d": "auとソフトバンクの確認サイトでは、IMEI15桁を入力すると、ネットワーク利用制限の状況を確かめられます。"
      },
      {
        "t": "表示の日付に注意する",
        "d": "auは、確認できる状況は確認の前日時点の登録状況であり、修理などでIMEIが変わった場合は、反映されるまで確認できないことがあるとしています。"
      },
      {
        "t": "「△」の場合は、買取店の条件を確かめる",
        "d": "「△」の扱いは買取店で異なります。ブックオフ・フルモバは減額の対象、大黒屋 携帯買取館は【利用制限△】価格での買取としています。分割払いの残りの扱いは、キャリアの下取りのページでも整理しています。",
        "href": "/guide/shitadori-dekinai/"
      }
    ],
    "src": [
      "sb",
      "au",
      "bo",
      "furu",
      "dk"
    ]
  }
];

const faqs = [
  {
    "q": "赤ロムのスマホを買い取ってもらえる店はありますか？",
    "a": "2026年12月15日に確認した公式ページでは、にこスマ買取・ブックオフ・古本市場（フルモバ）・大黒屋 携帯買取館の4社が、ネットワーク利用制限が「×」の端末を買取不可と明記していました。ゲオは、不正購入・盗難・契約不履行（料金滞納等）の端末の査定・買取を断るとしています。"
  },
  {
    "q": "分割払いが残っているスマホは売れますか？",
    "a": "分割払いの期間中は、ドコモの確認サイトでは「△」と表示されます。ブックオフ・フルモバは「△」を減額の対象として受け付け、大黒屋 携帯買取館は【利用制限△】価格での買取としています。条件は買取店で異なるため、申し込む前に確かめます。"
  },
  {
    "q": "「×」になった端末の制限は解除してもらえますか？",
    "a": "ソフトバンクは、利用制限を実施した携帯電話機の利用制限解除はしないと案内しています。"
  },
  {
    "q": "使えなくなった赤ロムの端末はどうすればよいですか？",
    "a": "売れない端末は、携帯電話会社のショップでの無料回収や、市区町村の小型家電の回収に出す方法があります。手順はスマホの処分方法のページで整理しています。"
  }
];

const related = [
  {
    "href": "/guide/sumaho-shobun/",
    "label": "スマホの処分方法",
    "desc": "携帯電話会社のショップでの無料回収と出す前の準備"
  },
  {
    "href": "/guide/shitadori-dekinai/",
    "label": "下取りに出せない・減額になるケース",
    "desc": "画面割れ・残債・ロック・期限"
  },
  {
    "href": "/guide/docomo-sumaho/",
    "label": "ドコモのスマホの買取",
    "desc": "SIMロック・ネットワーク利用制限の確認"
  },
  {
    "href": "/guide/au-sumaho/",
    "label": "auのスマホの買取",
    "desc": "SIMロック解除の設定変更・ネットワーク利用制限"
  },
  {
    "href": "/guide/softbank-sumaho/",
    "label": "ソフトバンクのスマホの買取",
    "desc": "SIMロック解除ができない条件・ネットワーク利用制限"
  },
  {
    "href": "/kaitori/bookoff-mobile/",
    "label": "ブックオフのスマホ・タブレット買取",
    "desc": "店頭買取と宅配買取の条件"
  },
  {
    "href": "/kaitori/daikoku-mobile/",
    "label": "大黒屋 携帯買取館の買取",
    "desc": "残債のある端末の扱い"
  },
  {
    "href": "/kaitori/furuichi/",
    "label": "古本市場（ふるいち）の買取",
    "desc": "店頭の流れと値段がつかない端末"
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
          { name: "赤ロムのスマホの買取", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">NETWORK RESTRICTION</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          赤ロムのスマホは買取できるか｜ネットワーク利用制限「×」「△」の扱いと確かめ方
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          {"赤ロムは、携帯電話会社のネットワーク利用制限が「×」になり、通信ができなくなった端末を指す呼び方です。2026年12月15日に、ゲオ・にこスマ買取・ブックオフ・古本市場（フルモバ）・大黒屋 携帯買取館の公式ページを確認したところ、にこスマ買取・ブックオフ・フルモバ・大黒屋 携帯買取館の4社は「×」の端末を買取不可と明記していました。ゲオも、不正購入・盗難・契約不履行（料金滞納等）の端末は査定・買取を断るとしています。一方で、端末代金の支払い中などで表示される「△」は、減額のうえで受け付ける店があります。ソフトバンクは、利用制限を実施した携帯電話機の制限解除はしないと案内しています。売る前に、製造番号（IMEI）で制限の状況を確かめておきます。"}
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
          <h2 className="section-title mb-6">赤ロムのスマホの買取についてよくある質問</h2>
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
