import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "VAIOの買取｜ソニー製とVAIO株式会社製の見分け方と、売らない場合の回収窓口【2026年12月5日確認】";
const DESC =
  "VAIOのパソコンを売る前に確認したい、ソニー製とVAIO株式会社製の見分け方、パソコン工房の対象メーカーとゲオの検索結果（VAIO Phoneの2件のみ）、売らない場合のVAIO公式の家庭系パソコンリサイクルの手順を整理しました（2026年12月5日確認）。";
const PATH = "/pc/vaio/";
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
  rec: { label: "VAIO「VAIO株式会社のパソコンリサイクル」", url: "https://vaio.com/pcrecycle/" },
  per: { label: "VAIO「家庭系パソコンリサイクル」", url: "https://vaio.com/pcrecycle/personal/" },
  pck: { label: "パソコン工房「宅配買取」", url: "https://www.pc-koubou.jp/kaitori/re/" },
  geo: { label: "ゲオ「VAIO」の買取価格の検索結果", url: "https://buymobile.geo-online.co.jp/mitsumori/?search1=VAIO" },
  mouse: { label: "マウスコンピューター「パソコン下取りサービス」", url: "https://www.mouse-jp.co.jp/store/campaign/tradein_cp.aspx" },
  w11: {
    label: "Microsoft「Windows 11 にアップグレードできる Surface デバイスはどれですか?」",
    url: "https://support.microsoft.com/ja-jp/surface/drivers-firmware/which-surface-devices-can-be-upgraded-to-windows-11",
  },
};

const rowsMaker: string[][] = [
  ["VAIO株式会社製", "本体底側の機銘板に「VAIO」の表記がある", "VAIOの家庭系パソコンリサイクル（パソコン3R推進協会の受付センター）"],
  ["ソニー株式会社製", "VAIO株式会社製の確認方法に当てはまらないVAIO", "ソニーパソコンリサイクル受付センター"],
];

const rowsGeo: string[][] = [
  ["SIMフリー VAIOPhoneA[16G] シルバー", "VPA0511S"],
  ["VAIO Phone VA-10J[16GB] SIMフリー ブラック", "BMVA10JP"],
];

const steps: { t: string; d: string; href?: string }[] = [
  {
    t: "機銘板でメーカーを確かめる",
    d: "VAIOは、本体底側の機銘板に「VAIO」と表示されているものをVAIO株式会社製パソコンとして案内しています。ソニー株式会社製のVAIOは、売らない場合の回収の申込先が異なります。",
  },
  {
    t: "Windowsのバージョンを確かめる",
    d: "パソコン工房の宅配買取は、Windowsパソコンの対象を「10以降のOS搭載機種」としています。Windows 10のサポートは2025年10月14日に終了しています（Microsoftの案内）。",
    href: "/pc/",
  },
  {
    t: "データを消去する",
    d: "VAIOは、リサイクルに出すパソコンのハードディスクまたはSSD上のデータ消去は、回収前にお客さまの責任で行うことになっていると案内しています。売る場合も、手放す前に初期化しておきます。",
    href: "/guide/pc-storage-shokyo/",
  },
  {
    t: "値段がつかない場合は、メーカーの回収を使う",
    d: "VAIO株式会社製パソコンはPCリサイクルマーク付製品で、リサイクルのために新たな料金負担はないと案内されています。",
  },
];

const faqs = [
  {
    q: "当サイトにVAIOの買取価格は掲載されていますか？",
    a: "買取店の価格は掲載しておりません。状態で分かれ、日々更新されるためです。本ページでは、各社の受付の範囲と、売らない場合の回収の窓口を整理しています。",
  },
  {
    q: "ゲオでVAIOのノートパソコンは売れますか？",
    a: "ゲオのモバイル買取の検索で「VAIO」を検索した結果は2件で、どちらもスマートフォンのVAIO Phoneでした（2026年12月5日確認）。パソコンは、パソコンの買取を受け付けている会社の条件をご確認ください。",
  },
  {
    q: "ソニーのVAIOとVAIO株式会社のVAIOは何が違いますか？",
    a: "VAIO株式会社は、ソニーからPC事業を継承し2014年に設立された会社です。売らない場合の回収は、VAIO株式会社製はVAIOの家庭系パソコンリサイクル、ソニー株式会社製はソニーパソコンリサイクル受付センターに申し込みます（2026年12月5日確認）。",
  },
  {
    q: "VAIOのリサイクルの問い合わせ先はどこですか？",
    a: "VAIOの家庭系パソコンリサイクルの受付窓口は、パソコン3R推進協会内のパソコンリサイクル受付センターです。電話番号は044-540-0576、受付時間は平日10:00〜17:00です（2026年12月5日確認）。",
  },
];

const related = [
  { href: "/pc/", label: "Windows PC・ノートPCの買取", desc: "データ消去の責任と売却前の判断" },
  { href: "/pc/mouse-computer/", label: "マウスコンピューターの買取・下取り", desc: "下取りサービスの条件と家庭系パソコンの回収" },
  { href: "/pc/lenovo/", label: "Lenovo（レノボ）の買取", desc: "PCの受付状況とタブレットの価格一覧の内訳" },
  { href: "/pc/letsnote/", label: "レッツノート（Let's note）の買取", desc: "対象メーカーの記載とリカバリーでのSSD消去" },
  { href: "/guide/pc-storage-shokyo/", label: "PCのストレージ消去", desc: "売却前のデータ消去の方法" },
  { href: "/kaitori/pc-koubou/", label: "パソコン工房買取", desc: "対象・送料・入金の条件" },
  { href: "/situation/kowareta/", label: "壊れた・起動しない端末の売り方", desc: "起動しないPCのデータリスクと処分先" },
];

function Cards({ items, numbered }: { items: { t: string; d: string; href?: string }[]; numbered?: boolean }) {
  return (
    <div className="mt-4 space-y-4">
      {items.map((c, i) => (
        <div key={i} className="border border-chalk-line bg-chalk-card p-5">
          <h3 className="flex items-baseline gap-3 font-display text-base text-steel-900">
            {numbered ? <span className="font-display text-sm tracking-widest2 text-vermilion">{String(i + 1).padStart(2, "0")}</span> : null}
            {c.href ? <Link href={c.href} className="hover:text-vermilion">{c.t}</Link> : c.t}
          </h3>
          <p className="mt-2 text-[13px] leading-loose text-steel-700">{c.d}</p>
        </div>
      ))}
    </div>
  );
}

function Src({ keys }: { keys: (keyof typeof SRC)[] }) {
  return (
    <p className="mt-3 text-xs leading-loose text-steel-500">
      出典：
      {keys.map((k, i) => (
        <span key={k}>
          {i > 0 ? "／" : null}
          <a href={SRC[k].url} className="underline" rel="nofollow noopener" target="_blank">{SRC[k].label}</a>
        </span>
      ))}
      （{CHECKED}確認）
    </p>
  );
}

export default function VaioPage() {
  return (
    <>
      <JsonLd data={articleLd} />
      <JsonLd data={faqPageLd(faqs)} />
      <Breadcrumbs
        items={[
          { name: "ホーム", path: "/" },
          { name: "Windows PC・ノートPCの買取", path: "/pc/" },
          { name: "VAIOの買取", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">VAIO</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          VAIOの買取｜ソニー製とVAIO株式会社製の見分け方と、売らない場合の回収窓口
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          VAIOには、ソニー株式会社が製造したものと、2014年に設立されたVAIO株式会社が製造したものがあります。本ページでは、VAIO、パソコン工房、ゲオの公式ページを{CHECKED}に開いて確認した内容を整理しています。VAIOの買取店の金額は当サイトでは掲載しておりません。
        </p>

        <section className="mt-10 border-2 border-vermilion bg-chalk-warm p-6">
          <h2 className="font-display text-lg text-steel-900">VAIOは、製造した会社によって回収の申込先が分かれます</h2>
          <p className="mt-3 max-w-3xl text-sm leading-loose text-steel-800">
            VAIO株式会社は、ソニーからPC事業を継承し2014年に設立された、長野県安曇野市に本社・工場を置くPCメーカーです。VAIOの家庭系パソコンリサイクルが回収するのはVAIO株式会社製パソコンのみで、ソニー株式会社製のVAIOはソニーパソコンリサイクル受付センターで申し込むよう案内されています。
          </p>
          <div className="mt-4 overflow-x-auto border border-chalk-line">
            <table className="spec-table">
              <thead>
                <tr><th>製造した会社</th><th>見分け方</th><th>売らない場合の回収の申込先</th></tr>
              </thead>
              <tbody>
                {rowsMaker.map((r) => (
                  <tr key={r.join("|")}>
                    <th>{r[0]}</th><td>{r[1]}</td><td>{r[2]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <Src keys={["rec", "per"]} />
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">VAIOのパソコンを扱う買取の窓口</h2>
          <p className="mt-3 max-w-3xl text-sm leading-loose text-steel-800">
            パソコン工房の宅配買取は、買取商品一覧の「Windowsパソコン（10以降のOS搭載機種）」に、SONY・富士通・NEC・東芝・Panasonic・HP・lenovo・ASUS・Acer等を掲載しています。VAIOの名称は一覧にありませんが、末尾は「Acer等」となっています。対象かどうかは、申し込み前にパソコン工房へご確認ください。
          </p>
          <p className="mt-3 max-w-3xl text-sm leading-loose text-steel-800">
            ゲオのモバイル買取で「VAIO」を検索した結果は2件で、どちらもスマートフォンのVAIO Phoneでした。
          </p>
          <div className="mt-4 overflow-x-auto border border-chalk-line">
            <table className="spec-table">
              <thead>
                <tr><th>ゲオの検索結果の機種名</th><th>型番</th></tr>
              </thead>
              <tbody>
                {rowsGeo.map((r) => (
                  <tr key={r.join("|")}>
                    <th>{r[0]}</th><td>{r[1]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 max-w-3xl text-sm leading-loose text-steel-800">
            新しいパソコンをマウスコンピューターで買う場合は、同社の下取りサービスがメーカーを問わずパソコンを引き取ると案内しています（同社Webサイト・電話通販・ダイレクトショップでの注文が対象）。条件は<Link href="/pc/mouse-computer/" className="underline hover:text-vermilion">マウスコンピューターの買取・下取り</Link>のページで整理しています。
          </p>
          <Src keys={["pck", "geo", "mouse"]} />
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">VAIOを売る前の手順</h2>
          <Cards items={steps} numbered />
          <Src keys={["per", "pck", "w11"]} />
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">売らない場合は、VAIOの家庭系パソコンリサイクルを利用できます</h2>
          <p className="mt-3 max-w-3xl text-sm leading-loose text-steel-800">
            申し込みは、パソコン3R推進協会内のパソコンリサイクル受付センターで受け付けています。受付から3〜6日でエコゆうパック伝票が届き、郵便局に引き取りを依頼するか、郵便局へ持ち込みます。回収の際に送料は発生しません。
          </p>
          <p className="mt-3 max-w-3xl text-sm leading-loose text-steel-800">
            梱包はお客さまご自身で行います。破れにくい袋や段ボール箱を使った簡易梱包でよく、無梱包では回収できません。購入時に付属のACアダプターなどは回収できますが、取扱説明書・CD-ROM・保証書、プリンターなどの周辺機器は回収の対象外です。
          </p>
          <Src keys={["per"]} />
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-6">VAIOの買取についてよくある質問</h2>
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
