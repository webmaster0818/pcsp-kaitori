import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "MacBook Proの買取｜モデルの特定・状態ランク・付属品の減額と、公式の価格表の読み方【2026年12月1日確認】";
const DESC =
  "MacBook Proを売る前に確認したいモデルの特定方法（Apple公式）、バッテリーの設計上の目安、Mac買取ネットの状態ランク（N〜J）と減額対象の付属品、価格表の「上限金額」の意味を公式の記載で整理しました。金額は掲載しておりません（2026年12月1日確認）。";
const PATH = "/mac/macbook-pro/";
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

const SRC_ID = "https://support.apple.com/ja-jp/108052";
const SRC_BATT = "https://www.apple.com/jp/batteries/service-and-recycling/";
const SRC_VINTAGE = "https://support.apple.com/ja-jp/102772";
const SRC_TI = "https://www.apple.com/jp/shop/trade-in";
const SRC_MKN_PRICE = "https://www.mac-kaitori.net/buy/macbook-pro-price";
const SRC_MKN_RANK = "https://www.mac-kaitori.net/rank";

const identify = [
  {
    t: "「このMacについて」でモデル名を確認する",
    d: "Appleは、画面の隅にあるAppleメニューから「このMacについて」を開くとモデル名を確認できると案内しています。MacBook Proは14インチ・16インチのほか、同じ年でもチップ（例：M5、M5 Pro、M5 Max）でモデルが分かれます。Appleの識別ページには、各モデルの機種ID（例：Mac17,7）と部品番号も掲載されています。",
    src: { label: "Apple サポート「MacBook Proのモデルを識別する」", url: SRC_ID },
  },
  {
    t: "買取店の価格表はシリーズ・インチ・CPU・メモリ／ストレージ／カラーで絞り込む",
    d: "Mac買取ネットのMacBook Pro買取価格表は、シリーズ、インチ、CPU、メモリ／ストレージ／カラーを選んで絞り込む形式です。1行ごとに年式（例：Late 2021）、チップ、コア数、メモリ、SSD容量、色、型番（例：MKGT3J/A）が並ぶため、「このMacについて」で確かめた構成と型番を照らし合わせて行を特定します。",
    src: { label: "Mac買取ネット「MacBook Proの買取価格表」", url: SRC_MKN_PRICE },
  },
  {
    t: "下取りの正確な額はシリアル番号で確認する",
    d: "Apple Trade Inでは、Macの正確な下取り額を確認するにはシリアル番号が必要とされています。見積もり額は概算で、実際の下取り額は見積もり額を下回る場合があると記載されています。",
    src: { label: "Apple Trade In", url: SRC_TI },
  },
];

const ranks = [
  { r: "N（新品）", d: "シュリンクがかかったままの新品未開封品。付属品完備で全て未使用。" },
  { r: "S（新中古）", d: "開封済みだが付属品完備で全て未使用。外箱に軽微なスレや汚れがあるもの。" },
  { r: "A（中古品〜非常に良い）", d: "本体・付属品に目立つキズがなく正常動作。使用に支障のある付属品の欠品は1点以内。" },
  { r: "B（中古品〜良い）", d: "キズ・汚れ等の使用感はあるが正常に動作。使用に支障のある付属品の欠品は1点以内。本体が美品でも付属品が複数欠品している場合はB。" },
  { r: "C（中古品〜可）", d: "正常に動作するが、本体に2mm未満のヒビ・角の削れ・小さな凹み・目立つキズ等が1つ以上あるもの。使用に支障のある付属品が全て欠品しているもの、タバコ臭があるものも含む。" },
  { r: "J（故障品〜ジャンク品）", d: "正常動作しないもの。ファームウェアパスワードで初期化できない等で動作確認がとれないもの。2mm以上の割れ・液晶漏れ・液晶ガラス割れ・部品欠落があるもの。" },
];

const faqs = [
  {
    q: "MacBook Proの買取価格は当サイトに掲載されていますか？",
    a: "掲載しておりません。価格は構成と状態で細かく分かれ、日々更新されるためです。本ページでは、公式の価格表の読み方と、状態ランク・付属品による減額の条件を整理しています。金額は各社の公式サイトでご確認ください。",
  },
  {
    q: "Mac買取ネットの価格表の「新品買取上限金額」と「中古品買取上限金額」は何が違いますか？",
    a: "それぞれ新品と中古品の上限の金額です。{CHECKED}にMacBook Proの価格表に表示された172件を当サイトで確かめたところ、170件は新品と中古品の上限金額が同じでした。中古品の実際の金額は、状態ランク（A〜J）と付属品の欠品で決まるため、上限金額だけで判断しないことをおすすめします。",
  },
  {
    q: "電源アダプターがないと減額されますか？",
    a: "Mac買取ネットは、ノートパソコンの「使用に支障のある付属品」として外箱、電源アダプター・電源プラグ・電源コード（純正延長ケーブル）を挙げ、新品購入時に標準付属しているものの欠品を減額の対象としています。欠品の数によって状態ランクも変わります。",
  },
  {
    q: "MacBook Proのバッテリーはどれくらいで劣化しますか？",
    a: "Appleは、MacBookのバッテリーはフル充電サイクルを1,000回繰り返した時に本来の容量の最大80%を維持できるよう設計されていると公表しています。Macノートブックはバッテリーの修理に限り、部品の在庫状況により、最後に販売店へ供給された日から最長10年間まで修理期間が延長される場合があります。",
  },
  {
    q: "会社から支給されたMacBook Proを売れますか？",
    a: "所有権が会社にある端末は、個人では売却できません。また、ファームウェアパスワードやMDMが設定されていると初期化できず、Mac買取ネットの基準ではJランク（故障品〜ジャンク品）の扱いになります。法人端末の処分は、法人向けのページをご参照ください。",
  },
];

export default function MacbookProPage() {
  return (
    <>
      <JsonLd data={articleLd} />
      <JsonLd data={faqPageLd(faqs.map((f) => ({ q: f.q, a: f.a.replace("{CHECKED}", CHECKED) })))} />
      <Breadcrumbs
        items={[
          { name: "ホーム", path: "/" },
          { name: "Mac・MacBookの買取", path: "/mac/" },
          { name: "MacBook Proの買取", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">MACBOOK PRO</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          MacBook Proの買取｜モデルの特定、状態ランクと付属品による減額、公式の価格表の読み方
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          MacBook Proは、画面サイズ・チップ・メモリ・ストレージの組み合わせで買取価格が細かく分かれます。本ページでは、Appleの公式の案内でモデルを特定する方法、Mac専門の買取サービスであるMac買取ネットが公開している状態ランクと付属品の減額条件、価格表の金額が何を指すかを、{CHECKED}に公式ページを開いて確認した内容で整理しています。MacBook Proの買取店の金額は当サイトでは掲載しておりません。
          Appleの最大下取り額は、
          <Link href="/kaitori/apple-trade-in/" className="text-vermilion underline underline-offset-4">Apple Trade Inのページ</Link>
          に掲載しています。
        </p>

        <section className="mt-10 border-2 border-vermilion bg-chalk-warm p-6">
          <h2 className="font-display text-lg text-steel-900">MacBook Proの価格は「構成の特定」と「状態ランク」で決まります</h2>
          <ul className="mt-4 space-y-3">
            {[
              "モデル名は「このMacについて」で確認できます。買取店の価格表は年式・チップ・コア数・メモリ・SSD・色・型番の行で分かれているため、構成を正確に把握することが出発点です。",
              "Mac買取ネットのMacBook Pro価格表の172件のうち170件は、新品と中古品の「上限金額」が同じでした（当サイト集計）。中古品の金額は、N・S・A・B・C・Jの6段階の状態ランクと付属品の欠品で決まります。",
              "同じ172件の内訳は、Apple siliconのモデルが92件、Intelのモデルが80件で、年式はMid 2012からEarly 2026まで掲載されています。画面サイズ別では13インチ56件、14インチ48件、16インチ40件、15インチ28件でした（当サイト集計）。",
              "電源アダプターなどの付属品の欠品は減額の対象で、欠品の数で状態ランクも下がります。ファームウェアパスワードで初期化できない端末はJランク（故障品〜ジャンク品）の扱いです。",
            ].map((c) => (
              <li key={c} className="flex gap-2 text-sm leading-loose text-steel-800">
                <span aria-hidden="true" className="mt-2 inline-block h-2 w-2 shrink-0 bg-vermilion" />
                {c}
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-6">モデルと構成の特定方法</h2>
          <div className="space-y-4">
            {identify.map((c, i) => (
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
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">Mac買取ネットの状態ランク（N〜J）</h2>
          <p className="mb-5 max-w-3xl text-sm leading-loose text-steel-600">
            Mac買取ネットが「Macの状態ランクについて」で公開している6段階を、当サイトで要約したものです。正確な文言は公式ページでご確認ください。
          </p>
          <div className="overflow-x-auto border border-chalk-line">
            <table className="spec-table">
              <thead>
                <tr>
                  <th className="w-44">ランク</th>
                  <th>状態（要約）</th>
                </tr>
              </thead>
              <tbody>
                {ranks.map((r) => (
                  <tr key={r.r}>
                    <td>{r.r}</td>
                    <td>{r.d}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs leading-loose text-steel-500">
            減額対象の付属品（使用に支障のある付属品）は、ノートパソコンの場合、外箱と電源アダプター・電源プラグ・電源コード（純正延長ケーブル）です。新品購入時に標準付属しているものの欠品が対象です。出典：
            <a href={SRC_MKN_RANK} className="underline" rel="nofollow noopener" target="_blank">Mac買取ネット「Macの状態ランクについて」</a>（{CHECKED}確認）
          </p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-6">売る前に確認したいバッテリーと修理期間</h2>
          <div className="space-y-4">
            <div className="border-l-2 border-vermilion bg-chalk-card p-5">
              <h3 className="font-display text-base text-steel-900">バッテリーは1,000回のフル充電で容量80%が設計上の目安</h3>
              <p className="mt-2 text-[13px] leading-loose text-steel-700">
                Appleは、MacBookのバッテリーはフル充電サイクルを1,000回繰り返した時に本来の容量の最大80%を維持できるよう設計されていると公表しています。充放電回数と状態は、査定の申告項目になることがあります。
              </p>
              <p className="mt-2 text-xs text-steel-500">
                出典：<a href={SRC_BATT} className="underline" rel="nofollow noopener" target="_blank">Apple「バッテリーの修理とリサイクル」</a>（{CHECKED}確認）
              </p>
            </div>
            <div className="border-l-2 border-vermilion bg-chalk-card p-5">
              <h3 className="font-display text-base text-steel-900">ビンテージ・オブソリートの区分とバッテリー修理の延長</h3>
              <p className="mt-2 text-[13px] leading-loose text-steel-700">
                Appleは、販売店への供給停止から5年以上7年未満の製品をビンテージ製品、7年以上をオブソリート製品とみなします。Macノートブックはバッテリーの修理に限り、部品の在庫状況によって、最後に販売店へ供給された日から最長10年間まで期間が延長される場合があります。古いMacBook Proを修理して使い続けるか、売却するかを判断する材料になります。
              </p>
              <p className="mt-2 text-xs text-steel-500">
                出典：<a href={SRC_VINTAGE} className="underline" rel="nofollow noopener" target="_blank">Apple サポート「ビンテージ製品とオブソリート製品」</a>（{CHECKED}確認）
              </p>
            </div>
            <div className="border-l-2 border-vermilion bg-chalk-card p-5">
              <h3 className="font-display text-base text-steel-900">「探す」の解除と初期化</h3>
              <p className="mt-2 text-[13px] leading-loose text-steel-700">
                「Macを探す」がオンのままでは、アクティベーションロックにより買取が成立しません。Apple IDからサインアウトし、初期化してから発送します。手順は当サイトのデータ消去のページとアクティベーションロックのページで説明しています。
              </p>
            </div>
          </div>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-6">MacBook Proの買取についてよくある質問</h2>
          <div className="space-y-4">
            {faqs.map((f) => (
              <div key={f.q} className="border border-chalk-line bg-chalk-card p-5">
                <h3 className="flex gap-2 font-display text-base text-steel-900">
                  <span aria-hidden="true" className="text-vermilion">Q.</span>
                  {f.q}
                </h3>
                <p className="mt-3 text-sm leading-loose text-steel-700">{f.a.replace("{CHECKED}", CHECKED)}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-6">関連ページ</h2>
          <ul className="grid gap-3 text-sm md:grid-cols-2">
            {[
              { href: "/mac/", label: "Mac・MacBookの買取", desc: "Macを扱う掲載サービスの条件比較" },
              { href: "/mac/macbook-air/", label: "MacBook Airの買取", desc: "IntelとApple siliconの見分け方と色ごとの価格行" },
              { href: "/mac/imac/", label: "iMacの買取", desc: "年式ごとの最終対応macOSとデスクトップの付属品" },
              { href: "/tablet/ipad-pro/", label: "iPad Proの買取", desc: "Mac買取ネットのiPad Pro価格表の読み方" },
              { href: "/kaitori/mac-kaitori-net/", label: "Mac買取ネットの一次確認情報", desc: "送料・返送料・入金・データ消去" },
              { href: "/kaitori/apple-trade-in/", label: "Apple Trade Inの一次確認情報", desc: "下取りの流れと条件" },
              { href: "/guide/data-shokyo/", label: "売る前のデータ消去の手順", desc: "Macのサインアウトと消去の順番" },
              { href: "/guide/activation-lock/", label: "アクティベーションロックの解除", desc: "「Macを探す」の解除" },
              { href: "/situation/houjin/", label: "法人のPC・スマホの処分・買取", desc: "MDM解除とデータ消去証明" },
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
