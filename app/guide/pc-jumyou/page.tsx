import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "パソコンの寿命は何年か｜平均使用年数7.7年と、OSのサポート・修理部品・バッテリーの公式の期限【2026年12月15日確認】";
const DESC =
  "パソコンの寿命の目安を、内閣府の消費動向調査の平均使用年数（7.7年・2026年3月調査）と、Windowsのサポート終了日、メーカーの修理部品の保有期間、MacBookのバッテリーの充放電回数で整理しました（2026年12月15日確認）。";
const PATH = "/guide/pc-jumyou/";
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
  "cao": {
    "label": "内閣府 経済社会総合研究所「消費動向調査 令和8年3月実施調査結果」（PDF）",
    "url": "https://www.esri.cao.go.jp/jp/stat/shouhi/honbun202603.pdf"
  },
  "w10": {
    "label": "Microsoft サポート「Windows 10サポートは 2025 年 10 月 14 日に終了しました」",
    "url": "https://support.microsoft.com/ja-jp/windows/deployment/updates-lifecycle/windows-10-support-has-ended-on-october-14-2025"
  },
  "w11": {
    "label": "Microsoft Learn「Windows 11 Home and Pro」ライフサイクル",
    "url": "https://learn.microsoft.com/ja-jp/lifecycle/products/windows-11-home-and-pro"
  },
  "dyn": {
    "label": "dynabook「保守部品（補修用性能部品）の保有期間の目安」",
    "url": "https://dynabook.com/assistpc/repaircenter/partslimit.htm"
  },
  "fm": {
    "label": "富士通「修理対応期間の目安－個人向けノートパソコン（FMV Note）」",
    "url": "https://www.fmworld.net/biz/fmv/support/guarantee/repair/paso_note/fmv.html"
  },
  "vin": {
    "label": "Apple サポート「保証期限の切れたApple製品の修理サービスを受ける」",
    "url": "https://support.apple.com/ja-jp/102772"
  },
  "cyc": {
    "label": "Apple サポート「Macノートブックのバッテリーの充放電回数を調べる」",
    "url": "https://support.apple.com/ja-jp/102888"
  },
  "svc": {
    "label": "Apple「バッテリーのサービスとリサイクル」",
    "url": "https://www.apple.com/jp/batteries/service-and-recycling/"
  },
  "dos": {
    "label": "ドスパラ「中古買取」（買取対象商品について）",
    "url": "https://www.dospara.co.jp/used-buy.html"
  },
  "kou": {
    "label": "パソコン工房買取（買取商品一覧・店舗での買取）",
    "url": "https://www.pc-koubou.jp/kaitori/re/"
  },
  "hfaq": {
    "label": "ハードオフグループ「よくあるご質問」",
    "url": "https://www.hardoff.co.jp/faq/"
  }
};

type Table = { head: string[]; rows: string[][] };
type Card = { t: string; d: string; href?: string };
type Sec = { h: string; paras?: string[]; table?: Table; cards?: Card[]; numbered?: boolean; after?: string[]; src: string[] };

const sections: Sec[] = [
  {
    "h": "パソコンの寿命の目安は、次の4つの年数で確かめられます",
    "table": {
      "head": [
        "見るもの",
        "公式の年数・期限",
        "分かること"
      ],
      "rows": [
        [
          "平均使用年数",
          "7.7年（2026年3月調査）",
          "買い替えた世帯が実際に使っていた年数"
        ],
        [
          "OSのサポート",
          "Windows 10は2025年10月14日に終了",
          "セキュリティ更新が届くかどうか"
        ],
        [
          "修理用の部品",
          "dynabookは製造終了後から5年（2020年1月以降に発表したモデル）",
          "故障したときに修理を頼めるか"
        ],
        [
          "バッテリー",
          "MacBookは1,000回のフル充電サイクルで本来の容量の最大80%を維持する設計",
          "持ち運びの使い方を続けられるか"
        ]
      ]
    },
    "after": [
      "平均使用年数は、買い替えをした世帯だけを分母とした値です。まだ使い続けているパソコンは含まれていないため、7.7年で使えなくなるという意味ではありません。"
    ],
    "src": [
      "cao",
      "w10",
      "dyn",
      "svc"
    ]
  },
  {
    "h": "平均使用年数は2005年の4.3年から7.7年に延びています",
    "paras": [
      "消費動向調査の時系列表から、当サイトがパソコンの値を抜き出しました（二人以上の世帯・各年3月調査）。"
    ],
    "table": {
      "head": [
        "調査時期",
        "平均使用年数",
        "買い替え理由「故障」",
        "買い替え理由「上位品目への移行」"
      ],
      "rows": [
        [
          "2005年3月",
          "4.3年",
          "35.2%",
          "52.9%"
        ],
        [
          "2010年3月",
          "5.5年",
          "46.4%",
          "39.9%"
        ],
        [
          "2015年3月",
          "5.8年",
          "50.2%",
          "24.0%"
        ],
        [
          "2019年3月",
          "7.0年",
          "68.5%",
          "22.1%"
        ],
        [
          "2020年3月",
          "7.1年",
          "40.6%",
          "16.3%"
        ],
        [
          "2023年3月",
          "7.7年",
          "56.7%",
          "22.1%"
        ],
        [
          "2024年3月",
          "7.6年",
          "56.1%",
          "23.3%"
        ],
        [
          "2025年3月",
          "7.6年",
          "48.5%",
          "27.6%"
        ],
        [
          "2026年3月",
          "7.7年",
          "39.0%",
          "18.1%"
        ]
      ]
    },
    "after": [
      "2005年は性能の高い機種への乗り換えが買い替え理由の半分以上を占めていましたが、2026年は18.1%です。2026年の「故障」は39.0%、「その他」は42.9%でした。「その他」の内訳は調査結果に記載されていません。平成25年と平成30年に調査方法が変わっているため、前後の比較は目安としてご覧ください。"
    ],
    "src": [
      "cao"
    ]
  },
  {
    "h": "Windowsのサポート終了日で見る区切り",
    "paras": [
      "Windows 10は2025年10月14日にサポートが終了しました。パソコンは引き続き動作しますが、セキュリティ更新プログラムと技術サポートは提供されません。Windows 11は、バージョンごとに終了日が決まっています（Home・Proの場合）。"
    ],
    "table": {
      "head": [
        "OS・バージョン",
        "提供の終了日",
        "状況（2026年12月15日時点）"
      ],
      "rows": [
        [
          "Windows 10",
          "2025年10月14日",
          "終了"
        ],
        [
          "Windows 11 バージョン 23H2",
          "2025年11月",
          "終了"
        ],
        [
          "Windows 11 バージョン 24H2",
          "2026年10月",
          "終了"
        ],
        [
          "Windows 11 バージョン 25H2",
          "2027年10月",
          "提供中"
        ],
        [
          "Windows 11 バージョン 26H1",
          "2028年3月",
          "提供中"
        ],
        [
          "Windows 11 バージョン 26H2",
          "2028年10月",
          "提供中"
        ]
      ]
    },
    "after": [
      "Windows 11に更新できないパソコン向けには、個人向けの拡張セキュリティ更新プログラム（ESU）があり、Windows 10の端末を2027年10月12日まで保護できると案内されています。使っているバージョンは「設定」の「システム」にある「バージョン情報」で確かめられます。"
    ],
    "src": [
      "w10",
      "w11"
    ]
  },
  {
    "h": "修理を頼める期間は、メーカーの部品の保有期間で決まります",
    "table": {
      "head": [
        "メーカー",
        "部品の保有期間・修理の区分",
        "例・注記"
      ],
      "rows": [
        [
          "dynabook（2019年12月以前に発表したモデル）",
          "製品発表月から6年6か月",
          "2019年12月発表なら2026年6月までの計算（当サイトによる換算）"
        ],
        [
          "dynabook（2020年1月以降に発表したモデル）",
          "製品の製造終了後から5年",
          "営業型番を入力すると保守満了日を検索できる"
        ],
        [
          "富士通 FMV（個人向けノート）",
          "機種ごとに掲載",
          "2026年1月発表モデルは2032年7月末。2025年10月発表のFMV A75-K3は2032年4月末"
        ],
        [
          "Apple（Mac）",
          "販売店への供給停止から5年以上7年未満はビンテージ製品、7年以上はオブソリート製品",
          "オブソリート製品はハードウェア修理の対象外。Macノートブックのバッテリー修理に限り、最長10年間まで延長される場合がある"
        ]
      ]
    },
    "after": [
      "dynabookと富士通は、掲載している期間は目安であり、実際の修理対応期間と異なる場合があるとしています。期間を過ぎた製品は、修理の依頼を受けられない場合があります。"
    ],
    "src": [
      "dyn",
      "fm",
      "vin"
    ]
  },
  {
    "h": "MacBookのバッテリーは充放電回数で確かめられます",
    "paras": [
      "Appleは、MacBookのバッテリーを、フル充電サイクルを1,000回繰り返した時に本来の容量の最大80%を維持できるように設計していると公表しています。充放電回数は、「option」キーを押しながらAppleメニューから「システム情報」を選び、「電源」の「バッテリー情報」で確認します。"
    ],
    "after": [
      "1回の充放電は、合計でバッテリー容量の100%を使ったときに数えます。容量の半分を使って充電する日が2日続いた場合は、2回ではなく1回です。MacBook（Mid 2009）など、最大充放電回数が300回のモデルもあるため、機種ごとの回数はAppleの一覧で確かめます。"
    ],
    "src": [
      "cyc",
      "svc"
    ]
  },
  {
    "h": "買取に出せる年数は、寿命とは別に決まっています",
    "paras": [
      "買い替えるパソコンを売る場合は、使えるかどうかではなく、買取店の対象の条件に当てはまるかを見ます。"
    ],
    "table": {
      "head": [
        "買取店",
        "公式ページに記載されている古さの条件"
      ],
      "rows": [
        [
          "ドスパラ",
          "Windows 11に対応している商品（Intel 第8世代以降のCPU搭載）"
        ],
        [
          "パソコン工房",
          "WindowsパソコンはWindows 10以降、AppleパソコンはmacOS 12以降の搭載機種"
        ],
        [
          "ハードオフ",
          "オーディオ製品以外は、基本的に製造後7年以内"
        ]
      ]
    },
    "after": [
      "平均使用年数の7.7年まで使ってから売ると、製造後7年以内という条件からは外れることがあります。売却も考えている場合は、使わなくなった時点で早めに条件を確かめておくと選択肢が残ります。"
    ],
    "src": [
      "dos",
      "kou",
      "hfaq"
    ]
  }
];

const faqs = [
  {
    "q": "パソコンの寿命は平均で何年ですか？",
    "a": "内閣府の消費動向調査（2026年3月調査）では、買い替えた世帯の平均使用年数は7.7年でした（二人以上の世帯）。買い替えをした世帯だけの値です。"
  },
  {
    "q": "Windows 10のパソコンはもう使えませんか？",
    "a": "動作は続きますが、2025年10月14日以降はセキュリティ更新プログラムが提供されません。Microsoftは、Windows 11への更新、新しいパソコンへの買い替え、拡張セキュリティ更新プログラム（ESU）への登録を案内しています。"
  },
  {
    "q": "ノートパソコンとデスクトップで寿命は違いますか？",
    "a": "消費動向調査のパソコンの値は、ノートとデスクトップを分けて集計していません。そのため、本ページでは形状別の年数は掲載しておりません。"
  },
  {
    "q": "寿命が近いパソコンでも売れますか？",
    "a": "買取店の条件によります。ドスパラはWindows 11に対応する機種、パソコン工房はWindows 10以降の搭載機種が対象です。条件から外れる場合は、年式を問わない買取店やメーカーの回収が選択肢になります。"
  }
];

const related = [
  {
    "href": "/guide/furui-pc/",
    "label": "古いパソコンの買取",
    "desc": "年式・OSの条件を5社の公式ページで比較"
  },
  {
    "href": "/guide/pc-shobun/",
    "label": "パソコンの処分方法",
    "desc": "メーカーの無償回収と小型家電回収の窓口"
  },
  {
    "href": "/guide/pc-storage-shokyo/",
    "label": "PCを売る前のストレージの扱い",
    "desc": "回復キーの確認とドライブのクリーニング"
  },
  {
    "href": "/guide/sumaho-jumyou/",
    "label": "スマホの寿命と買い替えの目安",
    "desc": "平均使用年数4.6年と端末側の区切り"
  },
  {
    "href": "/pc/surface/",
    "label": "Surfaceの買取",
    "desc": "Windows 11対象モデルと更新の終了日"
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
          { name: "パソコンの寿命と買い替えの目安", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">PC LIFESPAN</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          パソコンの寿命は何年か｜平均使用年数7.7年と、OS・修理・バッテリーの期限
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          {"内閣府の消費動向調査（2026年3月調査）では、パソコンを買い替えた世帯が前のパソコンを使っていた年数の平均は7.7年でした。ただし、動いていても使い続けにくくなる区切りは別にあります。Windowsのサポート終了日、メーカーの修理部品の保有期間、バッテリーの充放電回数の3つです。本ページでは、統計と各社の公式ページを2026年12月15日に開いて確認した年数だけを掲載しています。"}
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
          <h2 className="section-title mb-6">パソコンの寿命についてよくある質問</h2>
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
