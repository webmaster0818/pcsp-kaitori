import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "iPhoneのストレージの見方｜容量・空き容量・iCloudの確認方法と、iPhone 17など機種別の容量【2026年12月確認】";
const DESC =
  "iPhoneのストレージは「設定」→「一般」→「iPhoneストレージ」で見ます。グラフや一覧に出る「システムデータ」などの意味、iCloudストレージの確認場所、iPhone 17（256GB・512GB）など機種別の容量を、Appleの公式ページで確認しました（2026年12月16日）。";
const PATH = "/iphone/youryou-kakunin/";
const CHECKED = "2026年12月3日";
const RECHECKED = "2026年12月16日";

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
  datePublished: "2026-12-03",
  dateModified: "2026-12-16",
  mainEntityOfPage: `${SITE_URL}${PATH}`,
  author: { "@type": "Organization", name: OPERATOR.name },
  publisher: { "@type": "Organization", name: SITE_NAME },
};

const SRC = {
  "st": {
    "label": "Apple サポート「iPhoneやiPadのストレージを確認する方法」",
    "url": "https://support.apple.com/ja-jp/108429"
  },
  "ic": {
    "label": "Apple サポート「iCloudストレージとデバイスストレージの違い」",
    "url": "https://support.apple.com/ja-jp/102670"
  },
  "gb": {
    "label": "Apple サポート「ストレージ容量の表示方法」",
    "url": "https://support.apple.com/ja-jp/102119"
  },
  "id": {
    "label": "Apple サポート「iPhoneのモデルを識別する」",
    "url": "https://support.apple.com/ja-jp/108044"
  },
  "sell": {
    "label": "Apple サポート「iPhoneやiPadを売却、譲渡、下取りに出す前にやっておくべきこと」",
    "url": "https://support.apple.com/ja-jp/109511"
  },
  "net": {
    "label": "ネットオフ「iPhone 8 買取」",
    "url": "https://www.netoff.co.jp/mobilebuy/smartphone/iphone/iphone8/iphone8.html"
  },
  "geo": {
    "label": "ゲオ「iPhone8の買取価格一覧」",
    "url": "https://buymobile.geo-online.co.jp/mitsumori/?model_name=iPhone8"
  }
};

const rows0: string[][] = [
  [
    "本体の使用量と内訳",
    "「設定」→「一般」→「iPhoneストレージ」。「おすすめ」とアプリの一覧が使用量とともに表示されます"
  ],
  [
    "アプリごとの内訳",
    "上の画面でアプリの名前をタップ。「アプリを取り除く」（書類とデータは残る）と「アプリを削除」を選べます"
  ],
  [
    "iCloudの使用量",
    "「設定」→自分の名前→「iCloud」→「ストレージ」または「ストレージを管理」"
  ],
  [
    "パソコンで確認",
    "MacはFinder、WindowsはAppleデバイスアプリ（ない場合はiTunes）で、接続したiPhoneを選ぶと種類別の横棒グラフで表示されます"
  ]
];
const rowsCat: string[][] = [
  [
    "アプリ",
    "インストールしたアプリとその中のデータ、「ファイル」アプリでiPhone内に保存したもの、Safariでダウンロードしたもの"
  ],
  [
    "写真",
    "「写真」アプリに保存されている写真とビデオ"
  ],
  [
    "メディア",
    "音楽、ビデオ、ポッドキャスト、着信音、ボイスメモなど"
  ],
  [
    "メッセージ・メール",
    "メッセージやメールと、その添付ファイル"
  ],
  [
    "iCloud Drive",
    "iCloud Driveのうち、iPhone本体にダウンロードされているもの"
  ],
  [
    "システムデータ",
    "Siriの音声、フォント、辞書、ログ、キャッシュなど、利用者が直接は削除できないもの"
  ],
  [
    "システム",
    "iOSが使っている容量。機種によって異なります"
  ]
];
const cards1: { t: string; d: string; href?: string }[] = [
  {
    "t": "256GBのiPhoneで、256GBすべては使えません",
    "d": "Appleは、本体容量の一部がフォーマットに使われるほか、オペレーティングシステムなどにも本体容量が使われるため、実際にフォーマットされた容量は表記より少なくなると説明しています。"
  },
  {
    "t": "パソコンの表示と差が出ることがあります",
    "d": "Finder・Appleデバイスアプリ・iTunesでは、キャッシュされた曲・ビデオ・写真が「その他」に分類されることがあり、「ミュージック」や「ビデオ」の使用量がiPhone本体の表示と違う場合があります。キャッシュファイルは必要に応じて自動的に削除されます。"
  },
  {
    "t": "古いiOSでは数え方が異なります",
    "d": "Appleは容量を10進法（1GB＝10億バイト）で示していますが、iOS 10以前などでは2進法（1GB＝1,073,741,824バイト）で測定されていると説明しています。"
  }
];
const rows2: string[][] = [
  [
    "iPhone Duo・18 Pro・18 Pro Max",
    "256GB・512GB・1TB・2TB"
  ],
  [
    "iPhone 17 Pro Max",
    "256GB・512GB・1TB・2TB"
  ],
  [
    "iPhone 17 Pro・iPhone Air",
    "256GB・512GB・1TB"
  ],
  [
    "iPhone 17・17e",
    "256GB・512GB"
  ],
  [
    "iPhone 16・16 Plus・16e",
    "128GB・256GB・512GB"
  ],
  [
    "iPhone 16 Pro／16 Pro Max",
    "128GB〜1TB／256GB〜1TB"
  ],
  [
    "iPhone 15・15 Plus",
    "128GB・256GB・512GB"
  ],
  [
    "iPhone 15 Pro／15 Pro Max",
    "128GB〜1TB／256GB〜1TB"
  ],
  [
    "iPhone 14・14 Plus／14 Pro・14 Pro Max",
    "128GB・256GB・512GB／128GB〜1TB"
  ],
  [
    "iPhone 13・13 mini／13 Pro・13 Pro Max",
    "128GB・256GB・512GB／128GB〜1TB"
  ],
  [
    "iPhone 12・12 mini／12 Pro・12 Pro Max",
    "64GB・128GB・256GB／128GB・256GB・512GB"
  ],
  [
    "iPhone SE（第3世代・第2世代）",
    "64GB・128GB・256GB"
  ],
  [
    "iPhone 11／11 Pro・11 Pro Max",
    "64GB・128GB・256GB／64GB・256GB・512GB"
  ],
  [
    "iPhone XR／XS・XS Max",
    "64GB・128GB・256GB／64GB・256GB・512GB"
  ],
  [
    "iPhone X",
    "64GB・256GB"
  ],
  [
    "iPhone 8・8 Plus",
    "64GB・128GB・256GB"
  ]
];
const cards3: { t: string; d: string; href?: string }[] = [
  {
    "t": "申し込み画面の「容量」",
    "d": "ネットオフのiPhone 8のページでは、最初に「容量を教えてください」として本体容量（256GB・64GB）を選ぶ形式です。ゲオのiPhone 8の一覧も64GB・128GB・256GBの行に分かれ、容量ごとに金額が異なります。"
  },
  {
    "t": "空き容量を増やしてから売る必要",
    "d": "売却の前には、Appleの案内どおり、バックアップとサインアウトのうえで「すべてのコンテンツと設定を消去」を行います。消去を前提にするため、売るためだけにアプリや写真を1つずつ削除する必要はありません。"
  },
  {
    "t": "容量が足りずバックアップできないとき",
    "d": "iCloudの容量が足りるかは、上の「iCloudの使用量」で確認します。クイックスタートで新しいiPhoneに直接転送する方法や、パソコンにバックアップする方法もあります。"
  }
];

const faqs = [
  {
    "q": "iPhoneの空き容量はどこで見られますか？",
    "a": "「設定」→「一般」→「iPhoneストレージ」で、使用量とアプリごとの内訳を確認できます（Apple サポート、2026年12月16日確認）。"
  },
  {
    "q": "iPhone 17の容量は何GBですか？",
    "a": "iPhone 17は256GBと512GBの2種類です。iPhone 17 Proは256GB・512GB・1TB、iPhone 17 Pro Maxはこれに2TBが加わります（Apple サポート、2026年12月16日確認）。手元の端末の使用量は、どの機種も「設定」→「一般」→「iPhoneストレージ」で確認します。"
  },
  {
    "q": "iCloudのストレージはどこで確認しますか？",
    "a": "「設定」で自分の名前をタップし、「iCloud」を開くと使用済みの容量がわかります。「ストレージ」または「ストレージを管理」をタップすると内訳が表示されます（Apple サポート、2026年12月16日確認）。"
  },
  {
    "q": "「システムデータ」は削除できますか？",
    "a": "Siriの音声、フォント、辞書、ログ、キャッシュなどで、利用者が直接は削除できないものとAppleが説明しています。空き容量が少なくなると、一時ファイルなどの不要なものはiPhoneが自動で削除します（2026年12月16日確認）。"
  },
  {
    "q": "iCloudの容量を増やすと、本体の容量も増えますか？",
    "a": "増えません。Appleは、iCloudストレージはクラウドの容量、デバイスストレージは本体の容量で、別のものと説明しています。iCloud写真などで本体の使用量を最適化することはできます。"
  },
  {
    "q": "「アプリを取り除く」と「アプリを削除」は何が違いますか？",
    "a": "「アプリを取り除く」はアプリ本体の分の容量を解放し、書類とデータを残します。「アプリを削除」は関連データも削除します。"
  },
  {
    "q": "容量が大きいiPhoneのほうが買取で有利ですか？",
    "a": "ゲオのiPhone 8の一覧では、64GB・128GB・256GBの順に未使用・中古とも金額が高くなっていました（同じキャリア・同じSIMロックの状態で比較、2026年12月3日、当サイト集計）。差の大きさは機種によって異なります。"
  }
];

const related = [
  { "href": "/iphone/kishu-kakunin/", "label": "iPhoneの機種を確認する方法", "desc": "設定画面と本体のモデル番号、日本のモデル番号の一覧" },
  {
    "href": "/iphone/",
    "label": "iPhoneの買取",
    "desc": "世代別の確認事項と宅配買取サービスの条件"
  },
  {
    "href": "/iphone/kaitori-kakaku/",
    "label": "iPhoneの買取価格の調べ方",
    "desc": "6社の価格表示と状態ランク・バッテリーの条件"
  },
  {
    "href": "/iphone/iphone-8/",
    "label": "iPhone 8の買取",
    "desc": "容量・SIMロックで分かれる行と修理の扱い"
  },
  {
    "href": "/android/youryou-kakunin/",
    "label": "Androidの容量の確認",
    "desc": "メーカーごとの設定画面の場所"
  },
  {
    "href": "/guide/data-shokyo/",
    "label": "売る前のデータ消去の手順",
    "desc": "バックアップ・サインアウト・初期化の順番"
  },
  {
    "href": "/guide/activation-lock/",
    "label": "アクティベーションロックの解除",
    "desc": "「探す」の解除"
  }
];

export default function IphoneYouryouPage() {
  return (
    <>
      <JsonLd data={articleLd} />
      <JsonLd data={faqPageLd(faqs)} />
      <Breadcrumbs
        items={[
          { name: "ホーム", path: "/" },
          { name: "iPhoneの買取", path: "/iphone/" },
          { name: "iPhoneの空き容量の確認", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">IPHONE STORAGE</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          iPhoneのストレージの見方｜容量・空き容量・iCloudの確認方法と、機種別の容量一覧
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          iPhoneの「容量」には、本体の容量、空き容量、iCloudの容量の3つがあり、確認する場所が異なります。機種変更や売却で必要になるのは主に本体の容量です。本ページでは、Appleのサポートページで確認した手順と、Appleの識別ページに載っている機種別の容量を整理しています。
        </p>

        <section className="mt-10 border-2 border-vermilion bg-chalk-warm p-6">
          <h2 className="font-display text-lg text-steel-900">「設定」→「一般」→「iPhoneストレージ」で、使用量とアプリごとの内訳がわかります</h2>
          <p className="mt-3 max-w-3xl text-sm leading-loose text-steel-800">
            本体のストレージとiCloudのストレージは、設定アプリの別の場所に表示されます。
          </p>
          <div className="mt-4 overflow-x-auto border border-chalk-line">
            <table className="spec-table">
              
              <tbody>
                {rows0.map((r) => (
                  <tr key={r.join("|")}>
                    <th className="w-48 md:w-64">{r[0]}</th><td>{r[1]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs leading-loose text-steel-500">
            出典：<a href={SRC.st.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.st.label}</a>／<a href={SRC.ic.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.ic.label}</a>（{RECHECKED}確認）
          </p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">「iPhoneストレージ」に出る項目の見方</h2>
          <p className="mt-3 max-w-3xl text-sm leading-loose text-steel-800">
            画面には、使用量が種類ごとに分けて表示されます。空きを増やしたいときは、使用量の大きいアプリや写真から見直すと効果を確かめやすくなります。システムとシステムデータは、自分で選んで消すことはできません。
          </p>
          <div className="mt-4 overflow-x-auto border border-chalk-line">
            <table className="spec-table">
              <thead><tr><th>項目</th><th>含まれるもの</th></tr></thead>
              <tbody>
                {rowsCat.map((r) => (
                  <tr key={r[0]}>
                    <th className="w-40 md:w-56">{r[0]}</th><td>{r[1]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs leading-loose text-steel-500">
            出典：<a href={SRC.st.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.st.label}</a>（{RECHECKED}確認）
          </p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">表示される数字が合わない理由</h2>
          <div className="mt-4 space-y-4">
            {cards1.map((c, i) => (
              <div key={i} className="border border-chalk-line bg-chalk-card p-5">
                <h3 className="flex items-baseline gap-3 font-display text-base text-steel-900">
                  {c.href ? <Link href={c.href} className="hover:text-vermilion">{c.t}</Link> : c.t}
                </h3>
                <p className="mt-2 text-[13px] leading-loose text-steel-700">{c.d}</p>
              </div>
            ))}
          </div>
          <p className="mt-3 text-xs leading-loose text-steel-500">
            出典：<a href={SRC.gb.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.gb.label}</a>／<a href={SRC.st.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.st.label}</a>（{CHECKED}確認）
          </p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">iPhone 17・16など機種別の本体容量（Appleの識別ページ）</h2>
          <p className="mt-3 max-w-3xl text-sm leading-loose text-steel-800">
            手元のiPhoneの表示が次のどの容量に当たるかを確かめると、本体容量を特定しやすくなります。
          </p>
          <div className="mt-4 overflow-x-auto border border-chalk-line">
            <table className="spec-table">
              <thead><tr><th>機種</th><th>容量</th></tr></thead>
              <tbody>
                {rows2.map((r) => (
                  <tr key={r.join("|")}>
                    {r.map((c, i) => <td key={i}>{c}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs leading-loose text-steel-500">
            出典：<a href={SRC.id.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.id.label}</a>（{RECHECKED}確認）
          </p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">買取の申し込みで選ぶのは、空き容量ではなく本体容量です</h2>
          <div className="mt-4 space-y-4">
            {cards3.map((c, i) => (
              <div key={i} className="border border-chalk-line bg-chalk-card p-5">
                <h3 className="flex items-baseline gap-3 font-display text-base text-steel-900">
                  {c.href ? <Link href={c.href} className="hover:text-vermilion">{c.t}</Link> : c.t}
                </h3>
                <p className="mt-2 text-[13px] leading-loose text-steel-700">{c.d}</p>
              </div>
            ))}
          </div>
          <p className="mt-3 text-xs leading-loose text-steel-500">
            出典：<a href={SRC.net.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.net.label}</a>／<a href={SRC.geo.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.geo.label}</a>／<a href={SRC.sell.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.sell.label}</a>（{CHECKED}確認）
          </p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-6">iPhoneの容量についてよくある質問</h2>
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
