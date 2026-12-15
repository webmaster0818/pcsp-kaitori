import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import PriceTable from "@/components/PriceTable";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "Lenovo Tab・Lenovo PCの買取｜タブレットの型番別の買取価格とパソコンの受付状況【2026年12月15日確認】";
const DESC =
  "Lenovo Tabの買取価格を、ゲオの公式ページの124件から型番別に整理しました。中古はTab P12 Proが16,000〜20,000円、Tab P11が9,600〜12,000円、Tab M8の64GBが5,600〜7,000円です（2026年12月15日確認）。レノボのパソコンの受付状況と処分方法も掲載。";
const PATH = "/pc/lenovo/";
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
  dateModified: "2026-12-15",
  mainEntityOfPage: `${SITE_URL}${PATH}`,
  author: { "@type": "Organization", name: OPERATOR.name },
  publisher: { "@type": "Organization", name: SITE_NAME },
};

const SRC = {
  pck: { label: "パソコン工房「宅配買取」", url: "https://www.pc-koubou.jp/kaitori/re/" },
  wrap: { label: "PC WRAP「パソコン買取」", url: "https://www.pcwrap.com/purchase/" },
  geo: { label: "ゲオ「Lenovo」の買取価格の検索結果", url: "https://buymobile.geo-online.co.jp/mitsumori/?search1=Lenovo" },
  rec: { label: "レノボ・ジャパン「家庭系PC回収リサイクル・サービス」", url: "https://www.lenovo.com/jp/ja/services-warranty/recycle/personal" },
};

const cards0: { t: string; d: string; href?: string }[] = [
  {
    t: "パソコン工房（宅配買取）",
    d: "買取商品一覧の「Windowsパソコン（10以降のOS搭載機種）」に、SONY・富士通・NEC・東芝・Panasonic・HP・ASUS・Acerとあわせてlenovoが掲載されています。タブレットはアンドロイドタブレットとiPadが対象として記載されています。",
    href: "/kaitori/pc-koubou/",
  },
  {
    t: "PC WRAP",
    d: "査定依頼フォームのメーカー名の選択肢に、Apple・DELL・Fujitsu・HP・Microsoft・NEC・Panasonic・SONY・TOSHIBAとあわせてLenovoがあります。商品タイプはノートパソコン・デスクトップパソコン・タブレット・スマホなどから選び、担当者から1営業日以内に査定額を連絡するとしています。直接持ち込みは受け付けておらず、指定の住所へ送る方式です。",
    href: "/kaitori/pcwrap/",
  },
];

const rows1: string[][] = [
  ["Tab M（M7・M8・M9・M10・M11）", "31件"],
  ["Tab P（P10・P11・P12）", "20件"],
  ["TAB4", "19件"],
  ["Tab B（B9・B10・B11）", "10件"],
  ["TAB E（E8・E10）", "7件"],
  ["TAB3・Tab 3", "6件"],
  ["Tab K（K10・K11）", "5件"],
  ["TAB 7・TAB 7 Essential", "5件"],
  ["PHAB2 Pro", "5件"],
  ["その他（A7600、Yoga Tab、TAB 8・TAB6・TAB5・TAB2、IdeaTab）", "16件"],
];

const rows2: string[][] = [
  ["その他（Wi-Fiモデル・SIMフリー）", "105件", "ZA2E0003JPのような「ZA」で始まる型番"],
  ["SoftBank/Y! mobile", "17件", "A301LV・801LV・702LVのような「LV」で終わる型番"],
  ["au/UQ mobile", "2件", "Lenovo Tab P11 5G（LET01）"],
];

const cards3: { t: string; d: string; href?: string }[] = [
  {
    t: "PCは、パソコン工房・PC WRAPなどPCを扱う会社に申し込む",
    d: "ゲオのLenovoの一覧にはタブレットだけが掲載されていました。ThinkPad・IdeaPadなどのPCは、PCの買取を受け付けている会社で査定を依頼します。パソコン工房はWindows 10以降のOSを搭載した機種を対象としています。",
    href: "/pc/",
  },
  {
    t: "タブレットは、本体や箱の型番で行を選ぶ",
    d: "ゲオの一覧では、同じ機種名でも型番ごとに行が分かれていました。Wi-FiモデルとSIMフリー版で同じ金額の機種（Tab P11・Tab M10 HD・Tab M8 4th Gen）と、SIMフリー版の金額が高い機種（Tab K10・TAB4 8 Plus・16GBのTab M8）があります。",
  },
  {
    t: "データを消去する",
    d: "レノボ・ジャパンは、ハードディスクに記録された全データをお客様の責任において消去する必要があると案内しています。リサイクル工程でもデータ消去を保証するものではないとしています。",
    href: "/guide/pc-storage-shokyo/",
  },
  {
    t: "値段がつかない場合は、メーカーの回収を使う",
    d: "家庭で使ったLenovoのPCは、レノボ・ジャパンの家庭系PC回収リサイクル・サービスで回収を申し込めます。2003年10月1日以降に出荷された家庭向けPCには、PCリサイクルマークが付いています。",
  },
];

const price = {
  "heading": "Lenovo Tabの中古は、ゲオでTab P12 Proが最大20,000円、Tab P11が最大12,000円です",
  "lead": "ゲオで「Lenovo」を検索した124件のうち、主な機種の金額を型番ごとに並べました。124件はすべてタブレットで、パソコンの行はありません。金額は各社が公開している表示を転記したもので、当サイトの査定額ではありません。日々変わるため、申し込む前に各社のページをご確認ください。",
  "tables": [
    {
      "head": [
        "機種（型番）",
        "容量",
        "ゲオ 未使用",
        "ゲオ 中古"
      ],
      "rows": [
        [
          "Lenovo Tab P12 Pro（ZA9D0030JP・ZA9D0067JP）",
          "256GB",
          "22,000円",
          "16,000〜20,000円"
        ],
        [
          "Lenovo Tab P12（ZACH0002JP）",
          "128GB",
          "17,600円",
          "12,800〜16,000円"
        ],
        [
          "Lenovo TAB8（ソフトバンク）",
          "128GB",
          "17,600円",
          "12,800〜16,000円"
        ],
        [
          "Lenovo TAB7 A301LV（ソフトバンク）",
          "64GB",
          "13,200円",
          "9,600〜12,000円"
        ],
        [
          "Lenovo Tab P11 Pro（ZAB50131JPほか）",
          "128GB",
          "13,200円",
          "9,600〜12,000円"
        ],
        [
          "Lenovo Tab P11（ZA7R0178JP）",
          "64GB",
          "13,200円",
          "9,600〜12,000円"
        ],
        [
          "Lenovo Tab M11（ZADA0284JP）",
          "128GB",
          "12,100円",
          "8,800〜11,000円"
        ],
        [
          "Lenovo Tab P11 5G LET01（au）",
          "64GB",
          "11,000円",
          "8,000〜10,000円"
        ],
        [
          "Lenovo Tab M10 HD（ZA6W0116JP）",
          "64GB",
          "9,900円",
          "7,200〜9,000円"
        ],
        [
          "Lenovo Tab M8（ZA5F0024JPほか）",
          "64GB",
          "7,700円",
          "5,600〜7,000円"
        ],
        [
          "Lenovo Tab M8 4th Gen（ZABW0031JP）",
          "32GB",
          "6,600円",
          "4,800〜6,000円"
        ],
        [
          "Lenovo Tab M9（ZAC30178JP）",
          "32GB",
          "6,600円",
          "4,800〜6,000円"
        ],
        [
          "Lenovo Tab M8（ZA5G0174JPほか）",
          "16GB",
          "3,300円",
          "2,400〜3,000円"
        ],
        [
          "Lenovo TAB4 701LV（ソフトバンク）",
          "16GB",
          "2,200円",
          "1,600〜2,000円"
        ]
      ]
    }
  ],
  "notes": [
    "同じ「Tab M8」でも、64GBは最大7,000円、16GBのWi-Fiモデルは最大3,000円です。本体や箱の「ZA」で始まる型番で行を選びます。",
    "古いソフトバンク版では、TAB3 601LVが400〜500円、TAB2 501LVが400〜500円でした。"
  ],
  "sources": [
    {
      "label": "ゲオ「Lenovo」の買取価格の検索結果（全124件）",
      "url": "https://buymobile.geo-online.co.jp/mitsumori/?search1=Lenovo"
    }
  ],
  "checked": "2026年12月15日"
};

const faqs = [
  {
    q: "Lenovo Tabは今いくらで売れますか？",
    a: "2026年12月15日のゲオの表示では、中古はTab P12 Proが16,000〜20,000円、Tab P12が12,800〜16,000円、Tab P11が9,600〜12,000円、Tab M10 HD（64GB）が7,200〜9,000円、Tab M8 4th Gen（32GB）が4,800〜6,000円です。実際の金額は査定で決まります。",
  },
  {
    q: "ゲオでLenovoのノートパソコンは売れますか？",
    a: "ゲオのモバイル買取の検索で「Lenovo」を検索した結果124件は、すべてタブレットでした（2026年12月4日確認）。PCは、PCの買取を受け付けている会社の条件をご確認ください。",
  },
  {
    q: "ソフトバンクで買ったLenovoのタブレットはどの行を選びますか？",
    a: "ゲオの一覧では、SoftBank/Y! mobileの区分に、A301LV・801LV・701LVなど「LV」で終わる型番の行が17件ありました。本体や箱の型番と照らし合わせてください。",
  },
  {
    q: "古いLenovoのPCを処分する方法はありますか？",
    a: "レノボ・ジャパンの家庭系PC回収リサイクル・サービスがあります。受付窓口の電話番号は0120-559-592で、受付時間は月曜から金曜の10:00から17:30です（2026年12月4日確認）。事業で使ったPCは家庭系の対象外です。",
  },
];

const related = [
  { href: "/pc/dell/", label: "DELL（デル）の買取", desc: "買取店ごとの対象の記載とゲオの検索結果、回収の窓口" },
  { href: "/pc/", label: "Windows PC・ノートPCの買取", desc: "データ消去の責任と売却前の判断" },
  { href: "/pc/surface/", label: "Surfaceの買取", desc: "Windows 11対象モデルと更新終了日" },
  { href: "/tablet/", label: "タブレットの買取", desc: "iPad・Androidタブレットを売る前の確認" },
  { href: "/guide/pc-storage-shokyo/", label: "PCのストレージ消去", desc: "売却前のデータ消去の方法" },
  { href: "/situation/houjin/", label: "法人のPC・スマホの処分・買取", desc: "データ消去証明と台数対応の確認事項" },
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

export default function LenovoPage() {
  return (
    <>
      <JsonLd data={articleLd} />
      <JsonLd data={faqPageLd(faqs)} />
      <Breadcrumbs
        items={[
          { name: "ホーム", path: "/" },
          { name: "Windows PC・ノートPCの買取", path: "/pc/" },
          { name: "Lenovo（レノボ）の買取", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">Lenovo</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          Lenovo（レノボ）の買取｜Lenovo Tabの型番別の買取価格と、パソコンの受付状況
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          Lenovoのパソコンとタブレットは、扱う買取店が分かれます。本ページでは、パソコン工房、PC WRAP、ゲオ、レノボ・ジャパンの公式ページを{CHECKED}に開いて確認した内容と、ゲオの検索結果124件を当サイトで集計した結果を整理しています。買取価格は、2026年12月15日に各社のページで確認した表示を次の表に転記しています。
        </p>

        <PriceTable {...price} />

        <section className="mt-10 border-2 border-vermilion bg-chalk-warm p-6">
          <h2 className="font-display text-lg text-steel-900">LenovoのPCは、PCを扱う会社の対象メーカーに入っています</h2>
          <Cards items={cards0} />
          <p className="mt-3 text-xs leading-loose text-steel-500">
            出典：<a href={SRC.pck.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.pck.label}</a>／<a href={SRC.wrap.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.wrap.label}</a>（{CHECKED}確認）
          </p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">ゲオのLenovoの価格一覧124件は、すべてタブレットでした</h2>
          <p className="mt-3 max-w-3xl text-sm leading-loose text-steel-800">
            ゲオで「Lenovo」を検索した結果（124件）を、機種名からシリーズ別に当サイトで集計したものです。1件は機種・型番・容量・色の組み合わせです。
          </p>
          <div className="mt-4 overflow-x-auto border border-chalk-line">
            <table className="spec-table">
              <thead>
                <tr><th>シリーズ</th><th>件数</th></tr>
              </thead>
              <tbody>
                {rows1.map((r) => (
                  <tr key={r.join("|")}>
                    <th>{r[0]}</th><td>{r[1]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-6 overflow-x-auto border border-chalk-line">
            <table className="spec-table">
              <thead>
                <tr><th>販路の区分</th><th>件数</th><th>型番の例</th></tr>
              </thead>
              <tbody>
                {rows2.map((r) => (
                  <tr key={r.join("|")}>
                    <th>{r[0]}</th><td>{r[1]}</td><td>{r[2]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 max-w-3xl text-sm leading-loose text-steel-800">
            Wi-Fiモデルは59件でした。Tab P11 Pro（ZAB50131JP・ZAB50181JP・ZAB50402JP）やTab M8（ZA5F0024JP・ZA5F0026JP・ZA5F0028JP）のように、容量と通信方式が同じで型番だけが違う行は、同じ金額でした。
          </p>
          <p className="mt-3 text-xs leading-loose text-steel-500">
            出典：<a href={SRC.geo.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.geo.label}</a>（{CHECKED}確認）
          </p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">LenovoのPC・タブレットを売る前の手順</h2>
          <Cards items={cards3} numbered />
          <p className="mt-3 text-xs leading-loose text-steel-500">
            出典：<a href={SRC.pck.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.pck.label}</a>／<a href={SRC.geo.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.geo.label}</a>／<a href={SRC.rec.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.rec.label}</a>（{CHECKED}確認）
          </p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">売らない場合は、レノボ・ジャパンの家庭系PC回収リサイクルを利用できます</h2>
          <p className="mt-3 max-w-3xl text-sm leading-loose text-steel-800">
            レノボ・ジャパンは、2006年1月から家庭系PC回収リサイクル・サービスを提供しています（2005年12月31日までに日本アイ・ビー・エムへ申し込んだサービスは、引き続き日本アイ・ビー・エムが提供）。資源有効利用促進法にもとづき、2003年10月1日以降に出荷された家庭向けパソコンにはPCリサイクルマークが付いています。事業系・法人系のPCは対象外で、別のサービスがあります。
          </p>
          <p className="mt-3 text-xs leading-loose text-steel-500">
            出典：<a href={SRC.rec.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.rec.label}</a>（{CHECKED}確認）
          </p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-6">Lenovoの買取についてよくある質問</h2>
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
