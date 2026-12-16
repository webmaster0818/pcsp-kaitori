import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import PriceTable from "@/components/PriceTable";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "iPhone 11の買取価格｜64GB・128GB・256GBの3社の金額と、SIMロック解除で変わる差額【2026年12月15日確認】";
const DESC =
  "iPhone 11の買取価格を容量別に、ゲオ・ネットオフ・にこスマ買取の公式ページで確認しました。中古はゲオの64GBが8,000〜13,000円、128GBが11,200〜17,000円、256GBが12,000〜18,000円です。SIMロック解除による差と下取り額の調べ方も掲載（2026年12月15日確認）。";
const PATH = "/iphone/iphone-11/";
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
    "label": "ゲオ「iPhone11の買取価格一覧」",
    "url": "https://buymobile.geo-online.co.jp/mitsumori/?model_name=iPhone11"
  },
  "net": {
    "label": "ネットオフ「iPhone 11 買取」",
    "url": "https://www.netoff.co.jp/mobilebuy/smartphone/iphone/iphone11/iphone11.html"
  },
  "nico": {
    "label": "にこスマ買取「iPhone 11の買取価格一覧」",
    "url": "https://www.nicosuma.com/sell/smartphone/iphone/iphone-11"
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
    "64GB・128GB・256GBが各66件"
  ],
  [
    "キャリア別の件数",
    "docomo・au/UQ mobile・SoftBank/Y! mobileが各54件（解除済み18件・未解除36件）、SIMフリーを含む「その他」36件"
  ],
  [
    "同じ名称の行",
    "未解除の行とSIMフリーの行は、同じ名称で商品番号の異なる行が2つずつ（金額は同じ）。名称で数えると126種類"
  ],
  [
    "中古の金額",
    "同じ容量・キャリアの9組すべてで解除済みの行のほうが高く、解除済みの行はSIMフリーの行と同じ"
  ],
  [
    "未使用の金額",
    "128GB・256GBは解除の有無で変わらない。64GBは、解除済みとSIMフリーの行が未解除の行より高い"
  ],
  [
    "色による差",
    "6色すべて同じ"
  ],
  [
    "中古の下限",
    "198件すべてで上限の80%"
  ]
];
const rows1: string[][] = [
  [
    "発売年・容量",
    "2019年・64GB／128GB／256GB"
  ],
  [
    "カラー",
    "パープル・グリーン・イエロー・ブラック・ホワイト・(PRODUCT)RED"
  ],
  [
    "モデル番号",
    "A2221（カナダ・米国・中国本土・香港・マカオ以外の国や地域）"
  ],
  [
    "SIM",
    "右側面にnano-SIMのSIMトレイ（IMEIはSIMトレイに刻印）"
  ],
  [
    "Appleの下取り額",
    "Apple Trade Inのページに機種別の最大額が示されているのはiPhone 17 Pro Max・17 Pro・iPhone Air・17の4機種です。iPhone 11の額は、シリアル番号で見積もります（2026年12月16日確認）"
  ],
  [
    "修理の区分",
    "iPhone 11はビンテージ製品・オブソリート製品の一覧に記載なし。iPhone 11 Pro・11 Pro Maxはビンテージ製品"
  ]
];
const cards2: { t: string; d: string; href?: string }[] = [
  {
    "t": "ネットオフ スマホ買取",
    "d": "容量（256GB・128GB・64GB）と5段階の状態を選んで価格を調べます。「SIMロック解除で最大3,000円UP!!」と表示され、色による価格の違いはないと記載されています。「最低保証対象」の表示があり、未開封品を除く4つの状態には「バッテリー最大容量が85％以上あるもの」が条件として挙げられています。",
    "href": "/kaitori/netoff/"
  },
  {
    "t": "にこスマ買取",
    "d": "A（良品）・B（本体割れ品）・C（機能不良品）の3グレードで金額が表示され、「キャリア（NTTドコモ、au、ソフトバンクなど）による金額の変更はありません」と明記されています。付属品の有無で金額は変わらず、本体のみで送るよう案内されています。ネットワーク利用制限が「×」の端末は、どのグレードにも当たりません。iPhone 11は容量ごとに3グレードの金額が示され、SIMロックの有無による行の区別はありません。アクティベーションロックがかかっている端末や電源が入らない端末は、機能不良（Cグレード）の例に挙げられています。",
    "href": "/kaitori/nicosuma-kaitori/"
  },
  {
    "t": "ゲオの買取（スマホ・タブレット）",
    "d": "「SIMロック解除について」のページでは、解除すると買取金額が上がり、増額金額は機種によって異なると案内されています。解除は原則として契約者本人しか行えず、買取前の手続きが必要です。",
    "href": "/kaitori/geo-kaitori/"
  }
];
const cards3: { t: string; d: string; href?: string }[] = [
  {
    "t": "11・11 Pro・11 Pro Maxのどれかを確かめる",
    "d": "「設定」→「一般」→「情報」の機種名で確認します。3機種は各社の一覧で別の項目です。iPhone 11は背面のカメラが超広角と広角の2つです。"
  },
  {
    "t": "SIMロックの表示を見る",
    "d": "ゲオは、「設定」→「一般」→「情報」の「SIMロック」欄に「SIMロックなし」と表示されていれば解除済みと案内しています。未解除の場合は、契約していたキャリアで解除できるかを確認します。"
  },
  {
    "t": "バッテリーの最大容量を見る",
    "d": "ネットオフは、最大容量が80％を下回る場合や劣化の表示がある場合を最低保証の対象外としています。メーカー以外での修理やバッテリー交換がされているものも、同じ区分に挙げられています。"
  },
  {
    "t": "サインアウトしてから消去する",
    "d": "Apple Watchのペアリングを解除し、iCloud・iTunes・App Storeからサインアウトしたうえで、端末を消去します。SIMカードはSIMトレイから取り出します。"
  }
];

const price = {
  "heading": "iPhone 11の中古は、ゲオで64GBが最大13,000円、256GBが最大18,000円です",
  "lead": "容量とSIMロック解除の有無ごとに、3社の公式ページの表示を並べました。ゲオの中古は、解除済みのほうが3,000円高く表示されています（SIMフリーの行も解除済みと同じ金額）。金額は各社が公開している表示を転記したもので、当サイトの査定額ではありません。日々変わるため、申し込む前に各社のページをご確認ください。",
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
          "17,000円",
          "10,400〜13,000円",
          "16,800円",
          "11,000円"
        ],
        [
          "64GB（未解除）",
          "15,000円",
          "8,000〜10,000円",
          "16,800円",
          "11,000円"
        ],
        [
          "128GB（解除済み・SIMフリー）",
          "22,000円",
          "13,600〜17,000円",
          "19,950円",
          "13,000円"
        ],
        [
          "128GB（未解除）",
          "22,000円",
          "11,200〜14,000円",
          "19,950円",
          "13,000円"
        ],
        [
          "256GB（解除済み・SIMフリー）",
          "24,000円",
          "14,400〜18,000円",
          "23,100円",
          "15,000円"
        ],
        [
          "256GB（未解除）",
          "24,000円",
          "12,000〜15,000円",
          "23,100円",
          "15,000円"
        ]
      ]
    }
  ],
  "notes": [
    "ネットオフの金額は、キャンペーン適用後の未開封品の表示です。ページには「SIMロック解除で最大3,000円UP」の記載があります。",
    "にこスマ買取は、本体が割れているBグレードが64GB 2,000円・128GB 2,500円・256GB 3,000円、機能不良があるCグレードが500円・750円・1,500円です。キャリアによる金額の変更はないとしています。"
  ],
  "sources": [
    {
      "label": "ゲオ「iPhone11の買取価格一覧」（全198件）",
      "url": "https://buymobile.geo-online.co.jp/mitsumori/?model_name=iPhone11"
    },
    {
      "label": "ネットオフ「iPhone 11 買取」",
      "url": "https://www.netoff.co.jp/mobilebuy/smartphone/iphone/iphone11/iphone11.html"
    },
    {
      "label": "にこスマ買取「iPhone 11の買取価格一覧」",
      "url": "https://www.nicosuma.com/sell/smartphone/iphone/iphone-11"
    }
  ],
  "checked": "2026年12月15日"
};

const faqs = [
  {
    q: "iPhone 11は今いくらで売れますか？",
    a: "2026年12月15日の表示では、SIMロック解除済みの中古が、ゲオで64GB 10,400〜13,000円、128GB 13,600〜17,000円、256GB 14,400〜18,000円です。にこスマ買取の良品は64GB 11,000円、128GB 13,000円、256GB 15,000円でした。実際の金額は査定で決まります。",
  },
  {
    q: "画面が割れたiPhone 11も売れますか？",
    a: "にこスマ買取は、本体が割れているBグレードを64GB 2,000円、128GB 2,500円、256GB 3,000円と表示しています（2026年12月15日確認）。ネットワーク利用制限が「×」の端末は、どのグレードにも当たりません。",
  },
  {
    "q": "SIMロックを解除してから売るほうがよいですか？",
    "a": "ゲオの一覧では、解除済みの行の中古の金額が9組すべてで高く、64GBは未使用の金額も高くなっていました。ネットオフも解除による増額を表示しています。にこスマ買取は、キャリアによる金額の変更はないとしています（2026年12月3日確認）。"
  },
  {
    "q": "色によって買取価格は変わりますか？",
    "a": "ゲオの198件では、同じ容量・キャリア・SIMロックの条件なら6色すべて同じ金額でした。ネットオフも色による違いはないと記載しています。"
  },
  {
    "q": "iPhone 11は修理の受付が終わっていますか？",
    "a": "Appleのビンテージ製品・オブソリート製品の一覧に、iPhone 11の行はありませんでした（2026年12月3日確認）。iPhone 11 Proと11 Pro Maxはビンテージ製品に掲載されています。"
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
    "href": "/iphone/iphone-11-pro/",
    "label": "iPhone 11 Proの買取",
    "desc": "SIMロック解除で分かれる中古の価格の行"
  },
  {
    "href": "/iphone/iphone-11-pro-max/",
    "label": "iPhone 11 Pro Maxの買取",
    "desc": "SIMロック解除で分かれる中古の価格の行"
  },
  {
    "href": "/iphone/iphone-12/",
    "label": "iPhone 12を売る前の確認事項",
    "desc": "12シリーズの確認事項"
  },
  {
    "href": "/iphone/iphone-xs/",
    "label": "iPhone XSの買取",
    "desc": "3容量とSIMロックで分かれる行"
  }
];

export default function Iphone11Page() {
  return (
    <>
      <JsonLd data={articleLd} />
      <JsonLd data={faqPageLd(faqs)} />
      <Breadcrumbs
        items={[
          { name: "ホーム", path: "/" },
          { name: "iPhoneの買取", path: "/iphone/" },
          { name: "iPhone 11の買取", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">IPHONE 11</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          iPhone 11の買取価格｜容量とSIMロックで分かれる3社の金額と、11 Proとの扱いの違い
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          iPhone 11は2019年発売の6.1インチモデルで、64GB・128GB・256GBの3容量があります。本ページでは、Appleの識別ページ・ビンテージ製品の一覧と、ゲオ・ネットオフ・にこスマ買取の公式ページを{CHECKED}に開いて確認した内容、ゲオの価格一覧198件を当サイトで集計した結果を整理しています。買取価格は、2026年12月15日に各社のページで確認した表示を次の表に転記しています。
        </p>

        <PriceTable {...price} />

        <section className="mt-10 border-2 border-vermilion bg-chalk-warm p-6">
          <h2 className="font-display text-lg text-steel-900">ゲオの198件では、64GBだけSIMロック解除の有無が未使用の金額にも影響していました</h2>
          <p className="mt-3 max-w-3xl text-sm leading-loose text-steel-800">
            ゲオの「iPhone11の買取価格一覧」（10ページ・198件）を当サイトで集計した結果です。iPhone 11 Pro・11 Pro Maxは含みません。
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
          <h2 className="section-title mb-2">Appleの公式ページで確認できるiPhone 11の扱い</h2>
          <p className="mt-3 max-w-3xl text-sm leading-loose text-steel-800">
            ビンテージ製品の一覧には、同じ2019年発売のiPhone 11 ProとiPhone 11 Pro Maxが掲載されていますが、iPhone 11の行はありません。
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
            出典：<a href={SRC.net.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.net.label}</a>／<a href={SRC.nico.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.nico.label}</a>／<a href={SRC.unlock.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.unlock.label}</a>（{CHECKED}確認）
          </p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">iPhone 11を売る前の手順</h2>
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
            出典：<a href={SRC.geo.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.geo.label}</a>／<a href={SRC.id.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.id.label}</a>／<a href={SRC.ti.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.ti.label}</a>／<a href={SRC.crit.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.crit.label}</a>／<a href={SRC.sell.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.sell.label}</a>（{CHECKED}確認）
          </p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-6">iPhone 11の買取についてよくある質問</h2>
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
