import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "ソフトバンクのスマホの買取｜SIMロック解除ができない4つの条件・ネットワーク利用制限と、価格一覧2,102件の内訳【2026年12月5日確認】";
const DESC =
  "ソフトバンクやワイモバイルのスマホを売る前の確認事項を、ソフトバンク公式のSIMロック解除とネットワーク利用制限の案内で整理しました。解約後・中古端末の手続き、保証サービスで交換した旧端末の扱い、ゲオの区分2,102件の内訳も掲載しています（2026年12月5日確認）。";
const PATH = "/guide/softbank-sumaho/";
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
  sim: { label: "ソフトバンク「ソフトバンクの携帯電話を他社で利用する／SIMロック解除」", url: "https://www.softbank.jp/mobile/support/usim/unlock_procedure/" },
  nw: { label: "ソフトバンク「中古携帯電話を利用する際の注意事項を確認する / ネットワーク利用制限」", url: "https://www.softbank.jp/mobile/support/3g/restriction/" },
  geo: { label: "ゲオ「SoftBank/Y! mobile」の区分の買取価格の検索結果", url: "https://buymobile.geo-online.co.jp/mitsumori/?search1=&carrier=SoftBank%2FY%21+mobile" },
};

const rows0: string[][] = [
  ["iPhone", "937件", "/iphone/"],
  ["iPad", "432件", "/tablet/"],
  ["Pixel", "158件", "/android/pixel-9/"],
  ["AQUOS", "121件", "/android/aquos/"],
  ["Galaxy", "60件", "/android/galaxy/"],
  ["Xperia", "58件", "/android/xperia/"],
  ["OPPO", "25件", "/android/oppo/"],
];

const rows1: string[][] = [
  ["ネットワーク利用制限がかかっている", "SIMロック解除の手続きができない"],
  ["利用料金を滞納している", "SIMロック解除の受付ができない"],
  ["故障・水濡れがある", "手続きができない。故障修理などが完了してからの受付"],
  ["製品の機能を制限するサービスを利用している", "そのサービスを解除してからの受付"],
];

const rows2: string[][] = [
  ["手続きできるところ", "My SoftBank・ソフトバンクショップ（法人契約は法人コンシェルサイト）"],
  ["事務手数料", "無料（2023年9月13日以降）"],
  ["通信契約がない場合（解約済み・中古販売店での購入・譲渡）", "ソフトバンクショップで手続き。SIMロック解除機能を搭載した製品と本人確認書類を持参"],
  ["本人確認書類の住所が現住所と異なる場合", "住民票や本人宛ての公共料金領収書など（発行日から3ヵ月以内）も必要"],
  ["解除の後", "SIMロックがかかった状態に戻すことはできない"],
];

const cards2: { t: string; d: string; href?: string }[] = [
  {
    t: "「△」「✕」の理由を確かめる",
    d: "ソフトバンクは、不正に取得された携帯電話機、申込書に虚偽がある場合、請求書等の郵便物が届かない場合、代金債務（立て替え払いによる分割支払金債務を含む）の履行がなされていない場合などに、利用を制限する場合があるとしています。確認結果が「△」や「✕」の場合は、これらに該当している可能性があります。",
  },
  {
    t: "保証サービスで交換した旧端末は、制限の対象になることがある",
    d: "あんしん保証パックなどに加入し、水濡れ・全損保証サービスや盗難・紛失保証サービス、配送交換の対象となった旧携帯電話機も、利用制限の対象として挙げられています。盗難・紛失にあった旧端末が後で見つかっても、利用制限は解除されないと案内されています。",
  },
  {
    t: "SIMロック解除の前に、バックアップを取る",
    d: "ソフトバンクは、SIMロック解除の際にメモリデータの全部または一部が変化・消失する場合があるとして、事前のバックアップを案内しています。",
    href: "/guide/data-shokyo/",
  },
  {
    t: "下取りと買取店を比べる",
    d: "ソフトバンクで機種変更する場合は、ソフトバンクの下取りプログラムも選択肢です。条件・還元方法・期限は下取りのページで整理しています。",
    href: "/guide/carrier-shitadori/",
  },
];

const faqs = [
  {
    q: "ソフトバンクで買ったスマホは、SIMロックを解除しないと売れませんか？",
    a: "SIMロックの有無を買取の条件に含めるかは会社によって異なります。ソフトバンクのSIMロック解除は、My SoftBankまたはソフトバンクショップで手続きでき、2023年9月13日以降は事務手数料が無料です（2026年12月5日確認）。",
  },
  {
    q: "ソフトバンクを解約した後でもSIMロックは解除できますか？",
    a: "解除できます。通信契約を解約済みの場合や、中古販売店で購入した・譲り受けた場合は、ソフトバンクショップで手続きします。SIMロック解除機能を搭載した製品と本人確認書類が必要です。",
  },
  {
    q: "分割払いが残っているソフトバンクのスマホは売れますか？",
    a: "ソフトバンクは、代金債務の履行がなされていない、またはその恐れが高い場合に利用を制限する場合があるとしています。ネットワーク利用制限がかかっている端末は、SIMロック解除の手続きもできません。買取の可否や金額の扱いは会社によって異なるため、各社の条件をご確認ください。",
  },
  {
    q: "当サイトにソフトバンク版スマホの買取価格は掲載されていますか？",
    a: "本ページには買取店の価格を掲載しておりません。状態で分かれ、日々更新されるためです。iPhoneやAndroidの一部の機種の買取価格は、「古本市場の買取価格表」と「大黒屋の買取価格表」などに掲載しています。本ページでは、ゲオの一覧の構成と、売る前の確認事項を整理しています。",
  },
];

const related = [
  { href: "/guide/docomo-sumaho/", label: "ドコモのスマホの買取", desc: "SIMロック・ネットワーク利用制限の確認と価格一覧の内訳" },
  { href: "/guide/au-sumaho/", label: "auのスマホの買取", desc: "SIMロック解除の設定変更とネットワーク利用制限" },
  { href: "/guide/carrier-shitadori/", label: "キャリアの下取りプログラムの仕組みと条件", desc: "ソフトバンクを含む4社の前提条件・還元方法・期限" },
  { href: "/android/oppo-reno9-a/", label: "OPPO Reno9 Aの買取", desc: "ワイモバイル版A301OPとSIMフリー版の違い" },
  { href: "/android/aquos/", label: "AQUOSの買取", desc: "販路別の件数と型番で見分ける購入先" },
  { href: "/iphone/kishu-kakunin/", label: "iPhoneの機種を確認する方法", desc: "設定画面と本体のモデル番号" },
  { href: "/guide/shitadori-hikaku/", label: "スマホの下取りと買取の違い", desc: "キャリア下取り・Apple Trade Inとの違い" },
  { href: "/guide/osaifu-keitai/", label: "おサイフケータイ・電子マネーの移行手順", desc: "初期化前に済ませる手続き" },
];

export default function SoftbankSumahoPage() {
  return (
    <>
      <JsonLd data={articleLd} />
      <JsonLd data={faqPageLd(faqs)} />
      <Breadcrumbs
        items={[
          { name: "ホーム", path: "/" },
          { name: "ソフトバンクのスマホの買取", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">SoftBank</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          ソフトバンクのスマホの買取｜SIMロック解除ができない条件・ネットワーク利用制限と、価格一覧の内訳
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          ソフトバンクやワイモバイルで購入したスマホやiPhoneは、買取店の一覧で「SoftBank/Y! mobile」の行に分かれ、SIMロックやネットワーク利用制限の状態が査定に関わります。本ページでは、ソフトバンクとゲオの公式ページを{CHECKED}に開いて確認した内容と、ゲオのSoftBank/Y! mobileの区分を当サイトで集計した結果を整理しています。買取店の金額は本ページには掲載しておりません。
          iPhoneやAndroidの一部の機種の買取価格は、
          <Link href="/kaitori/furuichi/" className="text-vermilion underline underline-offset-4">古本市場の買取価格表</Link>
          と
          <Link href="/kaitori/daikoku-mobile/" className="text-vermilion underline underline-offset-4">大黒屋の買取価格表</Link>
          などに掲載しています。
        </p>

        <section className="mt-10 border-2 border-vermilion bg-chalk-warm p-6">
          <h2 className="font-display text-lg text-steel-900">ゲオのSoftBank/Y! mobileの区分は2,102件で、iPhoneが937件でした</h2>
          <p className="mt-3 max-w-3xl text-sm leading-loose text-steel-800">
            ゲオの買取価格の検索で、キャリアを「SoftBank/Y! mobile」に絞った件数と、機種名で検索した件数です。1件は機種・容量・色などの組み合わせです。
          </p>
          <div className="mt-4 overflow-x-auto border border-chalk-line">
            <table className="spec-table">
              <thead>
                <tr><th>検索した機種名</th><th>SoftBank/Y! mobileの区分の件数</th><th>当サイトの関連ページ</th></tr>
              </thead>
              <tbody>
                {rows0.map((r) => (
                  <tr key={r[0]}>
                    <th>{r[0]}</th><td>{r[1]}</td><td><Link href={r[2]} className="underline hover:text-vermilion">{r[0]}の買取</Link></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 max-w-3xl text-sm leading-loose text-steel-800">
            iPhoneとiPadで1,369件となり、SoftBank/Y! mobileの区分の約65%を占めます。Androidでは、Pixel（158件）・AQUOS（121件）が多く、Galaxyは60件でした。Redmi（17件）・Libero（15件）の行もありました。
          </p>
          <p className="mt-3 text-xs leading-loose text-steel-500">
            出典：<a href={SRC.geo.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.geo.label}</a>（{CHECKED}確認）
          </p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">ソフトバンクのSIMロック解除ができない4つの条件</h2>
          <div className="mt-4 overflow-x-auto border border-chalk-line">
            <table className="spec-table">
              <thead>
                <tr><th>端末・契約の状態</th><th>ソフトバンクの案内</th></tr>
              </thead>
              <tbody>
                {rows1.map((r) => (
                  <tr key={r[0]}>
                    <th>{r[0]}</th><td>{r[1]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 max-w-3xl text-sm leading-loose text-steel-800">
            4つの条件のどれかに当たる端末は、SIMロック解除の手続きができません。ネットワーク利用制限の対象となる理由は、次の「売る前の確認事項」に整理しています。</p>
          <p className="mt-3 text-xs leading-loose text-steel-500">
            出典：<a href={SRC.sim.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.sim.label}</a>（{CHECKED}確認）
          </p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">SIMロック解除の手続きは、事務手数料が無料です</h2>
          <div className="mt-4 overflow-x-auto border border-chalk-line">
            <table className="spec-table">
              <thead>
                <tr><th>項目</th><th>ソフトバンクの案内</th></tr>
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
            SIMロック解除の後は、iPhone・iPad、Google Pixel、そのほかのスマートフォン・タブレット・ケータイで、それぞれ製品の設定が必要と案内されています。
          </p>
          <p className="mt-3 text-xs leading-loose text-steel-500">
            出典：<a href={SRC.sim.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.sim.label}</a>（{CHECKED}確認）
          </p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">ソフトバンクのスマホを売る前の確認事項</h2>
          <div className="mt-4 space-y-4">
            {cards2.map((c, i) => (
              <div key={i} className="border border-chalk-line bg-chalk-card p-5">
                <h3 className="flex items-baseline gap-3 font-display text-base text-steel-900">
                  <span className="font-display text-sm tracking-widest2 text-vermilion">{String(i + 1).padStart(2, "0")}</span>{c.href ? <Link href={c.href} className="hover:text-vermilion">{c.t}</Link> : c.t}
                </h3>
                <p className="mt-2 text-[13px] leading-loose text-steel-700">{c.d}</p>
              </div>
            ))}
          </div>
          <p className="mt-3 text-xs leading-loose text-steel-500">
            出典：<a href={SRC.nw.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.nw.label}</a>／<a href={SRC.sim.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.sim.label}</a>（{CHECKED}確認）
          </p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-6">ソフトバンクのスマホの買取についてよくある質問</h2>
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
