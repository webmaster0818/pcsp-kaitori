import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import PriceTable from "@/components/PriceTable";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "iPhone XSの買取価格｜64GB・256GB・512GBの3社の金額と、ビンテージ製品・下取り額の扱い【2026年12月15日確認】";
const DESC =
  "iPhone XSの買取価格を容量別に、ゲオ・ネットオフ・にこスマ買取の公式ページで確認しました。中古はゲオの64GBが5,600〜9,000円、256GBが7,200〜12,000円、512GBが8,000〜13,000円です。SIMロック解除の差と下取り額の調べ方も整理しています（2026年12月15日確認）。";
const PATH = "/iphone/iphone-xs/";
const CHECKED = "2026年12月3日";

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
  datePublished: "2026-12-03",
  dateModified: "2026-12-15",
  mainEntityOfPage: `${SITE_URL}${PATH}`,
  author: { "@type": "Organization", name: OPERATOR.name },
  publisher: { "@type": "Organization", name: SITE_NAME },
};

const SRC = {
  "geo": {
    "label": "ゲオ「iPhoneXSの買取価格一覧」",
    "url": "https://buymobile.geo-online.co.jp/mitsumori/?model_name=iPhoneXS"
  },
  "net": {
    "label": "ネットオフ「iPhone XS 買取」",
    "url": "https://www.netoff.co.jp/mobilebuy/smartphone/iphone/iphonex/iphonexs.html"
  },
  "nico": {
    "label": "にこスマ買取「iPhone XSの買取価格一覧」",
    "url": "https://www.nicosuma.com/sell/smartphone/iphone/iphone-xs"
  },
  "crit": {
    "label": "ネットオフ「買取基準と減額目安」",
    "url": "https://www.netoff.co.jp/mobilebuy/criteria/"
  },
  "id": {
    "label": "Apple サポート「iPhoneのモデルを識別する」",
    "url": "https://support.apple.com/ja-jp/108044"
  },
  "ti": {
    "label": "Apple「Apple Trade In」（2026年12月16日確認）",
    "url": "https://www.apple.com/jp/shop/trade-in"
  },
  "vin": {
    "label": "Apple サポート「保証期限の切れたApple製品の修理サービスを受ける」",
    "url": "https://support.apple.com/ja-jp/102772"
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

const rows0: string[][] = [
  [
    "容量別の件数",
    "64GB 22件・256GB 21件・512GB 21件"
  ],
  [
    "キャリア別の件数",
    "docomo・au/UQ mobile・SoftBank/Y! mobileが各18件（解除済み9件・未解除9件）、SIMフリー10件（64GBゴールドは同じ名称の行が2つ）"
  ],
  [
    "未使用の金額",
    "同じ容量なら、キャリア・色・SIMロック解除の有無にかかわらず同じ"
  ],
  [
    "中古の金額",
    "同じ容量・キャリアの9組すべてで解除済みの行のほうが高く、解除済みの行はSIMフリーの行と同じ"
  ],
  [
    "未使用と中古の上限",
    "SIMロック解除済みとSIMフリーの64GBは同じ金額。256GB・512GBは未使用のほうが高い"
  ],
  [
    "色による差",
    "シルバー・スペースグレイ・ゴールドの3色とも同じ"
  ],
  [
    "中古の下限",
    "64件すべてで上限の80%"
  ]
];
const rows1: string[][] = [
  [
    "発売年・容量",
    "2018年・64GB／256GB／512GB"
  ],
  [
    "カラー",
    "シルバー・スペースグレイ・ゴールド"
  ],
  [
    "日本のモデル番号",
    "iPhone XS：A2098／XS Max：A2102／XR：A2106"
  ],
  [
    "SIM",
    "右側面にnano-SIMのSIMトレイ（IMEIはSIMトレイに刻印）"
  ],
  [
    "Appleの下取り額",
    "Apple Trade Inのページに機種別の最大額が示されているのはiPhone 17 Pro Max・17 Pro・iPhone Air・17の4機種です。iPhone XSの額は、シリアル番号で見積もります（2026年12月16日確認）"
  ],
  [
    "修理の区分",
    "iPhone XS・XS Maxはビンテージ製品。修理は部品の在庫次第とされています"
  ]
];
const cards2: { t: string; d: string; href?: string }[] = [
  {
    "t": "ネットオフ スマホ買取",
    "d": "容量（512GB・256GB・64GB）と5段階の状態を選んで価格を調べます。「SIMロック解除で最大1,000円UP!!」と表示され、色による価格の違いはないと記載されています。「最低保証対象」の表示がありますが、ヒビ・水没反応・動作不良があるもの、バッテリーの劣化が表示されるものは最低保証の対象外です。",
    "href": "/kaitori/netoff/"
  },
  {
    "t": "にこスマ買取",
    "d": "A（良品）・B（本体割れ品）・C（機能不良品）の3グレードで金額が表示され、「キャリア（NTTドコモ、au、ソフトバンクなど）による金額の変更はありません」と明記されています。付属品の有無で金額は変わらず、本体のみで送るよう案内されています。ネットワーク利用制限が「×」の端末は、どのグレードにも当たりません。iPhone XSは容量3種類の行があり、SIMロックの有無による行の区別はありません。",
    "href": "/kaitori/nicosuma-kaitori/"
  },
  {
    "t": "ゲオの買取（スマホ・タブレット）",
    "d": "SIMロック解除済みの端末は「SIMロック解除済」の表示がついた別の行に掲載されています。解除は原則として契約者本人の手続きが必要で、買取の前に済ませるよう案内されています。",
    "href": "/kaitori/geo-kaitori/"
  }
];
const cards3: { t: string; d: string; href?: string }[] = [
  {
    "t": "X・XS・XS Max・XRのどれかを確かめる",
    "d": "「設定」→「一般」→「情報」で機種名とモデル番号を確認します。iPhone XとXSはどちらも背面のカメラが2つのため外観では間違えやすく、XSの日本のモデル番号はA2098です。"
  },
  {
    "t": "容量を確かめる",
    "d": "XSには128GBがありません。128GBと表示される場合は、XRなど別の機種の可能性があるため、機種名から確認し直します。"
  },
  {
    "t": "SIMロックの状態を確認する",
    "d": "「情報」の「SIMロック」欄に「SIMロックなし」と表示されていれば解除済みです。ゲオの一覧では解除の有無で中古の金額が分かれています。"
  },
  {
    "t": "バッテリーの状態と修理の履歴を見る",
    "d": "ネットオフは、最大容量が80％を下回るもの、メーカー以外での修理やバッテリー交換がされているものを、最低保証の対象外の区分に挙げています。"
  },
  {
    "t": "サインアウトしてから消去する",
    "d": "iCloud・iTunes・App Storeからサインアウトし、端末を消去します。SIMカードはSIMトレイから取り出します。"
  }
];

const price = {
  "heading": "iPhone XSの中古は、ゲオで64GBが最大9,000円、512GBが最大13,000円です",
  "lead": "容量とSIMロック解除の有無ごとに、3社の公式ページの表示を並べました。ゲオの中古の上限は、解除済みのほうが64GBで2,000円、256GB・512GBで3,000円高く表示されています（SIMフリーの行も解除済みと同じ金額）。金額は各社が公開している表示を転記したもので、当サイトの査定額ではありません。日々変わるため、申し込む前に各社のページをご確認ください。",
  "tables": [
    {
      "head": [
        "容量・SIMロック",
        "ゲオ 未使用",
        "ゲオ 中古",
        "ネットオフ 未開封品",
        "にこスマ買取 A（良品）"
      ],
      "rows": [
        [
          "64GB（解除済み・SIMフリー）",
          "9,000円",
          "7,200〜9,000円",
          "12,600円",
          "8,000円"
        ],
        [
          "64GB（未解除）",
          "9,000円",
          "5,600〜7,000円",
          "12,600円",
          "8,000円"
        ],
        [
          "256GB（解除済み・SIMフリー）",
          "13,000円",
          "9,600〜12,000円",
          "13,650円",
          "11,000円"
        ],
        [
          "256GB（未解除）",
          "13,000円",
          "7,200〜9,000円",
          "13,650円",
          "11,000円"
        ],
        [
          "512GB（解除済み・SIMフリー）",
          "14,000円",
          "10,400〜13,000円",
          "14,700円",
          "12,000円"
        ],
        [
          "512GB（未解除）",
          "14,000円",
          "8,000〜10,000円",
          "14,700円",
          "12,000円"
        ]
      ]
    }
  ],
  "notes": [
    "ネットオフの金額は、キャンペーン適用後の未開封品の表示です。",
    "にこスマ買取は、本体が割れているBグレードが64GB 2,400円・256GB 3,300円・512GB 3,600円、機能不良があるCグレードが750円・1,100円・1,200円です。キャリアによる金額の変更はないとしています。",
    "XS Maxは別の機種として扱われるため、この表には含みません。"
  ],
  "sources": [
    {
      "label": "ゲオ「iPhoneXSの買取価格一覧」（全64件）",
      "url": "https://buymobile.geo-online.co.jp/mitsumori/?model_name=iPhoneXS"
    },
    {
      "label": "ネットオフ「iPhone XS 買取」",
      "url": "https://www.netoff.co.jp/mobilebuy/smartphone/iphone/iphonex/iphonexs.html"
    },
    {
      "label": "にこスマ買取「iPhone XSの買取価格一覧」",
      "url": "https://www.nicosuma.com/sell/smartphone/iphone/iphone-xs"
    }
  ],
  "checked": "2026年12月15日"
};

const faqs = [
  {
    q: "iPhone XSは今いくらで売れますか？",
    a: "2026年12月15日の表示では、SIMロック解除済みの中古が、ゲオで64GB 7,200〜9,000円、256GB 9,600〜12,000円、512GB 10,400〜13,000円です。にこスマ買取の良品は64GB 8,000円、256GB 11,000円、512GB 12,000円でした。実際の金額は査定で決まります。",
  },
  {
    q: "画面が割れたiPhone XSも売れますか？",
    a: "にこスマ買取は、本体が割れているBグレードを64GB 2,400円、256GB 3,300円、512GB 3,600円と表示しています（2026年12月15日確認）。ネットワーク利用制限が「×」の端末は、どのグレードにも当たりません。",
  },
  {
    "q": "iPhone XSのApple Trade Inの下取り額はいくらですか？",
    "a": "Apple Trade Inのページには、iPhone XSの下取り額は載っていません（2026年12月16日確認）。公式ページでシリアル番号を入力して見積もります。見積もり額は概算で、実際の下取り額は見積もり額を下回る場合があります。"
  },
  {
    "q": "ビンテージ製品になると売れませんか？",
    "a": "ビンテージ製品は、Appleの修理サービスの区分です。iPhone XSはこの区分に掲載されていますが、ゲオ・ネットオフ・にこスマ買取には買取の行があります（2026年12月3日確認）。"
  },
  {
    "q": "SIMロックを解除しないと売れませんか？",
    "a": "ゲオの一覧には未解除の行も掲載されています。ただし、中古の金額は解除済みの行より低くなっていました。にこスマ買取は、キャリアによる金額の変更はないとしています。"
  }
];

const related = [
  { href: "/iphone/iphone-xs-max/", label: "iPhone XS Maxの買取", desc: "SIMロックと容量で変わる価格の行とモデル番号の確認" },
  {
    "href": "/iphone/iphone-xr/",
    "label": "iPhone XRの買取価格",
    "desc": "容量別の3社の金額とiOS 27の対応状況"
  },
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
    "href": "/guide/activation-lock/",
    "label": "アクティベーションロックの解除",
    "desc": "「探す」の解除"
  },
  {
    "href": "/situation/kowareta/",
    "label": "壊れた・起動しない端末の売り方",
    "desc": "故障品の売り方と処分先"
  },
  {
    "href": "/iphone/iphone-x/",
    "label": "iPhone Xの買取",
    "desc": "SIMロック解除の有無で分かれる価格帯"
  },
  {
    "href": "/iphone/iphone-11/",
    "label": "iPhone 11の買取",
    "desc": "64GBだけ分かれる未使用の金額と、11 Proとの違い"
  }
];

export default function IphoneXsPage() {
  return (
    <>
      <JsonLd data={articleLd} />
      <JsonLd data={faqPageLd(faqs)} />
      <Breadcrumbs
        items={[
          { name: "ホーム", path: "/" },
          { name: "iPhoneの買取", path: "/iphone/" },
          { name: "iPhone XSの買取", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">IPHONE XS</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          iPhone XSの買取価格｜容量とSIMロックで分かれる3社の金額と、X・XS Max・XRとの見分け方
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          iPhone XSは2018年発売の5.8インチモデルで、容量は64GB・256GB・512GBです。本ページでは、Appleの識別ページ・ビンテージ製品の一覧と、ゲオ・ネットオフ・にこスマ買取の公式ページを{CHECKED}に開いて確認した内容、ゲオの価格一覧64件を当サイトで集計した結果を整理しています。買取価格は、2026年12月15日に各社のページで確認した表示を次の表に転記しています。
        </p>

        <PriceTable {...price} />

        <section className="mt-10 border-2 border-vermilion bg-chalk-warm p-6">
          <h2 className="font-display text-lg text-steel-900">ゲオの64件では、解除済みの64GBだけ中古の上限が未使用と同じ金額でした</h2>
          <p className="mt-3 max-w-3xl text-sm leading-loose text-steel-800">
            ゲオの「iPhoneXSの買取価格一覧」（4ページ・64件）を当サイトで集計した結果です。iPhone XS Maxは含みません。
          </p>
          <div className="mt-4 overflow-x-auto border border-chalk-line">
            <table className="spec-table">
              
              <tbody>
                {rows0.map((r) => (
                  <tr key={r.join("|")}>
                    <th className="w-48 md:w-64">{r[0]}</th><td>{r[1]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs leading-loose text-steel-500">
            出典：<a href={SRC.geo.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.geo.label}</a>（{CHECKED}確認）
          </p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">Appleの公式ページで確認できるiPhone XSの扱い</h2>
          <p className="mt-3 max-w-3xl text-sm leading-loose text-steel-800">
            iPhone XSとXS Maxは、ビンテージ製品（販売店への供給を停止した日から5年以上7年未満の製品）の一覧に掲載されています。
          </p>
          <div className="mt-4 overflow-x-auto border border-chalk-line">
            <table className="spec-table">
              
              <tbody>
                {rows1.map((r) => (
                  <tr key={r.join("|")}>
                    <th className="w-48 md:w-64">{r[0]}</th><td>{r[1]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs leading-loose text-steel-500">
            出典：<a href={SRC.id.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.id.label}</a>／<a href={SRC.ti.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.ti.label}</a>／<a href={SRC.vin.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.vin.label}</a>（{CHECKED}確認）
          </p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">ネットオフ・にこスマ買取の価格の示し方</h2>
          <div className="mt-4 space-y-4">
            {cards2.map((c, i) => (
              <div key={i} className="border border-chalk-line bg-chalk-card p-5">
                <h3 className="flex items-baseline gap-3 font-display text-base text-steel-900">
                  {c.href ? <Link href={c.href} className="hover:text-vermilion">{c.t}</Link> : c.t}
                </h3>
                <p className="mt-2 text-[13px] leading-loose text-steel-700">{c.d}</p>
              </div>
            ))}
          </div>
          <p className="mt-3 text-xs leading-loose text-steel-500">
            出典：<a href={SRC.net.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.net.label}</a>／<a href={SRC.nico.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.nico.label}</a>／<a href={SRC.crit.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.crit.label}</a>／<a href={SRC.unlock.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.unlock.label}</a>（{CHECKED}確認）
          </p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">iPhone XSを売る前の手順</h2>
          <div className="mt-4 space-y-4">
            {cards3.map((c, i) => (
              <div key={i} className="border border-chalk-line bg-chalk-card p-5">
                <h3 className="flex items-baseline gap-3 font-display text-base text-steel-900">
                  <span className="font-display text-sm tracking-widest2 text-vermilion">{String(i + 1).padStart(2, "0")}</span>{c.href ? <Link href={c.href} className="hover:text-vermilion">{c.t}</Link> : c.t}
                </h3>
                <p className="mt-2 text-[13px] leading-loose text-steel-700">{c.d}</p>
              </div>
            ))}
          </div>
          <p className="mt-3 text-xs leading-loose text-steel-500">
            出典：<a href={SRC.id.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.id.label}</a>／<a href={SRC.geo.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.geo.label}</a>／<a href={SRC.crit.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.crit.label}</a>／<a href={SRC.sell.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.sell.label}</a>（{CHECKED}確認）
          </p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-6">iPhone XSの買取についてよくある質問</h2>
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
