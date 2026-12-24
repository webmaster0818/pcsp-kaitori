import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "スマホ・タブレットの寿命と耐用年数は何年？平均使用年数4.6年と減価償却の年数【2026年12月】";
const DESC =
  "スマホ（携帯電話）の買い替えまでの平均使用年数は4.6年です（内閣府「消費動向調査」令和8年3月実施）。2005年の2.4年からの推移、iPhoneのバッテリーの設計上の目安に加え、会社で使うスマホ・タブレットの減価償却で使う法定耐用年数を、国税庁の耐用年数表で整理しています。";
const PATH = "/guide/sumaho-jumyou/";
const CHECKED = "2026年12月1日";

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
  datePublished: "2026-12-01",
  dateModified: "2026-12-24",
  mainEntityOfPage: `${SITE_URL}${PATH}`,
  author: { "@type": "Organization", name: OPERATOR.name },
  publisher: { "@type": "Organization", name: SITE_NAME },
};

const SRC_CAO = "https://www.esri.cao.go.jp/jp/stat/shouhi/honbun202603.pdf";
const SRC_APPLE_BATTERY = "https://www.apple.com/jp/batteries/service-and-recycling/";
const SRC_APPLE_HEALTH = "https://support.apple.com/ja-jp/101575";
const SRC_APPLE_VINTAGE = "https://support.apple.com/ja-jp/102772";
const SRC_PIXEL = "https://support.google.com/pixelphone/answer/4457705?hl=ja";

/** 内閣府「消費動向調査 令和8年3月実施調査結果」第5表・参考表（二人以上の世帯）から当サイトが抜き出した携帯電話の値 */
const trend = [
  { year: "2005年3月調査", years: "2.4", kosho: "31.2", joui: "49.7" },
  { year: "2010年3月調査", years: "3.4", kosho: "34.0", joui: "37.3" },
  { year: "2015年3月調査", years: "3.6", kosho: "36.5", joui: "40.4" },
  { year: "2020年3月調査", years: "4.9", kosho: "34.4", joui: "31.4" },
  { year: "2022年3月調査", years: "4.6", kosho: "31.8", joui: "35.2" },
  { year: "2023年3月調査", years: "4.4", kosho: "38.7", joui: "30.6" },
  { year: "2024年3月調査", years: "4.5", kosho: "38.0", joui: "27.8" },
  { year: "2025年3月調査", years: "4.3", kosho: "38.7", joui: "24.3" },
  { year: "2026年3月調査", years: "4.6", kosho: "32.4", joui: "25.6" },
];

const otherGoods = [
  { item: "携帯電話", years: "4.6" },
  { item: "電気掃除機", years: "7.4" },
  { item: "パソコン", years: "7.7" },
  { item: "デジタルカメラ", years: "8.1" },
  { item: "テレビ", years: "10.8" },
  { item: "ルームエアコン", years: "13.4" },
];

const limits = [
  {
    t: "バッテリー：iPhone 14以前は500回、iPhone 15以降は1,000回で容量80%が設計上の目安",
    d: "Appleは、iPhone 14以前のモデルのバッテリーを「理想的な条件下でフル充電サイクルを500回繰り返した時に、本来の容量の80%を維持できるように設計」、iPhone 15モデルは同じ条件で1,000回と公表しています。1日1回のフル充電に相当する使い方であれば、500回はおよそ1年半、1,000回はおよそ3年に当たる計算です（当サイトによる換算。実際の充電の仕方や温度で変わります）。",
    src: { label: "Apple「バッテリーの修理とリサイクル」", url: SRC_APPLE_BATTERY },
  },
  {
    t: "バッテリーの状態は「設定」→「バッテリー」→「バッテリーの状態」で確認",
    d: "iPhoneでは、この画面に新品時と比較した「最大容量」が表示されます。劣化が進むと、サービスオプションについての案内が表示される場合があります。バッテリーの劣化は端末そのものの故障ではなく、交換で使い続けられる場合があります。",
    src: { label: "Apple サポート「iPhoneのバッテリーとパフォーマンス」", url: SRC_APPLE_HEALTH },
  },
  {
    t: "ソフトウェアの更新：Pixel 8以降は7年間、Pixel 7シリーズ・6aは5年間",
    d: "Googleは、Pixel 8以降のスマートフォンにアップデートが提供される期間を「米国の Google Store でのデバイス販売開始日から 7 年間」、Pixel 7・7 Pro・7a・6aとPixel Foldを同じく5年間と公表しています。Pixel 6・6 Pro以前は、提供が終了しています（2026年12月24日確認）。期間を過ぎた端末はセキュリティアップデートが届かなくなるため、使い続けられても買い替えを検討する一つの区切りになります。",
    src: { label: "Google Pixel ヘルプ（アップデートの提供期間）", url: SRC_PIXEL },
  },
  {
    t: "修理：Appleは供給停止から5年以上7年未満を「ビンテージ」、7年以上を「オブソリート」と区分",
    d: "Appleは、販売店への供給を停止した日から5年以上7年未満の製品をビンテージ製品、7年以上が経過した製品をオブソリート製品とみなすと案内しています。修理の受付範囲はこの区分で変わるため、画面やバッテリーの修理で延命できるかどうかの目安になります。",
    src: { label: "Apple サポート「ビンテージ製品とオブソリート製品」", url: SRC_APPLE_VINTAGE },
  },
];

const SRC_NTA = "https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/2100.htm";
const SRC_NTA_PDF = "https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/pdf/2100_01.pdf";

/** 国税庁「主な減価償却資産の耐用年数表」の器具・備品（事務機器、通信機器）から、端末に関わる区分を抜き出したもの */
const taxLife = [
  { kubun: "電子計算機：パーソナルコンピュータ（サーバー用を除く）", years: "4年", example: "ノートパソコン、パソコンとして使うタブレット" },
  { kubun: "電子計算機：その他のもの", years: "5年", example: "サーバー用のパソコンなど" },
  { kubun: "電話設備その他の通信機器：デジタル構内交換設備、デジタルボタン電話設備", years: "6年", example: "会社の固定電話の主装置など" },
  { kubun: "電話設備その他の通信機器：その他のもの", years: "10年", example: "通話を主な用途とする携帯電話など" },
];

const sellChecks = [
  {
    t: "動くうちに手放すかを先に決める",
    d: "買取店や下取りでは、起動しない・画面が映らない端末は減額や買取不可になることがあります。買い替えを決めているのであれば、故障する前に手放すほうが選択肢は広がります。故障後の売り方は「壊れた・起動しないスマホやPCの売却」のページで整理しています。",
    href: "/situation/kowareta/",
    label: "壊れた・起動しない端末の売却",
  },
  {
    t: "バッテリーの状態は申告項目になることがある",
    d: "宅配買取の事前見積もりでは、バッテリーの最大容量や膨張の有無を状態の申告に含める業者があります。申告と実機が異なると減額の理由になるため、発送前に「バッテリーの状態」の数値を控えておくと確認がスムーズです。",
    href: "/compare/",
    label: "掲載サービスの統一比較表",
  },
  {
    t: "下取りと買取のどちらに出すか",
    d: "機種変更と同時に手放すならキャリアの下取りやApple Trade In、現金で受け取りたい場合や古い機種は買取店、と還元の形が異なります。",
    href: "/guide/shitadori-hikaku/",
    label: "下取りと買取の違い",
  },
  {
    t: "手放す前のデータ消去と「探す」の解除",
    d: "寿命で買い替える場合も、バックアップ、おサイフケータイ・電子マネーの移行、「探す」の解除、初期化の順で準備します。ロックが残った端末は下取り・買取のどちらでも受け付けられないのが一般的です。",
    href: "/guide/data-shokyo/",
    label: "売る前のデータ消去の手順",
  },
];

const faqs = [
  {
    q: "タブレットの耐用年数は何年ですか？",
    a: "国税庁の耐用年数表に「タブレット」という区分はありません。パソコンと同じ用途で使う端末は「パーソナルコンピュータ（サーバー用を除く）」の4年に当たると考えられます。どの区分になるかは使い方で変わるため、申告の前に税務署または税理士に確認してください。個人が家庭で使う端末には、この年数は関係しません。",
  },
  {
    q: "会社で使うスマホの耐用年数は何年ですか？",
    a: "国税庁の耐用年数表に「スマートフォン」という区分はありません。業務アプリやメールなどパソコンと同じ用途が中心なら4年、通話が中心なら「電話設備その他の通信機器」のその他のもので10年が候補です。取得価額が10万円未満のものは、使い始めた年に全額を必要経費にします（国税庁タックスアンサー No.2100）。",
  },
  {
    q: "スマホは平均で何年使われていますか？",
    a: "内閣府「消費動向調査」（令和8年3月実施）では、2025年4月〜2026年3月に携帯電話（スマートフォンを含む）を買い替えた二人以上の世帯について、買い替え前の端末の平均使用年数は4.6年でした。この値は買い替えをした世帯だけを分母として算出したもので、まだ使い続けている端末は含まれていません。",
  },
  {
    q: "スマホの平均使用年数は長くなっていますか？",
    a: "同じ調査の時系列では、2005年3月調査の2.4年から、2015年3月調査で3.6年、2020年3月調査で4.9年と伸び、その後は4.3〜4.6年で推移しています（2026年3月調査は4.6年）。",
  },
  {
    q: "スマホの買い替え理由で最も多いものは何ですか？",
    a: "2026年3月調査では「その他」41.8%、「故障」32.4%、「上位品目への移行」25.6%、「住居の変更」0.2%です。2005年3月調査では「上位品目への移行」が49.7%と最も多く、新しい機種への乗り換えを理由とする買い替えの割合は下がっています。",
  },
  {
    q: "iPhoneのバッテリーは何年もちますか？",
    a: "Appleは年数ではなく充電回数で目安を示しています。iPhone 14以前はフル充電サイクル500回、iPhone 15以降は1,000回で本来の容量の80%を維持できるよう設計されています（理想的な条件下）。何年に当たるかは充電の頻度によって変わります。",
  },
  {
    q: "寿命が近いスマホでも売れますか？",
    a: "動作し、ロックが解除されていれば、多くの買取店で査定の対象になります。ただし、バッテリーの劣化や画面の不具合は減額の理由になることがあり、起動しない端末は業者によって対応が分かれます。各社の条件は比較表と各社の一次確認ページでご確認ください。",
  },
];

export default function SumahoJumyouGuidePage() {
  return (
    <>
      <JsonLd data={articleLd} />
      <JsonLd data={faqPageLd(faqs)} />
      <Breadcrumbs
        items={[
          { name: "ホーム", path: "/" },
          { name: "スマホの寿命と買い替えの目安", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">LIFESPAN</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          スマホ・タブレットの寿命と耐用年数は何年か｜平均使用年数4.6年と減価償却の年数
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          スマホの「寿命」には、実際に何年で買い替えられているかという統計上の目安と、バッテリーの劣化、ソフトウェアの更新期間、修理の受付期間という端末側の区切りがあります。本ページでは、内閣府の消費動向調査から当サイトが携帯電話の値を抜き出して推移を整理し、端末側の区切りはAppleとGoogleの公式の記載だけで説明しています（確認日：{CHECKED}）。
        </p>

        <section className="mt-10 border-2 border-vermilion bg-chalk-warm p-6">
          <h2 className="font-display text-lg text-steel-900">買い替えまでの平均使用年数は4.6年（2026年3月調査）</h2>
          <ul className="mt-4 space-y-3">
            {[
              "内閣府「消費動向調査」（令和8年3月実施）で、2025年4月〜2026年3月に携帯電話を買い替えた二人以上の世帯の平均使用年数は4.6年でした。調査対象の11品目のなかで最も短い値です。",
              "2005年3月調査の2.4年と比べると約2倍に伸びています。買い替え理由は「故障」32.4%、「上位品目への移行」25.6%で、新しい機種への乗り換えを理由とする割合は2005年の49.7%から下がっています。",
              "会社で使うタブレットの法定耐用年数は、パソコンと同じ用途なら「パーソナルコンピュータ」の4年が目安です。国税庁の表に「タブレット」という区分はありません。",
              "端末側の区切りとしては、iPhoneのバッテリーは500回（iPhone 14以前）または1,000回（iPhone 15以降）のフル充電で容量80%が設計上の目安、Pixelのアップデート提供期間は5年（Pixel 7シリーズ・6a）または7年（Pixel 8以降）と公表されています。",
            ].map((c) => (
              <li key={c} className="flex gap-2 text-sm leading-loose text-steel-800">
                <span aria-hidden="true" className="mt-2 inline-block h-2 w-2 shrink-0 bg-vermilion" />
                {c}
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">携帯電話の平均使用年数と買い替え理由の推移</h2>
          <p className="mb-5 max-w-3xl text-sm leading-loose text-steel-600">
            内閣府の調査結果に掲載されている2005年以降の時系列から、当サイトが携帯電話の値を抜き出したものです（二人以上の世帯）。各年の値は、その前年4月から当年3月までに買い替えた世帯の、買い替え前の端末についての値です。
          </p>
          <div className="overflow-x-auto border border-chalk-line">
            <table className="spec-table">
              <thead>
                <tr>
                  <th>調査時期</th>
                  <th>平均使用年数</th>
                  <th>買い替え理由「故障」</th>
                  <th>買い替え理由「上位品目への移行」</th>
                </tr>
              </thead>
              <tbody>
                {trend.map((r) => (
                  <tr key={r.year}>
                    <td>{r.year}</td>
                    <td>{r.years}年</td>
                    <td>{r.kosho}%</td>
                    <td>{r.joui}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs leading-loose text-steel-500">
            出典：<a href={SRC_CAO} className="underline" rel="nofollow noopener" target="_blank">内閣府 経済社会総合研究所「消費動向調査 令和8年3月実施調査結果」</a>（第5表・主要耐久消費財の買替え状況の推移）。{CHECKED}確認。「平均使用年数」は買い替えをした世帯のみを分母として算出された値で、2026年3月調査の買い替え理由は、ほかに「住居の変更」0.2%、「その他」41.8%です。
          </p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">仕事で使うタブレット・スマホの法定耐用年数</h2>
          <p className="mb-5 max-w-3xl text-sm leading-loose text-steel-600">
            「耐用年数」は、業務用の資産の購入費を何年に分けて経費にするかを決める税務上の年数で、端末が壊れるまでの年数とは別のものです。国税庁の表に「タブレット」「スマートフォン」という区分はないため、使い方に合う区分を選びます。
          </p>
          <div className="overflow-x-auto border border-chalk-line">
            <table className="spec-table">
              <thead>
                <tr>
                  <th>国税庁の表の区分（器具・備品）</th>
                  <th>耐用年数</th>
                  <th>当てはまる端末の例（当サイトの整理）</th>
                </tr>
              </thead>
              <tbody>
                {taxLife.map((r) => (
                  <tr key={r.kubun}>
                    <td>{r.kubun}</td>
                    <td>{r.years}</td>
                    <td>{r.example}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs leading-loose text-steel-500">
            出典：国税庁<a href={SRC_NTA} className="underline" rel="nofollow noopener" target="_blank">「No.2100 減価償却のあらまし」</a>（令和8年4月1日現在法令等）、<a href={SRC_NTA_PDF} className="underline" rel="nofollow noopener" target="_blank">「主な減価償却資産の耐用年数表」</a>（2026年12月17日確認）。端末の例は国税庁の表には書かれていません。区分の判断は税務署または税理士に確認してください。
          </p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">他の耐久消費財との比較</h2>
          <p className="mb-5 max-w-3xl text-sm leading-loose text-steel-600">
            同じ調査（2026年3月調査）の主な品目の平均使用年数です。パソコンは7.7年で、携帯電話より3年以上長く使われています。
          </p>
          <div className="overflow-x-auto border border-chalk-line">
            <table className="spec-table">
              <thead>
                <tr>
                  <th>品目</th>
                  <th>平均使用年数</th>
                </tr>
              </thead>
              <tbody>
                {otherGoods.map((r) => (
                  <tr key={r.item}>
                    <td>{r.item}</td>
                    <td>{r.years}年</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs text-steel-500">出典：同上（第5表）。{CHECKED}確認。</p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-6">端末側の区切り（バッテリー・アップデート・修理）</h2>
          <div className="space-y-4">
            {limits.map((c, i) => (
              <div key={c.t} className="border border-chalk-line bg-chalk-card p-5">
                <h3 className="flex items-baseline gap-3 font-display text-base text-steel-900">
                  <span className="font-display text-sm tracking-widest2 text-vermilion">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {c.t}
                </h3>
                <p className="mt-2 text-[13px] leading-loose text-steel-700">{c.d}</p>
                <p className="mt-2 text-xs text-steel-500">
                  出典：<a href={c.src.url} className="underline" rel="nofollow noopener" target="_blank">{c.src.label}</a>（{CHECKED}確認）
                </p>
              </div>
            ))}
          </div>
          <p className="mt-3 text-xs leading-loose text-steel-500">
            ※ AppleはiPhoneのiOSアップデートの提供年数を公式には示していません。そのため、本ページではiPhoneの更新期間の年数は掲載しておりません。
          </p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-6">寿命を理由に手放す前に確認したいこと</h2>
          <div className="space-y-4">
            {sellChecks.map((c) => (
              <div key={c.t} className="border-l-2 border-vermilion bg-chalk-card p-5">
                <h3 className="font-display text-base text-steel-900">{c.t}</h3>
                <p className="mt-2 text-[13px] leading-loose text-steel-700">{c.d}</p>
                <p className="mt-2 text-xs">
                  <Link href={c.href} className="text-vermilion underline underline-offset-4">{c.label}</Link>
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-6">スマホの寿命についてよくある質問</h2>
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
              { href: "/guide/shitadori-hikaku/", label: "スマホは下取りと買取のどちらが得か", desc: "還元の形と機種変更との関係" },
              { href: "/situation/kowareta/", label: "壊れた・起動しないスマホやPCの売却", desc: "故障後に手放す場合の選択肢" },
              { href: "/guide/pc-jumyou/", label: "パソコンの寿命と買い替えの目安", desc: "平均使用年数7.7年とOS・修理部品の期限" },
              { href: "/guide/data-shokyo/", label: "売る前のデータ消去の手順", desc: "iPhone・Android・Windows・Mac別" },
              { href: "/guide/osaifu-keitai/", label: "おサイフケータイ・電子マネーの移行", desc: "初期化前に済ませる順番" },
              { href: "/iphone/", label: "iPhoneの買取", desc: "売却前の準備と宅配買取サービスの条件" },
              { href: "/android/", label: "Androidスマホの買取", desc: "メーカーごとの準備と条件" },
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
