import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "iPhone Airの買取｜eSIMのみの端末を売る前の手順と、容量・色・キャリアで分かれる60通りの価格行【2026年12月2日確認】";
const DESC =
  "iPhone AirはSIMトレイがなくeSIMのみのため、売る前にeSIMプロファイルの消去が必要です。Appleの日本モデルのモデル番号、ゲオの価格一覧60件の内訳、ネットオフの価格表示とバッテリー基準、Apple Trade Inの最大下取り額を整理しました（2026年12月2日確認）。";
const PATH = "/iphone/iphone-air/";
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
const SRC_GEO_AIR = "https://buymobile.geo-online.co.jp/mitsumori/?model_name=iPhoneAir";
const SRC_GEO = "https://buymobile.geo-online.co.jp/iPhone/";
const SRC_NETOFF = "https://www.netoff.co.jp/mobilebuy/smartphone/iphone/";
const SRC_NETOFF_CRITERIA = "https://www.netoff.co.jp/mobilebuy/criteria/";

const spec = [
  { k: "発売年", v: "2025年" },
  { k: "容量", v: "256GB・512GB・1TB" },
  { k: "カラー", v: "スペースブラック・クラウドホワイト・ライトゴールド・スカイブルー" },
  { k: "日本のモデル番号", v: "A3516" },
  { k: "SIM", v: "SIMトレイなし（eSIMのみ）" },
];

const geoRows = [
  { k: "掲載件数", v: "60件（容量3 × 色4 × キャリア区分5）" },
  { k: "キャリアの区分", v: "docomo・au/UQ mobile・SoftBank/Y! mobile・楽天モバイル・その他（各12件）" },
  { k: "価格の示し方", v: "「未使用」は1つの金額、「中古」は上限〜下限の幅" },
];

const companies = [
  {
    name: "ゲオの買取（スマホ・タブレット）",
    slug: "geo-kaitori",
    d: "「iPhoneの買取価格」では、iPhone Airシリーズの項目は「iPhone Air」の1機種です。価格一覧は容量・色・キャリアで60件に分かれ、未使用は1つの金額、中古は上限から下限の幅で表示されます。Y!mobileのSIMロック解除済み・SIMロックなし端末は「SoftBank」、UQ mobileの端末は「au」で申し込むよう案内されています。",
    src: [
      { label: "ゲオ「iPhoneAirの買取価格一覧」", url: SRC_GEO_AIR },
      { label: "ゲオ「iPhoneの買取価格」", url: SRC_GEO },
    ],
  },
  {
    name: "ネットオフ スマホ買取",
    slug: "netoff",
    d: "iPhoneの買取ページの「高価買取リスト」は「iPhone Air」で絞り込め、1TB・512GB・256GBの未開封品の価格が表示されます。中古品は「買取基準と減額目安」の減額率で示され、上位3段階の条件の1つに「バッテリー最大容量が85％以上あるもの（iPhoneのみ）」が挙げられています。",
    src: [
      { label: "ネットオフ「iPhone 買取」", url: SRC_NETOFF },
      { label: "ネットオフ「買取基準と減額目安」", url: SRC_NETOFF_CRITERIA },
    ],
  },
  {
    name: "Apple Trade In",
    slug: "apple-trade-in",
    d: "iPhoneの最大下取り額として、iPhone Airは最大108,000円と記載されています（同じページのiPhone 17は最大106,000円）。正確な下取り額の確認にはシリアル番号が必要で、見積もり額は概算です。実際の下取り額は見積もり額を下回る場合があります。",
    src: [{ label: "Apple Trade In", url: SRC_TI }],
  },
];

const steps = [
  {
    t: "機種名とモデル番号を確かめる",
    d: "「設定」→「一般」→「情報」で機種名が「iPhone Air」と表示されることを確認します。Appleの識別ページでは、日本のモデル番号はA3516です。ゲオ・ネットオフの一覧では、iPhone AirはiPhone 17シリーズとは別の項目になっています。",
  },
  {
    t: "容量・色・購入したキャリアを控える",
    d: "ゲオの価格一覧は、容量（3通り）・色（4色）・キャリア区分（5通り）の組み合わせで60件に分かれていました。申し込みでは、購入したキャリア（またはSIMフリー）を選びます。",
  },
  {
    t: "バッテリーの最大容量を確認する",
    d: "ネットオフの「買取基準と減額目安」では、減額率の小さい上位3段階の条件に「バッテリー最大容量が85％以上あるもの（iPhoneのみ）」が含まれています。申し込みの前に、端末の設定画面で最大容量を確認しておきます。",
  },
  {
    t: "サインアウトしてからeSIMごと消去する",
    d: "Appleは、売却・下取りの前に、iCloudとストアからサインアウトし、「すべてのコンテンツと設定を消去」で消去するよう案内しています。eSIMを搭載したデバイスを売却する場合は、デバイスとeSIMプロファイルを消去するかどうかを確認する画面で、消去する選択肢を選ぶよう記載されています。消去すると「iPhoneを探す」とアクティベーションロックはオフになります。",
  },
  {
    t: "Apple Payのカードを削除する",
    d: "Apple Payを使っている場合は、ウォレットのカードやパスを削除する方法を確認するよう、Appleの同じページで案内されています。",
  },
];

const faqs = [
  {
    q: "当サイトにiPhone Airの買取価格は掲載されていますか？",
    a: "本ページには各社の買取価格を掲載しておりません。容量・色・キャリア・状態で分かれ、日々更新されるためです。iPhone Airの買取価格は、「古本市場の買取価格表」と「大黒屋の買取価格表」に掲載しています。Apple Trade Inの最大下取り額（最大108,000円）は、Appleの公式ページの掲載値（2026年12月2日確認）です。",
  },
  {
    q: "iPhone AirにSIMカードは入っていますか？",
    a: "Appleの識別ページでは、iPhone Airは「SIMトレイはありません」と記載されています。物理的なSIMカードを抜く手順はなく、代わりにeSIMプロファイルを消去します。通信事業者へのサービスの転送については、ご契約の通信事業者にご相談ください。",
  },
  {
    q: "ワイモバイルやUQ mobileで買ったiPhone Airは、どのキャリアで申し込みますか？",
    a: "ゲオは、Y!mobileのSIMロック解除済み・SIMロックなし端末は「SoftBank」、UQ mobileの端末は「au」で申し込むよう案内しています（2026年12月2日確認）。ほかの社の扱いは、各社の公式サイトでご確認ください。",
  },
  {
    q: "未開封のiPhone Airを売る場合は、どの価格を見ればよいですか？",
    a: "ネットオフの高価買取リストは未開封品の価格、ゲオの価格一覧は「未使用」の金額で示されています。開封済みの端末は、ネットオフでは減額率、ゲオでは「中古」の幅で示されます。",
  },
];

export default function IphoneAirPage() {
  return (
    <>
      <JsonLd data={articleLd} />
      <JsonLd data={faqPageLd(faqs)} />
      <Breadcrumbs
        items={[
          { name: "ホーム", path: "/" },
          { name: "iPhoneの買取", path: "/iphone/" },
          { name: "iPhone Airの買取", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">IPHONE AIR</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          iPhone Airの買取｜eSIMのみの端末を売る前の手順と、各社の価格の示し方
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          iPhone Airは2025年発売の機種で、SIMトレイがなくeSIMのみで使用します。そのため、売る前の準備ではSIMカードを抜くかわりに、eSIMプロファイルを消去する必要があります。本ページでは、Appleの識別ページと売却前の案内、ゲオ・ネットオフ・Apple Trade Inの公式ページを{CHECKED}に開いて確認した内容で、モデルの確認方法と価格の示し方、売る前の手順を整理しています。
          iPhone Airの買取価格は、
          <Link href="/kaitori/furuichi/" className="text-vermilion underline underline-offset-4">古本市場の買取価格表</Link>
          と
          <Link href="/kaitori/daikoku-mobile/" className="text-vermilion underline underline-offset-4">大黒屋の買取価格表</Link>
          に掲載しています。
        </p>

        <section className="mt-10 border-2 border-vermilion bg-chalk-warm p-6">
          <h2 className="font-display text-lg text-steel-900">ゲオのiPhone Airの価格一覧は60件。キャリア区分ごとに12件ずつ並びます</h2>
          <p className="mt-3 text-sm leading-loose text-steel-800">
            ゲオの「iPhoneAirの買取価格一覧」の件数と絞り込み項目を当サイトで確認した結果です。容量と色に加えて、購入したキャリアの区分で行が分かれます。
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
            出典：<a href={SRC_GEO_AIR} className="underline" rel="nofollow noopener" target="_blank">ゲオ「iPhoneAirの買取価格一覧」</a>（{CHECKED}確認・当サイト集計）
          </p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">Appleの識別ページに記載されたiPhone Airの仕様</h2>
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
          <h2 className="section-title mb-6">iPhone Airを売る前の手順</h2>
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
            出典：<a href={SRC_BEFORE} className="underline" rel="nofollow noopener" target="_blank">Apple サポート「iPhoneやiPadを売却、譲渡、下取りに出す前にやっておくべきこと」</a>／<a href={SRC_ID} className="underline" rel="nofollow noopener" target="_blank">Apple サポート「iPhoneのモデルを識別する」</a>／<a href={SRC_NETOFF_CRITERIA} className="underline" rel="nofollow noopener" target="_blank">ネットオフ「買取基準と減額目安」</a>（{CHECKED}確認）
          </p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-6">iPhone Airの買取についてよくある質問</h2>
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
              { href: "/iphone/iphone-duo/", label: "iPhone Duoの買取", desc: "折りたたみ端末を売る前の確認" },
              { href: "/iphone/kaitori-kakaku/", label: "iPhoneの買取価格の調べ方", desc: "6社の価格表示と状態ランク・バッテリーの条件" },
              { href: "/iphone/iphone-17/", label: "iPhone 17の買取", desc: "17・17 Pro・17 Pro Max・17eの見分け方" },
              { href: "/iphone/iphone-16/", label: "iPhone 16を売る前の確認事項", desc: "16eとの取り違え・残債・初期化" },
              { href: "/guide/activation-lock/", label: "アクティベーションロックの解除", desc: "「iPhoneを探す」の解除" },
              { href: "/guide/data-shokyo/", label: "売る前のデータ消去の手順", desc: "初期化の順番" },
              { href: "/compare/", label: "掲載サービスの統一比較表", desc: "送料・返送料・入金・データ消去" },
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
