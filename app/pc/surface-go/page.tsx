import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "Surface Goの買取｜初代〜Go 4の更新期間とWindows 11への対応、価格表に載る3件【2026年12月5日確認】";
const DESC =
  "Surface Goを売る前に確認したい、初代・LTE Advanced・Go 2・Go 3・Go 4のドライバーとファームウェアのサービス終了日、Windows 11にアップグレードできない世代（Microsoft公式）と、パソコン工房の価格表に載るGo 3の3件を整理しました（2026年12月5日確認）。";
const PATH = "/pc/surface-go/";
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
  life: {
    label: "Microsoft「Surface デバイス ドライバーとファームウェアのライフサイクル」",
    url: "https://learn.microsoft.com/ja-jp/surface/surface-driver-firmware-lifecycle-support",
  },
  w11: {
    label: "Microsoft「Windows 11 にアップグレードできる Surface デバイスはどれですか?」",
    url: "https://support.microsoft.com/ja-jp/surface/drivers-firmware/which-surface-devices-can-be-upgraded-to-windows-11",
  },
  model: { label: "Microsoft「Surface モデルを見つける」", url: "https://support.microsoft.com/ja-jp/surface/models/find-out-which-surface-model-you-have" },
  kb: { label: "パソコン工房「Surface 買取価格表」", url: "https://www.pc-koubou.jp/kaitori/re/microsoft_pricelist.html" },
  geo: { label: "ゲオ「Surface Go」の買取価格の検索結果", url: "https://buymobile.geo-online.co.jp/mitsumori/?search1=Surface%20Go" },
};

const rowsLife: string[][] = [
  ["Surface Go（第1世代）", "2018年8月2日", "2022年8月2日（終了）", "対象外（Windows 11のシステム要件を満たさない）", "0件"],
  ["Surface Go LTE Advanced", "2018年11月20日", "2022年11月20日（終了）", "—", "0件"],
  ["Surface Go 2", "2020年5月6日", "2024年12月30日（終了）", "アップグレードできる", "0件"],
  ["Surface Go 3", "2021年10月5日", "2027年10月5日", "—", "3件"],
  ["Surface Go 4", "2023年9月21日", "2029年9月21日", "—", "0件"],
];

const rowsGo3: string[][] = [
  ["Surface Go3 LTE Advanced", "Core i3／8GB／128GB", "8VH-00014", "SIMフリー"],
  ["Surface Go3", "Pentium Gold／8GB／128GB", "8VA-00015（機種名の中は「8VA-00030」）", "プラチナ"],
  ["Surface Go3", "Pentium Gold／8GB／128GB", "8VA-00030", "マットブラック"],
];

const steps: { t: string; d: string; href?: string }[] = [
  {
    t: "世代を確かめる",
    d: "Microsoftは、Surfaceアプリの［デバイス情報］を展開し、［Surface モデル］の横の値を確認する方法を案内しています。Surface Goは世代によって更新の期間とWindows 11への対応が異なります。",
  },
  {
    t: "買取店の価格表に世代が載っているかを確かめる",
    d: "パソコン工房のSurface買取価格表に載っていたSurface GoはGo 3の3件で、初代・Go 2・Go 4の行はありませんでした。ゲオのモバイル買取で「Surface Go」を検索した結果は0件でした。",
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
    q: "当サイトにSurface Goの買取価格は掲載されていますか？",
    a: "本ページには買取店の価格を掲載しておりません。状態で分かれ、日々更新されるためです。Surface Go 3のパソコン工房の買取上限価格は、「Surfaceの買取のページ」に掲載しています。初代・Go 2・Go 4の価格は、当サイトでは掲載しておりません。本ページでは、世代ごとの更新期間と、価格表の掲載状況を整理しています。",
  },
  {
    q: "初代のSurface GoはWindows 11にできますか？",
    a: "Microsoftは、Surface Go（第1世代）をWindows 11のシステム要件を満たしておらずアップグレードの対象とならないデバイスとして掲載しています。Surface Go 2はアップグレードできるモデルとして掲載されています（2026年12月5日確認）。",
  },
  {
    q: "Windows 10のまま使っているSurface Goはどうなりますか？",
    a: "Microsoftは、2025年10月14日の時点で、Windows UpdateによるWindows 10の無料のソフトウェア更新プログラム、テクニカルサポート、セキュリティ修正プログラムの提供を終了すると案内しています。コンシューマー向けの拡張セキュリティ更新（ESU）プログラムで、その後1年間までWindows 10のデバイスを保護できると説明されています（2026年12月5日確認）。",
  },
  {
    q: "Surface Go 3の価格表の行は、何で分かれていますか？",
    a: "パソコン工房の価格表では、LTE Advanced（Core i3・SIMフリー）が1件、Pentium Goldのモデルがプラチナとマットブラックの2件でした。Pentium Goldの2件は同じ金額でした（2026年12月5日確認）。",
  },
];

const related = [
  { href: "/pc/surface/", label: "Surfaceの買取", desc: "Windows 11対象モデルと更新の終了日、価格表のシリーズ別内訳" },
  { href: "/pc/surface-pro-7/", label: "Surface Pro 7の買取", desc: "価格表9件の構成とPro 7+との更新期間の違い" },
  { href: "/tablet/", label: "iPad・タブレットの買取", desc: "モデルの見分け方と宅配買取サービスの条件比較" },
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

export default function SurfaceGoPage() {
  return (
    <>
      <JsonLd data={articleLd} />
      <JsonLd data={faqPageLd(faqs)} />
      <Breadcrumbs
        items={[
          { name: "ホーム", path: "/" },
          { name: "Windows PC・ノートPCの買取", path: "/pc/" },
          { name: "Surfaceの買取", path: "/pc/surface/" },
          { name: "Surface Goの買取", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">SURFACE GO</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          Surface Goの買取｜初代〜Go 4の更新期間とWindows 11への対応、価格表に載る3件
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          Surface Goは、2018年の初代から2023年のGo 4まで、世代ごとに更新の期間が異なります。本ページでは、Microsoftのサポートページと、パソコン工房のSurface買取価格表、ゲオの検索結果を{CHECKED}に開いて確認した内容を整理しています。買取店の金額は本ページには掲載しておりません。
          Surface Go 3のパソコン工房の買取上限価格は、
          <Link href="/pc/surface/" className="text-vermilion underline underline-offset-4">Surfaceの買取のページ</Link>
          に掲載しています。初代・Go 2・Go 4の価格は、当サイトでは掲載しておりません。
        </p>

        <section className="mt-10 border-2 border-vermilion bg-chalk-warm p-6">
          <h2 className="font-display text-lg text-steel-900">Surface Goは、Go 2までのドライバーとファームウェアの更新が終了しています</h2>
          <div className="mt-4 overflow-x-auto border border-chalk-line">
            <table className="spec-table">
              <thead>
                <tr><th>モデル</th><th>リリース日</th><th>ドライバー・ファームウェアのサービス終了日</th><th>Windows 11へのアップグレード</th><th>パソコン工房の価格表</th></tr>
              </thead>
              <tbody>
                {rowsLife.map((r) => (
                  <tr key={r.join("|")}>
                    <th>{r[0]}</th><td>{r[1]}</td><td>{r[2]}</td><td>{r[3]}</td><td>{r[4]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 max-w-3xl text-sm leading-loose text-steel-800">
            「—」は、Microsoftの「Windows 11 にアップグレードできる Surface モデル」と「アップグレードの対象とならないデバイス」のどちらの一覧にも名前がないものです。Microsoftは、新しいSurfaceはWindows 11と互換性があり、既にインストールされていると説明しています。サービス期間の終了後も、Windowsの機能とセキュリティの更新プログラムは、Windowsのライフサイクルポリシーに従って受け取ると説明されています。
          </p>
          <Src keys={["life", "w11", "kb"]} />
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">パソコン工房の価格表に載っていたのは、Surface Go 3の3件です</h2>
          <div className="mt-4 overflow-x-auto border border-chalk-line">
            <table className="spec-table">
              <thead>
                <tr><th>機種名の表記</th><th>CPU／メモリ／ストレージ</th><th>型番の表記</th><th>色・通信</th></tr>
              </thead>
              <tbody>
                {rowsGo3.map((r) => (
                  <tr key={r.join("|")}>
                    <th>{r[0]}</th><td>{r[1]}</td><td>{r[2]}</td><td>{r[3]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 max-w-3xl text-sm leading-loose text-steel-800">
            プラチナの行は、機種名に「8VA-00030」、型番の欄と詳細ページの「こちらの機種の型番」に「8VA-00015」と表記されています（2026年12月5日確認）。売却前に、お手元の本体の型番と価格表の行をご確認ください。初代・LTE Advanced（第1世代）・Go 2・Go 4の行はありませんでした。価格表にない世代は、申し込み前に買取店へ受付の可否をご確認ください。
          </p>
          <Src keys={["kb", "geo"]} />
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">Surface Goを売る前の手順</h2>
          <Cards items={steps} numbered />
          <Src keys={["model", "kb", "geo"]} />
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-6">Surface Goの買取についてよくある質問</h2>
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
