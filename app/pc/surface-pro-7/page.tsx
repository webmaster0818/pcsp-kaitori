import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "Surface Pro 7の買取｜価格表9件の構成と、Pro 7+との更新期間の違い【2026年12月5日確認】";
const DESC =
  "Surface Pro 7を売る前に、パソコン工房の価格表9件のCPU・メモリ・ストレージ・色の構成と、Microsoft公式のドライバー・ファームウェアのサービス終了日（Pro 7は2025年10月30日・Pro 7+は2027年1月15日）、Windows 11への対応を確認しました（2026年12月5日確認）。";
const PATH = "/pc/surface-pro-7/";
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
  kb: { label: "パソコン工房「Surface 買取価格表」", url: "https://www.pc-koubou.jp/kaitori/re/microsoft_pricelist.html" },
  life: {
    label: "Microsoft「Surface デバイス ドライバーとファームウェアのライフサイクル」",
    url: "https://learn.microsoft.com/ja-jp/surface/surface-driver-firmware-lifecycle-support",
  },
  w11: {
    label: "Microsoft「Windows 11 にアップグレードできる Surface デバイスはどれですか?」",
    url: "https://support.microsoft.com/ja-jp/surface/drivers-firmware/which-surface-devices-can-be-upgraded-to-windows-11",
  },
  model: { label: "Microsoft「Surface モデルを見つける」", url: "https://support.microsoft.com/ja-jp/surface/models/find-out-which-surface-model-you-have" },
};

const rowsPrice: string[][] = [
  ["Core i3-1005G1", "4GB", "128GB", "VDH-00012", "プラチナ"],
  ["Core i5-1035G4", "8GB", "128GB", "VDV-00014", "プラチナ"],
  ["Core i5-1035G4", "8GB", "256GB", "PUV-00014・PUV-00027", "プラチナ・ブラック"],
  ["Core i5-1035G4", "16GB", "256GB", "PUW-00014", "プラチナ"],
  ["Core i7-1065G7", "16GB", "256GB", "VNX-00014・VNX-00027", "プラチナ・ブラック"],
  ["Core i7-1065G7", "16GB", "512GB", "VAT-00014・VAT-00027", "プラチナ・ブラック"],
];

const rowsLife: string[][] = [
  ["Surface Pro 7", "2019年10月22日", "2025年10月30日（終了）", "対応"],
  ["Surface Pro 7+", "2021年1月15日", "2027年1月15日", "対応"],
];

const steps: { t: string; d: string; href?: string }[] = [
  {
    t: "Pro 7かPro 7+かを確かめる",
    d: "Microsoftは、Surfaceアプリの［デバイス情報］を展開し、［Surface モデル］の横の値を確認する方法を案内しています。Pro 7とPro 7+はドライバー・ファームウェアのサービス終了日が異なります。",
  },
  {
    t: "CPU・メモリ・ストレージと色を確かめる",
    d: "パソコン工房の価格表は、CPU・メモリ・ストレージ・型番・色の組み合わせごとに1行ずつ掲載しています。同じ構成でも、プラチナとブラックで行が分かれています。",
  },
  {
    t: "付属品をそろえる",
    d: "パソコン工房は、傷や付属品の欠品などがある場合、買取価格を減額すると記載しています。",
  },
  {
    t: "データを消去して初期化する",
    d: "Windows PCに共通するデータ消去と初期化の手順は、PCのストレージ消去のページで整理しています。",
    href: "/guide/pc-storage-shokyo/",
  },
];

const faqs = [
  {
    q: "当サイトにSurface Pro 7の買取価格は掲載されていますか？",
    a: "本ページには買取店の価格を掲載しておりません。状態で分かれ、日々更新されるためです。Surface Pro 7のパソコン工房の買取上限価格は、「Surfaceの買取のページ」に掲載しています。本ページでは、価格表に掲載されている構成と、更新期間の情報を整理しています。",
  },
  {
    q: "Surface Pro 7はWindows 11にできますか？",
    a: "Microsoftの「Windows 11 にアップグレードできる Surface モデル」に、Surface Pro 7とSurface Pro 7+が掲載されています。セキュアブートなどほかの要件は、PC正常性チェックアプリで確認するよう案内されています（2026年12月5日確認）。",
  },
  {
    q: "ドライバーとファームウェアの更新が終わったSurface Pro 7は使えなくなりますか？",
    a: "Microsoftは、デバイスのサービス期間の終了後も、Windowsのライフサイクルポリシーに従ってWindowsの機能とセキュリティの更新プログラムを受け取ると説明しています。Surface Pro 7のドライバーとファームウェアのサービス終了日は2025年10月30日です（2026年12月5日確認）。",
  },
  {
    q: "パソコン工房の価格表にSurface Pro 7+は載っていますか？",
    a: "2026年12月5日に確認したパソコン工房のSurface買取価格表には、Surface Pro 7の行が9件あり、Surface Pro 7+の行はありませんでした。",
  },
];

const related = [
  { href: "/pc/surface/", label: "Surfaceの買取", desc: "Windows 11対象モデルと更新の終了日、価格表のシリーズ別内訳" },
  { href: "/pc/surface-go/", label: "Surface Goの買取", desc: "世代ごとの更新期間とWindows 11への対応" },
  { href: "/pc/", label: "Windows PC・ノートPCの買取", desc: "データ消去の責任と売却前の判断" },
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

export default function SurfacePro7Page() {
  return (
    <>
      <JsonLd data={articleLd} />
      <JsonLd data={faqPageLd(faqs)} />
      <Breadcrumbs
        items={[
          { name: "ホーム", path: "/" },
          { name: "Windows PC・ノートPCの買取", path: "/pc/" },
          { name: "Surfaceの買取", path: "/pc/surface/" },
          { name: "Surface Pro 7の買取", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">SURFACE PRO 7</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          Surface Pro 7の買取｜価格表9件の構成と、Pro 7+との更新期間の違い
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          Surface Pro 7は、2019年10月22日にリリースされたMicrosoftのSurface Proシリーズのモデルです。本ページでは、パソコン工房のSurface買取価格表と、Microsoftのサポートページを{CHECKED}に開いて確認した内容を整理しています。買取店の金額は本ページには掲載しておりません。
          Surface Pro 7のパソコン工房の買取上限価格は、
          <Link href="/pc/surface/" className="text-vermilion underline underline-offset-4">Surfaceの買取のページ</Link>
          に掲載しています。
        </p>

        <section className="mt-10 border-2 border-vermilion bg-chalk-warm p-6">
          <h2 className="font-display text-lg text-steel-900">パソコン工房の価格表には、Surface Pro 7が9件掲載されています</h2>
          <p className="mt-3 max-w-3xl text-sm leading-loose text-steel-800">
            1件は、CPU・メモリ・ストレージ・型番・色の組み合わせです。当サイトで構成ごとにまとめると、次の6通りでした。
          </p>
          <div className="mt-4 overflow-x-auto border border-chalk-line">
            <table className="spec-table">
              <thead>
                <tr><th>CPU</th><th>メモリ</th><th>ストレージ</th><th>型番</th><th>色</th></tr>
              </thead>
              <tbody>
                {rowsPrice.map((r) => (
                  <tr key={r.join("|")}>
                    <th>{r[0]}</th><td>{r[1]}</td><td>{r[2]}</td><td>{r[3]}</td><td>{r[4]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 max-w-3xl text-sm leading-loose text-steel-800">
            同じ構成のプラチナとブラックは、同じ金額でした。Surface Pro 7+の行は価格表にありませんでした。
          </p>
          <Src keys={["kb"]} />
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">Surface Pro 7のドライバーとファームウェアの更新は、2025年10月30日に終了しています</h2>
          <p className="mt-3 max-w-3xl text-sm leading-loose text-steel-800">
            Microsoftは、2021年1月1日より前にリリースされたSurfaceには、最初のリリースから少なくとも4年間、ドライバーとファームウェアの更新プログラムを提供するとしています。2021年1月1日以降にリリースされたものは少なくとも6年間です。名前が近いPro 7とPro 7+は、この区分が分かれます。
          </p>
          <div className="mt-4 overflow-x-auto border border-chalk-line">
            <table className="spec-table">
              <thead>
                <tr><th>モデル</th><th>リリース日</th><th>ドライバー・ファームウェアのサービス終了日</th><th>Windows 11へのアップグレード</th></tr>
              </thead>
              <tbody>
                {rowsLife.map((r) => (
                  <tr key={r.join("|")}>
                    <th>{r[0]}</th><td>{r[1]}</td><td>{r[2]}</td><td>{r[3]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 max-w-3xl text-sm leading-loose text-steel-800">
            サービス期間の終了後も、Windowsの機能とセキュリティの更新プログラムは、Windowsのライフサイクルポリシーに従って受け取ると説明されています。Windows 10のサポートは2025年10月14日に終了しています。
          </p>
          <Src keys={["life", "w11"]} />
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">Surface Pro 7を売る前の手順</h2>
          <Cards items={steps} numbered />
          <Src keys={["model", "kb"]} />
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-6">Surface Pro 7の買取についてよくある質問</h2>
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
