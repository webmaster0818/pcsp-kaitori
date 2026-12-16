import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "iPhone 8の買取｜価格一覧77件の容量・SIMロック別の内訳と、修理・下取りの扱い【2026年12月3日確認】";
const DESC =
  "iPhone 8は、ゲオの価格一覧77件で容量3種類とSIMロック解除の有無により中古の金額が分かれていました。ビンテージ製品の扱い、ネットオフの条件、Apple Trade Inの確認方法も整理しています（2026年12月3日確認）。";
const PATH = "/iphone/iphone-8/";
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
  dateModified: "2026-12-03",
  mainEntityOfPage: `${SITE_URL}${PATH}`,
  author: { "@type": "Organization", name: OPERATOR.name },
  publisher: { "@type": "Organization", name: SITE_NAME },
};

const SRC = {
  "geo": {
    "label": "ゲオ「iPhone8の買取価格一覧」",
    "url": "https://buymobile.geo-online.co.jp/mitsumori/?model_name=iPhone8"
  },
  "net": {
    "label": "ネットオフ「iPhone 8 買取」",
    "url": "https://www.netoff.co.jp/mobilebuy/smartphone/iphone/iphone8/iphone8.html"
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
  }
};

const rows0: string[][] = [
  [
    "容量別の件数",
    "64GB 28件・128GB 21件・256GB 28件"
  ],
  [
    "SIMロック解除済みの行",
    "33件（64GB 12件・128GB 9件・256GB 12件）。SIMフリーの行は11件"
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
    "色による差",
    "なし（レッドの行も同じ金額。レッドは64GBと256GBのみ）"
  ],
  [
    "中古の下限",
    "77件すべてで上限の80%"
  ]
];
const rows1: string[][] = [
  [
    "発売年・容量",
    "2017年・64GB／128GB／256GB"
  ],
  [
    "カラー",
    "ゴールド・シルバー・スペースグレイ・(PRODUCT)RED"
  ],
  [
    "日本のモデル番号",
    "A1906（iPhone 8 Plusは A1898）"
  ],
  [
    "画面・認証",
    "4.7インチ・Touch IDを内蔵したホームボタン"
  ],
  [
    "SIM",
    "右側面にnano-SIMのSIMトレイ（IMEIはSIMトレイに刻印）"
  ],
  [
    "Apple Trade In",
    "公式ページに機種別の最大額が示されているのはiPhone 17 Pro Max・17 Pro・iPhone Air・17の4機種で、iPhone 8の額は載っていません（2026年12月16日確認）"
  ],
  [
    "修理の区分",
    "iPhone 8（64GB・128GB・256GB）はビンテージ製品、iPhone 8 (PRODUCT)REDはオブソリート製品の一覧に掲載"
  ]
];
const cards2: { t: string; d: string; href?: string }[] = [
  {
    "t": "容量の選択肢は256GBと64GBです",
    "d": "ネットオフの「iPhone 8 買取」のページで選べる容量は256GBと64GBで、128GBの選択肢はありませんでした。128GBの端末は、申し込みの前に取り扱いをご確認ください。",
    "href": "/kaitori/netoff/"
  },
  {
    "t": "色による違いはなく、最低保証の対象です",
    "d": "「カラーによる買取価格の違いはございません」と記載され、「最低保証対象」の表示があります。最低保証は「目立つキズあり（ヒビ割れ・破損以外）」の金額以上を保証するもので、割れ・変形・水没反応などがあるものは対象外です。"
  },
  {
    "t": "バッテリー最大容量が確認されます",
    "d": "iPhone 8のページでは、未開封品を除く4つの状態に「バッテリー最大容量が85％以上あるもの」が条件として挙げられています。「買取基準と減額目安」では、80％を下回る場合や劣化の表示がある場合は減額率60〜80%で、最低保証の対象外とされています。この減額率は発売から2年以内のiOS端末の目安のため、iPhone 8の実際の減額は査定で決まります。"
  },
  {
    "t": "買取の対象にならないもの",
    "d": "初期化されていないもの、電源がつかないもの、バッテリー膨張が著しいもの、アカウントやパスワードのロックがあるもの、ネットワーク利用制限が「×」のものは買取できないと記載されています。"
  }
];
const cards3: { t: string; d: string; href?: string }[] = [
  {
    "t": "iPhone 8か、8 Plus・SEかを確かめる",
    "d": "「設定」→「一般」→「情報」の機種名で確認します。ホームボタンのある4.7インチのiPhone SE（第2世代・第3世代）とは外観が似ています。Appleの識別ページでは、日本のiPhone 8はA1906です。"
  },
  {
    "t": "本体の容量を確かめる",
    "d": "64GB・128GB・256GBで行が分かれます。「設定」→「一般」の表示で確認し、iCloudの容量と取り違えないようにします。"
  },
  {
    "t": "SIMロックの状態を確認する",
    "d": "ゲオの一覧では解除済みかどうかで中古の金額が分かれます。解除できるかどうかは、契約していたキャリアの案内をご確認ください。"
  },
  {
    "t": "バッテリーの状態を見る",
    "d": "「設定」→「バッテリー」から最大容量と劣化の表示を確認します。ネットオフは、メーカー以外での修理やバッテリー交換がされているものも、減額率60〜80%の区分に挙げています。"
  },
  {
    "t": "サインアウトしてから消去する",
    "d": "iCloud・iTunes・App Storeからサインアウトし、「すべてのコンテンツと設定を消去」を行います。"
  }
];

const faqs = [
  {
    "q": "当サイトにiPhone 8の買取価格は掲載されていますか？",
    "a": "買取店の価格は掲載しておりません。容量・SIMロック・状態で分かれ、日々更新されるためです。本ページでは、行の分かれ方と公式の条件を整理しています。"
  },
  {
    "q": "iPhone 8はApple Trade Inで下取りに出せますか？",
    "a": "Apple Trade Inのページには、iPhone 8の下取り額は載っていません（2026年12月16日確認）。対象かどうかと金額は、公式ページでシリアル番号を入力して確認します。下取り額がつかないApple製デバイスは、無料でリサイクルに出せると案内されています。"
  },
  {
    "q": "赤いiPhone 8は金額が変わりますか？",
    "a": "ゲオの一覧では、レッドの行も同じ容量・条件の他の色と同じ金額でした。ネットオフも色による違いはないと記載しています。なお、Appleの修理の区分では、(PRODUCT)REDのみオブソリート製品に掲載されています。"
  },
  {
    "q": "SIMロックを解除しないと売れませんか？",
    "a": "ゲオの一覧には解除していない行も掲載されています。ただし、中古の金額は解除済みの行より低くなっていました（2026年12月3日、当サイト集計）。"
  }
];

const related = [
  { href: "/iphone/iphone-8-plus/", label: "iPhone 8 Plusの買取", desc: "128GBの扱いが異なる3社の一覧とレッドの修理の区分" },
  {
    "href": "/iphone/iphone-7/",
    "label": "iPhone 7の買取価格",
    "desc": "容量別の3社の金額とSIMロック解除による差"
  },
  {
    "href": "/iphone/iphone-6s/",
    "label": "iPhone 6sの買取価格",
    "desc": "3社の金額の比較と容量で異なる修理の区分"
  },
  {
    "href": "/iphone/",
    "label": "iPhoneの買取",
    "desc": "世代別の確認事項と宅配買取サービスの条件"
  },
  {
    "href": "/iphone/iphone-x/",
    "label": "iPhone Xの買取",
    "desc": "SIMロック解除の有無で分かれる価格帯"
  },
  {
    "href": "/iphone/iphone-se/",
    "label": "iPhone SEを売る前の確認事項",
    "desc": "第2世代・第3世代の見分け方"
  },
  {
    "href": "/iphone/youryou-kakunin/",
    "label": "iPhoneの空き容量の確認",
    "desc": "本体容量・iCloudとの違いと機種別の容量"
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

export default function Iphone8Page() {
  return (
    <>
      <JsonLd data={articleLd} />
      <JsonLd data={faqPageLd(faqs)} />
      <Breadcrumbs
        items={[
          { name: "ホーム", path: "/" },
          { name: "iPhoneの買取", path: "/iphone/" },
          { name: "iPhone 8の買取", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">IPHONE 8</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          iPhone 8の買取｜容量とSIMロックで分かれる金額の行と、下取り・修理の扱い
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          iPhone 8は2017年発売の4.7インチモデルで、64GB・128GB・256GBがあります。本ページでは、Appleの識別ページ・ビンテージ製品の一覧と、ゲオ・ネットオフの公式ページを{CHECKED}に開いて確認した内容、ゲオの価格一覧77件を当サイトで集計した結果を整理しています。iPhone 8の買取店の金額は当サイトでは掲載しておりません。
        </p>

        <section className="mt-10 border-2 border-vermilion bg-chalk-warm p-6">
          <h2 className="font-display text-lg text-steel-900">ゲオの77件では、色は金額に影響せず、容量とSIMロック解除の有無で分かれていました</h2>
          <p className="mt-3 max-w-3xl text-sm leading-loose text-steel-800">
            ゲオの「iPhone8の買取価格一覧」（4ページ・77件）を当サイトで集計した結果です。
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
            出典：<a href={SRC.geo.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.geo.label}</a>（{CHECKED}確認・当サイト集計）
          </p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">Appleの公式ページで確認できるiPhone 8の扱い</h2>
          <p className="mt-3 max-w-3xl text-sm leading-loose text-steel-800">
            iPhone 8は、修理の区分ではビンテージ製品とオブソリート製品の両方に記載があります。Apple Trade Inのページには、iPhone 8の下取り額は載っていません。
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
          <h2 className="section-title mb-2">ネットオフの条件</h2>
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
            出典：<a href={SRC.net.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.net.label}</a>／<a href={SRC.crit.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.crit.label}</a>（{CHECKED}確認）
          </p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">iPhone 8を売る前の手順</h2>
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
          <h2 className="section-title mb-6">iPhone 8の買取についてよくある質問</h2>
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
