import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "iPadの買取価格の調べ方｜4シリーズの価格表1,345件の内訳と、各社の価格の示し方・最新機種の掲載状況【2026年12月2日確認】";
const DESC =
  "iPadの買取価格は、社によって「中古品の上限金額」「未開封品の価格」「〜円（上限）」「下取りの見積もり」と示し方が異なります。Mac買取ネットの4シリーズの価格表1,345件の内訳、Apple Trade Inのシリーズ別最大下取り額、無印iPadの世代の見分け方を整理しました（2026年12月2日確認）。";
const PATH = "/tablet/kaitori-kakaku/";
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

const series = [
  { s: "iPad Pro", rows: "583件", cell: "384件", mkn: "iPad Pro 7 11インチ（M4・11インチ）", geo: "Pro 13ｲﾝﾁ (M5)", ati: "最大158,000円" },
  { s: "iPad Air", rows: "308件", cell: "248件", mkn: "iPad Air 6 11インチ（M2・11インチ）", geo: "Air 13ｲﾝﾁ(M4)", ati: "最大94,000円" },
  { s: "iPad mini", rows: "262件", cell: "216件", mkn: "iPad mini 7（A17 Pro）", geo: "mini 8.5ｲﾝﾁ (A20 Pro)", ati: "最大61,000円" },
  { s: "iPad", rows: "192件", cell: "152件", mkn: "iPad 第10世代", geo: "iPad 11ｲﾝﾁ(A16)", ati: "最大57,000円" },
];

const formats = [
  {
    name: "Mac買取ネット",
    slug: "mac-kaitori-net",
    f: "型番ごとに「新品買取上限金額」と「中古品買取上限金額」",
    d: "シリーズごとの価格表（iPad・iPad Air・iPad mini・iPad Pro）に、型番の行ごとに2つの上限金額が並びます。4つの価格表の合計1,345件のうち、新品と中古品の金額が異なる行は106件（iPad Pro 46件・iPad mini 60件）で、iPadとiPad Airの価格表ではすべて同じ金額でした（当サイト集計）。中古品の金額は、状態ランク（N・S・A・B・C・J）で決まります。",
    src: [
      { label: "Mac買取ネット「iPadの買取価格表」", url: "https://www.mac-kaitori.net/buy/ipad-price" },
      { label: "Mac買取ネット「Macの状態ランクについて」", url: "https://www.mac-kaitori.net/rank" },
    ],
  },
  {
    name: "ネットオフ スマホ買取",
    slug: "netoff",
    f: "容量ごとの未開封品の価格と、状態別の減額率",
    d: "iPadの買取ページの「高価買取リスト」は、シリーズで絞り込め、容量ごとに未開封品の価格を表示しています。中古品は「買取基準と減額目安」の4段階の減額率（10〜25%・15〜30%・25〜40%・40〜60%）で示されます。バッテリー最大容量85%以上の条件は「iPhoneのみ」と記載されています。",
    src: [
      { label: "ネットオフ「iPad 買取」", url: "https://www.netoff.co.jp/mobilebuy/tablet/ipad/" },
      { label: "ネットオフ「買取基準と減額目安」", url: "https://www.netoff.co.jp/mobilebuy/criteria/" },
    ],
  },
  {
    name: "ゲオの買取（スマホ・タブレット）",
    slug: "geo-kaitori",
    f: "「〜円」の上限表示（シリーズ・世代別の一覧から）",
    d: "「iPadの買取価格」ページは、iPad mini・iPad Pro・iPad・iPad Airのシリーズごとに世代・サイズ別の項目へ分かれ、「高価買取機種ピックアップ」では「〜137,500円」のように上限の金額が表示されています。アクティベーションロックされている端末や、データ削除が完全に行われていないiPad端末は買取の対象外です。",
    src: [
      { label: "ゲオ「iPadの買取価格」", url: "https://buymobile.geo-online.co.jp/iPad/" },
      { label: "ゲオ「買取できない商品について」", url: "https://buymobile.geo-online.co.jp/guide/unsalable.html" },
    ],
  },
  {
    name: "Apple Trade In",
    slug: "apple-trade-in",
    f: "シリーズ別の最大下取り額と、シリアル番号による見積もり",
    d: "下取りを利用すると新しいiPadが7,000円〜158,000円割引になると記載され、シリーズ別の最大下取り額が示されています（上の表）。正確な下取り額の確認にはシリアル番号が必要で、見積もり額は概算です。実際の額は見積もりを下回る場合があり、検査後に低い額が通知された場合は承諾または拒否（デバイスは返却）を選べます。",
    src: [{ label: "Apple Trade In", url: "https://www.apple.com/jp/shop/trade-in" }],
  },
];

const ipadGens = [
  { m: "iPad（A16）", y: "2025年", no: "A3354／A3355", sim: "eSIMのみ", mkn: "行なし" },
  { m: "iPad（第10世代）", y: "2022年", no: "A2696／A2757", sim: "nano-SIMトレイ（右側）", mkn: "40件" },
  { m: "iPad（第9世代）", y: "2021年", no: "A2602／A2604", sim: "nano-SIMトレイ（右側）", mkn: "20件" },
];

const steps = [
  {
    t: "シリーズと世代をモデル番号で特定する",
    d: "「設定」→「一般」→「情報」で「モデル番号」の右側の部品番号をタップすると、A始まりのモデル番号が表示されます。Appleの識別ページと照らし合わせると、シリーズ・世代・Wi-Fi／Cellularの別が分かります。",
  },
  {
    t: "価格表に自分の世代の行があるかを確かめる",
    d: "上の表のとおり、2026年12月2日時点でMac買取ネットの価格表は、iPad（A16）・iPad Air（M3・M4）・iPad mini（A20 Pro）・iPad Pro（M5）の行がありませんでした。価格表にない場合は、掲載のある社と比べるか、申し込み前に対象かどうかを確認します。",
  },
  {
    t: "Cellularモデルはキャリアの行を選ぶ",
    d: "Mac買取ネットの4つの価格表では、1,345件のうち1,000件がCellularモデルのキャリア別の行でした。購入したキャリア（またはSIMフリー）で金額の行が変わります。",
  },
  {
    t: "未開封の価格か、中古の上限かを区別する",
    d: "ネットオフの高価買取リストは未開封品の価格、Mac買取ネットは中古品の上限金額、ゲオのピックアップは上限の金額です。使用済みのiPadを売る場合は、未開封品の価格からそのまま比べず、各社の状態の基準を確認します。",
  },
  {
    t: "「探す」を解除して初期化してから送る",
    d: "ゲオは、アクティベーションロックされている端末とデータ削除が完全に行われていないiPad端末を対象外としています。",
  },
];

const faqs = [
  {
    q: "当サイトにiPadの機種ごとの買取価格は掲載されていますか？",
    a: "掲載しておりません。価格は世代・接続方式・キャリア・容量・色・状態で分かれ、日々更新されるためです。Apple Trade Inのシリーズ別の最大下取り額は、Appleの公式ページの掲載値（2026年12月2日確認）を記載しています。",
  },
  {
    q: "iPad miniの最大下取り額が、無印のiPadより高いのはなぜですか？",
    a: "Apple Trade Inの公式ページでは、iPad miniが最大61,000円、iPadが最大57,000円と記載されていました（2026年12月2日確認）。理由は公式ページに書かれていません。最大額は最も条件の良い機種の値で、お手元の機種の額はシリアル番号で見積もる必要があります。",
  },
  {
    q: "Mac買取ネットで「新品」と「中古品」の上限金額が同じなのはなぜですか？",
    a: "理由は価格表に書かれていません。当サイトの集計では、4つの価格表1,345件のうち1,239件で同じ金額でした。異なる106件は、iPad mini 7とiPad Proの一部の行でした。",
  },
  {
    q: "無印のiPad（A16）は第11世代と同じですか？",
    a: "Appleの識別ページでの名称は「iPad（A16）」、ゲオの表記は「iPad 11ｲﾝﾁ(A16)」、ネットオフの表記は「iPad 第11世代 (A16)」でした。呼び名が社によって異なるため、モデル番号（Wi-FiモデルはA3354）で照合してください。",
  },
];

export default function TabletKaitoriKakakuPage() {
  return (
    <>
      <JsonLd data={articleLd} />
      <JsonLd data={faqPageLd(faqs)} />
      <Breadcrumbs
        items={[
          { name: "ホーム", path: "/" },
          { name: "iPad・タブレットの買取", path: "/tablet/" },
          { name: "iPadの買取価格の調べ方", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">IPAD PRICE</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          iPadの買取価格の調べ方｜各社の価格の示し方と、価格表にある世代・ない世代
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          iPadの買取価格は、どの社でも同じ形で示されているわけではありません。中古品の上限金額を型番ごとに並べる社、未開封品の価格と減額率を分けて示す社、上限の金額だけを示す社、シリアル番号で見積もる下取りがあります。さらに、最新の世代が価格表に載っているかどうかも社によって異なります。本ページでは、4シリーズ（iPad Pro・iPad Air・iPad mini・iPad）の価格表を当サイトで数えた結果と、4社の価格の示し方を、{CHECKED}に各社の公式ページを開いて確認した内容で整理しています。
        </p>

        <section className="mt-10 border-2 border-vermilion bg-chalk-warm p-6">
          <h2 className="font-display text-lg text-steel-900">4シリーズの価格表は合計1,345件。最新の世代の掲載状況は社によって異なります</h2>
          <p className="mt-3 text-sm leading-loose text-steel-800">
            Mac買取ネットの4つの価格表の件数と最新の行、ゲオの一覧の先頭の項目、Apple Trade Inのシリーズ別の最大下取り額を当サイトで並べた表です。
          </p>
          <div className="mt-4 overflow-x-auto border border-chalk-line">
            <table className="spec-table">
              <thead>
                <tr>
                  <th>シリーズ</th>
                  <th>Mac買取ネットの件数</th>
                  <th>うちCellular</th>
                  <th>Mac買取ネットの最新の行</th>
                  <th>ゲオの一覧の先頭</th>
                  <th>Apple Trade In</th>
                </tr>
              </thead>
              <tbody>
                {series.map((r) => (
                  <tr key={r.s}>
                    <td>{r.s}</td>
                    <td>{r.rows}</td>
                    <td>{r.cell}</td>
                    <td>{r.mkn}</td>
                    <td>{r.geo}</td>
                    <td>{r.ati}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs text-steel-500">
            出典：<a href="https://www.mac-kaitori.net/buy/ipad-price" className="underline" rel="nofollow noopener" target="_blank">Mac買取ネット「iPadの買取価格表」</a>・<a href="https://www.mac-kaitori.net/buy/ipad-air-price" className="underline" rel="nofollow noopener" target="_blank">「iPad Air」</a>・<a href="https://www.mac-kaitori.net/buy/ipad-mini-price" className="underline" rel="nofollow noopener" target="_blank">「iPad mini」</a>・<a href="https://www.mac-kaitori.net/buy/ipad-pro-price" className="underline" rel="nofollow noopener" target="_blank">「iPad Pro」</a>／<a href="https://buymobile.geo-online.co.jp/iPad/" className="underline" rel="nofollow noopener" target="_blank">ゲオ「iPadの買取価格」</a>／<a href="https://www.apple.com/jp/shop/trade-in" className="underline" rel="nofollow noopener" target="_blank">Apple Trade In</a>（{CHECKED}確認・当サイト集計）。最新の行の括弧内は、部品番号をAppleの名称・ネットオフの表記と照合した結果です。
          </p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">4社の価格の示し方</h2>
          <p className="mb-6 max-w-3xl text-sm leading-loose text-steel-600">
            送料・入金・データ消去などの条件は、社名のリンク先（当サイトの一次確認ページ）でご確認いただけます。
          </p>
          <div className="space-y-4">
            {formats.map((c) => (
              <div key={c.slug} className="border border-chalk-line bg-chalk-card p-5">
                <h3 className="font-display text-base text-steel-900">
                  <Link href={`/kaitori/${c.slug}/`} className="hover:text-vermilion">{c.name}</Link>
                  <span className="ml-2 text-xs text-steel-500">{c.f}</span>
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
          <h2 className="section-title mb-2">無印のiPadは、A16が価格表にない社があります</h2>
          <p className="mb-6 max-w-3xl text-sm leading-loose text-steel-600">
            無印のiPadの新しい3世代について、Appleの識別ページのモデル番号（Wi-Fi／Wi-Fi + Cellular）とSIMの方式、Mac買取ネットのiPad価格表（全192件）の件数を並べました。
          </p>
          <div className="overflow-x-auto border border-chalk-line">
            <table className="spec-table">
              <thead>
                <tr>
                  <th>Appleの名称</th>
                  <th>発売年</th>
                  <th>モデル番号</th>
                  <th>SIM</th>
                  <th>Mac買取ネットの行</th>
                </tr>
              </thead>
              <tbody>
                {ipadGens.map((r) => (
                  <tr key={r.m}>
                    <td>{r.m}</td>
                    <td>{r.y}</td>
                    <td>{r.no}</td>
                    <td>{r.sim}</td>
                    <td>{r.mkn}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs text-steel-500">
            出典：<a href="https://support.apple.com/ja-jp/108043" className="underline" rel="nofollow noopener" target="_blank">Apple サポート「iPadのモデルを識別する」</a>／<a href="https://www.mac-kaitori.net/buy/ipad-price" className="underline" rel="nofollow noopener" target="_blank">Mac買取ネット「iPadの買取価格表」</a>（{CHECKED}確認・当サイト集計）。ゲオ・ネットオフの価格ページにはA16の項目がありました。
          </p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-6">iPadの買取価格を調べる手順</h2>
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
            出典：<a href="https://support.apple.com/ja-jp/106343" className="underline" rel="nofollow noopener" target="_blank">Apple サポート「iPhone、iPad、iPod touchのモデル番号を調べる」</a>／<a href="https://support.apple.com/ja-jp/108043" className="underline" rel="nofollow noopener" target="_blank">Apple サポート「iPadのモデルを識別する」</a>（{CHECKED}確認）
          </p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-6">iPadの買取価格についてよくある質問</h2>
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
              { href: "/tablet/", label: "iPad・タブレットの買取", desc: "モデルの見分け方と宅配買取サービスの条件比較" },
              { href: "/tablet/ipad-pro/", label: "iPad Proの買取", desc: "Wi-Fi・Cellular・ガラスの種類で分かれる価格表" },
              { href: "/tablet/ipad-air/", label: "iPad Airの買取", desc: "11インチ／13インチの見分け方と掲載範囲" },
              { href: "/tablet/ipad-mini/", label: "iPad miniの買取", desc: "買取店ごとに異なる世代の呼び名" },
              { href: "/iphone/kaitori-kakaku/", label: "iPhoneの買取価格の調べ方", desc: "6社の価格表示と状態ランク・バッテリーの条件" },
              { href: "/guide/activation-lock/", label: "アクティベーションロックの解除", desc: "「iPadを探す」の解除" },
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
