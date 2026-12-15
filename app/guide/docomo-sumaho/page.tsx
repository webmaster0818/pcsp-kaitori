import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "ドコモのスマホの買取｜SIMロック・ネットワーク利用制限の確認と、価格一覧1,898件の内訳【2026年12月4日確認】";
const DESC =
  "ドコモで購入したスマホ・iPhoneを買取店に売る前の確認事項を、ドコモ公式のSIMロック解除とネットワーク利用制限の案内で整理しました。ゲオのdocomoの区分1,898件の機種別の件数と、ドコモの下取りとの違いも掲載しています（2026年12月4日確認）。";
const PATH = "/guide/docomo-sumaho/";
const CHECKED = "2026年12月4日";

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
  datePublished: "2026-12-04",
  dateModified: "2026-12-04",
  mainEntityOfPage: `${SITE_URL}${PATH}`,
  author: { "@type": "Organization", name: OPERATOR.name },
  publisher: { "@type": "Organization", name: SITE_NAME },
};

const SRC = {
  sim: { label: "NTTドコモ「SIMロック解除」", url: "https://www.docomo.ne.jp/support/unlock_simcard/" },
  nw: { label: "NTTドコモ「ネットワーク利用制限の対象拡大に関するお知らせ」", url: "https://www.docomo.ne.jp/info/notice/page/160517_00_m.html" },
  geo: { label: "ゲオ「docomo」の区分の買取価格の検索結果", url: "https://buymobile.geo-online.co.jp/mitsumori/?search1=&carrier=docomo" },
  nico: { label: "にこスマ買取「Pixel 7aの買取価格一覧」（グレードの基準）", url: "https://www.nicosuma.com/sell/smartphone/pixel/pixel-7a" },
};

const rows0: string[][] = [
  ["iPhone", "935件", "/iphone/"],
  ["iPad", "419件", "/tablet/"],
  ["Galaxy", "158件", "/android/"],
  ["AQUOS", "97件", "/android/aquos/"],
  ["Xperia", "87件", "/android/xperia/"],
  ["Pixel", "82件", "/android/pixel-9/"],
  ["arrows", "53件", "/android/"],
];

const rows1: string[][] = [
  ["2021年8月27日以降に発売された機種", "SIMロックが設定されていないため、解除の手続きは不要"],
  ["2021年8月26日までに発売された機種", "購入時期・購入方法・窓口によってはSIMロックが設定されている場合がある"],
  ["受付条件", "2023年10月1日から、条件なく解除できる"],
  ["手数料", "2023年10月1日から、すべての申し込み方法で無料"],
  ["ドコモを解約した後", "My docomo（Web）またはドコモショップで申し込める（電話は対象外）"],
];

const cards2: { t: string; d: string; href?: string }[] = [
  {
    t: "ネットワーク利用制限の判定を確かめる",
    d: "ドコモは、2016年6月1日以降に「ドコモの分割払い」等で購入した携帯電話機を、ネットワーク利用制限の対象に加えています。分割払いの期間中は、ネットワーク利用制限携帯電話機確認サイトで「△」と表示されます。新しく購入した携帯電話機も、購入から一定期間は「△」です。",
  },
  {
    t: "「×」の端末は、買取の基準から外れることがある",
    d: "にこスマ買取のグレード基準では、すべてのグレードの前提が「ネットワーク利用制限が×ではない」ことです。×は、デバイス代金の分割未払いや盗品などの場合とされています。",
    href: "/kaitori/nicosuma-kaitori/",
  },
  {
    t: "おまかせロック・補償サービスのロックを解除する",
    d: "ドコモのSIMロック解除は、おまかせロック中・補償サービスに伴う端末ロック中の携帯電話機では、各種ロックの解除後に受付となります。水濡れや大きな破損がある場合は、故障修理後の受付です。",
  },
  {
    t: "下取りと買取店を比べる",
    d: "ドコモで機種変更する場合は、ドコモの下取りプログラムも選択肢です。条件・還元方法・期限は下取りのページで整理しています。",
    href: "/guide/carrier-shitadori/",
  },
];

const faqs = [
  {
    q: "ドコモで買ったスマホは、SIMロックを解除しないと売れませんか？",
    a: "2021年8月27日以降に発売された機種は、SIMロックが設定されていません。それより前の機種は、購入時期などによってSIMロックが設定されている場合があります。ドコモは2023年10月1日から、条件なく無料で解除を受け付けています（2026年12月4日確認）。",
  },
  {
    q: "分割払いが残っているドコモのスマホは売れますか？",
    a: "ドコモの案内では、2016年6月以降に「ドコモの分割払い」等で購入した携帯電話機は、分割払いの期間中「△」の表示となります。買取の可否や金額の扱いは会社によって異なるため、各社の条件をご確認ください。",
  },
  {
    q: "ドコモを解約した後でもSIMロックは解除できますか？",
    a: "解除できます。ドコモを解約した方は、My docomo（Web）またはドコモショップで申し込めます。電話での申し込みは対象外です。ドコモショップでは1回の受付で1人2台までです。",
  },
  {
    q: "当サイトにドコモ版スマホの買取価格は掲載されていますか？",
    a: "本ページには買取店の価格を掲載しておりません。状態で分かれ、日々更新されるためです。iPhoneやAndroidの一部の機種の買取価格は、「古本市場の買取価格表」と「大黒屋の買取価格表」などに掲載しています。本ページでは、ゲオの一覧の構成と、売る前の確認事項を整理しています。",
  },
];

const related = [
  { href: "/iphone/kishu-kakunin/", label: "iPhoneの機種を確認する方法", desc: "設定画面と本体のモデル番号" },
  { href: "/android/pixel-7a/", label: "Google Pixel 7aの買取", desc: "キャリア版とSIMフリー版で分かれる価格の行" },
  { href: "/guide/carrier-shitadori/", label: "キャリアの下取りプログラムの仕組みと条件", desc: "ドコモを含む4社の前提条件・還元方法・期限" },
  { href: "/guide/au-sumaho/", label: "auのスマホの買取", desc: "SIMロック解除の設定変更とネットワーク利用制限" },
  { href: "/guide/softbank-sumaho/", label: "ソフトバンクのスマホの買取", desc: "SIMロック解除ができない条件とネットワーク利用制限" },
  { href: "/guide/shitadori-hikaku/", label: "スマホの下取りと買取の違い", desc: "キャリア下取り・Apple Trade Inとの違い" },
  { href: "/iphone/", label: "iPhoneの買取", desc: "機種別の買取ページと売る前の準備" },
  { href: "/android/", label: "Androidスマホの買取", desc: "メーカーごとの準備と宅配買取サービスの条件" },
  { href: "/guide/osaifu-keitai/", label: "おサイフケータイ・電子マネーの移行手順", desc: "初期化前に済ませる手続き" },
  { href: "/guide/data-shokyo/", label: "売却前のデータ消去手順", desc: "バックアップ・サインアウト・初期化の順番" },
];

export default function DocomoSumahoPage() {
  return (
    <>
      <JsonLd data={articleLd} />
      <JsonLd data={faqPageLd(faqs)} />
      <Breadcrumbs
        items={[
          { name: "ホーム", path: "/" },
          { name: "ドコモのスマホの買取", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">docomo</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          ドコモのスマホの買取｜SIMロック・ネットワーク利用制限の確認と、価格一覧の内訳
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          ドコモで購入したスマホやiPhoneは、買取店の一覧で「docomo」の行に分かれ、SIMロックやネットワーク利用制限の状態が査定に関わります。本ページでは、NTTドコモ、ゲオ、にこスマ買取の公式ページを{CHECKED}に開いて確認した内容と、ゲオのdocomoの区分を当サイトで集計した結果を整理しています。買取店の金額は本ページには掲載しておりません。
          iPhoneやAndroidの一部の機種の買取価格は、
          <Link href="/kaitori/furuichi/" className="text-vermilion underline underline-offset-4">古本市場の買取価格表</Link>
          と
          <Link href="/kaitori/daikoku-mobile/" className="text-vermilion underline underline-offset-4">大黒屋の買取価格表</Link>
          などに掲載しています。
        </p>

        <section className="mt-10 border-2 border-vermilion bg-chalk-warm p-6">
          <h2 className="font-display text-lg text-steel-900">ゲオのdocomoの区分は1,898件で、iPhoneが935件でした</h2>
          <p className="mt-3 max-w-3xl text-sm leading-loose text-steel-800">
            ゲオの買取価格の検索で、キャリアを「docomo」に絞った件数と、機種名で検索した件数です。1件は機種・容量・色などの組み合わせです。
          </p>
          <div className="mt-4 overflow-x-auto border border-chalk-line">
            <table className="spec-table">
              <thead>
                <tr><th>検索した機種名</th><th>docomoの区分の件数</th><th>当サイトの関連ページ</th></tr>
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
            iPhoneとiPadで1,354件となり、docomoの区分の7割を占めます。Androidでは、Galaxy・AQUOS・Xperia・Pixel・arrowsの順でした。
          </p>
          <p className="mt-3 text-xs leading-loose text-steel-500">
            出典：<a href={SRC.geo.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.geo.label}</a>（{CHECKED}確認）
          </p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">ドコモのSIMロックは、2023年10月1日から条件なく無料で解除できます</h2>
          <div className="mt-4 overflow-x-auto border border-chalk-line">
            <table className="spec-table">
              <thead>
                <tr><th>項目</th><th>ドコモの案内</th></tr>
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
            2011年4月から2015年4月に発売された携帯電話機や、iモードのドコモ ケータイ、データ通信製品は、ドコモショップでの手続きです。SIMロック解除後に、再びSIMロックを設定することはできません。
          </p>
          <p className="mt-3 text-xs leading-loose text-steel-500">
            出典：<a href={SRC.sim.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.sim.label}</a>（{CHECKED}確認）
          </p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">ドコモのスマホを売る前の確認事項</h2>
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
            出典：<a href={SRC.nw.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.nw.label}</a>／<a href={SRC.sim.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.sim.label}</a>／<a href={SRC.nico.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.nico.label}</a>（{CHECKED}確認）
          </p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-6">ドコモのスマホの買取についてよくある質問</h2>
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
