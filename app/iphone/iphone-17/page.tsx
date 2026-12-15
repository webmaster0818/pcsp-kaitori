import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "iPhone 17の買取｜17・17 Pro・17 Pro Max・17eの見分け方と、ゲオの価格一覧185件で価格が分かれる条件【2026年12月2日確認】";
const DESC =
  "iPhone 17シリーズ4機種の日本のモデル番号と、ゲオの価格一覧185件を当サイトで集計した結果（同じ容量なら色・キャリアで価格が変わらない）、ネットオフのバッテリー基準、Apple Trade Inの最大下取り額を整理しました（2026年12月2日確認）。";
const PATH = "/iphone/iphone-17/";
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
const SRC_TI = "https://www.apple.com/jp/shop/browse/overlay/tradein_landing/iphone_values";
const SRC_GEO = "https://buymobile.geo-online.co.jp/iPhone/";
const SRC_GEO_17 = "https://buymobile.geo-online.co.jp/mitsumori/?model_name=iPhone17";
const SRC_NETOFF_17 = "https://www.netoff.co.jp/mobilebuy/smartphone/iphone/iphone17/iphone17.html";
const SRC_NETOFF_CRITERIA = "https://www.netoff.co.jp/mobilebuy/criteria/";

const models = [
  { name: "iPhone 17", year: "2025年", cap: "256GB・512GB", color: "5色", jp: "A3519", geo: "50件（容量2 × 色5 × キャリア区分5）" },
  { name: "iPhone 17 Pro", year: "2025年", cap: "256GB・512GB・1TB", color: "3色", jp: "A3522", geo: "45件（容量3 × 色3 × キャリア区分5）" },
  { name: "iPhone 17 Pro Max", year: "2025年", cap: "256GB・512GB・1TB・2TB", color: "3色", jp: "A3525", geo: "60件（容量4 × 色3 × キャリア区分5）" },
  { name: "iPhone 17e", year: "2026年", cap: "256GB・512GB", color: "3色", jp: "A3575", geo: "30件（容量2 × 色3 × キャリア区分5）" },
];

const companies = [
  {
    name: "ゲオの買取（スマホ・タブレット）",
    slug: "geo-kaitori",
    d: "「iPhoneの買取価格」の一覧で、iPhone 17シリーズは「iPhone17」「iPhone17 Pro」「iPhone17 Pro Max」「iPhone17e」の4項目に分かれています（iPhone Airは別項目）。各行は「未使用」の金額と「中古」の上限〜下限の幅で表示されます。4機種の185件を当サイトで確かめたところ、同じ機種・同じ容量であれば、色とキャリア区分（docomo・au/UQ mobile・SoftBank/Y! mobile・楽天モバイル・その他）が違っても金額はすべて同じで、中古の下限はどの行も上限のちょうど80%でした。",
    src: [
      { label: "ゲオ「iPhoneの買取価格」", url: SRC_GEO },
      { label: "ゲオ「iPhone17の買取価格一覧」", url: SRC_GEO_17 },
    ],
  },
  {
    name: "ネットオフ スマホ買取",
    slug: "netoff",
    d: "「iPhone 17 買取」のページでは容量（512GB・256GB）と5段階の状態を選ぶと価格が表示され、表示額は未開封品・特典適用後の価格と注記されています。「カラーによる買取価格の違いはございません」と明記されています。未開封品以外は「買取基準と減額目安」の減額率で示され、上位3段階の条件の1つが「バッテリー最大容量が85％以上あるもの（iPhoneのみ）」です。",
    src: [
      { label: "ネットオフ「iPhone 17 買取」", url: SRC_NETOFF_17 },
      { label: "ネットオフ「買取基準と減額目安」", url: SRC_NETOFF_CRITERIA },
    ],
  },
  {
    name: "Apple Trade In",
    slug: "apple-trade-in",
    d: "「iPhoneの下取り額」の一覧では、iPhone 17 Pro Maxは最大183,000円、iPhone 17 Proは最大150,000円、iPhone 17は最大106,000円と記載されています。同じ一覧にiPhone 17eの行はありませんでした。見積もり額は概算で、実際の下取り額は見積もり額を下回る場合があると注記されています。",
    src: [{ label: "Apple「iPhoneの下取り額」", url: SRC_TI }],
  },
];

const steps = [
  {
    t: "4機種のどれかを「設定」で確かめる",
    d: "「設定」→「一般」→「情報」で機種名を確認します。ゲオの一覧では、17・17 Pro・17 Pro Max・17eが別の項目です。17eは2026年発売の機種で、Appleの識別ページでは日本のモデル番号がA3575と、iPhone 17（A3519）とは別の番号です。",
  },
  {
    t: "容量を控える（価格を分ける主な条件）",
    d: "ゲオの185件では、同じ機種なら金額が分かれる条件は容量だけでした。色とキャリア区分の違いでは金額が変わっていません。申し込みの前に、容量を正確に控えておきます。",
  },
  {
    t: "バッテリーの最大容量を確認する",
    d: "ネットオフの基準では、iPhoneは最大容量85%以上が上位3段階の条件で、80%を下回る場合や劣化の表示がある場合は減額率60〜80%（最低保証の対象外）です。「設定」→「バッテリー」で確認できます。",
  },
  {
    t: "サインアウトし、eSIMごと消去する",
    d: "Appleの識別ページでは、iPhone 17シリーズの日本のモデルには4機種ともSIMトレイがありません。Appleは売却・下取りの前に、iCloudとストアからサインアウトし「すべてのコンテンツと設定を消去」で消去するよう案内しており、eSIMを搭載したデバイスでは、デバイスとeSIMプロファイルを消去する選択肢を選ぶよう記載しています。",
  },
];

const faqs = [
  {
    q: "当サイトにiPhone 17の機種ごとの買取価格は掲載されていますか？",
    a: "本ページには各社の買取価格を掲載しておりません。日々更新され、状態でも変わるためです。iPhone 17シリーズの一部の機種・容量の買取価格は、「古本市場の買取価格表」と「大黒屋の買取価格表」に掲載しています。本ページでは、価格を分ける条件（ゲオの一覧では容量）と、各社の価格の示し方を整理しています。Apple Trade Inの最大下取り額は、Appleの公式ページの掲載値（2026年12月2日確認）です。",
  },
  {
    q: "キャリアで買ったiPhone 17は、SIMフリーより安くなりますか？",
    a: "ゲオの「iPhone17」の一覧（50件）では、docomo・au/UQ mobile・SoftBank/Y! mobile・楽天モバイル・その他（SIMフリー）のどの区分でも、同じ容量なら同じ金額でした（2026年12月2日確認）。ほかの社の扱いは各社の公式サイトでご確認ください。分割払いが残っている場合は、ネットワーク利用制限の判定によって扱いが変わる社があります。",
  },
  {
    q: "色によって買取価格は変わりますか？",
    a: "ネットオフは「カラーによる買取価格の違いはございません」と明記しています。ゲオの一覧でも、iPhone 17シリーズ4機種は同じ容量・キャリア区分の中で色による金額の違いはありませんでした（2026年12月2日確認）。",
  },
  {
    q: "iPhone 17eもApple Trade Inで下取りできますか？",
    a: "2026年12月2日に確認したAppleの「iPhoneの下取り額」の一覧には、iPhone 17eの行はありませんでした。対象かどうかは、Apple Trade Inでデバイスを選び、シリアル番号で見積もりを取ってご確認ください。",
  },
];

export default function Iphone17Page() {
  return (
    <>
      <JsonLd data={articleLd} />
      <JsonLd data={faqPageLd(faqs)} />
      <Breadcrumbs
        items={[
          { name: "ホーム", path: "/" },
          { name: "iPhoneの買取", path: "/iphone/" },
          { name: "iPhone 17の買取", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">IPHONE 17</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          iPhone 17の買取｜4機種の見分け方と、価格を分ける条件
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          iPhone 17シリーズは、2025年発売の17・17 Pro・17 Pro Maxと、2026年発売の17eの4機種です。買取店の一覧でも4機種は別の項目になっているため、まず機種と容量を正確に特定することが大切です。本ページでは、Appleの識別ページ、ゲオ・ネットオフ・Apple Trade Inの公式ページを{CHECKED}に開いて確認した内容と、ゲオの価格一覧185件を当サイトで集計した結果をもとに、売る前の確認事項を整理しています。
          iPhone 17シリーズの一部の機種・容量の買取価格は、
          <Link href="/kaitori/furuichi/" className="text-vermilion underline underline-offset-4">古本市場の買取価格表</Link>
          と
          <Link href="/kaitori/daikoku-mobile/" className="text-vermilion underline underline-offset-4">大黒屋の買取価格表</Link>
          に掲載しています。
        </p>

        <section className="mt-10 border-2 border-vermilion bg-chalk-warm p-6">
          <h2 className="font-display text-lg text-steel-900">ゲオの185件では、同じ容量なら色とキャリアで金額は変わりませんでした</h2>
          <p className="mt-3 text-sm leading-loose text-steel-800">
            ゲオの4機種の価格一覧（全ページ）を当サイトで集計した結果です。機種ごとの件数と、Appleの識別ページの日本のモデル番号を掲載しています。どの機種も、同じ容量の行は色・キャリア区分にかかわらず同じ金額で、中古の下限は上限の80%でした。
          </p>
          <div className="mt-4 overflow-x-auto border border-chalk-line">
            <table className="spec-table">
              <thead>
                <tr>
                  <th>機種</th>
                  <th>発売年</th>
                  <th>容量</th>
                  <th>日本のモデル番号</th>
                  <th>ゲオの掲載件数</th>
                </tr>
              </thead>
              <tbody>
                {models.map((m) => (
                  <tr key={m.name}>
                    <td>{m.name}</td>
                    <td>{m.year}</td>
                    <td>{m.cap}</td>
                    <td>{m.jp}</td>
                    <td>{m.geo}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs text-steel-500">
            出典：<a href={SRC_ID} className="underline" rel="nofollow noopener" target="_blank">Apple サポート「iPhoneのモデルを識別する」</a>／<a href={SRC_GEO} className="underline" rel="nofollow noopener" target="_blank">ゲオ「iPhoneの買取価格」</a>の各機種の価格一覧（{CHECKED}確認・当サイト集計）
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
          <h2 className="section-title mb-6">iPhone 17を売る前の手順</h2>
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
          <h2 className="section-title mb-6">iPhone 17の買取についてよくある質問</h2>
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
              { href: "/iphone/iphone-18/", label: "iPhone 18 Pro・Pro Maxの買取", desc: "モデル番号の見分け方と、未使用と中古の差" },
              { href: "/iphone/kaitori-kakaku/", label: "iPhoneの買取価格の調べ方", desc: "6社の価格表示と状態ランク・バッテリーの条件" },
              { href: "/iphone/iphone-air/", label: "iPhone Airの買取", desc: "eSIMのみの端末を売る前の手順" },
              { href: "/iphone/iphone-16/", label: "iPhone 16を売る前の確認事項", desc: "16eとの取り違え・残債・初期化" },
              { href: "/guide/activation-lock/", label: "アクティベーションロックの解除", desc: "「iPhoneを探す」の解除" },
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
