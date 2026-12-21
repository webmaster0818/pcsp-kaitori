import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "AQUOS sense4の買取価格｜SH-41A・SH-M15・basic・lite・plusの3社の金額と修理受付の状況【2026年12月13日確認】";
const DESC =
  "AQUOS sense4の買取価格を、ドコモ版SH-41A・SIMフリー版SH-M15・basic・lite・plusに分けて、ゲオ・ネットオフ・にこスマ買取の公式ページで確認しました。ドコモ版の修理受付の終了、SH-M15の部品在庫がある限りの修理受付も整理しています（2026年12月13日確認）。";
const PATH = "/android/aquos-sense4/";
const CHECKED = "2026年12月13日";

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
  datePublished: "2026-12-13",
  dateModified: "2026-12-13",
  mainEntityOfPage: `${SITE_URL}${PATH}`,
  author: { "@type": "Organization", name: OPERATOR.name },
  publisher: { "@type": "Organization", name: SITE_NAME },
};

const SRC: Record<string, { label: string; url: string }> = {
  "geo": {
    "label": "ゲオ「AQUOS sense4」の買取価格の検索結果（全34件）",
    "url": "https://buymobile.geo-online.co.jp/mitsumori/?search1=AQUOS+sense4"
  },
  "net": {
    "label": "ネットオフ「AQUOS sense4 買取」",
    "url": "https://www.netoff.co.jp/mobilebuy/smartphone/aquos/aquossense4/aquossense4.html"
  },
  "nico": {
    "label": "にこスマ買取「AQUOS sense4の買取価格一覧」",
    "url": "https://www.nicosuma.com/sell/smartphone/aquos/aquos-sense4"
  },
  "nicop": {
    "label": "同「AQUOS sense4 plus」",
    "url": "https://www.nicosuma.com/sell/smartphone/aquos/aquos-sense4-plus"
  },
  "nicob": {
    "label": "同「AQUOS sense4 basic」",
    "url": "https://www.nicosuma.com/sell/smartphone/aquos/aquos-sense4-basic"
  },
  "nicol": {
    "label": "同「AQUOS sense4 lite」",
    "url": "https://www.nicosuma.com/sell/smartphone/aquos/aquos-sense4-lite"
  },
  "crit": {
    "label": "ネットオフ「買取基準と減額目安」",
    "url": "https://www.netoff.co.jp/mobilebuy/criteria/"
  },
  "dcm": {
    "label": "NTTドコモ「AQUOS sense4 SH-41A サポート情報」",
    "url": "https://www.docomo.ne.jp/support/product/sh41a/"
  },
  "spec": {
    "label": "NTTドコモ「AQUOS sense4 SH-41A サービス・機能とスペック」",
    "url": "https://www.docomo.ne.jp/support/product/sh41a/spec.html"
  },
  "upd": {
    "label": "NTTドコモ「AQUOS sense4 SH-41Aのソフトウェアアップデート」",
    "url": "https://www.docomo.ne.jp/support/product_update/sh41a/"
  },
  "end": {
    "label": "シャープ「一部SIMフリー端末の修理サービス終了のお知らせ」",
    "url": "https://k-tai.sharp.co.jp/support/info/info040.html"
  },
  "cont": {
    "label": "シャープ「修理受付継続のお知らせ」",
    "url": "https://k-tai.sharp.co.jp/support/info/info105.html"
  },
  "shp": {
    "label": "シャープ「AQUOS sense4サポート情報」",
    "url": "https://k-tai.sharp.co.jp/support/other/shm15/index.html"
  }
};

type Table = { head: string[]; rows: string[][] };
type Card = { t: string; d: string; href?: string };
type Sec = { h: string; paras?: string[]; table?: Table; cards?: Card[]; numbered?: boolean; after?: string[]; src: string[] };

const sections: Sec[] = [
  {
    "h": "AQUOS sense4の中古は、ゲオでSH-41A・SH-M15・liteが6,400〜8,000円でした",
    "paras": [
      "ゲオで「AQUOS sense4」を検索した結果は34件です。型番ごとに、ほかの2社の表示と並べました。"
    ],
    "table": {
      "head": [
        "機種・型番",
        "ゲオ 未使用",
        "ゲオ 中古",
        "ネットオフ 未開封品",
        "にこスマ買取 A（良品）"
      ],
      "rows": [
        [
          "sense4 SH-41A（ドコモ・64GB）",
          "8,800円",
          "6,400〜8,000円",
          "4,200円",
          "2,000円"
        ],
        [
          "sense4 SH-M15（SIMフリー・64GB）",
          "8,800円",
          "6,400〜8,000円",
          "5,250円",
          "2,000円"
        ],
        [
          "sense4 lite SH-RM15（楽天モバイル・64GB）",
          "8,800円",
          "6,400〜8,000円",
          "4,200円",
          "2,000円"
        ],
        [
          "sense4 basic A003SH（ワイモバイル・64GB）",
          "11,000円",
          "8,000〜10,000円",
          "4,200円",
          "2,000円"
        ],
        [
          "sense4 plus SH-M16（SIMフリー・楽天モバイル・128GB）",
          "13,200円",
          "9,600〜12,000円",
          "6,300円",
          "2,000円"
        ]
      ]
    },
    "after": [
      "ゲオでは、64GBの4機種のうちワイモバイルのbasicだけが高い金額でした。ネットオフでは、SIMフリー版のSH-M15がドコモ版より1,050円高く表示されています。にこスマ買取のsense4のページにはドコモ版とSIMフリー版の区別がなく、キャリアによる金額の変更はないと記載されています。",
      "ゲオのSH-M15は、通常版・mineo版・イオンモバイル版の行があり、金額は同じです。色による差もありませんでした。中古の下限は、34件すべてで上限の80%です。"
    ],
    "src": [
      "geo",
      "net",
      "nico",
      "nicop",
      "nicob",
      "nicol"
    ]
  },
  {
    "h": "修理受付は、ドコモ版が終了し、SH-M15は部品の在庫がある限り継続しています",
    "table": {
      "head": [
        "型番",
        "修理受付",
        "案内している会社"
      ],
      "rows": [
        [
          "SH-41A（ドコモ版）",
          "終了（オンライン修理を含む）。ソフトウェアアップデートの配信等も終了",
          "NTTドコモ"
        ],
        [
          "SH-M15（SIMフリー版）",
          "保守サポート期間は2026年9月30日で終了。補修用の部品の在庫がある限り受付を継続",
          "シャープ"
        ],
        [
          "SH-M16（sense4 plus）",
          "2026年9月30日で終了",
          "シャープ"
        ]
      ]
    },
    "after": [
      "シャープは、SH-M15の修理について、部品がなくなり次第、受付を終了するとしています。画面割れや故障がある端末は、修理してから売るか、そのまま売るかを先に決めておきます。"
    ],
    "src": [
      "dcm",
      "cont",
      "end"
    ]
  },
  {
    "h": "ドコモ版SH-41Aの仕様とアップデート",
    "table": {
      "head": [
        "項目",
        "内容"
      ],
      "rows": [
        [
          "発売日",
          "2020年11月6日（レッド・ブルー・イエロー）／11月12日（ライトカッパー・ブラック・シルバー・ライトブルー）"
        ],
        [
          "画面・重量",
          "約5.8インチ・約177g"
        ],
        [
          "メモリ・容量",
          "4GB・64GB"
        ],
        [
          "バッテリー",
          "4,570mAh・取り外し不可"
        ],
        [
          "OSバージョンアップ",
          "2021年1月27日と2022年5月9日の2回"
        ],
        [
          "直近のソフトウェアアップデート",
          "2025年10月9日（品質改善）"
        ]
      ]
    },
    "after": [
      "SIMフリー版のSH-M15は、シャープがAndroid 12に対応するOSアップデートを公開しています。"
    ],
    "src": [
      "dcm",
      "spec",
      "upd",
      "shp"
    ]
  },
  {
    "h": "AQUOS sense4を売る前の手順",
    "numbered": true,
    "cards": [
      {
        "t": "型番でどの機種かを確かめる",
        "d": "設定アプリの端末情報や箱で、SH-41A・SH-M15・SH-RM15・A003SH・SH-M16のどれかを確認します。ゲオの一覧は型番ごとに行が分かれています。"
      },
      {
        "t": "画面と本体の状態を確かめる",
        "d": "にこスマ買取は、本体の割れがあるBグレードが600円、機能不良があるCグレードが200円で、5つの機種とも同じ金額です。ネットオフでは、ヒビや動作不良がある端末は最低保証の対象外です。",
        "href": "/situation/kowareta/"
      },
      {
        "t": "おサイフケータイのデータを削除する",
        "d": "ネットオフは、おサイフケータイのメモリが残っている端末は買取できないと記載しています。初期化の前に、残高やサービスの移行を済ませます。",
        "href": "/guide/osaifu-keitai/"
      },
      {
        "t": "Googleアカウントを削除して初期化する",
        "d": "初期化の前にGoogleアカウントを端末から削除しておくと、受け取った側で端末の保護が働くことを避けられます。",
        "href": "/guide/google-account-android/"
      }
    ],
    "src": [
      "geo",
      "nico",
      "nicop",
      "nicob",
      "nicol",
      "crit"
    ]
  }
];

const faqs = [
  {
    "q": "AQUOS sense4は今いくらで売れますか？",
    "a": "2026年12月13日の表示では、ドコモ版SH-41AとSIMフリー版SH-M15の中古は、ゲオで6,400〜8,000円、にこスマ買取の良品で2,000円です。実際の金額は査定で決まります。"
  },
  {
    "q": "ドコモ版とSIMフリー版で買取価格は違いますか？",
    "a": "ゲオとにこスマ買取では同じ金額でした。ネットオフの未開封品の表示は、SH-M15が5,250円、ドコモ版が4,200円です（2026年12月13日確認）。"
  },
  {
    "q": "AQUOS sense4 basicやliteも同じ価格ですか？",
    "a": "ゲオの一覧では、liteはSH-41A・SH-M15と同じ金額で、basicは中古が8,000〜10,000円と高い金額でした。にこスマ買取は、いずれも良品2,000円の表示です（2026年12月13日確認）。"
  },
  {
    "q": "AQUOS sense4の修理はまだ受け付けていますか？",
    "a": "ドコモ版SH-41Aは修理受付を終了しています。SIMフリー版SH-M15は、保守サポート期間が2026年9月30日で終了しましたが、シャープは部品の在庫がある限り修理受付を継続すると案内しています（2026年12月13日確認）。"
  }
];

const related = [
  { href: "/android/aquos-sense5g/", label: "AQUOS sense5Gの買取", desc: "ドコモ版SH-53Aの修理受付の終了とAndroid 13への更新" },
  { href: "/android/aquos-sense3/", label: "AQUOS sense3の買取", desc: "ドコモ版SH-02Mの仕様とAndroid 11への対応" },
  {
    "href": "/android/aquos/",
    "label": "AQUOSの買取",
    "desc": "価格一覧のシリーズ別・販路別の内訳と型番の見分け方"
  },
  {
    "href": "/android/aquos-sense6/",
    "label": "AQUOS sense6の買取",
    "desc": "sense6sとの見分け方"
  },
  {
    "href": "/android/aquos-sense7/",
    "label": "AQUOS sense7の買取",
    "desc": "SH-M24・SH-53C・SHG10とsense7 plusの見分け方"
  },
  {
    "href": "/android/aquos-sense8/",
    "label": "AQUOS sense8の買取",
    "desc": "SH-M26・SH-54D・SHG11の価格一覧"
  },
  {
    "href": "/guide/docomo-sumaho/",
    "label": "ドコモのスマホの買取",
    "desc": "SIMロック・ネットワーク利用制限の確認"
  },
  {
    "href": "/guide/osaifu-keitai/",
    "label": "おサイフケータイの移行と削除",
    "desc": "端末を手放す前の手続き"
  },
  {
    "href": "/guide/google-account-android/",
    "label": "Googleアカウントの削除",
    "desc": "Android端末を手放す前の手順"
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
          { name: "AQUOSの買取", path: "/android/aquos/" },
          { name: "AQUOS sense4の買取", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">AQUOS sense4</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          AQUOS sense4の買取価格｜型番で分かれる3社の金額と、修理受付の状況
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          {"AQUOS sense4には、ドコモ版のSH-41A、SIMフリー版のSH-M15のほか、ワイモバイルのsense4 basic、楽天モバイルのsense4 lite、画面の大きさが異なるsense4 plusがあります。本ページでは、ゲオ・ネットオフ・にこスマ買取の買取価格のページと、NTTドコモ・シャープの案内を2026年12月13日に開いて確認した内容を整理しています。金額は各社が公開している2026年12月13日時点の表示を転記したもので、当サイトの査定額ではありません。日々変わるため、申し込む前に各社のページをご確認ください。ネットオフの金額は未開封品の特典適用後の表示です。"}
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
          <h2 className="section-title mb-6">AQUOS sense4の買取についてよくある質問</h2>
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
