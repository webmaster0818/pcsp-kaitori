import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "OPPOの買取｜価格一覧165件のシリーズ別内訳とワイモバイル版の違い【2026年12月4日確認】";
const DESC =
  "OPPOの買取について、ゲオの価格一覧165件をシリーズ別に集計し、ワイモバイル版・UQモバイル版とSIMフリー版の金額の違いを整理しました。OPPO公式の仕様7機種、にこスマ買取11機種の掲載状況も確認しています（2026年12月4日確認）。";
const PATH = "/android/oppo/";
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
  "geo": {
    "label": "ゲオ「OPPO」の買取価格の検索結果",
    "url": "https://buymobile.geo-online.co.jp/mitsumori/?search1=OPPO"
  },
  "nico": {
    "label": "にこスマ買取「OPPOの買取価格」",
    "url": "https://www.nicosuma.com/sell/smartphone/oppo"
  },
  "net": {
    "label": "ネットオフ「スマホ買取」の機種一覧",
    "url": "https://www.netoff.co.jp/mobilebuy/smartphone/"
  },
  "o15": {
    "label": "OPPO「Reno15 A スペック」",
    "url": "https://www.oppo.com/jp/smartphones/series-reno/reno15-a/specs/"
  },
  "o13": {
    "label": "OPPO「Reno13 A スペック」",
    "url": "https://www.oppo.com/jp/smartphones/series-reno/reno13-a/specs/"
  },
  "o11": {
    "label": "OPPO「Reno11 A スペック」",
    "url": "https://www.oppo.com/jp/smartphones/series-reno/reno11-a/specs/"
  },
  "a5": {
    "label": "OPPO「A5 5G スペック」",
    "url": "https://www.oppo.com/jp/smartphones/series-a/a5-5g/specs/"
  },
  "a3": {
    "label": "OPPO「A3 5G スペック」",
    "url": "https://www.oppo.com/jp/smartphones/series-a/a3-5g/specs/"
  },
  "a79": {
    "label": "OPPO「A79 5G スペック」",
    "url": "https://www.oppo.com/jp/smartphones/series-a/a79-5g/specs/"
  },
  "x8": {
    "label": "OPPO「Find X8 スペック」",
    "url": "https://www.oppo.com/jp/smartphones/series-find-x/find-x8/specs/"
  }
};

const rows0: string[][] = [
  [
    "Reno",
    "77件",
    "Reno16 5G・Reno15 A・Reno13 A・Reno11 A・Reno9 A・Reno5 Aなど"
  ],
  [
    "A（AX5・AX7を含む）",
    "56件",
    "A5 5G・A3 5G・A79 5G・A55s 5G・A54 5Gなど"
  ],
  [
    "Find",
    "15件",
    "Find X9 Ultra・Find N6・Find X9・Find X8・Find X3 Pro・Find X"
  ],
  [
    "R",
    "13件",
    "R17 Pro・R17 Neo・R15 Neo・R11s"
  ],
  [
    "Pad（タブレット）",
    "4件",
    "Pad 2・Pad Air"
  ]
];
const rows1: string[][] = [
  [
    "Reno15 A（128GB）",
    "楽天モバイル",
    "UQモバイル・Y!mobile"
  ],
  [
    "Reno13 A",
    "なし",
    "楽天モバイル・au/UQ mobile・Y!mobile"
  ],
  [
    "Reno11 A",
    "楽天モバイル",
    "Y!mobile"
  ],
  [
    "Reno9 A",
    "楽天モバイル",
    "Y!mobile"
  ],
  [
    "A5 5G",
    "なし",
    "楽天モバイル・au/UQ mobile・Y!mobile"
  ],
  [
    "A3 5G",
    "楽天モバイル",
    "Y!mobile"
  ],
  [
    "A79 5G",
    "楽天モバイル",
    "Y!mobile"
  ],
  [
    "Reno5 A",
    "楽天モバイル",
    "SoftBank/Y! mobile区分"
  ],
  [
    "Reno10 Pro 5G",
    "SoftBank",
    "なし"
  ],
  [
    "A55s 5G",
    "楽天モバイル・SoftBank/Y! mobile区分",
    "なし"
  ]
];
const cards2: { t: string; d: string; href?: string }[] = [
  {
    "t": "にこスマ買取",
    "d": "11機種（Reno11 A・Reno9 A・Reno7 A・A55s 5G・A54 5G・Reno5 A・A73・Reno3 A・A5 2020・Reno A・AX7）が掲載されています。Reno13 A以降の機種とFindシリーズは一覧にありませんでした。ゲオの検索結果になかったReno7 AとA73は、こちらに金額の表示があります。",
    "href": "/kaitori/nicosuma-kaitori/"
  },
  {
    "t": "ネットオフ スマホ買取",
    "d": "スマホ買取の機種一覧に、OPPOのページへのリンクはありませんでした。",
    "href": "/kaitori/netoff/"
  }
];
const rows3: string[][] = [
  [
    "Reno15 A",
    "対応",
    "SIM2（nanoSIM/eSIM）とmicroSDの排他的スロット"
  ],
  [
    "Reno13 A",
    "対応",
    "nanoSIM＋eSIM。SIM2とmicroSDの排他的スロット"
  ],
  [
    "Reno11 A",
    "対応",
    "nanoSIM＋eSIM。SIM2とmicroSDの排他的スロット"
  ],
  [
    "A5 5G",
    "対応",
    "nanoSIM＋eSIM。SIM2とmicroSDの排他的スロット"
  ],
  [
    "A3 5G",
    "対応",
    "nanoSIM＋eSIM。SIM2とmicroSDの排他的スロット"
  ],
  [
    "A79 5G",
    "対応",
    "nanoSIM＋eSIM。ワイモバイルの取り扱い製品はシングルSIMスロット（nanoSIM＋microSD）"
  ],
  [
    "Find X8",
    "非対応（NFCは対応）",
    "nanoSIM＋nanoSIM/eSIM。microSDの記載なし"
  ]
];
const cards4: { t: string; d: string; href?: string }[] = [
  {
    "t": "機種・型番と、購入した販路を確かめる",
    "d": "CPHで始まる型番はSIMフリー・楽天モバイルの行に多く、A＋数字＋OPはSoftBank/Y! mobile、OPGで始まる型番はau/UQ mobileの行に掲載されていました。Reno15 AとA5 5Gは、販路が違う行にも同じCPHの型番が使われています。"
  },
  {
    "t": "SIMカード・microSDカードを抜き、eSIMの回線を移す",
    "d": "仕様を確認した7機種はすべてeSIMに対応しています。eSIMを使っている場合は、初期化の前に回線を移します。"
  },
  {
    "t": "おサイフケータイの残高・サービスを移す",
    "d": "対応機種では、交通系ICや電子マネーの機種変更手続きを、初期化の前に済ませます。初期化だけではサービスが移らないものがあります。",
    "href": "/guide/osaifu-keitai/"
  },
  {
    "t": "Googleアカウントを削除してから初期化する",
    "d": "アカウントを残したまま初期化すると、端末保護機能により次の利用者が使えない状態になることがあります。",
    "href": "/guide/google-account-android/"
  }
];

const faqs = [
  {
    "q": "当サイトにOPPOの買取価格は掲載されていますか？",
    "a": "買取店の価格は掲載しておりません。状態で分かれ、日々更新されるためです。本ページでは、シリーズと販路による行の分かれ方と、各社の掲載状況を整理しています。"
  },
  {
    "q": "ワイモバイルで買ったOPPOは安くなりますか？",
    "a": "ゲオの一覧では、Reno15 A・Reno13 A・Reno11 A・Reno9 A・A5 5G・A3 5G・A79 5GのY!mobile版が、SIMフリー版より低い金額でした。A55s 5Gのように同じ金額の機種もあります（2026年12月4日確認）。にこスマ買取は、キャリアによる金額の変更はないとしています。"
  },
  {
    "q": "OPPOのFindシリーズを売れる店はありますか？",
    "a": "ゲオの検索結果に、Find X9 Ultra・Find N6・Find X9・Find X8などの行がありました（2026年12月4日確認）。"
  },
  {
    "q": "画面が割れたOPPOも売れますか？",
    "a": "にこスマ買取では、掲載機種について、ネットワーク利用制限が「×」でなければ、本体割れはBグレード、機能不良はCグレードとして扱われます。"
  }
];

const related = [
  { href: "/android/oppo-reno3-a/", label: "OPPO Reno3 Aの買取", desc: "ワイモバイル版だけ低い2段の価格の行と最後のアップデート" },
  { href: "/android/oppo-a3-5g/", label: "OPPO A3 5Gの買取", desc: "A402OP・CPH2639の6件が同額の価格の行と付属品" },
  { href: "/android/oppo-a73/", label: "OPPO A73の買取", desc: "CPH2099の6件が同額の価格の行と送料の条件" },
  { href: "/android/oppo-reno5-a/", label: "OPPO Reno5 Aの買取", desc: "A101OP・A103OP・CPH2199で分かれる価格の行" },
  { href: "/android/oppo-a5-2020/", label: "OPPO A5 2020の買取", desc: "UQモバイル版だけ低い価格の行と窓口の選び方" },
  { href: "/android/oppo-reno10-pro/", label: "OPPO Reno10 Pro 5Gの買取", desc: "A302OP・CPH2541の価格の行と行がない窓口" },
  {
    "href": "/android/huawei/",
    "label": "HUAWEIスマホの買取",
    "desc": "価格一覧198件のシリーズ別内訳と売る前の初期化"
  },
  {
    "href": "/android/oppo-reno9-a/",
    "label": "OPPO Reno9 Aの買取",
    "desc": "A301OPとCPH2523の違い"
  },
  {
    "href": "/android/oppo-reno7-a/",
    "label": "OPPO Reno7 Aの買取",
    "desc": "価格を掲載している会社とSIMスロットの違い"
  },
  {
    "href": "/android/",
    "label": "Androidスマホの買取",
    "desc": "メーカーごとの準備と宅配買取サービスの条件"
  },
  {
    "href": "/android/kaitori-kakaku/",
    "label": "スマホの買取価格の調べ方",
    "desc": "Androidを含む4社の価格表示と減額の条件"
  },
  {
    "href": "/guide/google-account-android/",
    "label": "Googleアカウントの削除",
    "desc": "Androidを初期化する前の手順"
  },
  {
    "href": "/guide/osaifu-keitai/",
    "label": "おサイフケータイ・電子マネーの移行手順",
    "desc": "初期化前に済ませる手続き"
  },
  {
    "href": "/situation/kowareta/",
    "label": "壊れた・起動しない端末の売り方",
    "desc": "故障品の売り方と処分先"
  }
];

export default function OppoPage() {
  return (
    <>
      <JsonLd data={articleLd} />
      <JsonLd data={faqPageLd(faqs)} />
      <Breadcrumbs
        items={[
          { name: "ホーム", path: "/" },
          { name: "Androidスマホの買取", path: "/android/" },
          { name: "OPPOの買取", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">OPPO</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          OPPOの買取｜シリーズ別の件数と、販路で分かれる価格の行
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          OPPOのスマホは、SIMフリーのほか楽天モバイル・ワイモバイル・UQモバイルなどで販売され、買取店の一覧では販路ごとに行が分かれています。本ページでは、OPPO、ゲオ、にこスマ買取、ネットオフの公式ページを{CHECKED}に開いて確認した内容と、ゲオの検索結果165件を当サイトで集計した結果を整理しています。OPPOの買取店の金額は当サイトでは掲載しておりません。
        </p>

        <section className="mt-10 border-2 border-vermilion bg-chalk-warm p-6">
          <h2 className="font-display text-lg text-steel-900">ゲオの165件のうち、RenoシリーズとAシリーズで133件でした</h2>
          <p className="mt-3 max-w-3xl text-sm leading-loose text-steel-800">
            ゲオで「OPPO」を検索した結果（165件）を、機種名からシリーズ別に当サイトで集計したものです。1件は機種・販路・容量・色の組み合わせです。
          </p>
          <div className="mt-4 overflow-x-auto border border-chalk-line">
            <table className="spec-table">
              <thead>
                <tr><th>シリーズ</th><th>件数</th><th>掲載されていた主な機種</th></tr>
              </thead>
              <tbody>
                {rows0.map((r) => (
                  <tr key={r.join("|")}>
                    <th>{r[0]}</th><td>{r[1]}</td><td>{r[2]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 max-w-3xl text-sm leading-loose text-steel-800">
            AX5を除く機種で、中古の下限は上限の80%でした。docomoの区分にOPPOの行はなく、楽天モバイル27件、SoftBank/Y! mobile 25件、au/UQ mobile 23件、その他（SIMフリーなど）90件です。
          </p>
          <p className="mt-3 text-xs leading-loose text-steel-500">
            出典：<a href={SRC.geo.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.geo.label}</a>（{CHECKED}確認）
          </p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">ワイモバイル版は、SIMフリー版より低い金額の機種が多くありました</h2>
          <p className="mt-3 max-w-3xl text-sm leading-loose text-steel-800">
            同じ容量どうしで、ゲオの未使用の金額を比べた結果です。
          </p>
          <div className="mt-4 overflow-x-auto border border-chalk-line">
            <table className="spec-table">
              <thead>
                <tr><th>機種</th><th>SIMフリー版と同じ金額の販路</th><th>SIMフリー版より低い金額の販路</th></tr>
              </thead>
              <tbody>
                {rows1.map((r) => (
                  <tr key={r.join("|")}>
                    <th>{r[0]}</th><td>{r[1]}</td><td>{r[2]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 max-w-3xl text-sm leading-loose text-steel-800">
            楽天モバイル版の扱いは機種で異なり、Reno13 AとA5 5GではSIMフリー版より低い金額でした。Reno15 Aは販路が違っても型番が同じCPH2801のため、型番だけでは行を選べません。
          </p>
          <p className="mt-3 text-xs leading-loose text-steel-500">
            出典：<a href={SRC.geo.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.geo.label}</a>（{CHECKED}確認）
          </p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">にこスマ買取とネットオフの掲載状況</h2>
          <div className="mt-4 space-y-4">
            {cards2.map((c, i) => (
              <div key={i} className="border border-chalk-line bg-chalk-card p-5">
                <h3 className="flex items-baseline gap-3 font-display text-base text-steel-900">
                  {c.href ? <Link href={c.href} className="hover:text-vermilion">{c.t}</Link> : c.t}
                </h3>
                <p className="mt-2 text-[13px] leading-loose text-steel-700">{c.d}</p>
              </div>
            ))}
          </div>
          <p className="mt-3 text-xs leading-loose text-steel-500">
            出典：<a href={SRC.nico.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.nico.label}</a>／<a href={SRC.net.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.net.label}</a>（{CHECKED}確認）
          </p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">OPPO公式の仕様で、売却の前に確認する項目</h2>
          <div className="mt-4 overflow-x-auto border border-chalk-line">
            <table className="spec-table">
              <thead>
                <tr><th>機種</th><th>おサイフケータイ</th><th>SIM・microSD</th></tr>
              </thead>
              <tbody>
                {rows3.map((r) => (
                  <tr key={r.join("|")}>
                    <th>{r[0]}</th><td>{r[1]}</td><td>{r[2]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 max-w-3xl text-sm leading-loose text-steel-800">
            確認した7機種では、Find X8を除く6機種がおサイフケータイに対応していました。排他的スロットの機種では、2枚目のSIMの位置にmicroSDカードが入っていることがあります。
          </p>
          <p className="mt-3 text-xs leading-loose text-steel-500">
            出典：<a href={SRC.o15.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.o15.label}</a>／<a href={SRC.o13.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.o13.label}</a>／<a href={SRC.o11.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.o11.label}</a>／<a href={SRC.a5.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.a5.label}</a>／<a href={SRC.a3.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.a3.label}</a>／<a href={SRC.a79.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.a79.label}</a>／<a href={SRC.x8.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.x8.label}</a>（{CHECKED}確認）
          </p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">OPPOのスマホを売る前の手順</h2>
          <div className="mt-4 space-y-4">
            {cards4.map((c, i) => (
              <div key={i} className="border border-chalk-line bg-chalk-card p-5">
                <h3 className="flex items-baseline gap-3 font-display text-base text-steel-900">
                  <span className="font-display text-sm tracking-widest2 text-vermilion">{String(i + 1).padStart(2, "0")}</span>{c.href ? <Link href={c.href} className="hover:text-vermilion">{c.t}</Link> : c.t}
                </h3>
                <p className="mt-2 text-[13px] leading-loose text-steel-700">{c.d}</p>
              </div>
            ))}
          </div>
          <p className="mt-3 text-xs leading-loose text-steel-500">
            出典：<a href={SRC.geo.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.geo.label}</a>／<a href={SRC.o15.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.o15.label}</a>／<a href={SRC.x8.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.x8.label}</a>（{CHECKED}確認）
          </p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-6">OPPOの買取についてよくある質問</h2>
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
