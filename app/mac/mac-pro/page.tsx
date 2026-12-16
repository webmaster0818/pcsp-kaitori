import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "Mac Proの買取｜年式ごとの部品番号・最終対応macOSと、価格表5件の掲載範囲【2026年12月6日確認】";
const DESC =
  "Mac Proの年式・機種ID・部品番号・最終対応macOS（Apple公式）と、Mac買取ネットの価格表5件を照合しました。価格表はMid 2012とLate 2013のみです。ビンテージの扱い、パソコン工房のmacOSの条件、Apple Trade Inの見積もり方も整理しています（2026年12月6日確認）。";
const PATH = "/mac/mac-pro/";
const CHECKED = "2026年12月6日";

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
  datePublished: "2026-12-06",
  dateModified: "2026-12-06",
  mainEntityOfPage: `${SITE_URL}${PATH}`,
  author: { "@type": "Organization", name: OPERATOR.name },
  publisher: { "@type": "Organization", name: SITE_NAME },
};

const SRC: Record<string, { label: string; url: string }> = {
  "id": {
    "label": "Apple サポート「Mac Proのモデルを識別する」",
    "url": "https://support.apple.com/ja-jp/102887"
  },
  "vin": {
    "label": "Apple サポート「保証期限の切れたApple製品の修理サービスを受ける」",
    "url": "https://support.apple.com/ja-jp/102772"
  },
  "mkn": {
    "label": "Mac買取ネット「Mac Proの買取価格表」",
    "url": "https://www.mac-kaitori.net/buy/mac-pro-price"
  },
  "pck": {
    "label": "パソコン工房「宅配買取」",
    "url": "https://www.pc-koubou.jp/kaitori/re/"
  },
  "ti": {
    "label": "Apple「Apple Trade In」（2026年12月16日確認）",
    "url": "https://www.apple.com/jp/shop/trade-in"
  }
};

type Table = { head: string[]; rows: string[][] };
type Card = { t: string; d: string; href?: string };
type Sec = { h: string; paras?: string[]; table?: Table; cards?: Card[]; numbered?: boolean; after?: string[]; src: string[] };

const sections: Sec[] = [
  {
    "h": "Mac買取ネットの価格表は5件で、Mid 2012とLate 2013の行だけでした",
    "paras": [
      "Mac買取ネットの「Mac Proの買取価格表」に掲載されている行は5件で、Mid 2012が3件、Late 2013が2件でした。2019年モデルと2023年モデル（タワー型・ラック型とも）の行はありません。どの行も、新品と中古品の買取上限金額が同じ金額で表示されています。",
      "価格表の部品番号をAppleの「Mac Proのモデルを識別する」と照合したところ、MD772J/Aは価格表では「Mac Pro (Mid 2012)」の行ですが、Appleの一覧では「Mac Pro Server (Mid 2012)」の部品番号として掲載されています。"
    ],
    "table": {
      "head": [
        "価格表の部品番号",
        "価格表のモデル名",
        "Appleの一覧でのモデル",
        "Appleの一覧の最終対応OS"
      ],
      "rows": [
        [
          "MD770J/A",
          "Mac Pro (Mid 2012)",
          "Mac Pro (Mid 2012)",
          "macOS Mojave"
        ],
        [
          "MD771J/A",
          "Mac Pro (Mid 2012)",
          "Mac Pro (Mid 2012)",
          "macOS Mojave"
        ],
        [
          "MD772J/A",
          "Mac Pro (Mid 2012)",
          "Mac Pro Server (Mid 2012)",
          "macOS Mojave"
        ],
        [
          "ME253J/A",
          "Mac Pro (Late 2013)",
          "Mac Pro (Late 2013)",
          "macOS Monterey"
        ],
        [
          "MD878J/A",
          "Mac Pro (Late 2013)",
          "Mac Pro (Late 2013)",
          "macOS Monterey"
        ]
      ]
    },
    "src": [
      "mkn",
      "id"
    ]
  },
  {
    "h": "Appleの一覧にあるMac Proの年式と機種ID",
    "paras": [
      "Appleは、モデル名を調べる最も簡単な方法として、Appleメニューの「このMacについて」を案内しています。起動しない場合は、シリアル番号から調べる方法も案内されています。2012年・2010年モデルにmacOS Mojaveを入れるには、Metalに対応したグラフィックカードが必要です。"
    ],
    "table": {
      "head": [
        "モデル",
        "機種ID",
        "部品番号（Appleの一覧）",
        "最終対応のOS（Appleの一覧の記載）"
      ],
      "rows": [
        [
          "Mac Pro (2023)・(Rack, 2023)",
          "Mac14,8",
          "記載なし",
          "macOS 27 Golden Gate"
        ],
        [
          "Mac Pro (2019)・(Rack, 2019)",
          "MacPro7,1",
          "記載なし",
          "macOS Tahoe 26"
        ],
        [
          "Mac Pro (Late 2013)",
          "MacPro6,1",
          "ME253xx/A、MD878xx/A",
          "macOS Monterey"
        ],
        [
          "Mac Pro (Mid 2012)",
          "MacPro5,1",
          "MD770xx/A、MD771xx/A",
          "macOS Mojave"
        ],
        [
          "Mac Pro Server (Mid 2012)",
          "MacPro5,1",
          "MD772xx/A",
          "macOS Mojave"
        ],
        [
          "Mac Pro (Mid 2010)",
          "MacPro5,1",
          "MC250xx/A、MC560xx/A、MC561xx/A",
          "macOS Mojave"
        ],
        [
          "Mac Pro (Early 2009)",
          "MacPro4,1",
          "MB871xx/A、MB535xx/A",
          "OS X El Capitan"
        ]
      ]
    },
    "src": [
      "id"
    ]
  },
  {
    "h": "Mid 2012とLate 2013はビンテージ製品、Mid 2010・Early 2009・Early 2008はオブソリート製品です",
    "paras": [
      "Appleは、販売店への供給を停止した日から5年以上7年未満の製品をビンテージ製品、7年以上が経過した製品をオブソリート製品としています。オブソリート製品は、Appleとサービスプロバイダによるハードウェア修理の対象外です。",
      "Appleの一覧では、Mac Pro (Mid 2012) とMac Pro (Late 2013) がビンテージ製品、Mac Pro (Early 2008)、(Early 2009)、(Mid 2010) がオブソリート製品に掲載されています。Mac買取ネットの価格表に行がある2つの年式は、どちらもビンテージ製品でした。"
    ],
    "src": [
      "vin",
      "mkn"
    ]
  },
  {
    "h": "Mac Proを扱う買取の窓口",
    "cards": [
      {
        "t": "Mac買取ネット",
        "d": "Mac Proの価格表があり、掲載されているのはMid 2012とLate 2013の5件です（上の表）。2019年・2023年モデルは価格表に行がないため、申し込み前に同社の見積もりでご確認ください。",
        "href": "/kaitori/mac-kaitori-net/"
      },
      {
        "t": "パソコン工房",
        "d": "宅配買取の買取商品一覧では、Macの対象を「Appleパソコン（MacOS12以降搭載機種）」としています。Appleの一覧で最終対応のOSがmacOS Mojave以前のモデル（Mid 2012以前）は、この条件に当てはまらないと読めます。対象かどうかは申し込み前にパソコン工房へご確認ください。",
        "href": "/kaitori/pc-koubou/"
      },
      {
        "t": "Apple Trade In",
        "d": "Apple Trade Inのページでは、下取りで新しいMacが11,000円〜221,000円割引になると記載されています（2026年12月16日確認）。シリーズ別の最大額が示されているのはMacBook Pro・MacBook Air・iMac・Mac miniの4つで、Mac Proの額は載っていません。見積もり額は概算で、下取り額は新しいデバイスの購入が条件です。Mac Proの額は、公式ページでシリアル番号を入力して見積もります。",
        "href": "/kaitori/apple-trade-in/"
      }
    ],
    "src": [
      "mkn",
      "pck",
      "ti"
    ]
  },
  {
    "h": "Mac Proを売る前の手順",
    "numbered": true,
    "cards": [
      {
        "t": "モデル名と機種IDを確かめる",
        "d": "「このMacについて」で年式を確かめ、上の表の機種IDと部品番号で照合します。Mid 2012とMid 2010はどちらも機種IDがMacPro5,1のため、部品番号まで確かめると取り違えを防げます。"
      },
      {
        "t": "macOSのバージョンを確かめる",
        "d": "パソコン工房はmacOS 12以降を搭載した機種を対象としています。Late 2013の最終対応はmacOS Monterey、Mid 2012以前はmacOS Mojave以前です。"
      },
      {
        "t": "データを消去し、サインアウトする",
        "d": "手放す前に、Apple Accountからのサインアウトと初期化を行います。手順は売却前のデータ消去のページで整理しています。",
        "href": "/guide/data-shokyo/"
      },
      {
        "t": "増設した部品を記録する",
        "d": "Mac Proはメモリやグラフィックカードを交換できる年式があります。価格表の行は購入時の構成で示されているため、増設・交換した部品は申し込みの際に伝えられるよう控えておきます。"
      }
    ],
    "src": [
      "id",
      "pck"
    ]
  }
];

const faqs = [
  {
    "q": "当サイトにMac Proの買取価格は掲載されていますか？",
    "a": "買取店の価格は掲載しておりません。構成と状態で分かれ、日々更新されるためです。Apple Trade Inのページにも、Mac Proの下取り額は載っていません（2026年12月16日確認）。"
  },
  {
    "q": "Mac Pro (2019) や (2023) は価格表に載っていますか？",
    "a": "Mac買取ネットの「Mac Proの買取価格表」に掲載されているのはMid 2012の3件とLate 2013の2件で、2019年・2023年モデルの行はありませんでした（2026年12月6日確認）。"
  },
  {
    "q": "円筒形のMac Proはどのモデルですか？",
    "a": "Appleの一覧で部品番号ME253xx/A・MD878xx/Aが掲載されているMac Pro (Late 2013) です。機種IDはMacPro6,1で、最終対応のOSはmacOS Montereyです（2026年12月6日確認）。"
  },
  {
    "q": "Mac Pro (Mid 2012) はAppleで修理できますか？",
    "a": "Appleの一覧では、Mac Pro (Mid 2012) はビンテージ製品に掲載されています。Appleは、ビンテージ製品とオブソリート製品の区分と修理の扱いを同じページで案内しています（2026年12月6日確認）。"
  }
];

const related = [
  {
    "href": "/mac/",
    "label": "Macの買取",
    "desc": "モデルの特定と売却前の準備"
  },
  {
    "href": "/mac/mac-mini/",
    "label": "Mac miniの買取",
    "desc": "部品番号で確かめる年式、最終対応macOSと価格表の掲載範囲"
  },
  {
    "href": "/mac/mac-studio/",
    "label": "Mac Studioの買取",
    "desc": "チップごとの部品番号・機種IDと価格表の掲載範囲"
  },
  {
    "href": "/mac/imac/",
    "label": "iMacの買取",
    "desc": "年式ごとの最終対応macOSと付属品の欠品"
  },
  {
    "href": "/kaitori/mac-kaitori-net/",
    "label": "Mac買取ネット",
    "desc": "送料・入金・データ消去の条件"
  },
  {
    "href": "/kaitori/apple-trade-in/",
    "label": "Apple Trade In",
    "desc": "見積もりから下取り完了までの条件"
  },
  {
    "href": "/guide/data-shokyo/",
    "label": "売却前のデータ消去手順",
    "desc": "初期化とアカウントのサインアウト"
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
          { name: "Macの買取", path: "/mac/" },
          { name: "Mac Proの買取", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">MAC PRO</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          Mac Proの買取｜年式ごとの部品番号と最終対応macOS、買取店の価格表の掲載範囲
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          {"Mac Proは、2009年以前のタワー型、円筒形のLate 2013、2019年・2023年のタワー型とラック型など、年式によって形と対応するmacOSが大きく異なります。本ページでは、Apple、Mac買取ネット、パソコン工房の公式ページを2026年12月6日に開いて確認した内容と、価格表と部品番号を当サイトで照合した結果を整理しています。Mac Proの買取店の金額は当サイトでは掲載しておりません。"}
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
          <h2 className="section-title mb-6">Mac Proの買取についてよくある質問</h2>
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
