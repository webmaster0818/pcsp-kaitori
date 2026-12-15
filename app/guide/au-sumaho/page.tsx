import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "auのスマホの買取｜SIMロック解除の設定変更・ネットワーク利用制限と、価格一覧1,990件の内訳【2026年12月5日確認】";
const DESC =
  "auやUQ mobileのスマホを売る前の確認事項を、au公式のSIMロック解除とネットワーク利用制限の案内で整理しました。2026年8月19日からの設定変更、2027年2月17日に利用設定が終わる5機種、ゲオの区分1,990件の内訳も掲載しています（2026年12月5日確認）。";
const PATH = "/guide/au-sumaho/";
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
  sim: { label: "au「SIMロック解除のお手続き」", url: "https://www.au.com/support/service/mobile/procedure/simcard/unlock/" },
  nw: { label: "au「ネットワーク利用制限携帯電話機について」", url: "https://www.au.com/support/service/mobile/network-riyoseigen/" },
  geo: { label: "ゲオ「au/UQ mobile」の区分の買取価格の検索結果", url: "https://buymobile.geo-online.co.jp/mitsumori/?search1=&carrier=au%2FUQ+mobile" },
};

const rows0: string[][] = [
  ["iPhone", "936件", "/iphone/"],
  ["iPad", "432件", "/tablet/"],
  ["Galaxy", "159件", "/android/galaxy/"],
  ["Pixel", "114件", "/android/pixel-9/"],
  ["Xperia", "75件", "/android/xperia/"],
  ["AQUOS", "63件", "/android/aquos/"],
  ["OPPO", "23件", "/android/oppo/"],
];

const rows1: string[][] = [
  ["2026年8月19日以降", "SIMロック解除の手続きが不要となるよう、KDDIが設定変更を順次進めている。設定変更が完了したau携帯電話は、他社のSIMカード／eSIMで利用できる"],
  ["設定変更を待たない場合", "My au（アプリ・Web）または店頭で、自分でSIMロック解除を申し込める"],
  ["Pixel 5", "KDDIでの設定変更後に、SIMロック解除完了の通知が届く"],
  ["au回線の契約がない端末（解約後・中古端末を含む）", "SIMロック解除の手続きにIMEI情報が必要"],
  ["ネットワーク利用制限中の端末", "SIMロック解除の手続きができない"],
  ["21:30以降の手続き", "手続きの完了は翌日9:00以降"],
];

const rows2: string[][] = [
  ["HUAWEI nova 2 HWV31"],
  ["HUAWEI P20 lite HWV32"],
  ["HUAWEI P30 lite Premium HWV33"],
  ["AQUOS K SHF32"],
  ["AQUOS K SHF33"],
];

const cards2: { t: string; d: string; href?: string }[] = [
  {
    t: "ネットワーク利用制限の状態を確かめる",
    d: "auは、盗難や詐欺で不正に入手された携帯電話機、代金債務（立替払などに係る債務を含む）の履行がなされていない携帯電話機、不正な契約で入手された携帯電話機などを、ネットワーク利用制限の対象としています。IMEI（製造番号）15桁を入力すると、利用制限の状況を確認できます。",
  },
  {
    t: "確認できるのは前日時点の登録状況",
    d: "auの確認サイトで表示されるのは、確認した前日の登録状況です。修理などでIMEIが変わった端末は、情報が反映されるまで確認できないことがあります。",
  },
  {
    t: "SIMロック解除の前に、OSを最新にする",
    d: "auは、SIMロック解除を行う場合は最新のOSへのバージョンアップが必要と案内しています。解除の後に、再びSIMロックを設定することはできません。",
  },
  {
    t: "下取りと買取店を比べる",
    d: "auで機種変更する場合は、auの下取りプログラムも選択肢です。条件・還元方法・期限は下取りのページで整理しています。",
    href: "/guide/carrier-shitadori/",
  },
];

const faqs = [
  {
    q: "auで買ったスマホは、SIMロックを解除しないと売れませんか？",
    a: "SIMロックの有無を買取の条件に含めるかは会社によって異なります。auは2026年8月19日から、SIMロック解除の手続きが不要となるよう設定変更を順次進めています。設定変更を待たずに解除したい場合は、My auまたは店頭で手続きできます（2026年12月5日確認）。",
  },
  {
    q: "auを解約した後や、中古で買ったau端末でもSIMロックは解除できますか？",
    a: "auの案内では、au回線の契約を伴わない携帯電話（解約後・中古端末を含む）のSIMロック解除にはIMEI情報が必要です。店頭では、SIMロック解除する端末と本人確認書類を持参します。",
  },
  {
    q: "2027年2月17日に何が終わりますか？",
    a: "auは、HUAWEI nova 2 HWV31など5機種で、SIMロック解除後の「利用設定」の提供を2027年2月17日に終了すると案内しています（2026年11月30日掲載）。他社のSIMカードで使う予定がある場合は、2027年2月16日までにSIMロック解除と利用設定を完了する必要があります。au／UQ mobileで使う場合、利用設定は不要です。",
  },
  {
    q: "当サイトにau版スマホの買取価格は掲載されていますか？",
    a: "本ページには買取店の価格を掲載しておりません。状態で分かれ、日々更新されるためです。iPhoneやAndroidの一部の機種の買取価格は、「古本市場の買取価格表」と「大黒屋の買取価格表」などに掲載しています。本ページでは、ゲオの一覧の構成と、売る前の確認事項を整理しています。",
  },
];

const related = [
  { href: "/guide/docomo-sumaho/", label: "ドコモのスマホの買取", desc: "SIMロック・ネットワーク利用制限の確認と価格一覧の内訳" },
  { href: "/guide/softbank-sumaho/", label: "ソフトバンクのスマホの買取", desc: "SIMロック解除の条件とネットワーク利用制限" },
  { href: "/guide/carrier-shitadori/", label: "キャリアの下取りプログラムの仕組みと条件", desc: "auを含む4社の前提条件・還元方法・期限" },
  { href: "/android/galaxy/", label: "Galaxyの買取価格の調べ方", desc: "価格一覧654件のシリーズ別・販路別の内訳" },
  { href: "/iphone/kishu-kakunin/", label: "iPhoneの機種を確認する方法", desc: "設定画面と本体のモデル番号" },
  { href: "/guide/shitadori-hikaku/", label: "スマホの下取りと買取の違い", desc: "キャリア下取り・Apple Trade Inとの違い" },
  { href: "/guide/osaifu-keitai/", label: "おサイフケータイ・電子マネーの移行手順", desc: "初期化前に済ませる手続き" },
  { href: "/guide/data-shokyo/", label: "売却前のデータ消去手順", desc: "バックアップ・サインアウト・初期化の順番" },
];

export default function AuSumahoPage() {
  return (
    <>
      <JsonLd data={articleLd} />
      <JsonLd data={faqPageLd(faqs)} />
      <Breadcrumbs
        items={[
          { name: "ホーム", path: "/" },
          { name: "auのスマホの買取", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">au</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          auのスマホの買取｜SIMロック解除の設定変更・ネットワーク利用制限と、価格一覧の内訳
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          auやUQ mobileで購入したスマホやiPhoneは、買取店の一覧で「au/UQ mobile」の行に分かれ、SIMロックやネットワーク利用制限の状態が査定に関わります。本ページでは、auとゲオの公式ページを{CHECKED}に開いて確認した内容と、ゲオのau/UQ mobileの区分を当サイトで集計した結果を整理しています。買取店の金額は本ページには掲載しておりません。
          iPhoneやAndroidの一部の機種の買取価格は、
          <Link href="/kaitori/furuichi/" className="text-vermilion underline underline-offset-4">古本市場の買取価格表</Link>
          と
          <Link href="/kaitori/daikoku-mobile/" className="text-vermilion underline underline-offset-4">大黒屋の買取価格表</Link>
          などに掲載しています。
        </p>

        <section className="mt-10 border-2 border-vermilion bg-chalk-warm p-6">
          <h2 className="font-display text-lg text-steel-900">ゲオのau/UQ mobileの区分は1,990件で、iPhoneが936件でした</h2>
          <p className="mt-3 max-w-3xl text-sm leading-loose text-steel-800">
            ゲオの買取価格の検索で、キャリアを「au/UQ mobile」に絞った件数と、機種名で検索した件数です。1件は機種・容量・色などの組み合わせです。
          </p>
          <div className="mt-4 overflow-x-auto border border-chalk-line">
            <table className="spec-table">
              <thead>
                <tr><th>検索した機種名</th><th>au/UQ mobileの区分の件数</th><th>当サイトの関連ページ</th></tr>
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
            iPhoneとiPadで1,368件となり、au/UQ mobileの区分の約7割を占めます。Androidでは、Galaxy・Pixel・Xperia・AQUOSの順で、au向けのBASIO（25件）・TORQUE（12件）の行もありました。ドコモの区分（2026年12月4日確認）と比べると、Pixelが多く、AQUOSが少ない構成です。
          </p>
          <p className="mt-3 text-xs leading-loose text-steel-500">
            出典：<a href={SRC.geo.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.geo.label}</a>（{CHECKED}確認）
          </p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">auは、2026年8月19日からSIMロック解除が不要になる設定変更を進めています</h2>
          <div className="mt-4 overflow-x-auto border border-chalk-line">
            <table className="spec-table">
              <thead>
                <tr><th>項目</th><th>auの案内</th></tr>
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
            SIMロック解除の手続きが完了したau携帯電話に、再びSIMロックを設定することはできません。auは、SIMロック解除を行う場合は最新のOSへのバージョンアップが必要と案内しています。</p>
          <p className="mt-3 text-xs leading-loose text-steel-500">
            出典：<a href={SRC.sim.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.sim.label}</a>（{CHECKED}確認）
          </p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">5機種は、2027年2月17日に「利用設定」の提供が終わります</h2>
          <p className="mt-3 max-w-3xl text-sm leading-loose text-steel-800">
            auは、端末の技術的な仕様上の制限により、次の5機種でSIMロック解除後の「利用設定」の提供を2027年2月17日に終了すると案内しています（2026年11月30日掲載）。他社のSIMカードで使う場合は、2027年2月16日までにSIMロック解除と利用設定を完了する必要があります。
          </p>
          <div className="mt-4 overflow-x-auto border border-chalk-line">
            <table className="spec-table">
              <thead>
                <tr><th>対象機種</th></tr>
              </thead>
              <tbody>
                {rows2.map((r) => (
                  <tr key={r[0]}>
                    <td>{r[0]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 max-w-3xl text-sm leading-loose text-steel-800">
            au／UQ mobileで使う場合、利用設定は不要で、2027年2月17日以降もそのまま使えます。これらの機種を売る場合は、売却先がSIMロック解除済みを条件にしているかを確認してください。
          </p>
          <p className="mt-3 text-xs leading-loose text-steel-500">
            出典：<a href={SRC.sim.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.sim.label}</a>（{CHECKED}確認）
          </p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">auのスマホを売る前の確認事項</h2>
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
          <h2 className="section-title mb-6">auのスマホの買取についてよくある質問</h2>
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
