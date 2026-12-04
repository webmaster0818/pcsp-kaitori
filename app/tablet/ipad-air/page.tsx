import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "iPad Airの買取｜M4・M3・M2の11インチ／13インチを見分けるモデル番号と、3社の価格ページの掲載範囲【2026年12月2日確認】";
const DESC =
  "iPad AirはM2以降、11インチと13インチの2サイズがあり、買取店の価格ページでは世代・サイズ別に分かれます。Appleのモデル番号、ゲオ・ネットオフ・Mac買取ネットの掲載範囲の違い、Mac買取ネットの価格表308件の内訳と買取できない条件を整理しました（2026年12月2日確認）。";
const PATH = "/tablet/ipad-air/";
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

const models = [
  { m: "iPad Air 13インチ（M4）", y: "2026年", no: "A3461／A3462", geo: "あり", netoff: "あり（第8世代）", mkn: "なし" },
  { m: "iPad Air 11インチ（M4）", y: "2026年", no: "A3459／A3460", geo: "あり", netoff: "あり（第8世代）", mkn: "なし" },
  { m: "iPad Air 13インチ（M3）", y: "2025年", no: "A3268／A3269", geo: "あり", netoff: "あり（第7世代）", mkn: "なし" },
  { m: "iPad Air 11インチ（M3）", y: "2025年", no: "A3266／A3267", geo: "あり", netoff: "あり（第7世代）", mkn: "なし" },
  { m: "iPad Air 13インチ（M2）", y: "2024年", no: "A2898／A2899", geo: "あり", netoff: "あり（第6世代）", mkn: "なし" },
  { m: "iPad Air 11インチ（M2）", y: "2024年", no: "A2902／A2903", geo: "あり", netoff: "あり（第6世代）", mkn: "あり（「iPad Air 6 11インチ」80件）" },
  { m: "iPad Air（第5世代）", y: "2022年", no: "A2588／A2589・A2591", geo: "あり", netoff: "あり", mkn: "あり（50件）" },
];

const mknRows = [
  { k: "掲載件数", v: "308件（第1世代〜「iPad Air 6 11インチ」の6世代）" },
  { k: "Wi-Fiモデル", v: "60件" },
  { k: "Wi-Fi + Cellularモデル", v: "248件（SoftBank・au・docomo・SIMフリーが各62件）" },
  { k: "世代別の件数", v: "第1世代 38件／2 60件／3 30件／第4世代 50件／第5世代 50件／6 11インチ 80件" },
  { k: "新品と中古品の上限金額が異なる行", v: "0件（308件すべてで同じ金額）" },
];

const companies = [
  {
    name: "Mac買取ネット",
    slug: "mac-kaitori-net",
    d: "「iPad Airの買取価格表」は、型番ごとの行に「新品買取上限金額」と「中古品買取上限金額」を掲載しています。当サイトが数えた308件では、両者はすべて同じ金額でした。最新の行は「iPad Air 6 11インチ」（部品番号MUWC3J/Aなど。ネットオフの「iPad Air M2 11インチ 第6世代」と同じ番号）で、13インチモデルとM3・M4の行はありませんでした。中古品の金額は、Macと共通の状態ランク（N・S・A・B・C・J）で決まります。",
    src: [
      { label: "Mac買取ネット「iPad Airの買取価格表」", url: "https://www.mac-kaitori.net/buy/ipad-air-price" },
      { label: "Mac買取ネット「Macの状態ランクについて」", url: "https://www.mac-kaitori.net/rank" },
    ],
  },
  {
    name: "ネットオフ スマホ買取",
    slug: "netoff",
    d: "iPadの買取ページの「高価買取リスト」は、iPad Airで絞り込めます。M2以降は「iPad Air M4 11インチ 第8世代」のように、チップ・サイズ・世代を並べた表記で、Wi-FiとWi-Fi+Cellularが別の行です。M4は11インチ・13インチとも128GB・256GB・512GB・1TBの4容量の未開封品の価格が表示されていました。減額は「買取基準と減額目安」の減額率で示され、バッテリー最大容量85%以上の条件は「iPhoneのみ」と記載されています。",
    src: [
      { label: "ネットオフ「iPad 買取」", url: "https://www.netoff.co.jp/mobilebuy/tablet/ipad/" },
      { label: "ネットオフ「買取基準と減額目安」", url: "https://www.netoff.co.jp/mobilebuy/criteria/" },
    ],
  },
  {
    name: "ゲオの買取（スマホ・タブレット）",
    slug: "geo-kaitori",
    d: "「iPadの買取価格」ページのiPad Airシリーズは、Air 13ｲﾝﾁ(M4)から9.7ｲﾝﾁ 第1世代までの11の項目に分かれ、M2以降はサイズとチップ、第5世代以前はサイズと世代で表記されています。「買取できない商品について」では、アクティベーションロックされている端末や、データ削除が完全に行われていないiPhone・iPad端末を対象外としています。",
    src: [
      { label: "ゲオ「iPadの買取価格」", url: "https://buymobile.geo-online.co.jp/iPad/" },
      { label: "ゲオ「買取できない商品について」", url: "https://buymobile.geo-online.co.jp/guide/unsalable.html" },
    ],
  },
  {
    name: "Apple Trade In",
    slug: "apple-trade-in",
    d: "iPadの正確な下取り額の確認にはシリアル番号が必要です。見積もり額は概算で、下取り額はデバイスの状態・製造年・モデルなどによって異なると記載されています。検査後に低い額が通知された場合は、承諾または拒否（デバイスは返却）を選べます。",
    src: [{ label: "Apple Trade In", url: "https://www.apple.com/jp/shop/trade-in" }],
  },
];

const checks = [
  {
    t: "11インチか13インチかをモデル番号で確かめる",
    d: "M2以降のiPad Airは同じチップで2サイズがあり、モデル番号が異なります（例：M4の11インチWi-FiモデルはA3459、13インチWi-FiモデルはA3461）。「設定」→「一般」→「情報」で「モデル番号」の右側の部品番号をタップすると、A始まりのモデル番号が表示されます。",
  },
  {
    t: "「第6世代」「6」はM2のこと",
    d: "Appleの識別ページの名称は「iPad Air 11インチ（M2）」ですが、ネットオフは「M2 11インチ 第6世代」、Mac買取ネットは「iPad Air 6 11インチ」と表記しています。M3は「第7世代」、M4は「第8世代」（ネットオフの表記）です。部品番号で照合すると取り違えを防げます。",
  },
  {
    t: "M2以降はeSIMのみ",
    d: "Appleの識別ページでは、M2・M3・M4のiPad Airは「nano-SIMトレイなし、eSIMのみ」、第5世代以前のWi-Fi + Cellularモデルは本体の右側にnano-SIMトレイがあると記載されています。Cellularモデルを売る前には、eSIMの削除やSIMカードの抜き忘れがないかを確認します。",
  },
  {
    t: "価格表に行がない世代は申し込み前に確認する",
    d: "Mac買取ネットの価格表には、2026年12月2日時点でiPad Airの13インチモデルとM3・M4の行がありませんでした。ゲオ・ネットオフの価格ページにはこれらの項目がありました。価格表にない機種を申し込む場合は、対象かどうかを事前に各社にご確認ください。",
  },
  {
    t: "「探す」を解除して初期化する",
    d: "ゲオはアクティベーションロックされている端末と、データ削除が完全に行われていないiPad端末を買取の対象外としています。",
  },
];

const faqs = [
  {
    q: "当サイトにiPad Airの世代ごとの買取価格は掲載されていますか？",
    a: "掲載しておりません。価格は世代・サイズ・接続方式・キャリア・容量・色・状態で分かれ、日々更新されるためです。本ページでは、各社の価格ページの掲載範囲と表記の違い、買取できない条件を整理しています。金額は各社の公式サイトでご確認ください。",
  },
  {
    q: "iPad Air（M2）と「iPad Air 第6世代」は同じ機種ですか？",
    a: "当サイトの確認では、ネットオフの「iPad Air M2 11インチ 第6世代」とMac買取ネットの「iPad Air 6 11インチ」には同じ部品番号（MUWC3J/Aなど）の行がありました。Appleの識別ページでの名称は「iPad Air 11インチ（M2）」です。",
  },
  {
    q: "Cellularモデルはキャリアによって価格表の行が違いますか？",
    a: "Mac買取ネットの価格表では、Cellularモデル248件がSoftBank・au・docomo・SIMフリーの各62件に分かれていました（2026年12月2日、当サイト集計）。購入したキャリア（またはSIMフリー）を控えてから価格表を確認してください。",
  },
  {
    q: "iPad Airのバッテリーの状態で減額されますか？",
    a: "社によります。ネットオフのバッテリー最大容量の数値基準は「iPhoneのみ」です。Appleは、iPadのバッテリーはフル充電サイクル1,000回で本来の容量の最大80%を維持できるよう設計されていると公表しています。",
  },
];

export default function IpadAirPage() {
  return (
    <>
      <JsonLd data={articleLd} />
      <JsonLd data={faqPageLd(faqs)} />
      <Breadcrumbs
        items={[
          { name: "ホーム", path: "/" },
          { name: "iPad・タブレットの買取", path: "/tablet/" },
          { name: "iPad Airの買取", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">IPAD AIR</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          iPad Airの買取｜11インチ／13インチの見分け方と、買取店ごとに異なる価格ページの掲載範囲
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          iPad Airは、2024年のM2から11インチと13インチの2サイズになり、その後M3（2025年）・M4（2026年）が発売されています。買取店の価格ページは世代とサイズで分かれていますが、どこまでの世代を掲載しているかは社によって異なります。本ページでは、Appleの識別ページのモデル番号と、ゲオ・ネットオフ・Mac買取ネットの価格ページの掲載範囲、減額と買取できない条件を、{CHECKED}に各社の公式ページを開いて確認した内容で整理しています。機種ごとの金額は当サイトでは掲載しておりません。
        </p>

        <section className="mt-10 border-2 border-vermilion bg-chalk-warm p-6">
          <h2 className="font-display text-lg text-steel-900">M2以降の6モデルのうち、Mac買取ネットの価格表にあるのは11インチ（M2）だけでした</h2>
          <p className="mt-3 text-sm leading-loose text-steel-800">
            Appleの識別ページの名称とモデル番号（Wi-Fi／Wi-Fi + Cellular）に、3社の価格ページにその項目があるかを当サイトで並べた表です。
          </p>
          <div className="mt-4 overflow-x-auto border border-chalk-line">
            <table className="spec-table">
              <thead>
                <tr>
                  <th>Appleの名称</th>
                  <th>発売年</th>
                  <th>モデル番号</th>
                  <th>ゲオ</th>
                  <th>ネットオフ</th>
                  <th>Mac買取ネット</th>
                </tr>
              </thead>
              <tbody>
                {models.map((r) => (
                  <tr key={r.m}>
                    <td>{r.m}</td>
                    <td>{r.y}</td>
                    <td>{r.no}</td>
                    <td>{r.geo}</td>
                    <td>{r.netoff}</td>
                    <td>{r.mkn}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs text-steel-500">
            出典：<a href="https://support.apple.com/ja-jp/108043" className="underline" rel="nofollow noopener" target="_blank">Apple サポート「iPadのモデルを識別する」</a>／<a href="https://buymobile.geo-online.co.jp/iPad/" className="underline" rel="nofollow noopener" target="_blank">ゲオ「iPadの買取価格」</a>／<a href="https://www.netoff.co.jp/mobilebuy/tablet/ipad/" className="underline" rel="nofollow noopener" target="_blank">ネットオフ「iPad 買取」</a>／<a href="https://www.mac-kaitori.net/buy/ipad-air-price" className="underline" rel="nofollow noopener" target="_blank">Mac買取ネット「iPad Airの買取価格表」</a>（{CHECKED}確認・当サイト作成）
          </p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">Mac買取ネットのiPad Air価格表308件の内訳</h2>
          <p className="mb-6 max-w-3xl text-sm leading-loose text-steel-600">
            価格表の全行を当サイトで数えた結果です。約8割がCellularモデルのキャリア別の行でした。
          </p>
          <div className="overflow-x-auto border border-chalk-line">
            <table className="spec-table">
              <tbody>
                {mknRows.map((r) => (
                  <tr key={r.k}>
                    <th className="w-48 md:w-64">{r.k}</th>
                    <td>{r.v}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs text-steel-500">
            出典：<a href="https://www.mac-kaitori.net/buy/ipad-air-price" className="underline" rel="nofollow noopener" target="_blank">Mac買取ネット「iPad Airの買取価格表」</a>（{CHECKED}確認・当サイト集計）
          </p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">各社の公式の価格の示し方と買取の条件</h2>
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
          <h2 className="section-title mb-6">iPad Airを申し込む前に確認したいこと</h2>
          <div className="space-y-4">
            {checks.map((c, i) => (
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
            出典：<a href="https://support.apple.com/ja-jp/108043" className="underline" rel="nofollow noopener" target="_blank">Apple サポート「iPadのモデルを識別する」</a>／<a href="https://support.apple.com/ja-jp/106343" className="underline" rel="nofollow noopener" target="_blank">Apple サポート「iPhone、iPad、iPod touchのモデル番号を調べる」</a>／<a href="https://www.apple.com/jp/batteries/service-and-recycling/" className="underline" rel="nofollow noopener" target="_blank">Apple「バッテリーの修理とリサイクル」</a>（{CHECKED}確認）
          </p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-6">iPad Airの買取についてよくある質問</h2>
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
              { href: "/tablet/kaitori-kakaku/", label: "iPadの買取価格の調べ方", desc: "4シリーズの価格表の内訳と各社の価格の示し方" },
              { href: "/tablet/ipad-pro/", label: "iPad Proの買取", desc: "Wi-Fi・Cellular・ガラスの種類で分かれる価格表" },
              { href: "/tablet/ipad-mini/", label: "iPad miniの買取", desc: "買取店ごとに異なる世代の呼び名" },
              { href: "/tablet/ipad-air-2/", label: "iPad Air 2の買取", desc: "A1566・A1567の見分け方とオブソリート製品の扱い" },
              { href: "/kaitori/mac-kaitori-net/", label: "Mac買取ネットの一次確認情報", desc: "送料・返送料・入金・データ消去" },
              { href: "/guide/activation-lock/", label: "アクティベーションロックの解除", desc: "「iPadを探す」の解除" },
              { href: "/guide/data-shokyo/", label: "売る前のデータ消去の手順", desc: "iPadの初期化の順番" },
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
