import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "スマホの買取価格の調べ方｜Android（Galaxy・Xperia・AQUOS・Pixel）を含む4社の価格表示と減額の条件【2026年12月2日確認】";
const DESC =
  "スマホの買取価格は、社によって「型番ごとの一覧」「状態グレード別の金額」「未開封品の価格と減額率」など示し方が異なります。ゲオのスマホ一覧8,224件の内訳と、4社の価格の調べ方、Android端末の減額・買取対象外の条件を公式の記載で整理しました（2026年12月2日確認）。";
const PATH = "/android/kaitori-kakaku/";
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

const SRC_GEO_SP = "https://buymobile.geo-online.co.jp/mitsumori/?device=sp";
const SRC_GEO_AND = "https://buymobile.geo-online.co.jp/mitsumori/?device=sp&os=android";
const SRC_NETOFF = "https://www.netoff.co.jp/mobilebuy/";
const SRC_NETOFF_CRITERIA = "https://www.netoff.co.jp/mobilebuy/criteria/";
const SRC_NICO = "https://www.nicosuma.com/sell";
const SRC_NICO_GALAXY = "https://www.nicosuma.com/sell/smartphone/galaxy/galaxy-s22-5g";
const SRC_FURU = "https://furumoba.jp/search?device=android";

const geoRows = [
  { k: "スマホの価格一覧（全体）", v: "8,224件" },
  { k: "うちAndroidのスマホ", v: "4,276件" },
  { k: "Androidのうちキャリア区分「その他」（SIMフリーなど）", v: "2,310件（約54%）" },
  { k: "Androidのうちdocomo", v: "490件" },
  { k: "1行の表示", v: "機種名・容量・キャリア・色と型番（例：SC51C、CPH2523）、「未使用」の金額と「中古」の上限〜下限の幅" },
];

type Row = { name: string; slug: string; where: string; kind: string; android: string; sources: { label: string; url: string }[] };

const rows: Row[] = [
  {
    name: "ゲオの買取（スマホ・タブレット）",
    slug: "geo-kaitori",
    where: "「Android端末」→「スマホ」の一覧で、カラー・容量・キャリアで絞り込むか、機種名で検索します。",
    kind: "1行ごとに「未使用」の金額と「中古」の上限〜下限の幅です。Androidの行には型番が併記され、同じ機種名でもキャリア版・SIMフリー版・MVNO版（例：「mineo版」）が別の行になっています。",
    android: "キャリア区分は docomo・au/UQ mobile・SoftBank/Y! mobile・楽天モバイル・その他 の5つです。",
    sources: [
      { label: "ゲオ「スマホの買取価格一覧」", url: SRC_GEO_SP },
      { label: "ゲオ Androidスマホの一覧", url: SRC_GEO_AND },
    ],
  },
  {
    name: "ネットオフ スマホ買取",
    slug: "netoff",
    where: "トップページの「高価買取リスト」にiPhone・Google Pixel・iPad・Galaxy・AQUOSのタブがあり、機種ページで容量と5段階の状態を選びます。値上げした機種のお知らせを、日付を添えて掲載しています。",
    kind: "表示額は未開封品の価格で、それ以外は「買取基準と減額目安」の減額率（美品10〜25%〜目立つキズあり40〜60%、ヒビ・動作不良60〜80%）で示されます。",
    android: "減額目安は「発売から1年以内のAndroid端末」（iOS端末は2年以内）の目安とされています。バッテリー最大容量の基準は「iPhoneのみ」で、Androidには数値の基準がありません。「おサイフケータイのメモリが残っているもの」「技適マークがないもの」「ルート化等によるシステム改変の形跡があるもの」は買取対象外です。",
    sources: [
      { label: "ネットオフ スマホ買取 トップページ", url: SRC_NETOFF },
      { label: "ネットオフ「買取基準と減額目安」", url: SRC_NETOFF_CRITERIA },
    ],
  },
  {
    name: "にこスマ買取",
    slug: "nicosuma-kaitori",
    where: "スマートフォンをシリーズ（iPhoneを含め26シリーズ。AQUOS・Xperia・Galaxy・OPPO・Pixel・Xiaomiなど）から選び、機種ページで容量ごとの価格を見ます。",
    kind: "金額はA（良品）・B（本体割れ品）・C（機能不良品）の3グレードで表示されます。「キャリア（NTTドコモ、au、ソフトバンクなど）による金額の変更はありません」と明記されています。",
    android: "グレードは「ネットワーク利用制限が×ではない」「本体が割れている」「機能不良がある」の3項目で決まり、アクティベーションロックが解除できない状態は機能不良に含まれます。付属品の有無で金額は変わらず、本体のみで送るよう案内されています。",
    sources: [
      { label: "にこスマ買取 トップページ", url: SRC_NICO },
      { label: "にこスマ買取「Galaxy S22 5Gの買取価格一覧」", url: SRC_NICO_GALAXY },
    ],
  },
  {
    name: "古本市場（ふるいち）スマホ買取",
    slug: "furuichi",
    where: "スマホ買取サイト「フルモバ」の「買取価格検索」で、デバイス・キャリア・メーカーを選ぶか、機種名などを入力して検索します。",
    kind: "検索結果は「未使用品買取価格」と「中古品買取価格」の2列で、「表内の買取価格は参考価格」「表示価格はキャンペーン適用後の価格」と注記されています。",
    android: "外装の状態をS・A・B・Cの4段階で判断し、動作検証用のアプリで動作状況も判定すると記載されています。ネットワーク利用制限の状況によっては買取不可または減額とされています。",
    sources: [{ label: "フルモバ 買取価格検索", url: SRC_FURU }],
  },
];

const howTo = [
  {
    t: "機種名と型番を「設定」で確かめる",
    d: "Androidは同じ機種名でも、キャリア版とSIMフリー版で型番が異なることがあります。ゲオの一覧は型番ごとに行が分かれているため、「設定」の端末情報で型番を控えてから探すと、別の行を見てしまう取り違えを防げます。",
  },
  {
    t: "その社の価格が「未使用」「中古の幅」「グレード別」のどれかを確かめる",
    d: "上の4社だけでも、未開封品の価格と減額率（ネットオフ）、未使用と中古の幅（ゲオ・フルモバ）、3グレードの金額（にこスマ買取）と表示の意味が異なります。いちばん高い数字どうしを比べると、実際の受取額とかけ離れることがあります。",
  },
  {
    t: "キャリアで価格が分かれる社か確かめる",
    d: "にこスマ買取はキャリアで金額を変えないと明記しています。ゲオはキャリア区分ごとに行が分かれ、Androidの行の半分以上は「その他」（SIMフリーなど）の区分でした。",
  },
  {
    t: "おサイフケータイとアカウントを先に片づける",
    d: "ネットオフは、おサイフケータイのメモリが残っている端末と、アカウント・パスワードロックが設定されている端末を買取対象外としています。Googleアカウントの削除とおサイフケータイの手続きは、初期化の前に行います。",
  },
];

const faqs = [
  {
    q: "当サイトにスマホの機種ごとの買取価格は掲載されていますか？",
    a: "本ページには掲載しておりません。AQUOS sense4とsense6・sense6sの買取価格は、「AQUOS sense4」と「AQUOS sense6」のページに、Galaxy・Xperia・AQUOS・arrowsの一部の機種の新品の買取価格は、「大黒屋の買取価格表」に掲載しています。買取価格は日々更新され、同じ機種でも状態・容量・キャリア・型番で変わるためです。本ページでは、各社の公式の価格の調べ方と減額の条件を整理しています。金額は、各社の公式サイトで最新の表示をご確認ください。",
  },
  {
    q: "Androidもバッテリーの状態で減額されますか？",
    a: "ネットオフの基準では、バッテリー最大容量の数値基準は「iPhoneのみ」と記載されています（2026年12月2日確認）。ただし、バッテリー膨張が著しいものは買取対象外です。ほかの社の扱いは各社の公式サイトでご確認ください。",
  },
  {
    q: "iPhoneの買取価格の調べ方は別にありますか？",
    a: "iPhoneは、6社の価格表示と状態ランク、バッテリー最大容量による減額の条件を「iPhoneの買取価格の調べ方」で整理しています。",
  },
  {
    q: "海外版のスマホも買い取ってもらえますか？",
    a: "ネットオフは「技適マークがないもの」を買取対象外としています（2026年12月2日確認）。海外で購入した端末は、お申し込み前に各社の対象条件をご確認ください。",
  },
];

export default function AndroidKaitoriKakakuPage() {
  return (
    <>
      <JsonLd data={articleLd} />
      <JsonLd data={faqPageLd(faqs)} />
      <Breadcrumbs
        items={[
          { name: "ホーム", path: "/" },
          { name: "Androidスマホの買取", path: "/android/" },
          { name: "スマホの買取価格の調べ方", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">SMARTPHONE PRICE</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          スマホの買取価格の調べ方｜Androidを含む4社の価格表示と減額の条件
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          スマホの買取価格は、各社の公式サイトで調べられます。ただし、表示されている金額が未開封品の価格なのか、中古の上限なのか、状態グレードごとの金額なのかは、社によって異なります。特にAndroidは機種と型番が多く、価格の探し方そのものが社ごとに違います。本ページでは、ゲオ・ネットオフ・にこスマ買取・フルモバの公式ページを{CHECKED}に開いて確認した内容と、ゲオのスマホ一覧の件数を当サイトで数えた結果をもとに、価格の調べ方を整理しています。
          AQUOS sense4とsense6・sense6sの買取価格は、
          <Link href="/android/aquos-sense4/" className="text-vermilion underline underline-offset-4">AQUOS sense4</Link>
          と
          <Link href="/android/aquos-sense6/" className="text-vermilion underline underline-offset-4">AQUOS sense6</Link>
          のページに、Galaxy・Xperia・AQUOS・arrowsの一部の機種の新品の買取価格は、
          <Link href="/kaitori/daikoku-mobile/" className="text-vermilion underline underline-offset-4">大黒屋の買取価格表</Link>
          に掲載しています。
        </p>

        <section className="mt-10 border-2 border-vermilion bg-chalk-warm p-6">
          <h2 className="font-display text-lg text-steel-900">ゲオのスマホの価格一覧は8,224件。Androidは4,276件で、半分以上がSIMフリーなどの区分です</h2>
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
            出典：<a href={SRC_GEO_SP} className="underline" rel="nofollow noopener" target="_blank">ゲオ「スマホの買取価格一覧」</a>の件数表示と絞り込み結果（{CHECKED}確認・当サイト集計）
          </p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">4社の価格の調べ方と、Android端末に関わる条件</h2>
          <p className="mb-6 max-w-3xl text-sm leading-loose text-steel-600">
            送料・入金・データ消去などの条件は、社名のリンク先（当サイトの一次確認ページ）でご確認いただけます。
          </p>
          <div className="space-y-4">
            {rows.map((c) => (
              <div key={c.slug} className="border border-chalk-line bg-chalk-card p-5">
                <h3 className="font-display text-base text-steel-900">
                  <Link href={`/kaitori/${c.slug}/`} className="hover:text-vermilion">{c.name}</Link>
                </h3>
                <dl className="mt-3 space-y-2 text-[13px] leading-loose text-steel-700">
                  <div><dt className="font-bold text-steel-900">価格の調べ方</dt><dd>{c.where}</dd></div>
                  <div><dt className="font-bold text-steel-900">表示の意味</dt><dd>{c.kind}</dd></div>
                  <div><dt className="font-bold text-steel-900">Android・状態に関わる条件</dt><dd>{c.android}</dd></div>
                </dl>
                <p className="mt-2 text-xs leading-loose text-steel-500">
                  出典：
                  {c.sources.map((s, i) => (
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
          <h2 className="section-title mb-6">スマホの買取価格を調べる手順</h2>
          <div className="space-y-4">
            {howTo.map((c, i) => (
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
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-6">スマホの買取価格についてよくある質問</h2>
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
              { href: "/iphone/kaitori-kakaku/", label: "iPhoneの買取価格の調べ方", desc: "6社の価格表示と状態ランク・バッテリーの条件" },
              { href: "/android/galaxy-s22/", label: "Galaxy S22の買取", desc: "SC-51C・SCG13の型番と各社の価格の示し方" },
              { href: "/android/oppo-reno9-a/", label: "OPPO Reno9 Aの買取", desc: "A301OP・CPH2523の型番と売る前の準備" },
              { href: "/android/xperia-5-iv/", label: "Xperia 5 IVの買取", desc: "同じ型番XQ-CQ44でも容量で分かれる価格の行" },
              { href: "/android/pixel-9/", label: "Pixel 9の買取", desc: "シリーズ5機種の見分け方" },
              { href: "/android/freetel/", label: "FREETEL（フリーテル）の買取", desc: "価格一覧38件の機種別内訳と型番で行を選ぶ方法" },
              { href: "/android/aquos-wish2/", label: "AQUOS wish2の買取", desc: "SH-51C・SHG08・A204SHの3型番と修理受付" },
              { href: "/android/oppo-reno7-a/", label: "OPPO Reno7 Aの買取", desc: "価格を掲載している会社とSIMスロットの違い" },
              { href: "/guide/google-account-android/", label: "Googleアカウントの削除", desc: "Androidを初期化する前の手順" },
              { href: "/guide/osaifu-keitai/", label: "おサイフケータイ・電子マネーの移行手順", desc: "初期化前に済ませる手続き" },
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
