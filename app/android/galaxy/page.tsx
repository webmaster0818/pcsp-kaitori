import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "Galaxyの買取価格の調べ方｜価格一覧654件のシリーズ別・販路別の内訳と、Samsung公式の買取りサービス【2026年12月5日確認】";
const DESC =
  "Galaxyの買取価格を調べる前に、ゲオの価格一覧654件をシリーズ別・販路別に集計し、型番の形で購入先を見分ける方法を整理しました。Samsung公式の下取り／買取りサービスの条件（Samsungクレジットでの付与・14日以内の発送・Sペンの同梱）と、初期化の前の確認事項も掲載しています（2026年12月5日確認）。";
const PATH = "/android/galaxy/";
const CHECKED = "2026年12月5日";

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
  datePublished: "2026-12-05",
  dateModified: "2026-12-05",
  mainEntityOfPage: `${SITE_URL}${PATH}`,
  author: { "@type": "Organization", name: OPERATOR.name },
  publisher: { "@type": "Organization", name: SITE_NAME },
};

const SRC = {
  geo: { label: "ゲオ「Galaxy」の買取価格の検索結果", url: "https://buymobile.geo-online.co.jp/mitsumori/?search1=Galaxy" },
  ti: { label: "Samsung「Samsung下取り／買取りサービス」", url: "https://www.samsung.com/jp/trade-in/" },
  reset: { label: "Samsung「(Galaxy) 端末を初期化する方法を教えてください。」", url: "https://www.samsung.com/jp/support/mobile-devices/how-to-perform-a-factory-reset-on-your-galaxy-phone/" },
};

const rows0: string[][] = [
  ["Galaxy S", "258件", "S26 Ultra・S26・S26+・S25 Ultra・S25・S24など"],
  ["Galaxy A", "130件", "A25 5G・A57 5G・A20・A23 5G・A30など"],
  ["Galaxy Z Fold", "103件", "Z Fold8 Ultra・Z Fold7・Z Fold8・Z Fold6など"],
  ["Galaxy Z Flip", "80件", "Z Flip8・Z Flip7・Z Flip6など"],
  ["Galaxy Tab", "48件", "Tab S10 FE・Tab S10 FE+・Tab S11 Ultraなど"],
  ["Galaxy Note", "11件", "Note10+・Note20 Ultraなど"],
  ["Galaxy Buds（イヤホン）", "11件", "Buds3・Buds3 Pro・Buds FEなど"],
  ["「画面割れ」の行", "10件", "Z Fold6・Z Fold7・Z Flip7・Z Flip8の容量別（全キャリア共通）"],
  ["その他", "3件", "Galaxy M23 5G・Galaxy View"],
];

const rows1: string[][] = [
  ["その他（SIMフリーなど）", "245件", "SM-F976Qのような「SM-」で始まる型番（208件）"],
  ["au/UQ mobile", "159件", "SCG39のような「SCG」＋数字（132件）、それより前の機種は「SCV」＋数字（25件）"],
  ["docomo", "158件", "SC-51Gのような「SC-」＋2桁＋英字（158件すべて）"],
  ["SoftBank/Y! mobile", "60件", "「SM-」で始まる型番（58件）"],
  ["楽天モバイル", "32件", "「SM-」で始まる型番（29件）"],
];

const rows2: string[][] = [
  ["対象", "Galaxyのスマホ・タブレット・スマートウォッチ（海外モデルは対象外）"],
  ["受け取り方", "査定額相当の「Samsungクレジット」をSamsungアカウントに付与（現金の振り込みではない）"],
  ["Samsungクレジットの期限", "発行日から5年間、Samsungオンラインショップの製品の購入に利用できる"],
  ["発送の期限", "申し込みから14日以内に到着するよう、回収キットでLikewize Japan株式会社へ発送"],
  ["査定", "到着後、通常5営業日以内に査定してメールで連絡。見積もり額と異なる場合は7日以内に合意"],
  ["同梱するもの", "内蔵・付属のSペンは必ず同梱（同梱しない場合は減額）。充電器・ケーブルは不要"],
];

const cards3: { t: string; d: string; href?: string }[] = [
  {
    t: "本体の型番で、購入した販路を確かめる",
    d: "ゲオの一覧では、同じ機種でも販路ごとに行が分かれています。ドコモ版は「SC-」、au版は「SCG」で始まり、ソフトバンク版・楽天モバイル版・SIMフリー版はいずれも「SM-」で始まる型番が中心でした。「SM-」の端末は購入先もあわせて確認してください。",
    href: "/android/youryou-kakunin/",
  },
  {
    t: "SamsungアカウントとGoogleアカウントからサインアウトする",
    d: "Samsungは、アカウントにサインインしたまま初期化すると端末にロックがかかり起動できなくなるおそれがあるとして、事前のサインアウトを案内しています。Googleアカウントをサインアウトせずに初期化すると、サインインの情報が残る可能性があるとも記載されています。",
    href: "/guide/google-account-android/",
  },
  {
    t: "端末リモート追跡をオフにしてから初期化する",
    d: "Samsungの下取り／買取りのFAQでは、［設定］→［セキュリティおよびプライバシー］→［紛失したデバイスを保護］→［端末リモート追跡］で「この端末の捜索を許可」をオフにする手順が案内されています。初期化は［設定］→［一般管理］→［リセット］→［デバイス全体の初期化］です（Android 13以下は「工場出荷状態に初期化」）。",
    href: "/guide/data-shokyo/",
  },
  {
    t: "Sペン対応機種は、Sペンをそろえる",
    d: "Samsungの買取りでは、スマホ内蔵のSペンやタブレット付属のSペンを同梱しない場合、査定額が減額されます。Sペンを内蔵・付属する機種を売る場合は、Sペンの有無を確かめてください。",
  },
];

const faqs = [
  {
    q: "当サイトにGalaxyの買取価格は掲載されていますか？",
    a: "本ページには買取店の価格を掲載しておりません。状態で分かれ、日々更新されるためです。Galaxy S25・S24・A55 5Gの新品の買取価格は、「大黒屋の買取価格表」に掲載しています。本ページでは、価格一覧のシリーズと販路による行の分かれ方を整理しています。",
  },
  {
    q: "Samsung公式でGalaxyを買い取ってもらえますか？",
    a: "Samsungの「買取りサービス」で、Galaxyのスマホ・タブレット・スマートウォッチを売却できます。新しい製品を購入しなくても利用でき、査定額は次回以降の買い物に使える「Samsungクレジット」として付与されます。海外モデルは対象外です（2026年12月5日確認）。",
  },
  {
    q: "Samsungの下取りと買取りはどう違いますか？",
    a: "下取りは、Samsungオンラインショップで新しい製品を購入する際に利用でき、他社製のデバイスも対象です。査定額は購入に使ったクレジットカードへ返金されます。買取りはGalaxy製品のみが対象で、Samsungクレジットとして付与されます（2026年12月5日確認）。",
  },
  {
    q: "中古の金額は、未使用と比べてどのくらい下がりますか？",
    a: "ゲオの654件のうち618件で、中古の下限は上限の80%でした。未使用と中古の金額の差は機種で異なります（2026年12月5日確認）。",
  },
  {
    q: "画面が割れたGalaxyも売れますか？",
    a: "ゲオの一覧には、Z Fold6・Z Fold7・Z Flip7・Z Flip8の「画面割れ」の行が容量別に10件あり、いずれも「全キャリア共通」でした。Samsungの下取り／買取りでも、画面に傷や割れがあっても査定すると案内されています（2026年12月5日確認）。",
  },
];

const related = [
  { href: "/android/galaxy-z-flip4/", label: "Galaxy Z Flip4の買取", desc: "ドコモ版SC-54Cの修理の負担額とFlip3との違い" },
  { href: "/android/galaxy-s9/", label: "Galaxy S9の買取", desc: "ドコモ版SC-02KとS9+の見分け方" },
  { href: "/android/galaxy-a20/", label: "Galaxy A20の買取", desc: "ドコモ版SC-02Mの32GBとA41との違い" },
  { href: "/android/galaxy-z-flip5/", label: "Galaxy Z Flip5の買取", desc: "ドコモ版SC-54Dの修理受付の期限とFlip4との違い" },
  { href: "/android/galaxy-note20-ultra/", label: "Galaxy Note20 Ultraの買取", desc: "ドコモ版SC-53Aの仕様と修理受付の終了" },
  { href: "/android/galaxy-a21/", label: "Galaxy A21の買取", desc: "ドコモ版SC-42Aの仕様とA20との違い" },
  { href: "/android/galaxy-s26/", label: "Galaxy S26の買取", desc: "ドコモ版SC-51Gの色・容量とS25との違い" },
  { href: "/android/galaxy-z-flip6/", label: "Galaxy Z Flip6の買取", desc: "ドコモ版SC-54Eの修理受付の期限とFlip5との違い" },
  { href: "/android/galaxy-s25-ultra/", label: "Galaxy S25 Ultraの買取", desc: "ドコモ版SC-52Fの容量3種類とS24 Ultraとの違い" },
  { href: "/android/galaxy-s24-ultra/", label: "Galaxy S24 Ultraの買取", desc: "ドコモ版SC-52EのOS更新と修理受付の終了予定" },
  { href: "/android/galaxy-s20/", label: "Galaxy S20の買取", desc: "SC-51A・SCG01の6件が同額の価格の行と修理受付の終了" },
  { href: "/android/galaxy-a51/", label: "Galaxy A51 5Gの買取", desc: "SC-54A・SCG07の価格の行と修理受付の終了" },
  { href: "/android/galaxy-s25/", label: "Galaxy S25の買取", desc: "4つの型番で3段階に分かれる価格の行" },
  { href: "/android/galaxy-s10/", label: "Galaxy S10の買取", desc: "SC-03L・SCV41・SM-G973CとS10+の見分け方" },
  { href: "/android/galaxy-s24/", label: "Galaxy S24の買取", desc: "SC-51E・SCG25・SM-S921Qで分かれる価格の行" },
  { href: "/android/galaxy-s23-ultra/", label: "Galaxy S23 Ultraの買取", desc: "容量で分かれる価格の行とS23・S23 FEとの型番の違い" },
  { href: "/android/galaxy-s22/", label: "Galaxy S22の買取", desc: "SC-51C・SCG13とS22 Ultraの見分け方" },
  { href: "/android/galaxy-z-fold7/", label: "Galaxy Z Fold7の買取", desc: "ドコモ版SC-56Fの容量3種類とFold6との違い" },
  { href: "/android/galaxy-z-fold6/", label: "Galaxy Z Fold6の買取", desc: "容量・型番の価格の行と「画面割れ」の行" },
  { href: "/android/galaxy-z-fold4/", label: "Galaxy Z Fold4の買取", desc: "ドコモ版SC-55C・au版SCG16の価格の行とAndroid 16対応" },
  { href: "/android/galaxy-z-flip3/", label: "Galaxy Z Flip3 5Gの買取", desc: "ドコモ版SC-54B・au版SCG12の価格の行と終了した修理受付" },
  { href: "/android/galaxy-a23/", label: "Galaxy A23 5Gの買取", desc: "4つの販路の価格の行と最後のアップデート" },
  { href: "/android/galaxy-a53/", label: "Galaxy A53 5Gの買取", desc: "3つの型番の価格の行とAndroid 16対応" },
  { href: "/android/galaxy-a55/", label: "Galaxy A55 5Gの買取", desc: "ドコモ版SC-53E・au版SCG27の価格の行とAndroid 17対応" },
  { href: "/android/galaxy-a25/", label: "Galaxy A25 5Gの買取", desc: "ドコモ版SC-53Fの仕様とAndroid 17への更新" },
  { href: "/android/galaxy-a52/", label: "Galaxy A52 5Gの買取", desc: "ドコモ版SC-53Bの価格の行とAndroid 14への対応" },
  { href: "/android/galaxy-a32/", label: "Galaxy A32 5Gの買取", desc: "au版SCG08の価格の行とカタログの仕様" },
  { href: "/android/galaxy-a54/", label: "Galaxy A54 5Gの買取", desc: "ドコモ版SC-53D・au版SCG21の価格の行とAndroid 17対応" },
  { href: "/guide/au-sumaho/", label: "auのスマホの買取", desc: "SIMロック解除の設定変更とネットワーク利用制限" },
  { href: "/guide/softbank-sumaho/", label: "ソフトバンクのスマホの買取", desc: "SIMロック解除の条件とネットワーク利用制限" },
  { href: "/guide/docomo-sumaho/", label: "ドコモのスマホの買取", desc: "SIMロック・ネットワーク利用制限の確認" },
  { href: "/android/", label: "Androidスマホの買取", desc: "メーカーごとの準備と宅配買取サービスの条件" },
];

export default function GalaxyPage() {
  return (
    <>
      <JsonLd data={articleLd} />
      <JsonLd data={faqPageLd(faqs)} />
      <Breadcrumbs
        items={[
          { name: "ホーム", path: "/" },
          { name: "Androidスマホの買取", path: "/android/" },
          { name: "Galaxyの買取価格の調べ方", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">Galaxy</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          Galaxyの買取価格の調べ方｜シリーズ別・販路別の件数と、Samsung公式の買取りサービス
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          Galaxyは、ドコモ・au・ソフトバンク・楽天モバイルとSIMフリーで販売され、買取店の一覧では販路・容量・色ごとに行が分かれています。本ページでは、ゲオとSamsungの公式ページを{CHECKED}に開いて確認した内容と、ゲオの検索結果654件を当サイトで集計した結果を整理しています。買取店の金額は本ページには掲載しておりません。
          Galaxy S25・S24・A55 5Gの新品の買取価格は、
          <Link href="/kaitori/daikoku-mobile/" className="text-vermilion underline underline-offset-4">大黒屋の買取価格表</Link>
          に掲載しています。
        </p>

        <section className="mt-10 border-2 border-vermilion bg-chalk-warm p-6">
          <h2 className="font-display text-lg text-steel-900">ゲオの654件のうち、Galaxy Sシリーズが258件でした</h2>
          <p className="mt-3 max-w-3xl text-sm leading-loose text-steel-800">
            ゲオで「Galaxy」を検索した結果（654件）を、機種名からシリーズ別に当サイトで集計したものです。1件は機種・販路・容量・色の組み合わせです。
          </p>
          <div className="mt-4 overflow-x-auto border border-chalk-line">
            <table className="spec-table">
              <thead>
                <tr><th>シリーズ</th><th>件数</th><th>件数の多かった機種</th></tr>
              </thead>
              <tbody>
                {rows0.map((r) => (
                  <tr key={r[0]}>
                    <th>{r[0]}</th><td>{r[1]}</td><td>{r[2]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 max-w-3xl text-sm leading-loose text-steel-800">
            折りたたみのZ FoldとZ Flipで183件となり、全体の約3割を占めます。機種別では、S26 Ultra（38件）が最も多く、S26（33件）・S25 Ultra（33件）が続きました。
          </p>
          <p className="mt-3 text-xs leading-loose text-steel-500">
            出典：<a href={SRC.geo.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.geo.label}</a>（{CHECKED}確認）
          </p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">販路ごとに、型番の形が分かれていました</h2>
          <p className="mt-3 max-w-3xl text-sm leading-loose text-steel-800">
            同じ654件を、ゲオのキャリアの区分ごとに集計し、機種名に含まれる型番の形を当サイトで分類したものです。
          </p>
          <div className="mt-4 overflow-x-auto border border-chalk-line">
            <table className="spec-table">
              <thead>
                <tr><th>販路の区分</th><th>件数</th><th>多かった型番の形</th></tr>
              </thead>
              <tbody>
                {rows1.map((r) => (
                  <tr key={r[0]}>
                    <th>{r[0]}</th><td>{r[1]}</td><td>{r[2]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 max-w-3xl text-sm leading-loose text-steel-800">
            ドコモ版とau版は型番の形で見分けられますが、ソフトバンク版・楽天モバイル版・SIMフリー版はいずれも「SM-」で始まる型番が中心でした。「その他」の区分には、Galaxy Budsと「画面割れ」の行も含まれます。
          </p>
          <p className="mt-3 text-xs leading-loose text-steel-500">
            出典：<a href={SRC.geo.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.geo.label}</a>（{CHECKED}確認）
          </p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">Samsung公式の買取りは、Samsungクレジットでの受け取りです</h2>
          <p className="mt-3 max-w-3xl text-sm leading-loose text-steel-800">
            Samsungは、オンラインショップで「下取り」と「買取り」の2つのサービスを案内しています。新しい製品を購入せずにGalaxyを売る場合は「買取り」です。
          </p>
          <div className="mt-4 overflow-x-auto border border-chalk-line">
            <table className="spec-table">
              <thead>
                <tr><th>項目</th><th>Samsungの買取りサービスの案内</th></tr>
              </thead>
              <tbody>
                {rows2.map((r) => (
                  <tr key={r[0]}>
                    <th>{r[0]}</th><td>{r[1]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 max-w-3xl text-sm leading-loose text-steel-800">
            回収キットは本人確認書類に記載の住所へ届くため、申し込みの住所と本人確認書類の住所が異なる場合は利用できません。現金で受け取りたい場合は、買取店の宅配買取・店頭買取と比べてください。
          </p>
          <p className="mt-3 text-xs leading-loose text-steel-500">
            出典：<a href={SRC.ti.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.ti.label}</a>（{CHECKED}確認）
          </p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">Galaxyを売る前の手順</h2>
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
            出典：<a href={SRC.reset.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.reset.label}</a>／<a href={SRC.ti.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.ti.label}</a>／<a href={SRC.geo.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.geo.label}</a>（{CHECKED}確認）
          </p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-6">Galaxyの買取についてよくある質問</h2>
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
