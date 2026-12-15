import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "dynabook（ダイナブック）の買取｜買取店の「東芝」の記載、ゲオの検索結果は1件、dynabookリサイクルセンターの回収の流れ【2026年12月7日確認】";
const DESC =
  "dynabook（旧東芝のパソコン）を売る前に、買取店の対象メーカーの記載（パソコン工房・PC WRAPはいずれも「東芝」「TOSHIBA」）、ゲオの検索結果1件、dynabookリサイクルセンターの回収（タブレットは対象外）を整理しました（2026年12月7日確認）。";
const PATH = "/pc/dynabook/";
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
  "pck": {
    "label": "パソコン工房「宅配買取」",
    "url": "https://www.pc-koubou.jp/kaitori/re/"
  },
  "wrap": {
    "label": "PC WRAP「パソコン買取」",
    "url": "https://purchase.pcwrap.com/"
  },
  "geo": {
    "label": "ゲオ「dynabook」の買取価格の検索結果",
    "url": "https://buymobile.geo-online.co.jp/mitsumori/?search1=dynabook"
  },
  "dyn": {
    "label": "Dynabook「家庭系（個人・家庭）使用済みパソコン 回収・リサイクル」",
    "url": "https://dynabook.com/assistpc/eco/re_home.htm"
  },
  "kiki": {
    "label": "Dynabook「家庭系 回収・再資源化対象機器」",
    "url": "https://dynabook.com/assistpc/eco/re_home_kiki.htm"
  },
  "pl": {
    "label": "パソコン3R推進協会「メーカー等受付窓口一覧」",
    "url": "https://www.pc3r.jp/home/partner_list.html"
  }
};

type Table = { head: string[]; rows: string[][] };
type Card = { t: string; d: string; href?: string };
type Sec = { h: string; paras?: string[]; table?: Table; cards?: Card[]; numbered?: boolean; after?: string[]; src: string[] };

const sections: Sec[] = [
  {
    "h": "買取店の対象一覧では、dynabookではなく「東芝」「TOSHIBA」と書かれています",
    "paras": [
      "パソコン工房の宅配買取の買取商品一覧では、「Windowsパソコン（10以降のOS搭載機種）」の欄に「東芝」の名称があり、「dynabook」の名称はありませんでした。PC WRAPの査定依頼フォームのメーカー名の選択肢にも「TOSHIBA」があり、「dynabook」はありませんでした。",
      "パソコン3R推進協会の窓口一覧では、Dynabook株式会社の欄に「東芝ブランドを含む」と記載されています。dynabookのパソコンを査定に出す際は、各社に東芝の製品として扱われるかを申し込み前にご確認ください。"
    ],
    "table": {
      "head": [
        "買取店",
        "対象一覧での表記",
        "受付の方法"
      ],
      "rows": [
        [
          "パソコン工房",
          "「東芝」（dynabookの名称なし）",
          "宅配買取"
        ],
        [
          "PC WRAP",
          "メーカー名の選択肢に「TOSHIBA」（dynabookの名称なし）",
          "宅配のみ（直接持ち込みの受付なし）"
        ],
        [
          "ゲオ",
          "検索結果は1件（dynabook AZ/05M）",
          "モバイル買取（スマートフォン・タブレット）"
        ]
      ]
    },
    "src": [
      "pck",
      "wrap",
      "geo",
      "pl"
    ]
  },
  {
    "h": "ゲオの「dynabook」の検索結果は1件でした",
    "paras": [
      "ゲオのモバイル買取で「dynabook」を検索した結果は、「dynabook AZ/05M ブラック」（型番PNAZ05MNA、16GB、販路は「その他」）の1件でした。dynabookのノートパソコンは、ゲオの検索結果には表示されません。"
    ],
    "src": [
      "geo"
    ]
  },
  {
    "h": "売らない場合は、dynabookリサイクルセンターに申し込めます",
    "paras": [
      "Dynabookは、2003年10月から個人・家庭から排出される使用済みパソコンの回収・再資源化を行っています。申し込み先はdynabookリサイクルセンターで、Webでは1台ずつ申し込みます。PCリサイクルマークのあるパソコンは料金が不要で、マークのないパソコンは、コンビニエンスストア支払いやクレジットカードで料金を支払ってから輸送伝票が届きます。",
      "タブレット製品は回収の対象外で、お住まいの自治体へ連絡するよう案内されています。引き取ったパソコンは基本的に返却されず、データのバックアップや消去は利用者の責任で事前に行うよう求めています。"
    ],
    "table": {
      "head": [
        "項目",
        "Dynabookの記載"
      ],
      "rows": [
        [
          "申し込み",
          "dynabookリサイクルセンターにWeb（1台ずつ）または電話（043-303-0200、10:00〜17:00、土・日・祝日と当社指定の休日を除く）"
        ],
        [
          "輸送伝票が届くまで",
          "無償の場合は申し込み完了後7日程度。有償でコンビニ払いの場合は、支払依頼書が届いて入金した後、7〜10日程度"
        ],
        [
          "梱包の条件",
          "厚手のポリ袋や手提げ紙袋など破れにくい袋。重さ30kgまで、縦・横・高さの合計1.7m以内。ノートパソコンは1台ずつ梱包"
        ],
        [
          "出し方",
          "郵便局の戸口集荷、または郵便局（簡易郵便局を除く）の窓口へ持ち込み。輸送料金の支払いは不要。ゆうパック取り扱いのコンビニでは出せない"
        ],
        [
          "回収の対象外",
          "タブレット製品。プリンタなどの周辺機器、取扱説明書、SDカード、CD-ROM等の媒体"
        ]
      ]
    },
    "src": [
      "dyn",
      "kiki"
    ]
  },
  {
    "h": "dynabookのパソコンを売る前の手順",
    "numbered": true,
    "cards": [
      {
        "t": "型番と製造番号を控える",
        "d": "Dynabookは、型番（形名）と製造番号は本体の裏面などにはり付けられた銘板で確認するよう案内しています。買取の査定依頼でも型番を入力します。"
      },
      {
        "t": "データを消去する",
        "d": "Dynabookは、2003年2月発表のパソコン（一部の機種を除く）から、「初期インストールソフトウェアの復元」メニューに「HDDデータ消去機能」を搭載しているとしています。",
        "href": "/guide/pc-storage-shokyo/"
      },
      {
        "t": "OSのバージョンを確かめる",
        "d": "パソコン工房の買取商品一覧の対象は「10以降のOS搭載機種」です。",
        "href": "/pc/"
      },
      {
        "t": "付属品をそろえる",
        "d": "PC WRAPの査定依頼では、キーボード・付属品の有無も入力項目です。"
      }
    ],
    "src": [
      "dyn",
      "pck",
      "wrap"
    ]
  }
];

const faqs = [
  {
    "q": "当サイトにdynabookの買取価格は掲載されていますか？",
    "a": "買取店の金額は掲載しておりません。構成と状態で分かれ、日々更新されるためです。本ページでは、各社の対象の記載と、売らない場合の回収の窓口を整理しています。"
  },
  {
    "q": "東芝のdynabookとDynabook社のdynabookは同じ扱いですか？",
    "a": "パソコン3R推進協会の窓口一覧では、Dynabook株式会社の欄に「東芝ブランドを含む」と記載されています（2026年12月7日確認）。買取店での扱いは、申し込み前に各社へご確認ください。"
  },
  {
    "q": "dynabookのタブレットもメーカーに回収してもらえますか？",
    "a": "Dynabookの回収・再資源化対象機器のページでは、タブレット製品は回収対象外で、お住まいの自治体へ連絡するよう案内されています（2026年12月7日確認）。"
  },
  {
    "q": "PCリサイクルマークのないdynabookの回収は有料ですか？",
    "a": "Dynabookのページでは、PCリサイクルマークの付いたパソコンは料金の支払いが不要で、マークのないパソコンはコンビニエンスストア支払いやクレジットカード等で料金を支払う流れになっています（2026年12月7日確認）。"
  }
];

const related = [
  {
    "href": "/pc/",
    "label": "Windows PC・ノートPCの買取",
    "desc": "データ消去の責任と売却前の判断"
  },
  {
    "href": "/pc/letsnote/",
    "label": "レッツノート（Let's note）の買取",
    "desc": "対象メーカーの記載とリカバリーでのSSD消去"
  },
  {
    "href": "/pc/vaio/",
    "label": "VAIOの買取",
    "desc": "ソニー製とVAIO株式会社製の見分け方と回収の窓口"
  },
  {
    "href": "/pc/hp/",
    "label": "HPパソコンの買取",
    "desc": "対象メーカーの記載と日本HPの回収"
  },
  {
    "href": "/kaitori/pcwrap/",
    "label": "PC WRAP（ピーシーラップ）",
    "desc": "送料・返送料・入金・データ消去の条件"
  },
  {
    "href": "/guide/pc-storage-shokyo/",
    "label": "PCのストレージ消去",
    "desc": "売却前のデータ消去の方法"
  },
  {
    "href": "/pc/nec/",
    "label": "NECパソコンの買取",
    "desc": "買取店の対象の記載とゲオの「LAVIE」63件の内訳、NECの回収窓口"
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
          { name: "dynabook（ダイナブック）の買取", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">dynabook</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          dynabook（ダイナブック）の買取｜買取店での表記と、売らない場合のメーカー回収
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          {"dynabookのパソコンは、パソコン3R推進協会の窓口一覧ではDynabook株式会社（東芝ブランドを含む）の製品として扱われています。買取店の対象メーカーの一覧では「東芝」「TOSHIBA」と記載されていることがあります。本ページでは、パソコン工房、PC WRAP、ゲオ、Dynabook、パソコン3R推進協会の公式ページを2026年12月7日に開いて確認した内容を整理しています。dynabookの買取店の金額は当サイトでは掲載しておりません。"}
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
          <h2 className="section-title mb-6">dynabookの買取についてよくある質問</h2>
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
