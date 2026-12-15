import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "iPhoneの買取価格の調べ方｜6社の公式の価格表示・状態ランク・減額の条件を比較【2026年12月1日確認】";
const DESC =
  "iPhoneの買取価格は、各社の公式サイトで「未使用・中古の幅」「状態別の価格」「新品未開封の買取率」など異なる形式で公開されています。6社の価格の調べ方、状態ランク、バッテリー最大容量による減額の条件を公式の記載で整理しました（2026年12月1日確認）。";
const PATH = "/iphone/kaitori-kakaku/";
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
  dateModified: "2026-12-01",
  mainEntityOfPage: `${SITE_URL}${PATH}`,
  author: { "@type": "Organization", name: OPERATOR.name },
  publisher: { "@type": "Organization", name: SITE_NAME },
};

type Row = {
  name: string;
  slug: string;
  where: string;
  kind: string;
  rank: string;
  battery: string;
  sources: { label: string; url: string }[];
};

const rows: Row[] = [
  {
    name: "ゲオの買取（スマホ・タブレット）",
    slug: "geo-kaitori",
    where: "「iPhoneの買取価格」ページからシリーズ別・キャリア別に機種を選ぶと、容量・キャリア・色ごとの一覧が表示されます。",
    kind: "1行ごとに「未使用」の価格と「中古」の価格幅（上限〜下限）を表示しています。iPhone 15の一覧で表示された20件を当サイトで確かめたところ、すべて中古の下限が上限のちょうど80%でした。",
    rank: "査定基準のページで「未使用品」「中古品（上限）」「中古品（下限）」「中古品（画面ヒビ）」「ジャンク品」「買取不可」の6区分を公開しています（店頭とは異なる場合ありと記載）。",
    battery: "電池パックの膨張（画面の盛り上がり）はジャンク品、パネル浮き・厚み2倍以上の膨張は買取不可の区分です。",
    sources: [
      { label: "ゲオ「iPhoneの買取価格」", url: "https://buymobile.geo-online.co.jp/iPhone/" },
      { label: "ゲオ「査定基準について」", url: "https://buymobile.geo-online.co.jp/guide/assessment-standard.html" },
    ],
  },
  {
    name: "ネットオフ スマホ買取",
    slug: "netoff",
    where: "機種ページで「状態を教えてください」の5区分（未開封品／美品 キズなし／使用感小 画面キズなし／キズあり／目立つキズあり）を選ぶと価格が表示されます。",
    kind: "表示価格は「特典適用後の買取価格」と注記されています。トップページでは機種単位の値上げのお知らせ（例：2026/11/27「iPhone 16eなど60機種」）を、日付を添えて掲載しています。",
    rank: "「買取基準と減額目安」ページで、上限価格（未開封品）からの減額率を公開しています：美品 10〜25%、使用感小 15〜30%、キズあり 25〜40%、目立つキズあり 40〜60%、水没反応・ヒビ・動作不良 60〜80%。",
    battery: "iPhoneはバッテリー最大容量85%以上が上位ランクの条件で、80%を下回る場合や「バッテリー劣化」の表示がある場合は減額率60〜80%（最低保証の対象外）とされています。",
    sources: [
      { label: "ネットオフ「iPhone 13 買取」", url: "https://www.netoff.co.jp/mobilebuy/smartphone/iphone/iphone13/iphone13.html" },
      { label: "ネットオフ「買取基準と減額目安」", url: "https://www.netoff.co.jp/mobilebuy/criteria/" },
    ],
  },
  {
    name: "モバイル一番",
    slug: "mobile-ichiban",
    where: "トップページのメニュー「スマホ買取」に、iPhone Duo・iPhone 18 Pro Maxなどの機種一覧があり、機種ごとの価格ページに進みます。",
    kind: "表示価格は各商品状態におけるSIMロック解除済みの価格と記載されています。",
    rank: "「中古品買取の確認事項」（PDF）でSランク（使用形跡なし・バッテリー容量91%以上）、Aランク（中古美品）、Bランク（使用感はあるが目立つ傷なし）、Cランク（目立つ傷あり）、Dランク（画面割れ・一部機能の不具合）を定義しています。複数の動作不良や画面割れはJランクで、Dランクの価格からさらに減額とされています。",
    battery: "「バッテリの最大容量は81％以上が必要」とされ、81%以下の場合は「Cランクの価格から-10000円」です。iPhone 13シリーズより前の機種は、最大容量による減額はないと記載されています。",
    sources: [
      { label: "モバイル一番 トップページ", url: "https://www.mobile-ichiban.com/" },
      { label: "モバイル一番「中古品買取の確認事項」（PDF）", url: "https://www.mobile-ichiban.com/dldocs/chyukokaitorikakuni2026.pdf" },
    ],
  },
  {
    name: "古本市場（ふるいち）スマホ買取",
    slug: "furuichi",
    where: "スマホ買取サイト「フルモバ」の「買取価格検索」で、デバイス・キャリア・メーカーを選んで検索します。",
    kind: "検索結果は「未使用品買取価格」と「中古品買取価格」の2列で、「表内の買取価格は参考価格」「表示価格はキャンペーン適用後の価格」と注記されています。",
    rank: "外装の状態をS（新品・未使用）・A（非常に良い）・B（良い）・C（可）の4段階で判断し、別途、動作検証用のアプリで動作状況も判定すると記載されています。",
    battery: "外装状態・バッテリー状態・ネットワーク利用制限などと合わせて総合的に判断するとされ、バッテリーの数値基準は公式では確認できませんでした。",
    sources: [
      { label: "フルモバ（ふるいち）トップページ", url: "https://furumoba.jp/" },
      { label: "フルモバ 買取価格検索", url: "https://furumoba.jp/search?device=iphone" },
    ],
  },
  {
    name: "大黒屋 携帯買取館",
    slug: "daikoku-mobile",
    where: "携帯買取館のページに「iPhone買取強化中商品」と「買取強化ランキング」の表があり、更新日が付いています（確認時は2026年11月30日更新）。",
    kind: "表は「正規販売店 販売価格（税込）」「新品未開封 買取価格」「買取率」の形式で、新品未開封品の価格です。買取率は正規販売店価格からの率と注記されています。",
    rank: "中古品の状態ランクの区分は公式では確認できませんでした。",
    battery: "「Appleサポート開始済みのお品物は減額」「お色によって価格が異なる場合がある」と注記されています。",
    sources: [{ label: "大黒屋 携帯買取館", url: "https://kaitori.e-daikoku.com/mobile/" }],
  },
  {
    name: "Apple Trade In",
    slug: "apple-trade-in",
    where: "Apple Trade Inのページでデバイスを選び、いくつかの質問に答えると下取り額が提示されます。正確な下取り額の確認にはシリアル番号が必要です。",
    kind: "見積もり額は概算で、実際の下取り額は見積もり額を下回る場合があると記載されています。還元は購入代金の割引またはApple Gift Cardです。",
    rank: "状態は質問への回答で申告し、パートナー会社に届いた後に検査されます。申告と状態が一致しない場合は変更後の下取り額が提示され、承諾するか拒否（デバイスは返却）を選べます。",
    battery: "新しいデバイスの受け取りから14日以内にパートナー会社へ到着する必要があります。バッテリーの数値基準は公式では確認できませんでした。",
    sources: [{ label: "Apple Trade In", url: "https://www.apple.com/jp/shop/trade-in" }],
  },
];

const howTo = [
  {
    t: "機種名・容量・キャリアを正確に特定する",
    d: "どの社も価格は機種・容量・キャリア（SIMフリーを含む）ごとに分かれています。「設定」→「一般」→「情報」で機種名と容量を確認してから検索すると、別の機種の価格を見てしまう取り違えを避けられます。世代ごとの取り違えやすい点は、iPhoneの世代別ページで整理しています。",
  },
  {
    t: "表示価格が「上限」「未使用」「特典適用後」のどれかを確かめる",
    d: "上の6社だけでも、未使用品の価格、中古の上限〜下限の幅、キャンペーンや特典を含む価格、新品未開封の買取率と、表示の意味が異なります。最も高い数字だけを比べると、実際に受け取る金額とかけ離れることがあります。",
  },
  {
    t: "自分の端末の状態ランクを公式の基準に当てはめる",
    d: "画面の傷の数や本体の傷の目立ち方で区分が決まります。ネットオフのように減額率の幅を公開している社では、未開封品の価格から自分の区分の減額率を差し引くと、おおよその範囲を見積もれます。",
  },
  {
    t: "バッテリーの最大容量を控えておく",
    d: "「設定」→「バッテリー」→「バッテリーの状態」で最大容量を確認できます。ネットオフは85%と80%、モバイル一番は91%と81%を区切りにしており、数値によって区分や減額が変わります。",
  },
  {
    t: "ネットワーク利用制限と「探す」の状態を確認する",
    d: "ネットワーク利用制限が「×」の端末や、アクティベーションロックが残った端末は、多くの社で買取不可です。分割払いの残債がある場合は、完済によって価格が変わることがあると案内している社もあります。",
  },
];

const faqs = [
  {
    q: "当サイトに機種ごとのiPhoneの買取価格は掲載されていますか？",
    a: "本ページには掲載しておりません。iPhone 12〜18シリーズなどの主な機種の買取価格は、「古本市場の買取価格表」と「大黒屋の買取価格表」に、iPhone 11以前の一部の機種は「iPhone 11」・「iPhone XS」・「iPhone XR」・「iPhone 7」などの機種別ページに掲載しています。買取価格は日々更新され、同じ機種でも状態・容量・キャリア・キャンペーンで変わるため、本ページでは各社の公式の価格の調べ方と、減額の条件を整理しています。金額は、各社の公式サイトで最新の表示をご確認ください。",
  },
  {
    q: "公式サイトの買取価格と実際の査定額が違うのはなぜですか？",
    a: "公式の表示が「未使用品」や「中古の上限」の価格である場合、実際の状態に応じて減額されるためです。ネットオフは美品でも上限から10〜25%の減額率を示しており、ゲオの中古価格は上限と下限の幅で表示されています。",
  },
  {
    q: "バッテリーの最大容量は何%以上あればよいですか？",
    a: "社によって区切りが異なります。ネットオフは85%以上を上位ランクの条件とし、80%を下回ると減額率60〜80%です。モバイル一番は81%以下でCランクの価格から10,000円の減額、Sランクは91%以上です（いずれも2026年12月1日確認）。",
  },
  {
    q: "Apple Trade Inの見積もり額は確定額ですか？",
    a: "確定額ではありません。Appleは見積もり額を概算としており、検査で申告と状態が一致しない場合は変更後の額が提示されます。低い額が提示された場合は拒否でき、その場合デバイスは返却されます。",
  },
];

export default function IphoneKaitoriKakakuPage() {
  return (
    <>
      <JsonLd data={articleLd} />
      <JsonLd data={faqPageLd(faqs)} />
      <Breadcrumbs
        items={[
          { name: "ホーム", path: "/" },
          { name: "iPhoneの買取", path: "/iphone/" },
          { name: "iPhoneの買取価格の調べ方", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">IPHONE PRICE LOOKUP</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          iPhoneの買取価格の調べ方｜6社の公式の価格表示と、状態ランク・バッテリーによる減額の条件
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          iPhoneの買取価格は、各社の公式サイトで公開されていますが、表示されている金額の意味は社によって異なります。本ページでは、宅配買取・店頭買取・下取りの6社について、公式サイトで価格をどこでどう調べるか、表示価格が何を指すか、状態ランクとバッテリーによる減額の条件を、{CHECKED}に各社の公式ページを開いて確認した内容で整理しています。機種ごとの金額は日々変わるため、本ページには掲載しておりません。
          iPhone 12〜18シリーズなどの主な機種の買取価格は、
          <Link href="/kaitori/furuichi/" className="text-vermilion underline underline-offset-4">古本市場の買取価格表</Link>
          と
          <Link href="/kaitori/daikoku-mobile/" className="text-vermilion underline underline-offset-4">大黒屋の買取価格表</Link>
          に、iPhone 11以前の一部の機種は
          <Link href="/iphone/iphone-11/" className="text-vermilion underline underline-offset-4">iPhone 11</Link>
          ・
          <Link href="/iphone/iphone-xs/" className="text-vermilion underline underline-offset-4">iPhone XS</Link>
          ・
          <Link href="/iphone/iphone-xr/" className="text-vermilion underline underline-offset-4">iPhone XR</Link>
          ・
          <Link href="/iphone/iphone-7/" className="text-vermilion underline underline-offset-4">iPhone 7</Link>
          などの機種別ページに掲載しています。
        </p>

        <section className="mt-10 border-2 border-vermilion bg-chalk-warm p-6">
          <h2 className="font-display text-lg text-steel-900">6社の価格表示は4つの形式に分かれます</h2>
          <ul className="mt-4 space-y-3">
            {[
              "未使用品の価格と中古品の価格（幅）を並べて表示：ゲオ（中古は上限〜下限。iPhone 15の20件では下限が上限の80%）、古本市場（参考価格）",
              "状態の区分ごとに価格を示す：ネットオフ（5区分を選ぶと表示）、モバイル一番（S〜Dランク）",
              "新品未開封の買取価格と買取率を表示：大黒屋（更新日の表示あり）",
              "質問に答えて見積もり（概算）を出す：Apple Trade In（正確な額はシリアル番号で確認）",
            ].map((c) => (
              <li key={c} className="flex gap-2 text-sm leading-loose text-steel-800">
                <span aria-hidden="true" className="mt-2 inline-block h-2 w-2 shrink-0 bg-vermilion" />
                {c}
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">各社の公式の価格の調べ方と減額の条件</h2>
          <p className="mb-6 max-w-3xl text-sm leading-loose text-steel-600">
            すべて{CHECKED}に公式サイトで確認した内容です。各社の送料・入金・データ消去の条件は、社名のリンク先（当サイトの一次確認ページ）でご確認いただけます。
          </p>
          <div className="space-y-6">
            {rows.map((r) => (
              <div key={r.slug} className="border border-chalk-line bg-chalk-card p-5">
                <h3 className="font-display text-base text-steel-900">
                  <Link href={`/kaitori/${r.slug}/`} className="hover:text-vermilion">{r.name}</Link>
                </h3>
                <div className="mt-3 overflow-x-auto">
                  <table className="spec-table">
                    <tbody>
                      <tr><th className="w-32 md:w-44">価格の調べ方</th><td>{r.where}</td></tr>
                      <tr><th>表示価格の意味</th><td>{r.kind}</td></tr>
                      <tr><th>状態の区分</th><td>{r.rank}</td></tr>
                      <tr><th>バッテリー・その他</th><td>{r.battery}</td></tr>
                    </tbody>
                  </table>
                </div>
                <p className="mt-2 text-xs leading-loose text-steel-500">
                  出典：
                  {r.sources.map((s, i) => (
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
          <h2 className="section-title mb-2">バッテリー最大容量の区切りの比較</h2>
          <p className="mb-5 max-w-3xl text-sm leading-loose text-steel-600">
            数値の基準を公式に記載している2社を、当サイトで同じ表にそろえました。
          </p>
          <div className="overflow-x-auto border border-chalk-line">
            <table className="spec-table">
              <thead>
                <tr>
                  <th>社名</th>
                  <th>上位の区分の条件</th>
                  <th>下回った場合の扱い</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>ネットオフ</td>
                  <td>美品〜キズありは最大容量85%以上（iPhoneのみ）</td>
                  <td>80%を下回る、または「バッテリー劣化」表示ありは減額率60〜80%</td>
                </tr>
                <tr>
                  <td>モバイル一番</td>
                  <td>Sランクは91%以上。中古品は81%以上が必要</td>
                  <td>81%以下はCランクの価格から10,000円減額（iPhone 13シリーズより前の機種は対象外）</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs text-steel-500">出典は上の各社の欄に記載。{CHECKED}確認。</p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-6">公式の価格表示から手取りの目安をつかむ手順</h2>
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
          <h2 className="section-title mb-6">iPhoneの買取価格についてよくある質問</h2>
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
              { href: "/iphone/", label: "iPhoneの買取", desc: "売却前の準備と宅配買取サービスの条件比較" },
              { href: "/compare/", label: "掲載サービスの統一比較表", desc: "送料・返送料・入金・データ消去を同じ基準で比較" },
              { href: "/guide/shitadori-hikaku/", label: "下取りと買取のどちらが得か", desc: "Apple Trade In・キャリア下取り・買取店の違い" },
              { href: "/guide/activation-lock/", label: "アクティベーションロックの解除", desc: "ロックが残ると買取不可になる理由" },
              { href: "/situation/kowareta/", label: "壊れた・起動しないスマホの売却", desc: "画面割れ・水没・バッテリー劣化の場合" },
              { href: "/guide/sumaho-jumyou/", label: "スマホの寿命と買い替えの目安", desc: "平均使用年数とバッテリーの設計上の目安" },
              { href: "/tablet/ipad-pro/", label: "iPad Proの買取", desc: "Wi-Fi・Cellular・キャリア別の価格表と減額の条件" },
              { href: "/iphone/iphone-air/", label: "iPhone Airの買取", desc: "eSIMのみの端末を売る前の手順" },
              { href: "/iphone/iphone-17/", label: "iPhone 17の買取", desc: "4機種の見分け方と、価格を分ける条件" },
              { href: "/iphone/iphone-x/", label: "iPhone Xの買取", desc: "SIMロック解除の有無で分かれる価格帯" },
              { href: "/android/kaitori-kakaku/", label: "スマホ（Android）の買取価格の調べ方", desc: "Androidを含む4社の価格表示と減額の条件" },
              { href: "/tablet/kaitori-kakaku/", label: "iPadの買取価格の調べ方", desc: "4シリーズの価格表の内訳と各社の価格の示し方" },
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
