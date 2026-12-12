import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "iPhone XRの買取価格｜ゲオ・ネットオフ・にこスマ買取の金額と、iOS 27の対象外になった後の扱い【2026年12月13日確認】";
const DESC =
  "iPhone XRの買取価格を、ゲオ（中古6,400〜13,000円）・ネットオフ（未開封品11,550〜14,700円）・にこスマ買取（良品7,000〜10,000円）の公式ページで容量別に確認しました。SIMロック解除による差、iOS 27の対応状況、売る前の手順も整理しています（2026年12月13日確認）。";
const PATH = "/iphone/iphone-xr/";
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
    "label": "ゲオ「iPhoneXRの買取価格一覧」（全174件）",
    "url": "https://buymobile.geo-online.co.jp/mitsumori/?model_name=iPhoneXR"
  },
  "net": {
    "label": "ネットオフ「iPhone XR 買取」",
    "url": "https://www.netoff.co.jp/mobilebuy/smartphone/iphone/iphonex/iphonexr.html"
  },
  "nico": {
    "label": "にこスマ買取「iPhone XRの買取価格一覧」",
    "url": "https://www.nicosuma.com/sell/smartphone/iphone/iphone-xr"
  },
  "crit": {
    "label": "ネットオフ「買取基準と減額目安」",
    "url": "https://www.netoff.co.jp/mobilebuy/criteria/"
  },
  "id": {
    "label": "Apple サポート「iPhoneのモデルを識別する」",
    "url": "https://support.apple.com/ja-jp/108044"
  },
  "vin": {
    "label": "Apple サポート「保証期限の切れたApple製品の修理サービスを受ける」",
    "url": "https://support.apple.com/ja-jp/102772"
  },
  "sec": {
    "label": "Apple サポート「Appleのセキュリティリリース」",
    "url": "https://support.apple.com/ja-jp/100100"
  },
  "ios": {
    "label": "Apple「iOS 27に対応しているiPhoneのモデル」",
    "url": "https://support.apple.com/ja-jp/guide/iphone/iphe3fa5df43/ios"
  },
  "sell": {
    "label": "Apple サポート「iPhoneやiPadを売却、譲渡、下取りに出す前にやっておくべきこと」",
    "url": "https://support.apple.com/ja-jp/109511"
  },
  "unlock": {
    "label": "ゲオ「SIMロック解除について」",
    "url": "https://buymobile.geo-online.co.jp/guide/unlock/"
  }
};

type Table = { head: string[]; rows: string[][] };
type Card = { t: string; d: string; href?: string };
type Sec = { h: string; paras?: string[]; table?: Table; cards?: Card[]; numbered?: boolean; after?: string[]; src: string[] };

const sections: Sec[] = [
  {
    "h": "iPhone XRの中古は、ゲオで64GBが6,400〜10,000円、128GBが8,000〜12,000円でした",
    "paras": [
      "3社の公式ページに表示されていた金額を、容量ごとに並べました。ゲオは、SIMロック解除済みの行とSIMフリーの行が同じ金額です。"
    ],
    "table": {
      "head": [
        "容量",
        "ゲオ 未使用",
        "ゲオ 中古（SIMロック解除済み・SIMフリー）",
        "ゲオ 中古（未解除）",
        "ネットオフ 未開封品",
        "にこスマ買取 A（良品）"
      ],
      "rows": [
        [
          "64GB",
          "12,000円",
          "8,000〜10,000円",
          "6,400〜8,000円",
          "11,550円",
          "7,000円"
        ],
        [
          "128GB",
          "15,000円",
          "9,600〜12,000円",
          "8,000〜10,000円",
          "12,600円",
          "9,000円"
        ],
        [
          "256GB",
          "17,000円",
          "10,400〜13,000円",
          "9,600〜12,000円",
          "14,700円",
          "10,000円"
        ]
      ]
    },
    "after": [
      "ゲオの174件では、解除済みの行が未解除の行より、中古の上限で64GBと128GBは2,000円、256GBは1,000円高くなっていました。未使用品の金額は、解除の有無で変わりません。ドコモ・au・ソフトバンクの間や、6色の間に金額の差はなく、中古の下限はすべて上限の80%でした。"
    ],
    "src": [
      "geo",
      "net",
      "nico"
    ]
  },
  {
    "h": "画面割れ・故障がある場合の金額",
    "paras": [
      "にこスマ買取は、本体の割れと機能不良について、容量ごとに金額を表示しています。"
    ],
    "table": {
      "head": [
        "容量",
        "B（本体割れ品）",
        "C（機能不良品）"
      ],
      "rows": [
        [
          "64GB",
          "2,100円",
          "700円"
        ],
        [
          "128GB",
          "2,700円",
          "900円"
        ],
        [
          "256GB",
          "3,000円",
          "1,000円"
        ]
      ]
    },
    "after": [
      "キャリア（NTTドコモ、au、ソフトバンクなど）による金額の変更はなく、付属品の有無でも金額は変わらないと記載されています。ネットワーク利用制限が「×」の端末は、どのグレードにも当たりません。",
      "ネットオフのiPhone XRには「最低保証対象」の表示と、SIMロック解除で最大1,000円UPの表示があります。ヒビ・水没反応・動作不良があるもの、バッテリーの劣化が表示されるものは最低保証の対象外です。"
    ],
    "src": [
      "nico",
      "net",
      "crit"
    ]
  },
  {
    "h": "iPhone XRはiOS 27の対応機種に含まれず、iOS 18のセキュリティアップデートが提供されています",
    "paras": [
      "Appleの「iOS 27に対応しているiPhoneのモデル」は、iPhone 11以降とiPhone SE（第2世代）以降で、iPhone XRの記載はありません。一方、セキュリティリリースの一覧では、iPhone XRを対象とするアップデートが2026年11月にも公開されています。"
    ],
    "table": {
      "head": [
        "項目",
        "Appleの記載"
      ],
      "rows": [
        [
          "iOS 27",
          "対応機種の一覧に記載なし"
        ],
        [
          "直近のセキュリティアップデート",
          "iOS 18.7.12（2026年11月9日）"
        ],
        [
          "修理の区分",
          "ビンテージ製品・オブソリート製品のどちらの一覧にも記載なし（iPhone XS・XS Maxはビンテージ製品）"
        ],
        [
          "日本のモデル番号",
          "A2106"
        ],
        [
          "カラー",
          "ブラック・ホワイト・ブルー・イエロー・コーラル・(PRODUCT)RED"
        ],
        [
          "画面",
          "6.1インチ Liquid Retinaディスプレイ"
        ]
      ]
    },
    "src": [
      "ios",
      "sec",
      "vin",
      "id"
    ]
  },
  {
    "h": "iPhone XRを売る前の手順",
    "numbered": true,
    "cards": [
      {
        "t": "iPhone XRか、XS・11かを確かめる",
        "d": "「設定」→「一般」→「情報」の機種名で確認します。日本のiPhone XRのモデル番号はA2106です。画面の大きさが同じ6.1インチのiPhone 11は、背面のカメラが2つあります。",
        "href": "/iphone/kishu-kakunin/"
      },
      {
        "t": "SIMロックの解除を済ませる",
        "d": "ゲオの一覧では、64GB・128GBの中古の上限が解除の有無で2,000円変わります。解除は原則として契約者本人の手続きが必要で、買取の前に済ませるよう案内されています。"
      },
      {
        "t": "容量を確かめる",
        "d": "3社とも容量で金額が分かれます。「設定」→「一般」の表示で確認します。",
        "href": "/iphone/youryou-kakunin/"
      },
      {
        "t": "バッテリーと修理の履歴を確かめる",
        "d": "ネットオフは、バッテリーの劣化が表示されるもの、メーカー以外での修理やバッテリー交換がされているものを、最低保証の対象外の区分に挙げています。初期化されていない端末や電源がつかない端末は買取できません。"
      },
      {
        "t": "サインアウトしてから消去する",
        "d": "バックアップの後、iCloud・iTunes・App Storeからサインアウトし、「すべてのコンテンツと設定を消去」を行います。iOS 18以前の端末では、サインアウトの際にApple Accountのパスワードの入力が必要です。",
        "href": "/guide/activation-lock/"
      }
    ],
    "src": [
      "id",
      "geo",
      "unlock",
      "crit",
      "sell"
    ]
  }
];

const faqs = [
  {
    "q": "iPhone XRは今いくらで売れますか？",
    "a": "2026年12月13日の表示では、ゲオの中古が6,400〜13,000円、にこスマ買取の良品が7,000〜10,000円、ネットオフの未開封品が11,550〜14,700円です。容量とSIMロック解除の有無で異なり、実際の金額は査定で決まります。"
  },
  {
    "q": "iPhone XRはiOS 27に対応していますか？",
    "a": "Appleの対応機種の一覧には、iPhone XRの記載はありません。iPhone XRを対象とする直近のセキュリティアップデートは、2026年11月9日のiOS 18.7.12です（2026年12月13日確認）。"
  },
  {
    "q": "画面が割れたiPhone XRも売れますか？",
    "a": "にこスマ買取は本体割れ品をBグレードとしており、2,100〜3,000円の表示です。ネットオフでは割れのある端末は最低保証の対象外です（2026年12月13日確認）。"
  },
  {
    "q": "iPhone XRの色で買取価格は変わりますか？",
    "a": "ゲオの174件では、同じ容量・同じ区分であれば6色とも同じ金額でした。ネットオフも、色による買取価格の違いはないと記載しています（2026年12月13日確認）。"
  }
];

const related = [
  {
    "href": "/iphone/",
    "label": "iPhoneの買取",
    "desc": "世代別の確認事項と宅配買取サービスの条件"
  },
  {
    "href": "/iphone/kaitori-kakaku/",
    "label": "iPhoneの買取価格の調べ方",
    "desc": "6社の価格表示と減額の条件"
  },
  {
    "href": "/iphone/iphone-xs/",
    "label": "iPhone XSの買取",
    "desc": "XS・XS Max・XRの見分け方とAppleの下取り額"
  },
  {
    "href": "/iphone/iphone-x/",
    "label": "iPhone Xの買取",
    "desc": "SIMロック解除の有無で分かれる価格帯"
  },
  {
    "href": "/iphone/iphone-11/",
    "label": "iPhone 11の買取",
    "desc": "SIMロックと容量で分かれる価格の行"
  },
  {
    "href": "/iphone/kishu-kakunin/",
    "label": "iPhoneの機種を確認する方法",
    "desc": "設定画面と本体のモデル番号"
  },
  {
    "href": "/situation/kowareta/",
    "label": "壊れた・起動しない端末の売り方",
    "desc": "故障品の売り方と処分先"
  },
  {
    "href": "/guide/activation-lock/",
    "label": "アクティベーションロックの解除",
    "desc": "「探す」の解除"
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
          { name: "iPhoneの買取", path: "/iphone/" },
          { name: "iPhone XRの買取", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">iPhone XR</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          iPhone XRの買取価格｜容量別の3社の金額と、SIMロック解除・iOSの対応状況
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          {"iPhone XRは2018年発売の6.1インチモデルで、64GB・128GB・256GBがあります。本ページでは、ゲオ・ネットオフ・にこスマ買取の買取価格のページと、Appleの公式ページを2026年12月13日に開いて確認した内容、ゲオの価格一覧174件を当サイトで集計した結果を整理しています。金額は各社が公開している2026年12月13日時点の表示を転記したもので、当サイトの査定額ではありません。日々変わるため、申し込む前に各社のページをご確認ください。ネットオフの金額は未開封品の特典適用後の表示です。"}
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
          <h2 className="section-title mb-6">iPhone XRの買取についてよくある質問</h2>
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
