import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "パソコンの処分方法｜メーカーの無償回収（PCリサイクルマーク）・小型家電回収・パソコン3R推進協会と、出す前のデータ消去【2026年12月15日確認】";
const DESC =
  "家庭で使わなくなったパソコンの処分方法を、メーカーの回収（PCリサイクルマークの有無と費用）、自作・メーカーがないパソコンの回収、小型家電回収に分けて、パソコン3R推進協会と環境省の記載で整理しました。申込みの流れと出す前のデータ消去も掲載しています（2026年12月15日確認）。";
const PATH = "/guide/pc-shobun/";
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
  "home": {
    "label": "パソコン3R推進協会「家庭系リサイクル」",
    "url": "https://www.pc3r.jp/home/"
  },
  "mark": {
    "label": "パソコン3R推進協会「PCリサイクルマークについて」",
    "url": "https://www.pc3r.jp/home/pcrecycle_mark.html"
  },
  "flow": {
    "label": "パソコン3R推進協会「リサイクルの手順」",
    "url": "https://www.pc3r.jp/home/recycle_flow.html"
  },
  "method": {
    "label": "パソコン3R推進協会「梱包と回収について」",
    "url": "https://www.pc3r.jp/home/method.html"
  },
  "noname": {
    "label": "パソコン3R推進協会「メーカー名が見当たらない場合」",
    "url": "https://www.pc3r.jp/home/noname.html"
  },
  "koden": {
    "label": "パソコン3R推進協会「小型家電リサイクルによるパソコンの回収」",
    "url": "https://www.pc3r.jp/home/koden.html"
  },
  "faq": {
    "label": "パソコン3R推進協会「PCリサイクルQ＆A」",
    "url": "https://www.pc3r.jp/home/faq.html"
  },
  "erase": {
    "label": "パソコン3R推進協会「データ消去について」",
    "url": "https://www.pc3r.jp/home/data_erase.html"
  },
  "env": {
    "label": "環境省「小型家電リサイクル法が始まりました！」パンフレット（PDF）",
    "url": "https://www.env.go.jp/content/900535615.pdf"
  }
};

type Table = { head: string[]; rows: string[][] };
type Card = { t: string; d: string; href?: string };
type Sec = { h: string; paras?: string[]; table?: Table; cards?: Card[]; numbered?: boolean; after?: string[]; src: string[] };

const sections: Sec[] = [
  {
    "h": "パソコンを処分する主な窓口",
    "paras": [
      "家庭で使わなくなったパソコンを手放す窓口ごとに、公式ページに記載されている回収の条件を当サイトで整理すると、次のとおりです。"
    ],
    "table": {
      "head": [
        "窓口",
        "対象",
        "費用",
        "公式ページの記載"
      ],
      "rows": [
        [
          "パソコンメーカー（資源有効利用促進法）",
          "家庭で不用になったデスクトップ・ノート・ディスプレイ・ディスプレイ一体型のパソコン",
          "PCリサイクルマークが付いたものは新たな料金の負担なし。マークがないものは回収再資源化料金が必要",
          "メーカーに申し込み、送られてくる「エコゆうパック伝票」で郵便局に引き渡す"
        ],
        [
          "パソコン3R推進協会",
          "倒産・事業撤退したメーカーのパソコン、自作のパソコン、海外から直接自己輸入したパソコン",
          "有償",
          "回収するメーカーがないパソコンを協会が回収する"
        ],
        [
          "市区町村（小型家電リサイクル法）",
          "市区町村が回収品目にパソコンを含めている場合",
          "市区町村による",
          "2013年4月から。回収方法と対象品目は市区町村で異なる"
        ],
        [
          "家電量販店（小型家電リサイクル法）",
          "店舗がパソコンの回収を行っている場合",
          "店舗による",
          "全ての店舗でパソコンの回収を実施しているとは限らない。回収の有無・方法・料金は各店で確認"
        ]
      ]
    },
    "after": [
      "パソコン3R推進協会は、多くの市区町村はパソコンをごみとして収集することを停止しており、メーカーの回収が事実上唯一の回収ルートだったと説明しています。2013年4月に小型家電リサイクル法が施行されてからは、家電量販店や一部の市区町村でもパソコンを回収しています。まだ使えるパソコンは、買取に出す方法もあります。"
    ],
    "src": [
      "home",
      "mark",
      "noname",
      "koden"
    ]
  },
  {
    "h": "PCリサイクルマークの有無で、メーカー回収の費用が変わります",
    "paras": [
      "PCリサイクルマークは、2003年（平成15年）10月以降に販売された家庭向けパソコンに貼付されています。このマークの付いたパソコンは、廃棄する際に新たな料金を負担せずに廃棄できます。"
    ],
    "table": {
      "head": [
        "区分",
        "メーカー回収の費用",
        "パソコン3R推進協会の記載"
      ],
      "rows": [
        [
          "PCリサイクルマークあり",
          "新たな料金の負担なし",
          "2003年（平成15年）10月以降に販売された家庭向けパソコンに貼付"
        ],
        [
          "PCリサイクルマークなし",
          "回収再資源化料金が必要",
          "2003年（平成15年）9月までに購入された製品。料金は各パソコンメーカーに問い合わせ"
        ],
        [
          "マークが付いていても、メーカーが倒産した場合など",
          "所定の回収再資源化料金が必要",
          "パソコン3R推進協会が回収"
        ]
      ]
    },
    "after": [
      "家庭向けのパソコンは原則としてマークが付いて販売されていますが、申込みなどにもとづいてメーカーからマークを送付する製品もあると記載されています。"
    ],
    "src": [
      "mark",
      "home"
    ]
  },
  {
    "h": "メーカー回収の申込みから引き渡しまで",
    "numbered": true,
    "paras": [
      "パソコン3R推進協会の「リサイクルの手順」と「梱包と回収について」の記載を、申込みの順番に並べると次のとおりです。回収方法はメーカーによって異なる場合があります。"
    ],
    "cards": [
      {
        "t": "対象機器と型番を確かめる",
        "d": "申込みの際に、製品カテゴリー（デスクトップパソコン本体、ノートパソコン、液晶ディスプレイなど）や型番を入力します。"
      },
      {
        "t": "PCリサイクルマークの有無を確かめる",
        "d": "マークが付いていればメーカーが無償で回収します。付いていない場合は回収再資源化料金が必要です。"
      },
      {
        "t": "パソコンのメーカーに申し込む",
        "d": "ほとんどのメーカーで、インターネットから申し込めます。本体とディスプレイが別々のメーカーの場合は、それぞれのメーカーに申し込みます。"
      },
      {
        "t": "料金を支払う（マークがない場合）",
        "d": "申し込むと振替用紙が送られてきます。郵便局での振替のほか、各社指定の方法で支払えます。支払いをもって申込み完了となります。"
      },
      {
        "t": "梱包して、エコゆうパック伝票を貼る",
        "d": "メーカーから「エコゆうパック伝票」が届きます。郵送途中で破れない程度の簡易梱包で構いません。キーボードやマウスなどの標準添付品は、同じ梱包箱に入れます。"
      },
      {
        "t": "戸口集荷か郵便局への持込みで引き渡す",
        "d": "自宅に取りに来る「戸口集荷」と、郵便局に持ち込む「持込み」の2つの方法があります。コンビニエンスストア・郵便切手類販売所・簡易郵便局・郵便局以外のゆうパック取扱所では取り扱っていません。別途輸送料金などの費用はかかりません。"
      }
    ],
    "src": [
      "flow",
      "method",
      "faq"
    ]
  },
  {
    "h": "回収するメーカーが見当たらない場合",
    "paras": [
      "パソコン3R推進協会は、取り扱いメーカーが変わったパソコンの回収先を次のとおり案内しています。"
    ],
    "table": {
      "head": [
        "パソコンのブランド",
        "回収するところ"
      ],
      "rows": [
        [
          "KOUZIRO、FRONTIER",
          "インバースネット"
        ],
        [
          "ソーテック（SOTEC）、オンキョー",
          "オーディーエス"
        ],
        [
          "Prime、Dospara",
          "サードウエーブ"
        ],
        [
          "日本ビクター、東京特殊電線",
          "JVCケンウッド"
        ],
        [
          "DEC、コンパック（compaq）",
          "日本HP"
        ],
        [
          "IBM",
          "レノボ・ジャパン合同会社"
        ],
        [
          "倒産・事業撤退したメーカー、自作のパソコン",
          "パソコン3R推進協会（有償）"
        ]
      ]
    },
    "after": [
      "回収するメーカーが存在しないパソコンか判断できない場合は、パソコン3R推進協会に問い合わせるよう案内されています。中古品として購入したパソコンや、人からもらったパソコンも、排出する人がそのパソコンのメーカーに申し込みます。"
    ],
    "src": [
      "noname",
      "faq"
    ]
  },
  {
    "h": "メーカー回収の対象にならないもの",
    "table": {
      "head": [
        "もの",
        "パソコン3R推進協会の記載"
      ],
      "rows": [
        [
          "プリンターなどの周辺機器、サーバー、ワークステーション、ワープロ専用機、PDA",
          "回収対象外。自治体に問い合わせ"
        ],
        [
          "部品だけ",
          "PCリサイクルの回収対象ではない。自治体に問い合わせ"
        ],
        [
          "ノートパソコンのバッテリーだけ",
          "一般社団法人JBRCの「リサイクル協力店」で回収"
        ],
        [
          "1kg以下のパソコン",
          "法律上は対象外。協会の会員はノートパソコンであれば1kg以下でも自主的に回収"
        ],
        [
          "タブレット",
          "自主的に回収しているメーカーもある。個々の機種はメーカーに確認"
        ]
      ]
    },
    "after": [
      "購入時に同梱されていたキーボード・マウス・コード類などの付属装置は、パソコンと一緒に出せば回収されます。取扱説明書などの紙類とCD-ROMなどの媒体は含みません。"
    ],
    "src": [
      "faq"
    ]
  },
  {
    "h": "パソコンを出す前のデータ消去",
    "paras": [
      "パソコン3R推進協会は、ごみ箱に捨てる・削除する・初期化（フォーマット）する・リカバリーで工場出荷状態に戻すといった操作では、データが見えなくなっているだけで、復元できる場合があると説明しています。ハードディスクに記録された全データを、ユーザーの責任において消去することが非常に重要としています。"
    ],
    "table": {
      "head": [
        "パソコンとHDDの状態",
        "データ消去の方法の例"
      ],
      "rows": [
        [
          "パソコンとHDDが動く",
          "専用ソフトでの消去、専用装置での消去、HDDの物理的な破壊"
        ],
        [
          "パソコンは動かないが、HDDは動く",
          "動く別のパソコンにHDDを接続して専用ソフトで消去、専用装置での消去、HDDの物理的な破壊"
        ],
        [
          "HDDが動かない",
          "専用装置での消去、HDDの物理的な破壊"
        ]
      ]
    },
    "after": [
      "自分でハードディスクを取り出してハンマーなどで叩き潰すのは、けがをする危険があるためやめるよう案内されています。最近のハードディスクは、記録媒体の盤がガラスでできているためです。メーカーの回収では、回収したパソコンはハードディスクの破壊など情報漏えいを防ぐ措置をとった上で資源に戻すと記載されています。"
    ],
    "src": [
      "erase",
      "home"
    ]
  },
  {
    "h": "無許可の回収業者を利用しない理由",
    "paras": [
      "環境省の小型家電リサイクル法のパンフレットでは、家庭から廃家電などの廃棄物を回収するには市区町村の「一般廃棄物処理業」の許可や委託が必要で、「産業廃棄物処理業」や「古物商」の許可では家庭の廃棄物を回収できないと説明しています。無許可業者が回収した廃家電が、不法投棄や不適正処理された事例が報告されているとしています。家庭の廃棄物の処分方法で不明な点は、まずお住まいの市区町村に尋ねるよう案内しています。"
    ],
    "src": [
      "env"
    ]
  }
];

const faqs = [
  {
    "q": "PCリサイクルマークが付いていないパソコンの処分費用はいくらですか？",
    "a": "回収再資源化料金が必要です。料金はメーカーによって異なり、パソコン3R推進協会は各パソコンメーカーに問い合わせるよう案内しています。"
  },
  {
    "q": "メーカーの回収で、送料はかかりますか？",
    "a": "パソコン3R推進協会の「梱包と回収について」では、別途輸送料金などの費用はかからないと記載されています（2026年12月15日確認）。"
  },
  {
    "q": "自作パソコンはどこに出せばよいですか？",
    "a": "自作のパソコンには回収・再資源化の義務者がいないため、パソコン3R推進協会が有償で回収しています。"
  },
  {
    "q": "パソコンを市区町村のごみに出せますか？",
    "a": "パソコン3R推進協会は、多くの市区町村はパソコンのごみとしての収集を停止していたと説明しています。小型家電リサイクル法でパソコンを回収しているかは、市区町村の担当部門やホームページ、ごみカレンダーで確かめるよう案内されています。"
  }
];

const related = [
  {
    "href": "/pc/",
    "label": "Windows PC・ノートPCの買取",
    "desc": "データ消去の責任と売却前の判断ポイント"
  },
  {
    "href": "/guide/furui-pc/",
    "label": "古いパソコンの買取",
    "desc": "CPUの世代・OS・製造年の条件を5社の公式ページで比較"
  },
  {
    "href": "/guide/data-shokyo/",
    "label": "スマホ・PCを売る前のデータ消去",
    "desc": "iPhone・Android・Windows・Mac別の手順"
  },
  {
    "href": "/guide/pc-storage-shokyo/",
    "label": "PCを売る前のストレージの扱い",
    "desc": "回復キーの確認・ドライブのクリーニング・取り外して売る場合"
  },
  {
    "href": "/situation/kowareta/",
    "label": "壊れた・起動しない端末の売り方",
    "desc": "起動しないPCのデータリスクと処分先"
  },
  {
    "href": "/situation/houjin/",
    "label": "法人のPC・スマホの一括処分",
    "desc": "データ消去証明と台数対応の確認事項"
  },
  {
    "href": "/guide/sumaho-shobun/",
    "label": "スマホの処分方法",
    "desc": "携帯電話会社のショップの無料回収と出す前の準備"
  },
  {
    "href": "/guide/tablet-shobun/",
    "label": "タブレットの処分方法",
    "desc": "iPad・Androidタブレットを回収する窓口"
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
          { name: "パソコンの処分方法", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">DISPOSAL</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          パソコンの処分方法｜メーカーの無償回収と小型家電回収の窓口、出す前のデータ消去
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          {"家庭で使わなくなったパソコンは、資源有効利用促進法にもとづき、パソコンメーカーが回収しています。2003年（平成15年）10月以降に販売された家庭向けパソコンには「PCリサイクルマーク」が貼付されており、マークの付いたパソコンは新たな料金を負担せずに廃棄できます。メーカーに申し込むと「エコゆうパック伝票」が届き、梱包して郵便局に引き渡します。倒産したメーカーや自作のパソコンはパソコン3R推進協会が有償で回収し、市区町村や家電量販店の小型家電の回収でパソコンを受け付けている場合もあります。本ページは、パソコン3R推進協会と環境省のページを2026年12月15日に開いて確認した内容をまとめたものです。まだ使えるパソコンは、買取に出す方法もあります。"}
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
          <h2 className="section-title mb-6">パソコンの処分についてよくある質問</h2>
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
