import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "iPhone Xの買取｜SIMロック解除で中古の価格帯が変わる2017年モデルを売る前の確認事項【2026年12月2日確認】";
const DESC =
  "2017年発売のiPhone Xは、ゲオの価格一覧28件のうち同じ容量・キャリアの12組すべてで、SIMロック解除済みの行のほうが中古の価格帯が高く表示されていました。ネットオフの最低保証とSIMロック解除の増額、Apple Trade Inの見積もり方も整理しました（2026年12月2日確認）。";
const PATH = "/iphone/iphone-x/";
const CHECKED = "2026年12月2日";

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
  datePublished: "2026-12-02",
  dateModified: "2026-12-02",
  mainEntityOfPage: `${SITE_URL}${PATH}`,
  author: { "@type": "Organization", name: OPERATOR.name },
  publisher: { "@type": "Organization", name: SITE_NAME },
};

const SRC_ID = "https://support.apple.com/ja-jp/108044";
const SRC_BEFORE = "https://support.apple.com/ja-jp/109511";
const SRC_TI = "https://www.apple.com/jp/shop/trade-in";
const SRC_GEO_X = "https://buymobile.geo-online.co.jp/mitsumori/?model_name=iPhoneX";
const SRC_GEO_UNLOCK = "https://buymobile.geo-online.co.jp/guide/unlock/";
const SRC_NETOFF_X = "https://www.netoff.co.jp/mobilebuy/smartphone/iphone/iphonex/iphonex.html";
const SRC_NETOFF_CRITERIA = "https://www.netoff.co.jp/mobilebuy/criteria/";

const spec = [
  { k: "発売年", v: "2017年" },
  { k: "容量", v: "64GB・256GB" },
  { k: "カラー", v: "シルバー・スペースグレイ" },
  { k: "日本のモデル番号", v: "A1902" },
  { k: "SIM", v: "右側面にnano-SIMカードのSIMトレイ（IMEIはSIMトレイに刻印）" },
];

const geoRows = [
  { k: "掲載件数", v: "28件" },
  { k: "内訳", v: "docomo・au・SoftBankの各8件（SIMロック解除済み4件＋未解除4件）と、SIMフリー4件" },
  { k: "未使用の金額", v: "同じ容量なら、SIMロック解除済みと未解除で同じ" },
  { k: "中古の価格帯", v: "同じ容量・キャリアの12組すべてで、SIMロック解除済みの行のほうが高い（解除済みの行はSIMフリーの行と同じ）" },
  { k: "中古の下限", v: "28件すべてで上限の80%" },
];

const companies = [
  {
    name: "ゲオの買取（スマホ・タブレット）",
    slug: "geo-kaitori",
    d: "「iPhoneXの買取価格一覧」には「SIMロック解除済み」の絞り込みがあり、解除済みの端末は未解除とは別の行（「SIMロック解除済」の表示つき）で掲載されています。「SIMロック解除について」のページでは、SIMロック解除をすると買取金額が上がり、増額金額は機種によって異なると案内しています。解除は原則として契約者本人しか行えないため、買取の前に手続きが必要とされています。",
    src: [
      { label: "ゲオ「iPhoneXの買取価格一覧」", url: SRC_GEO_X },
      { label: "ゲオ「SIMロック解除について」", url: SRC_GEO_UNLOCK },
    ],
  },
  {
    name: "ネットオフ スマホ買取",
    slug: "netoff",
    d: "「iPhone X 買取」のページは「最低保証対象」の表示があり、容量（256GB・64GB）と5段階の状態を選んで価格を調べます。「SIMロック解除で最大1,000円UP!!」と表示され、「カラーによる買取価格の違いはございません」と明記されています。なお「買取基準と減額目安」の減額率は「発売から2年以内のiOS端末」の目安とされており、iPhone Xはこの範囲に当たりません。",
    src: [
      { label: "ネットオフ「iPhone X 買取」", url: SRC_NETOFF_X },
      { label: "ネットオフ「買取基準と減額目安」", url: SRC_NETOFF_CRITERIA },
    ],
  },
  {
    name: "Apple Trade In",
    slug: "apple-trade-in",
    d: "公式ページに機種別の最大額が示されているのはiPhone 17 Pro Max・17 Pro・iPhone Air・17の4機種で、iPhone Xの額は載っていません。お手元の端末の額は、公式ページでシリアル番号を入力して見積もります。下取り額は新しいデバイスの購入が条件で、見積もり額は概算です。",
    src: [{ label: "Apple「Apple Trade In」（2026年12月16日確認）", url: SRC_TI }],
  },
];

const steps = [
  {
    t: "iPhone X・XS・XRのどれかを確かめる",
    d: "「設定」→「一般」→「情報」で機種名を確認します。Appleの識別ページでは、iPhone Xの日本のモデル番号はA1902で、iPhone XS（A2098）・XS Max（A2102）・XR（A2106）とは別です。各社の一覧でもX・XS・XS Max・XRは別の項目です。",
  },
  {
    t: "SIMロックの状態を確認し、解除できるか調べる",
    d: "キャリアで購入したiPhone Xは、SIMロックが残っている場合があります。ゲオの一覧では解除済みかどうかで中古の価格帯が分かれ、ネットオフも解除による増額を表示しています。解除は原則として契約者本人の手続きが必要なため、売る前に契約していたキャリアの案内をご確認ください。",
  },
  {
    t: "SIMカードを抜き、IMEIを控える",
    d: "Appleの識別ページによると、iPhone Xは右側面にnano-SIMのSIMトレイがあり、IMEIはSIMトレイにも刻印されています。発送前にSIMカードを取り出します。",
  },
  {
    t: "サインアウトしてから消去する",
    d: "Appleは、売却・下取りの前にiCloudとストアからサインアウトし、「すべてのコンテンツと設定を消去」で消去するよう案内しています。消去すると「iPhoneを探す」とアクティベーションロックはオフになります。",
  },
];

const faqs = [
  {
    q: "当サイトにiPhone Xの買取価格は掲載されていますか？",
    a: "各社の買取価格は掲載しておりません。日々更新され、状態やSIMロックの有無でも変わるためです。Apple Trade Inのページにも、iPhone Xの下取り額は載っていません（2026年12月16日確認）。",
  },
  {
    q: "SIMロックを解除しないと売れませんか？",
    a: "解除していない端末も、ゲオの一覧には未解除の行として掲載されています（2026年12月2日確認）。ただし、同じ容量・キャリアの組では、中古の価格帯が解除済みの行より低く表示されていました。ネットオフも解除で最大1,000円の増額と表示しています。",
  },
  {
    q: "ネットオフの減額率の目安は、iPhone Xにも当てはまりますか？",
    a: "ネットオフの「買取基準と減額目安」には、目安は「発売から2年以内のiOS端末」のものと記載されています。2017年発売のiPhone Xは対象の期間外のため、実際の査定額は申込後の査定結果でご確認ください。",
  },
  {
    q: "画面が割れたiPhone Xも買い取ってもらえますか？",
    a: "ネットオフの基準では、ヒビ・水没反応・動作不良は減額率60〜80%の区分で、最低保証価格の対象外です。ネットワーク利用制限が「×」の端末は買取できないと記載されています。故障した端末の売り方は、壊れた端末のページでもご説明しています。",
  },
];

export default function IphoneXPage() {
  return (
    <>
      <JsonLd data={articleLd} />
      <JsonLd data={faqPageLd(faqs)} />
      <Breadcrumbs
        items={[
          { name: "ホーム", path: "/" },
          { name: "iPhoneの買取", path: "/iphone/" },
          { name: "iPhone Xの買取", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">IPHONE X</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          iPhone Xの買取｜SIMロック解除の有無で価格帯が分かれる点と、売る前の確認事項
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          iPhone Xは2017年発売の機種です。キャリアで購入した端末にはSIMロックが残っていることがあり、買取店の一覧では解除済みかどうかで別の行に分かれています。本ページでは、Appleの識別ページと売却前の案内、ゲオ・ネットオフ・Apple Trade Inの公式ページを{CHECKED}に開いて確認した内容と、ゲオの価格一覧28件を当サイトで集計した結果をもとに整理しています。
        </p>

        <section className="mt-10 border-2 border-vermilion bg-chalk-warm p-6">
          <h2 className="font-display text-lg text-steel-900">ゲオの28件では、SIMロック解除済みの行のほうが中古の価格帯が高く表示されていました</h2>
          <p className="mt-3 text-sm leading-loose text-steel-800">
            ゲオの「iPhoneXの買取価格一覧」（2ページ・28件）を当サイトで集計した結果です。未使用の金額は解除の有無で変わらず、中古の価格帯だけが分かれていました。
          </p>
          <div className="mt-4 overflow-x-auto border border-chalk-line">
            <table className="spec-table">
              <tbody>
                {geoRows.map((r) => (
                  <tr key={r.k}>
                    <th className="w-48 md:w-64">{r.k}</th>
                    <td>{r.v}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs text-steel-500">
            出典：<a href={SRC_GEO_X} className="underline" rel="nofollow noopener" target="_blank">ゲオ「iPhoneXの買取価格一覧」</a>（{CHECKED}確認・当サイト集計）
          </p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">Appleの識別ページに記載されたiPhone Xの仕様</h2>
          <div className="mt-4 overflow-x-auto border border-chalk-line">
            <table className="spec-table">
              <tbody>
                {spec.map((r) => (
                  <tr key={r.k}>
                    <th className="w-48 md:w-64">{r.k}</th>
                    <td>{r.v}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs text-steel-500">
            出典：<a href={SRC_ID} className="underline" rel="nofollow noopener" target="_blank">Apple サポート「iPhoneのモデルを識別する」</a>（{CHECKED}確認）
          </p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">各社の公式の価格の示し方と条件</h2>
          <p className="mb-6 max-w-3xl text-sm leading-loose text-steel-600">
            送料・入金・データ消去などの条件は、社名のリンク先（当サイトの一次確認ページ）でご確認いただけます。
          </p>
          <div className="space-y-4">
            {companies.map((c) => (
              <div key={c.slug} className="border border-chalk-line bg-chalk-card p-5">
                <h3 className="font-display text-base text-steel-900">
                  <Link href={`/kaitori/${c.slug}/`} className="hover:text-vermilion">{c.name}</Link>
                </h3>
                <p className="mt-2 text-[13px] leading-loose text-steel-700">{c.d}</p>
                <p className="mt-2 text-xs leading-loose text-steel-500">
                  出典：
                  {c.src.map((s, i) => (
                    <span key={s.url}>
                      {i > 0 && "／"}
                      <a href={s.url} className="underline" rel="nofollow noopener" target="_blank">{s.label}</a>
                    </span>
                  ))}
                  （{CHECKED}確認）
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-6">iPhone Xを売る前の手順</h2>
          <div className="space-y-4">
            {steps.map((c, i) => (
              <div key={c.t} className="border border-chalk-line bg-chalk-card p-5">
                <h3 className="flex items-baseline gap-3 font-display text-base text-steel-900">
                  <span className="font-display text-sm tracking-widest2 text-vermilion">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {c.t}
                </h3>
                <p className="mt-2 text-[13px] leading-loose text-steel-700">{c.d}</p>
              </div>
            ))}
          </div>
          <p className="mt-3 text-xs text-steel-500">
            出典：<a href={SRC_BEFORE} className="underline" rel="nofollow noopener" target="_blank">Apple サポート「iPhoneやiPadを売却、譲渡、下取りに出す前にやっておくべきこと」</a>／<a href={SRC_ID} className="underline" rel="nofollow noopener" target="_blank">Apple サポート「iPhoneのモデルを識別する」</a>／<a href={SRC_GEO_UNLOCK} className="underline" rel="nofollow noopener" target="_blank">ゲオ「SIMロック解除について」</a>（{CHECKED}確認）
          </p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-6">iPhone Xの買取についてよくある質問</h2>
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
            {[
              { href: "/iphone/", label: "iPhoneの買取", desc: "世代別の確認事項と宅配買取サービスの条件" },
              { href: "/iphone/kaitori-kakaku/", label: "iPhoneの買取価格の調べ方", desc: "6社の価格表示と状態ランク・バッテリーの条件" },
              { href: "/iphone/iphone-se/", label: "iPhone SEを売る前の確認事項", desc: "第2世代・第3世代の見分け方" },
              { href: "/situation/kowareta/", label: "壊れた・起動しない端末の売り方", desc: "故障品の売り方と処分先" },
              { href: "/guide/activation-lock/", label: "アクティベーションロックの解除", desc: "「iPhoneを探す」の解除" },
              { href: "/guide/data-shokyo/", label: "売る前のデータ消去の手順", desc: "初期化の順番" },
            ].map((g) => (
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
