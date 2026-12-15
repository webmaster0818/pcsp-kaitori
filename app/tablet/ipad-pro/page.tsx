import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import PriceTable from "@/components/PriceTable";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "iPad Proの買取価格｜M5・M4・第6〜第1世代の容量別の3社の金額とモデル番号の調べ方【2026年12月15日確認】";
const DESC =
  "iPad Proの買取価格を世代・容量別に、ゲオ・Mac買取ネット・ネットオフの公式ページで確認しました。ゲオの中古は11インチ（M4）256GBが80,000〜100,000円、12.9インチ第5世代128GBが53,600〜67,000円です（Wi-Fi、2026年12月15日確認）。";
const PATH = "/tablet/ipad-pro/";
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
  dateModified: "2026-12-15",
  mainEntityOfPage: `${SITE_URL}${PATH}`,
  author: { "@type": "Organization", name: OPERATOR.name },
  publisher: { "@type": "Organization", name: SITE_NAME },
};

const mknRows = [
  { k: "掲載件数", v: "583件" },
  { k: "Wi-Fiモデル", v: "199件" },
  { k: "Wi-Fi + Cellularモデル", v: "384件（SoftBank・au・docomo・SIMフリーが各96件）" },
  { k: "新品と中古品の上限金額が同じ行", v: "537件" },
];

const companies = [
  {
    name: "Mac買取ネット",
    slug: "mac-kaitori-net",
    d: "iPad・iPad Air・iPad mini・iPad Proの4つの買取価格表を公開しています。各行はモデル名・接続方式・容量・色・型番（例：iPad Pro 4 11インチ Wi-Fiモデル 128GB スペースグレイ MNXD3J/A）で、「新品買取上限金額」と「中古品買取上限金額」が並びます。中古品の金額は、Macと共通の状態ランク（N・S・A・B・C・J）で決まります。",
    src: [
      { label: "Mac買取ネット「iPad Proの買取価格表」", url: "https://www.mac-kaitori.net/buy/ipad-pro-price" },
      { label: "Mac買取ネット「Macの状態ランクについて」", url: "https://www.mac-kaitori.net/rank" },
    ],
  },
  {
    name: "ネットオフ スマホ買取",
    slug: "netoff",
    d: "iPadの買取ページの「高価買取リスト」は、iPad Pro・iPad Air・iPad mini・iPadで絞り込め、容量ごとに未開封品の価格を表示しています。iPad Pro（M4・M5）はNano-Textureガラスと標準ガラス、Wi-FiとWi-Fi+Cellularで別の行で、Nano-Textureガラスの8つの行はいずれも1TBと2TBだけでした（当サイト確認）。減額は「買取基準と減額目安」の減額率（美品10〜25%〜目立つキズあり40〜60%など）で示され、バッテリー最大容量85%以上の条件は「iPhoneのみ」と記載されています。",
    src: [
      { label: "ネットオフ「iPad 買取」", url: "https://www.netoff.co.jp/mobilebuy/tablet/ipad/" },
      { label: "ネットオフ「買取基準と減額目安」", url: "https://www.netoff.co.jp/mobilebuy/criteria/" },
    ],
  },
  {
    name: "ゲオの買取（スマホ・タブレット）",
    slug: "geo-kaitori",
    d: "「iPadの買取価格」ページのiPad Proシリーズは、Pro 13インチ（M5）、Pro 11インチ（M5）、Pro 13インチ（M4）、Pro 11インチ（M4）、Pro 12.9インチ 第6世代のように、サイズ・チップ・世代別に分かれています。査定基準は未使用品・中古品（上限）・中古品（下限）・中古品（画面ヒビ）・ジャンク品・買取不可の区分で、ネットワーク利用制限が「×」の端末やアクティベーションロックされた端末は買取をお断りすると記載されています。",
    src: [
      { label: "ゲオ「iPadの買取価格」", url: "https://buymobile.geo-online.co.jp/iPad/" },
      { label: "ゲオ「買取できない商品について」", url: "https://buymobile.geo-online.co.jp/guide/unsalable.html" },
    ],
  },
  {
    name: "Apple Trade In",
    slug: "apple-trade-in",
    d: "iPadの正確な下取り額の確認にはシリアル番号が必要です。見積もり額は概算で、パートナー会社で検査した状態が申告と異なる場合は変更後の額が提示されます。変更後の額は承諾または拒否（デバイスは返却）を選べます。",
    src: [{ label: "Apple Trade In", url: "https://www.apple.com/jp/shop/trade-in" }],
  },
];

const checks = [
  {
    t: "モデル番号でWi-Fi／Cellularと世代を特定する",
    d: "Appleは、iPadのモデルはモデル番号から判別できると案内しています。「設定」→「一般」→「情報」で「モデル番号」の右側に表示される部品番号をタップすると、モデル番号が表示されます。Appleの識別ページでは、同じiPad Pro 13インチ（M5）でもWi-FiモデルはA3360、Wi-Fi + CellularモデルはA3361と番号が異なります（11インチ（M5）はA3357とA3358）。",
  },
  {
    t: "Nano-textureガラスは1TB・2TBモデルのオプション",
    d: "Appleの識別ページでは、iPad Pro（M4・M5）のNano-textureガラスは1TBと2TBのモデルで選択できるオプションとして記載されています。ネットオフの高価買取リストでもNano-Textureガラスの行は1TBと2TBだけで、標準ガラスの行とは別の価格です。256GB・512GBのモデルであれば標準ガラスと判断できます。",
  },
  {
    t: "Wi-FiモデルかCellularモデルかを確認する",
    d: "購入時の注文履歴や箱の表記でモデル名と型番を確認します。Mac買取ネットの価格表ではモデル名に「Wi-Fiモデル」「Wi-Fi + Cellularモデル」と書かれ、Cellularモデルはキャリア別の行に分かれるため、購入したキャリア（またはSIMフリー）も把握しておきます。",
  },
  {
    t: "Cellularモデルはネットワーク利用制限を確認する",
    d: "Cellularモデルは、分割払いの残債などでネットワーク利用制限がかかっていると減額や買取不可の対象になります。ゲオは「×」の端末の買取をお断りしており、Wi-Fiモデルにはこの確認は不要です。",
  },
  {
    t: "バッテリーの劣化は申告どおりに",
    d: "Appleは、iPadのバッテリーはフル充電サイクル1,000回で本来の容量の最大80%を維持できるよう設計されていると公表しています。ネットオフのバッテリーの数値基準はiPhoneのみで、iPadには数値の基準が示されていません。ほかの社でも状態の申告と実機が異なると減額の理由になります。",
  },
];

const price = {
  "heading": "iPad Proの中古は、ゲオで11インチ（M4）256GBが最大100,000円、11インチ（第2世代）128GBが最大46,000円です",
  "lead": "Wi-Fiモデルの世代・容量ごとに、3社の公式ページの表示を並べました。M5・M4は標準ガラスの金額です。金額は各社が公開している表示を転記したもので、当サイトの査定額ではありません。日々変わるため、申し込む前に各社のページをご確認ください。",
  "tables": [
    {
      "head": [
        "世代・容量",
        "ゲオ 未使用",
        "ゲオ 中古",
        "Mac買取ネット 中古の上限",
        "ネットオフ 未開封品"
      ],
      "rows": [
        [
          "iPad Pro 13インチ（M5） 256GB",
          "148,500円",
          "108,000〜135,000円",
          "—",
          "174,300円"
        ],
        [
          "iPad Pro 13インチ（M5） 512GB",
          "165,000円",
          "116,000〜145,000円",
          "—",
          "199,500円"
        ],
        [
          "iPad Pro 13インチ（M5） 1TB",
          "187,000円",
          "136,000〜170,000円",
          "—",
          "220,500円"
        ],
        [
          "iPad Pro 11インチ（M5） 256GB",
          "124,300円",
          "84,000〜105,000円",
          "—",
          "147,000円"
        ],
        [
          "iPad Pro 11インチ（M5） 512GB",
          "132,000円",
          "96,000〜120,000円",
          "—",
          "160,650円"
        ],
        [
          "iPad Pro 11インチ（M5） 1TB",
          "170,500円",
          "124,000〜155,000円",
          "—",
          "190,050円"
        ],
        [
          "iPad Pro 13インチ（M4） 256GB",
          "118,800円",
          "86,400〜108,000円",
          "—",
          "145,950円"
        ],
        [
          "iPad Pro 13インチ（M4） 512GB",
          "130,900円",
          "96,000〜120,000円",
          "—",
          "154,350円"
        ],
        [
          "iPad Pro 13インチ（M4） 1TB",
          "139,700円",
          "101,600〜127,000円",
          "—",
          "176,400円"
        ],
        [
          "iPad Pro 11インチ（M4） 256GB",
          "110,000円",
          "80,000〜100,000円",
          "78,000円",
          "121,800円"
        ],
        [
          "iPad Pro 11インチ（M4） 512GB",
          "115,500円",
          "84,000〜105,000円",
          "85,000円",
          "131,250円"
        ],
        [
          "iPad Pro 11インチ（M4） 1TB",
          "132,000円",
          "96,000〜120,000円",
          "93,000円",
          "140,700円"
        ],
        [
          "iPad Pro 12.9インチ（第6世代） 128GB",
          "77,000円",
          "58,400〜73,000円",
          "59,000円",
          "95,550円"
        ],
        [
          "iPad Pro 12.9インチ（第6世代） 256GB",
          "85,800円",
          "64,000〜80,000円",
          "63,000円",
          "100,800円"
        ],
        [
          "iPad Pro 12.9インチ（第6世代） 512GB",
          "89,100円",
          "65,600〜82,000円",
          "74,000円",
          "107,100円"
        ],
        [
          "iPad Pro 11インチ（第4世代） 128GB",
          "78,100円",
          "56,800〜71,000円",
          "45,000円",
          "80,850円"
        ],
        [
          "iPad Pro 11インチ（第4世代） 256GB",
          "83,600円",
          "60,800〜76,000円",
          "52,000円",
          "90,300円"
        ],
        [
          "iPad Pro 11インチ（第4世代） 512GB",
          "78,100円",
          "62,400〜78,000円",
          "56,000円",
          "95,550円"
        ],
        [
          "iPad Pro 12.9インチ（第5世代） 128GB",
          "73,700円",
          "53,600〜67,000円",
          "52,000円",
          "80,850円"
        ],
        [
          "iPad Pro 12.9インチ（第5世代） 256GB",
          "80,300円",
          "58,400〜73,000円",
          "50,000円",
          "84,000円"
        ],
        [
          "iPad Pro 11インチ（第3世代） 128GB",
          "61,000円",
          "46,400〜58,000円",
          "38,000円",
          "68,250円"
        ],
        [
          "iPad Pro 11インチ（第3世代） 256GB",
          "67,000円",
          "52,800〜66,000円",
          "43,000円",
          "71,400円"
        ],
        [
          "iPad Pro 12.9インチ（第4世代） 128GB",
          "59,400円",
          "44,800〜56,000円",
          "27,000円",
          "69,300円"
        ],
        [
          "iPad Pro 12.9インチ（第4世代） 256GB",
          "62,700円",
          "47,200〜59,000円",
          "31,000円",
          "70,350円"
        ],
        [
          "iPad Pro 11インチ（第2世代） 128GB",
          "48,400円",
          "36,800〜46,000円",
          "27,000円",
          "49,350円"
        ],
        [
          "iPad Pro 11インチ（第2世代） 256GB",
          "52,800円",
          "40,000〜50,000円",
          "32,000円",
          "55,650円"
        ],
        [
          "iPad Pro 12.9インチ（第3世代） 64GB",
          "41,000円",
          "31,200〜39,000円",
          "22,000円",
          "48,300円"
        ],
        [
          "iPad Pro 12.9インチ（第3世代） 256GB",
          "44,000円",
          "34,400〜43,000円",
          "25,000円",
          "52,500円"
        ],
        [
          "iPad Pro 11インチ（第1世代） 64GB",
          "31,000円",
          "17,600〜22,000円",
          "14,000円",
          "35,700円"
        ],
        [
          "iPad Pro 11インチ（第1世代） 256GB",
          "33,000円",
          "21,600〜27,000円",
          "17,000円",
          "39,900円"
        ],
        [
          "iPad Pro 12.9インチ（第2世代） 64GB",
          "20,000円",
          "9,600〜12,000円",
          "4,000円",
          "21,000円"
        ],
        [
          "iPad Pro 12.9インチ（第2世代） 256GB",
          "24,000円",
          "12,000〜15,000円",
          "6,000円",
          "23,100円"
        ],
        [
          "iPad Pro 10.5インチ 64GB",
          "13,000円",
          "6,400〜8,000円",
          "3,000円",
          "10,500円"
        ],
        [
          "iPad Pro 10.5インチ 256GB",
          "19,000円",
          "9,600〜12,000円",
          "4,500円",
          "14,700円"
        ],
        [
          "iPad Pro 9.7インチ 32GB",
          "8,800円",
          "3,600〜4,500円",
          "2,000円",
          "4,200円"
        ],
        [
          "iPad Pro 9.7インチ 128GB",
          "12,000円",
          "4,800〜6,000円",
          "2,500円",
          "5,250円"
        ]
      ]
    }
  ],
  "notes": [
    "ゲオは「買取価格の検索結果」の中古の下限〜上限、Mac買取ネットは「中古品買取上限金額」、ネットオフは未開封品の金額です。条件が異なるため、同じ列どうしで比べてください。",
    "「—」は、確認した日のページに該当する行がなかったものです。",
    "Nano-textureガラス（Wi-Fiモデル）の中古は、ゲオで11インチ（M4）1TBが104,000〜130,000円と、標準ガラスより高い金額でした。SIMフリーのCellularモデルの中古は、ゲオで11インチ（M4）1TBが100,000〜125,000円、13インチ（M5）1TBが144,000〜180,000円と、同じ容量のWi-Fiモデルより高い金額でした。"
  ],
  "sources": [
    {
      "label": "ゲオ「iPad Pro」の買取価格の検索結果",
      "url": "https://buymobile.geo-online.co.jp/mitsumori/?search1=iPad+Pro"
    },
    {
      "label": "Mac買取ネット「iPad Proの買取価格表」",
      "url": "https://www.mac-kaitori.net/buy/ipad-pro-price"
    },
    {
      "label": "ネットオフ「iPad 買取」",
      "url": "https://www.netoff.co.jp/mobilebuy/tablet/ipad/"
    }
  ],
  "checked": "2026年12月15日"
};

const faqs = [
  {
    q: "iPad Proは今いくらで売れますか？",
    a: "2026年12月15日のゲオの表示では、Wi-Fiモデルの中古は、13インチ（M5）256GBが108,000〜135,000円、11インチ（M4）256GBが80,000〜100,000円、12.9インチ（第6世代）128GBが58,400〜73,000円、11インチ（第3世代）128GBが46,400〜58,000円です。実際の金額は査定で決まります。",
  },
  {
    q: "古いiPad Proも売れますか？",
    a: "2026年12月15日の時点で、ゲオ・Mac買取ネット・ネットオフの3社に、10.5インチや9.7インチの行があります。ゲオの中古は、10.5インチ64GBが6,400〜8,000円、9.7インチ32GBが3,600〜4,500円でした。",
  },
  {
    q: "同じiPadでもCellularモデルのほうが行が多いのはなぜですか？",
    a: "Cellularモデルは購入したキャリアごとに型番が異なるためです。Mac買取ネットのiPad Pro価格表では、Cellularモデル384件がSoftBank・au・docomo・SIMフリーの各96件に分かれていました（2026年12月1日、当サイト集計）。",
  },
  {
    q: "iPad Proのバッテリーの状態で減額されますか？",
    a: "社によります。ネットオフはバッテリー最大容量の数値基準を「iPhoneのみ」としています。Appleの設計上の目安は1,000回のフル充電サイクルで容量の最大80%です。著しい膨張は多くの社で買取不可またはジャンク扱いになります。",
  },
  {
    q: "Apple Pencilや純正キーボードも一緒に売れますか？",
    a: "ゲオはApple Pencilを買取対象にしており、刻印のあるものや技適マークのないものは買取できないと記載しています。ほかの社の扱いは各社の公式サイトでご確認ください。",
  },
];

export default function IpadProPage() {
  return (
    <>
      <JsonLd data={articleLd} />
      <JsonLd data={faqPageLd(faqs)} />
      <Breadcrumbs
        items={[
          { name: "ホーム", path: "/" },
          { name: "iPad・タブレットの買取", path: "/tablet/" },
          { name: "iPad Proの買取", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">IPAD PRO</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          iPad Proの買取価格｜世代・容量別の3社の金額と、価格表が分かれるWi-Fi・Cellular・ガラスの違い
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          iPad Proは、同じ世代・同じ容量でも、Wi-FiモデルかWi-Fi + Cellularモデルか、Cellularならどのキャリアで購入したか、M4・M5ではNano-textureガラスかどうかによって、買取店の価格表の行が分かれます。本ページでは、Appleの公式の案内でモデルを特定する方法と、4社の公式サイトで価格がどのように示されているか、減額の条件を、{CHECKED}に各社の公式ページを開いて確認した内容で整理しています。買取価格は、2026年12月15日に各社のページで確認した表示を次の表に転記しています。
        </p>

        <PriceTable {...price} />

        <section className="mt-10 border-2 border-vermilion bg-chalk-warm p-6">
          <h2 className="font-display text-lg text-steel-900">iPad Proの価格表583件のうち、約3分の2はCellularモデルのキャリア別の行でした</h2>
          <p className="mt-3 text-sm leading-loose text-steel-800">
            Mac買取ネットのiPad Pro買取価格表を当サイトで数えた結果です。価格を調べる前に、接続方式とキャリアを特定しておく必要があることがわかります。
          </p>
          <div className="mt-4 overflow-x-auto border border-chalk-line">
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
            出典：<a href="https://www.mac-kaitori.net/buy/ipad-pro-price" className="underline" rel="nofollow noopener" target="_blank">Mac買取ネット「iPad Proの買取価格表」</a>（{CHECKED}確認・当サイト集計）
          </p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">各社の公式の価格の示し方と減額の条件</h2>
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
          <h2 className="section-title mb-6">iPad Proの価格表を引く前に確認したいこと</h2>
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
          <h2 className="section-title mb-6">iPad Proの買取についてよくある質問</h2>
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
              { href: "/kaitori/mac-kaitori-net/", label: "Mac買取ネットの一次確認情報", desc: "送料・返送料・入金・データ消去" },
              { href: "/iphone/kaitori-kakaku/", label: "iPhoneの買取価格の調べ方", desc: "6社の価格表示と状態ランク・バッテリーの条件" },
              { href: "/guide/activation-lock/", label: "アクティベーションロックの解除", desc: "「iPadを探す」の解除" },
              { href: "/guide/ipad-battery/", label: "iPadのバッテリーの状態を確認する方法", desc: "最大容量を表示できるモデルと見方" },
              { href: "/guide/data-shokyo/", label: "売る前のデータ消去の手順", desc: "iPadの初期化の順番" },
              { href: "/compare/", label: "掲載サービスの統一比較表", desc: "送料・返送料・入金・データ消去" },
              { href: "/mac/macbook-pro/", label: "MacBook Proの買取", desc: "Mac買取ネットの状態ランクと付属品の減額" },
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
