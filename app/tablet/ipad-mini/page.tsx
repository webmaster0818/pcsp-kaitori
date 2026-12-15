import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import PriceTable from "@/components/PriceTable";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "iPad miniの買取価格｜第8世代・mini 7（A17 Pro）・mini 6・5・4の容量別の金額【2026年12月15日確認】";
const DESC =
  "iPad miniの買取価格を世代・容量別に、ゲオ・Mac買取ネット・ネットオフの公式ページで確認しました。ゲオの中古はmini 7（A17 Pro）の128GBが38,400〜48,000円、mini 6の64GBが26,400〜33,000円です（Wi-Fi、2026年12月15日確認）。";
const PATH = "/tablet/ipad-mini/";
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
  dateModified: "2026-12-15",
  mainEntityOfPage: `${SITE_URL}${PATH}`,
  author: { "@type": "Organization", name: OPERATOR.name },
  publisher: { "@type": "Organization", name: SITE_NAME },
};

const names = [
  {
    apple: "iPad mini (A20 Pro)（2026年）",
    no: "A3595／A3596",
    geo: "mini 8.5ｲﾝﾁ (A20 Pro)",
    netoff: "iPad mini (A20 Pro) 第8世代",
    mkn: "価格表に行なし",
  },
  {
    apple: "iPad mini（A17 Pro）（2024年）",
    no: "A2993／A2995",
    geo: "mini 8.3ｲﾝﾁ (A17 Pro)",
    netoff: "iPad mini 第7世代 (A17 Pro)",
    mkn: "iPad mini 7",
  },
  {
    apple: "iPad mini（第6世代）（2021年）",
    no: "A2567／A2568",
    geo: "mini 8.3ｲﾝﾁ 第6世代",
    netoff: "iPad mini 第6世代",
    mkn: "iPad mini 第6世代",
  },
  {
    apple: "iPad mini（第5世代）（2019年）",
    no: "A2133／A2124・A2126",
    geo: "mini 7.9ｲﾝﾁ 第5世代",
    netoff: "iPad mini 第5世代",
    mkn: "iPad mini 5",
  },
];

const mknRows = [
  { k: "掲載件数", v: "262件（第1世代〜「iPad mini 7」の7世代）" },
  { k: "Wi-Fiモデル", v: "46件" },
  { k: "Wi-Fi + Cellularモデル", v: "216件（SoftBank 53件・au 53件・docomo 53件・SIMフリー 55件・キャリア表記なし2件）" },
  { k: "世代別の件数", v: "第1世代 2件／第2世代 28件／3 42件／4 60件／5 30件／第6世代 40件／7 60件" },
  { k: "新品と中古品の上限金額が異なる行", v: "60件（すべて「iPad mini 7」の行）" },
];

const companies = [
  {
    name: "Mac買取ネット",
    slug: "mac-kaitori-net",
    d: "「iPad miniの買取価格表」は、モデル名・接続方式・容量・色・型番の行ごとに「新品買取上限金額」と「中古品買取上限金額」を掲載しています。262件のうち新品と中古品の金額が異なるのは「iPad mini 7」の60件だけで、ほかの世代は同じ金額でした（当サイト集計）。中古品の金額は、Macと共通の状態ランク（N・S・A・B・C・J）で決まります。",
    src: [
      { label: "Mac買取ネット「iPad miniの買取価格表」", url: "https://www.mac-kaitori.net/buy/ipad-mini-price" },
      { label: "Mac買取ネット「Macの状態ランクについて」", url: "https://www.mac-kaitori.net/rank" },
    ],
  },
  {
    name: "ネットオフ スマホ買取",
    slug: "netoff",
    d: "iPadの買取ページの「高価買取リスト」をiPad miniで絞り込むと、容量ごとに未開封品の価格が表示されます。iPad mini (A20 Pro)はnano-textureガラスと標準ガラス、Wi-FiとWi-Fi+Cellularで別の行です。標準ガラスの行は128GB・256GB・512GB、nano-textureガラスの行は256GBと512GBだけでした（当サイト確認）。減額は「買取基準と減額目安」の減額率で示され、バッテリー最大容量85%以上の条件は「iPhoneのみ」と記載されています。",
    src: [
      { label: "ネットオフ「iPad 買取」", url: "https://www.netoff.co.jp/mobilebuy/tablet/ipad/" },
      { label: "ネットオフ「買取基準と減額目安」", url: "https://www.netoff.co.jp/mobilebuy/criteria/" },
    ],
  },
  {
    name: "ゲオの買取（スマホ・タブレット）",
    slug: "geo-kaitori",
    d: "「iPadの買取価格」ページのiPad miniシリーズは、mini 8.5ｲﾝﾁ (A20 Pro)から第1世代までの8つに分かれ、画面サイズ（8.5・8.3・7.9インチ）が名称に入っています。「買取できない商品について」では、アクティベーションロックされている端末や、データ削除が完全に行われていないiPhone・iPad端末を査定・買取の対象外としています。",
    src: [
      { label: "ゲオ「iPadの買取価格」", url: "https://buymobile.geo-online.co.jp/iPad/" },
      { label: "ゲオ「買取できない商品について」", url: "https://buymobile.geo-online.co.jp/guide/unsalable.html" },
    ],
  },
  {
    name: "Apple Trade In",
    slug: "apple-trade-in",
    d: "iPadの正確な下取り額の確認にはシリアル番号が必要です。見積もり額は概算で、検査後に最初の額より低い額が通知された場合は、承諾するか拒否するかを選べます。拒否するとAppleは下取りをキャンセルし、デバイスを返却します。",
    src: [{ label: "Apple Trade In", url: "https://www.apple.com/jp/shop/trade-in" }],
  },
];

const checks = [
  {
    t: "「設定」で機種名とモデル番号を確かめる",
    d: "「設定」→「一般」→「情報」で機種名を確認し、「モデル番号」の右側の部品番号をタップするとA始まりのモデル番号が表示されます。上の表のとおり、買取店ごとに世代の呼び方が異なるため、部品番号（例：MXN63J/A）で照合するのが確実です。Mac買取ネットの「iPad mini 7」とネットオフの「第7世代 (A17 Pro)」は、同じ部品番号MXN63J/Aの行がありました。",
  },
  {
    t: "A17 Pro以降はnano-SIMトレイがない",
    d: "Appleの識別ページでは、iPad mini（A17 Pro）と(A20 Pro)は「nano-SIMトレイなし、eSIMのみ」、第6世代と第5世代のWi-Fi + Cellularモデルは本体の右側にnano-SIMトレイがあると記載されています。Cellularモデルを売る前には、eSIMの削除やSIMカードの抜き忘れがないかを確認します。",
  },
  {
    t: "A20 Proはガラスの種類も確認する",
    d: "ネットオフの価格表では、iPad mini (A20 Pro)はnano-textureガラスと標準ガラスで行が分かれています。購入時の注文内容や箱の表記でガラスの種類を確認しておくと、申し込み時の選択を誤りにくくなります。",
  },
  {
    t: "Cellularモデルは購入したキャリアを控える",
    d: "Mac買取ネットの価格表では、Cellularモデル216件がSoftBank・au・docomo・SIMフリーの行に分かれていました。Wi-Fiモデルの行は46件で、キャリアの区別はありません。",
  },
  {
    t: "「探す」を解除して初期化する",
    d: "ゲオはアクティベーションロックされている端末と、データ削除が完全に行われていないiPad端末を買取の対象外としています。Apple Trade Inも、下取りに出す前の準備としてバックアップと初期化を案内しています。",
  },
];

const price = {
  "heading": "iPad mini 7の中古は、Wi-Fi 128GBがゲオで最大48,000円、mini 6の64GBは最大33,000円です",
  "lead": "世代・容量ごとに、3社の公式ページの表示を並べました。金額は各社が公開している表示を転記したもので、当サイトの査定額ではありません。日々変わるため、申し込む前に各社のページをご確認ください。",
  "tables": [
    {
      "caption": "Wi-Fiモデル",
      "head": [
        "世代・容量",
        "ゲオ 未使用",
        "ゲオ 中古",
        "Mac買取ネット 中古の上限",
        "ネットオフ 未開封品"
      ],
      "rows": [
        [
          "iPad mini（A20 Pro）標準ガラス 128GB",
          "85,800円",
          "62,400〜78,000円",
          "—",
          "90,300円"
        ],
        [
          "iPad mini（A20 Pro）標準ガラス 256GB",
          "110,000円",
          "80,000〜100,000円",
          "—",
          "105,000円"
        ],
        [
          "iPad mini（A20 Pro）標準ガラス 512GB",
          "138,600円",
          "100,800〜126,000円",
          "—",
          "126,000円"
        ],
        [
          "iPad mini 7（A17 Pro）128GB",
          "57,200円",
          "38,400〜48,000円",
          "38,000円",
          "66,150円"
        ],
        [
          "iPad mini 7（A17 Pro）256GB",
          "66,000円",
          "44,000〜55,000円",
          "45,000円",
          "70,350円"
        ],
        [
          "iPad mini 7（A17 Pro）512GB",
          "85,800円",
          "52,000〜65,000円",
          "50,000円",
          "80,850円"
        ],
        [
          "iPad mini 6（第6世代）64GB",
          "36,300円",
          "26,400〜33,000円",
          "24,000円",
          "39,900円"
        ],
        [
          "iPad mini 6（第6世代）256GB",
          "48,400円",
          "32,000〜40,000円",
          "29,000円",
          "46,200円"
        ],
        [
          "iPad mini 5（第5世代）64GB",
          "18,000円",
          "11,200〜14,000円",
          "7,000円",
          "21,000円"
        ],
        [
          "iPad mini 5（第5世代）256GB",
          "—",
          "—",
          "11,000円",
          "25,200円"
        ],
        [
          "iPad mini 4 16GB",
          "5,500円",
          "2,000〜2,500円",
          "400円",
          "1,050円"
        ],
        [
          "iPad mini 4 32GB",
          "6,600円",
          "2,800〜3,500円",
          "500円",
          "1,050円"
        ],
        [
          "iPad mini 4 64GB",
          "7,700円",
          "3,200〜4,000円",
          "2,000円",
          "2,100円"
        ],
        [
          "iPad mini 4 128GB",
          "8,800円",
          "3,600〜4,500円",
          "2,500円",
          "2,100円"
        ]
      ]
    },
    {
      "caption": "Wi-Fi + Cellularモデル（Mac買取ネットはキャリアで異なる金額の幅）",
      "head": [
        "世代・容量",
        "ゲオ 未使用",
        "ゲオ 中古",
        "Mac買取ネット 中古の上限",
        "ネットオフ 未開封品"
      ],
      "rows": [
        [
          "iPad mini 7（A17 Pro）128GB",
          "60,500円",
          "40,000〜50,000円",
          "45,000〜52,000円",
          "82,950円"
        ],
        [
          "iPad mini 7（A17 Pro）256GB",
          "71,500円",
          "48,000〜60,000円",
          "52,000〜63,000円",
          "87,150円"
        ],
        [
          "iPad mini 7（A17 Pro）512GB",
          "90,200円",
          "56,000〜70,000円",
          "59,000〜67,000円",
          "96,600円"
        ],
        [
          "iPad mini 6（第6世代）64GB",
          "41,800円",
          "30,400〜38,000円",
          "25,000〜27,000円",
          "44,100円"
        ],
        [
          "iPad mini 6（第6世代）256GB",
          "52,800円",
          "38,400〜48,000円",
          "31,000〜34,000円",
          "50,400円"
        ]
      ]
    }
  ],
  "notes": [
    "ゲオは「買取価格の検索結果」の中古の下限〜上限、Mac買取ネットは「中古品買取上限金額」、ネットオフは未開封品の金額です。条件が異なるため、同じ列どうしで比べてください。",
    "「—」は、確認した日のページに該当する行がなかったものです。",
    "ゲオのWi-Fi + Cellularモデルは、キャリア版とSIMフリー版が同じ金額でした。"
  ],
  "sources": [
    {
      "label": "ゲオ「iPad mini 8.3」の買取価格の検索結果",
      "url": "https://buymobile.geo-online.co.jp/mitsumori/?search1=iPad+mini+8.3"
    },
    {
      "label": "ゲオ「iPadの買取価格」（iPad miniの世代別の一覧）",
      "url": "https://buymobile.geo-online.co.jp/iPad/"
    },
    {
      "label": "Mac買取ネット「iPad miniの買取価格表」",
      "url": "https://www.mac-kaitori.net/buy/ipad-mini-price"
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
    q: "iPad mini 7は今いくらで売れますか？",
    a: "2026年12月15日の表示では、iPad mini 7（A17 Pro）のWi-Fiモデルの中古は、ゲオで128GBが38,400〜48,000円、256GBが44,000〜55,000円、512GBが52,000〜65,000円です。Mac買取ネットの中古の上限は128GB 38,000円、256GB 45,000円、512GB 50,000円でした。実際の金額は査定で決まります。",
  },
  {
    q: "iPad mini 6は今いくらで売れますか？",
    a: "2026年12月15日の表示では、iPad mini 6（第6世代）のWi-Fiモデルの中古は、ゲオで64GBが26,400〜33,000円、256GBが32,000〜40,000円です。Wi-Fi + Cellularモデルは64GBが30,400〜38,000円、256GBが38,400〜48,000円でした。",
  },
  {
    q: "iPad mini 4はまだ売れますか？",
    a: "2026年12月15日の時点で、ゲオ・Mac買取ネット・ネットオフの3社に買取の行があります。ゲオの中古は16GBが2,000〜2,500円、128GBが3,600〜4,500円です。",
  },
  {
    q: "「iPad mini 7」と「iPad mini（A17 Pro）」は同じ機種ですか？",
    a: "当サイトの確認では、Mac買取ネットの「iPad mini 7」とネットオフの「iPad mini 第7世代 (A17 Pro)」には同じ部品番号（MXN63J/Aなど）の行がありました。Appleの識別ページでの名称は「iPad mini（A17 Pro）」です。申し込みの際は、部品番号で照合してください。",
  },
  {
    q: "iPad mini (A20 Pro)はどこでも買取の対象ですか？",
    a: "2026年12月2日時点で、ゲオとネットオフの価格ページにはiPad mini (A20 Pro)の項目がありましたが、Mac買取ネットのiPad mini価格表には行がありませんでした。対象かどうかは、申し込み前に各社にご確認ください。",
  },
  {
    q: "iPad miniのバッテリーの状態で減額されますか？",
    a: "社によります。ネットオフのバッテリー最大容量の数値基準は「iPhoneのみ」です。Appleは、iPadのバッテリーはフル充電サイクル1,000回で本来の容量の最大80%を維持できるよう設計されていると公表しています。",
  },
];

export default function IpadMiniPage() {
  return (
    <>
      <JsonLd data={articleLd} />
      <JsonLd data={faqPageLd(faqs)} />
      <Breadcrumbs
        items={[
          { name: "ホーム", path: "/" },
          { name: "iPad・タブレットの買取", path: "/tablet/" },
          { name: "iPad miniの買取", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">IPAD MINI</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          iPad miniの買取価格｜世代・容量別の3社の金額と、買取店ごとに異なる世代の呼び名
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          iPad miniは、同じ機種でも買取店によって「iPad mini 7」「第7世代 (A17 Pro)」「mini 8.3インチ (A17 Pro)」のように呼び名が異なります。申し込みの際に世代を取り違えると、別の機種として査定されるおそれがあります。本ページでは、Appleの識別ページのモデル番号と3社の価格ページの表記の対応、Mac買取ネットの価格表の内訳、減額と買取できない条件を、{CHECKED}に各社の公式ページを開いて確認した内容で整理しています。買取価格は、2026年12月15日に各社のページで確認した表示を次の表に転記しています。
        </p>

        <PriceTable {...price} />

        <section className="mt-10 border-2 border-vermilion bg-chalk-warm p-6">
          <h2 className="font-display text-lg text-steel-900">新しい4世代の呼び名は、Appleと3社でそれぞれ異なります</h2>
          <p className="mt-3 text-sm leading-loose text-steel-800">
            Appleの識別ページの名称とモデル番号（Wi-Fi／Wi-Fi + Cellular）に、ゲオ・ネットオフ・Mac買取ネットの価格ページの表記を当サイトで並べた表です。
          </p>
          <div className="mt-4 overflow-x-auto border border-chalk-line">
            <table className="spec-table">
              <thead>
                <tr>
                  <th>Appleの名称</th>
                  <th>モデル番号</th>
                  <th>ゲオ</th>
                  <th>ネットオフ</th>
                  <th>Mac買取ネット</th>
                </tr>
              </thead>
              <tbody>
                {names.map((r) => (
                  <tr key={r.apple}>
                    <td>{r.apple}</td>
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
            出典：<a href="https://support.apple.com/ja-jp/108043" className="underline" rel="nofollow noopener" target="_blank">Apple サポート「iPadのモデルを識別する」</a>／<a href="https://buymobile.geo-online.co.jp/iPad/" className="underline" rel="nofollow noopener" target="_blank">ゲオ「iPadの買取価格」</a>／<a href="https://www.netoff.co.jp/mobilebuy/tablet/ipad/" className="underline" rel="nofollow noopener" target="_blank">ネットオフ「iPad 買取」</a>／<a href="https://www.mac-kaitori.net/buy/ipad-mini-price" className="underline" rel="nofollow noopener" target="_blank">Mac買取ネット「iPad miniの買取価格表」</a>（{CHECKED}確認・当サイト作成）
          </p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">Mac買取ネットのiPad mini価格表262件の内訳</h2>
          <p className="mb-6 max-w-3xl text-sm leading-loose text-steel-600">
            価格表の全行を当サイトで数えた結果です。8割以上がCellularモデルのキャリア別の行で、最新の行は「iPad mini 7」でした。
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
            出典：<a href="https://www.mac-kaitori.net/buy/ipad-mini-price" className="underline" rel="nofollow noopener" target="_blank">Mac買取ネット「iPad miniの買取価格表」</a>（{CHECKED}確認・当サイト集計）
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
          <h2 className="section-title mb-6">iPad miniを申し込む前に確認したいこと</h2>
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
          <h2 className="section-title mb-6">iPad miniの買取についてよくある質問</h2>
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
              { href: "/kaitori/mac-kaitori-net/", label: "Mac買取ネットの一次確認情報", desc: "送料・返送料・入金・データ消去" },
              { href: "/guide/activation-lock/", label: "アクティベーションロックの解除", desc: "「iPadを探す」の解除" },
              { href: "/guide/ipad-battery/", label: "iPadのバッテリーの状態を確認する方法", desc: "最大容量を表示できるモデルと見方" },
              { href: "/guide/data-shokyo/", label: "売る前のデータ消去の手順", desc: "iPadの初期化の順番" },
              { href: "/compare/", label: "掲載サービスの統一比較表", desc: "送料・返送料・入金・データ消去" },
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
