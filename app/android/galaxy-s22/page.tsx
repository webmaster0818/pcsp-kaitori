import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "Galaxy S22の買取｜ドコモ版SC-51C・au版SCG13とS22 Ultraの見分け方、修理受付の終了予定【2026年12月2日確認】";
const DESC =
  "Galaxy S22は、ゲオの価格一覧13件でドコモ版SC-51C・au版SCG13とS22 Ultraが型番ごとに分かれていました。ドコモの製品サポート情報（発売日・microSD非対応・修理受付の終了予定）と、にこスマ買取・ネットオフの条件を整理しました（2026年12月2日確認）。";
const PATH = "/android/galaxy-s22/";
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

const SRC_DCM = "https://www.docomo.ne.jp/support/product/sc51c/";
const SRC_DCM_SPEC = "https://www.docomo.ne.jp/support/product/sc51c/spec.html";
const SRC_DCM_ULTRA = "https://www.docomo.ne.jp/support/product/sc52c/";
const SRC_GEO = "https://buymobile.geo-online.co.jp/mitsumori/?search1=Galaxy%20S22";
const SRC_NICO = "https://www.nicosuma.com/sell/smartphone/galaxy/galaxy-s22-5g";
const SRC_NETOFF_CRITERIA = "https://www.netoff.co.jp/mobilebuy/criteria/";

const spec = [
  { k: "発売日", v: "2022年4月21日（生産終了）" },
  { k: "製造メーカー", v: "サムスン電子株式会社" },
  { k: "内蔵メモリ", v: "RAM 8GB・ROM 256GB" },
  { k: "外部メモリ（microSD）", v: "非対応" },
  { k: "SIM", v: "nanoSIM" },
  { k: "バッテリー", v: "3,700mAh・取り外し不可" },
  { k: "OS", v: "Android 14（Android 12/13の端末はバージョンアップが必要と記載）" },
  { k: "修理受付", v: "受付可能（2027年9月末で終了予定）" },
];

const geoRows = [
  { k: "掲載件数", v: "13件（「Galaxy S22」で検索・すべて256GB）" },
  { k: "Galaxy S22（docomo）", v: "SC-51C・3件（3色）" },
  { k: "Galaxy S22（au/UQ mobile区分）", v: "SCG13・3件と、「Galaxy S22 X SCG13X」と表記された3件（各3色）" },
  { k: "Galaxy S22 Ultra", v: "SC-52C（docomo）2件・SCG14（au）2件" },
  { k: "金額の分かれ方", v: "Galaxy S22の9件（SC-51C・SCG13・SCG13X）は同じ金額。Ultraの4件は別の、より高い金額。13件とも中古の下限は上限の80%" },
];

const companies = [
  {
    name: "ゲオの買取（スマホ・タブレット）",
    slug: "geo-kaitori",
    d: "機種名で検索すると、Galaxy S22とS22 Ultraが型番ごとの行で表示されます。各行は「未使用」の金額と「中古」の上限〜下限の幅です。Galaxy S22の行はdocomoとau/UQ mobileの区分のみで、楽天モバイル・SoftBank/Y! mobile・その他の区分の行はありませんでした。",
    src: [{ label: "ゲオ「Galaxy S22」の買取価格の検索結果", url: SRC_GEO }],
  },
  {
    name: "にこスマ買取",
    slug: "nicosuma-kaitori",
    d: "「Galaxy S22 5Gの買取価格一覧」は256GBの1行で、A（良品）・B（本体割れ品）・C（機能不良品）の3グレードの金額が表示されます。「Galaxy S22 Ultra 5G」は別の機種ページです。キャリアによる金額の変更はないと明記され、付属品の有無で金額は変わらないため本体のみで送るよう案内されています。",
    src: [{ label: "にこスマ買取「Galaxy S22 5Gの買取価格一覧」", url: SRC_NICO }],
  },
  {
    name: "ネットオフ スマホ買取",
    slug: "netoff",
    d: "「買取基準と減額目安」の減額率は「発売から1年以内のAndroid端末」の目安とされており、2022年発売のGalaxy S22は対象の期間外です。「おサイフケータイのメモリが残っているもの」「各種アカウント・パスワードロックが設定されているもの」「バッテリー膨張が著しいもの」は買取対象外と記載されています。",
    src: [{ label: "ネットオフ「買取基準と減額目安」", url: SRC_NETOFF_CRITERIA }],
  },
];

const steps = [
  {
    t: "S22かS22 Ultraか、型番で確かめる",
    d: "「設定」の端末情報で型番を確認します。ゲオの一覧では、Galaxy S22はSC-51C（docomo）・SCG13（au/UQ mobile区分）で、同じ区分に「Galaxy S22 X SCG13X」と表記された行もあります。S22 UltraはSC-52C（docomo）・SCG14（au）です。UltraはS22と金額が大きく異なるため、取り違えると査定後の条件変更につながります。",
  },
  {
    t: "SIMカードを取り出す（microSDはなし）",
    d: "ドコモの製品サポート情報では、SC-51CはnanoSIMに対応し、microSDには非対応です。SIMカードだけを取り出せば、カードの抜き忘れは起こりません。",
  },
  {
    t: "サムスンとGoogleのアカウントを外してから初期化する",
    d: "Galaxyは、Googleアカウントとは別にサムスンのアカウントに紐づいている場合があります。両方のアカウントを端末から削除し、「端末を探す」の機能をオフにしてから初期化します。おサイフケータイを使っていた場合は、初期化の前に各サービスの機種変更手続きを済ませます。",
  },
  {
    t: "修理してから売るかを、修理受付の期限とあわせて考える",
    d: "ドコモの製品サポート情報では、SC-51Cの修理受付は2027年9月末で終了予定、S22 Ultra（SC-52C）は2027年1月末で終了予定と記載されています。バッテリーは取り外しできず、交換は本体を預けての対応です。",
  },
];

const faqs = [
  {
    q: "当サイトにGalaxy S22の買取価格は掲載されていますか？",
    a: "各社の買取価格は掲載しておりません。日々更新され、型番・状態でも変わるためです。本ページでは、型番による行の分かれ方と、各社の価格の示し方・条件を整理しています。",
  },
  {
    q: "ドコモ版とau版で買取価格は違いますか？",
    a: "ゲオの一覧では、Galaxy S22のSC-51C（docomo）・SCG13・SCG13Xの9件はすべて同じ金額でした（2026年12月2日確認）。にこスマ買取も、キャリアによる金額の変更はないと明記しています。",
  },
  {
    q: "Galaxy S22は今も修理を受け付けていますか？",
    a: "ドコモの製品サポート情報では、Galaxy S22 SC-51Cは「修理受付可能（2027年9月末で終了予定）」と記載されています（2026年12月2日確認）。au版の扱いは、auの案内でご確認ください。",
  },
  {
    q: "画面が割れたGalaxy S22も売れますか？",
    a: "にこスマ買取では、ネットワーク利用制限が「×」でなければ、本体割れはBグレード、電源が入らないなどの機能不良はCグレードとして金額が表示されています（2026年12月2日確認）。",
  },
];

export default function GalaxyS22Page() {
  return (
    <>
      <JsonLd data={articleLd} />
      <JsonLd data={faqPageLd(faqs)} />
      <Breadcrumbs
        items={[
          { name: "ホーム", path: "/" },
          { name: "Androidスマホの買取", path: "/android/" },
          { name: "Galaxy S22の買取", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">GALAXY S22</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          Galaxy S22の買取｜SC-51C・SCG13とS22 Ultraの見分け方と、売る前の準備
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          Galaxy S22は2022年4月21日に発売された機種で、ドコモ版とau版があります。上位機種のGalaxy S22 Ultraと名前が似ているため、買取の申し込みでは型番の確認が欠かせません。本ページでは、ドコモの製品サポート情報、ゲオ・にこスマ買取・ネットオフの公式ページを{CHECKED}に開いて確認した内容と、ゲオの検索結果13件を当サイトで集計した結果をもとに整理しています。
        </p>

        <section className="mt-10 border-2 border-vermilion bg-chalk-warm p-6">
          <h2 className="font-display text-lg text-steel-900">ゲオの13件では、S22の9件は型番が違っても同じ金額、Ultraの4件は別の金額でした</h2>
          <div className="mt-4 overflow-x-auto border border-chalk-line">
            <table className="spec-table">
              <tbody>
                {geoRows.map((r) => (
                  <tr key={r.k}>
                    <th className="w-48 md:w-72">{r.k}</th>
                    <td>{r.v}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs text-steel-500">
            出典：<a href={SRC_GEO} className="underline" rel="nofollow noopener" target="_blank">ゲオ「Galaxy S22」の買取価格の検索結果</a>（{CHECKED}確認・当サイト集計）
          </p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">ドコモの製品サポート情報に記載されたGalaxy S22 SC-51Cの仕様</h2>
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
            出典：<a href={SRC_DCM} className="underline" rel="nofollow noopener" target="_blank">ドコモ「Galaxy S22 SC-51C サポート情報」</a>／<a href={SRC_DCM_SPEC} className="underline" rel="nofollow noopener" target="_blank">同「サービス・機能とスペック」</a>（{CHECKED}確認）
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
          <h2 className="section-title mb-6">Galaxy S22を売る前の手順</h2>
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
            出典：<a href={SRC_DCM} className="underline" rel="nofollow noopener" target="_blank">ドコモ「Galaxy S22 SC-51C サポート情報」</a>／<a href={SRC_DCM_ULTRA} className="underline" rel="nofollow noopener" target="_blank">ドコモ「Galaxy S22 Ultra SC-52C サポート情報」</a>（{CHECKED}確認）
          </p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-6">Galaxy S22の買取についてよくある質問</h2>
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
              { href: "/android/", label: "Androidスマホの買取", desc: "メーカーごとの準備と宅配買取サービスの条件" },
              { href: "/android/kaitori-kakaku/", label: "スマホの買取価格の調べ方", desc: "Androidを含む4社の価格表示と減額の条件" },
              { href: "/android/oppo-reno9-a/", label: "OPPO Reno9 Aの買取", desc: "A301OP・CPH2523の型番と売る前の準備" },
              { href: "/android/galaxy-s10/", label: "Galaxy S10の買取", desc: "SC-03L・SCV41・SM-G973CとS10+の見分け方" },
              { href: "/android/galaxy-s24/", label: "Galaxy S24の買取", desc: "型番と容量で分かれる価格の行" },
              { href: "/android/xperia-5-iv/", label: "Xperia 5 IVの買取", desc: "同じ型番XQ-CQ44でも容量で分かれる価格の行" },
              { href: "/guide/google-account-android/", label: "Googleアカウントの削除", desc: "Androidを初期化する前の手順" },
              { href: "/guide/activation-lock/", label: "端末保護機能（FRP）とロックの解除", desc: "アカウントに紐付くロックの解除方法" },
              { href: "/situation/kowareta/", label: "壊れた・起動しない端末の売り方", desc: "故障品の売り方と処分先" },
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
