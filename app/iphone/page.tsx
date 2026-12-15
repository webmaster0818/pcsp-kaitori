import type { Metadata } from "next";
import Link from "next/link";
import CategoryHub from "@/components/CategoryHub";
import { getCategory } from "@/lib/companies";
import { iphoneModels } from "@/lib/iphone-models";

export const metadata: Metadata = {
  title: "iPhoneの買取｜売却前の準備と宅配買取サービスの条件比較",
  description:
    "iPhoneの売却前に確認したい判断ポイント（容量・状態・アクティベーションロック・SIMロック）と、宅配買取サービスの送料・返送料・入金・データ消去の扱いを、公式サイトでの一次確認にもとづき比較しています（確認日：2026年9月5日）。",
  alternates: { canonical: "/iphone/" },
};

export default function IphonePage() {
  const cat = getCategory("iphone");
  return (
    <CategoryHub
      cat={cat}
      kicker="IPHONE"
      h1="iPhoneの買取｜売却前の準備と宅配買取サービスの条件比較"
      intro="iPhoneは中古市場での流通量が多く、機種・容量・状態ごとに買取条件が細かく分かれます。一方で、Apple IDに紐付く「探す」（アクティベーションロック）を解除しないまま送ると、多くの業者で買取が成立しません。本ページでは、iPhoneの売却前に確認したい一般的な判断ポイントと、掲載サービスの公式サイトで確認した条件をご説明します。買取価格は日々変動するため、各社公式サイトの最新表示をご確認ください。"
      models={{
        title: "世代別の確認事項",
        lead: "iPhoneは世代によって、機種一覧での区分（Plus・mini・eなど）、分割払いが残っている可能性、状態の劣化の傾向が異なります。お手元の端末の世代がわかっている場合は、以下の各ページで、その世代の売却時に必要な確認事項をご確認いただけます。掲載している機種名は、掲載社の公式サイトの機種一覧で確認できたものに限定しています（2026年9月12日確認）。",
        items: iphoneModels.map((m) => ({
          href: m.path,
          label: `${m.name}の売却前の確認事項`,
          desc: m.summary,
        })),
        note: <>※ 上記以外の世代のうち、<Link href="/iphone/iphone-18/" className="text-vermilion underline underline-offset-4">iPhone 18</Link>・<Link href="/iphone/iphone-duo/" className="text-vermilion underline underline-offset-4">Duo</Link>・<Link href="/iphone/iphone-air/" className="text-vermilion underline underline-offset-4">Air</Link>・<Link href="/iphone/iphone-17/" className="text-vermilion underline underline-offset-4">17</Link>・<Link href="/iphone/iphone-11/" className="text-vermilion underline underline-offset-4">11</Link>・<Link href="/iphone/iphone-xr/" className="text-vermilion underline underline-offset-4">XR</Link>・<Link href="/iphone/iphone-xs-max/" className="text-vermilion underline underline-offset-4">XS Max</Link>・<Link href="/iphone/iphone-xs/" className="text-vermilion underline underline-offset-4">XS</Link>・<Link href="/iphone/iphone-x/" className="text-vermilion underline underline-offset-4">X</Link>・<Link href="/iphone/iphone-8-plus/" className="text-vermilion underline underline-offset-4">8 Plus</Link>・<Link href="/iphone/iphone-8/" className="text-vermilion underline underline-offset-4">8</Link>・<Link href="/iphone/iphone-7-plus/" className="text-vermilion underline underline-offset-4">7 Plus</Link>・<Link href="/iphone/iphone-7/" className="text-vermilion underline underline-offset-4">7</Link>・<Link href="/iphone/iphone-6s/" className="text-vermilion underline underline-offset-4">6s</Link>・<Link href="/iphone/iphone-5s/" className="text-vermilion underline underline-offset-4">5s</Link>には機種別のページがあります。iPhone 13 Pro Maxなど、機種別のページを用意していない機種も、掲載社の機種一覧には掲載されています（ゲオ・ネットオフ、2026年12月16日確認）。これらの機種については、本ページの判断ポイントと各社の一次確認情報のページをご覧ください。主な機種の買取価格は、<Link href="/kaitori/furuichi/" className="text-vermilion underline underline-offset-4">古本市場の買取価格表</Link>と<Link href="/kaitori/daikoku-mobile/" className="text-vermilion underline underline-offset-4">大黒屋の買取価格表</Link>に掲載しています。</>,
      }}
      points={[
        {
          t: "機種名・容量・キャリアの把握",
          d: "iPhoneの買取条件は、機種名（例: iPhone 15）だけでなく容量（128GB/256GBなど）や購入元（SIMフリー・キャリア版）で分かれるのが一般的です。「設定」→「一般」→「情報」で機種名・容量・モデル番号を確認し、申込フォームに正確に入力できるようご準備ください。",
        },
        {
          t: "SIMロックとネットワーク利用制限の状態の確認",
          d: "キャリアで購入した端末は、SIMロックの有無や、端末代金の未払いがあると「ネットワーク利用制限」がかかる場合があります。制限の状態は各キャリアが公開している確認ページでIMEI（識別番号）を入力して調べられるのが一般的です。制限が「×」の端末は買取を断られたり条件が変わったりすることがあるため、事前にご確認ください。",
        },
        {
          t: "画面割れ・バッテリー状態の正確な申告",
          d: "画面の傷や割れ、バッテリーの最大容量（「設定」→「バッテリー」→「バッテリーの状態」で確認）は査定の確認項目になりやすい要素です。申込時の自己申告と実際の状態が異なると、査定後に減額やキャンセルのやり取りが発生しやすくなります。手続きを円滑に進めるためにも、状態は正確にお伝えください。",
        },
        {
          t: "「探す」の解除とデータ消去の事前準備",
          d: "「探す」がオンのまま送ると、業者側で初期化できず買取が成立しないのが一般的です。iCloudからサインアウトし、「すべてのコンテンツと設定を消去」で初期化してから送ります。手順は、データ消去ガイドとアクティベーションロックのガイドで詳しくご説明しています。",
        },
      ]}
      cautions={[
        {
          t: "付属品（箱・ケーブル）の有無",
          d: "箱や純正付属品の有無を査定条件に含める業者があります。お手元にある場合は一緒に送ることで条件が変わることがある一方、付属品がなくても買取自体は可能なのが一般的です。各社の申込ページで付属品の扱いをご確認ください。",
        },
        {
          t: "分割払いの残債がある端末",
          d: "端末代金の分割払いが残っていても売却自体は可能な場合がありますが、支払いを止めるとネットワーク利用制限がかかり、買い手側に影響が出ます。残債の有無と支払い継続の扱いは、ご契約中のキャリアにご確認ください。",
        },
        {
          t: "決済アプリ・交通系ICの引き継ぎ",
          d: "Apple PayのSuicaやPASMO、各種決済アプリは、初期化前に機種変更手続きや残高の移行が必要になるものがあります。初期化後は手続きが難しくなる場合があるため、事前にデータ消去ガイドのチェックリストでご確認ください。",
        },
      ]}
      faqs={[
        {
          q: "「探す」をオフにしないとiPhoneは売れませんか？",
          a: "一般に、アクティベーションロックがかかったままの端末は業者側で初期化・再利用ができないため、買取が成立しない、または大きく条件が変わる扱いになります。発送前に必ずiCloudからサインアウトし、「探す」をオフにしてから初期化してください。お手元にない端末でも、iCloud.comから遠隔で解除できる場合があります。",
        },
        {
          q: "画面が割れたiPhoneでも売れますか？",
          a: "画面割れなどの故障品を受け付けるかどうかは業者によって異なります。掲載サービスの「故障品」欄で公式サイトの記載を確認できます（確認日は各社ページに記載）。故障品の売り方は「壊れた・起動しない端末の売り方」のページでも整理しています。",
        },
        {
          q: "宅配買取の送料や返送料はかかりますか？",
          a: "送料・梱包キット・査定額に納得できなかった場合の返送料は業者ごとに条件が異なります。掲載サービスについては、各社公式サイトで一次確認した内容を比較カードと詳細ページに掲載しています（確認日は各社ページに記載）。公式で確認できなかった項目は「公式では確認できず」と表示しています。",
        },
      ]}
      guides={[
        { href: "/iphone/kaitori-kakaku/", label: "iPhoneの買取価格の調べ方", desc: "6社の公式の価格表示・状態ランク・バッテリーによる減額の条件" },
        { href: "/iphone/iphone-18/", label: "iPhone 18 Pro・Pro Maxの買取", desc: "A3713・A3716の見分け方と、未使用と中古の差" },
        { href: "/iphone/iphone-duo/", label: "iPhone Duoの買取", desc: "モデル番号A3719と折りたたみ端末を売る前の確認" },
        { href: "/iphone/iphone-air/", label: "iPhone Airの買取", desc: "eSIMのみの端末を売る前の手順と、各社の価格の示し方" },
        { href: "/iphone/iphone-17/", label: "iPhone 17の買取", desc: "17・17 Pro・17 Pro Max・17eの見分け方と、価格を分ける条件" },
        { href: "/iphone/iphone-x/", label: "iPhone Xの買取", desc: "SIMロック解除の有無で分かれる価格帯と売る前の確認事項" },
        { href: "/iphone/iphone-16-pro-max/", label: "iPhone 16 Pro Maxの買取", desc: "5つの販路で同じ金額、容量3つで分かれる価格の行" },
        { href: "/iphone/iphone-16-pro/", label: "iPhone 16 Proの買取", desc: "5つの販路で同じ金額、容量4つで分かれる価格の行" },
        { href: "/iphone/iphone-15-pro/", label: "iPhone 15 Proの買取", desc: "5つの販路で同じ金額、容量4つで分かれる価格の行" },
        { href: "/iphone/iphone-15-pro-max/", label: "iPhone 15 Pro Maxの買取", desc: "5つの販路で同じ金額、容量で分かれる価格の行" },
        { href: "/iphone/iphone-14-pro/", label: "iPhone 14 Proの買取", desc: "5つの販路で同じ金額、容量4つで分かれる価格の行" },
        { href: "/iphone/iphone-13-pro/", label: "iPhone 13 Proの買取", desc: "5つの販路で同じ金額、容量4つで分かれる価格の行" },
        { href: "/iphone/iphone-12-pro-max/", label: "iPhone 12 Pro Maxの買取", desc: "容量とSIMロック解除で分かれる価格の行" },
        { href: "/iphone/iphone-12-pro/", label: "iPhone 12 Proの買取", desc: "未使用は同じでSIMロック解除で中古が分かれる価格の行" },
        { href: "/iphone/iphone-12-mini/", label: "iPhone 12 miniの買取", desc: "容量とSIMロック解除で分かれる価格の行" },
        { href: "/iphone/iphone-11-pro-max/", label: "iPhone 11 Pro Maxの買取", desc: "SIMロック解除で分かれる中古の価格の行とビンテージ製品の扱い" },
        { href: "/iphone/iphone-11-pro/", label: "iPhone 11 Proの買取", desc: "SIMロック解除で分かれる中古の価格の行とビンテージ製品の扱い" },
        { href: "/iphone/iphone-11/", label: "iPhone 11の買取", desc: "64GBだけ分かれる未使用の金額と、11 Proとの扱いの違い" },
        { href: "/iphone/iphone-xs-max/", label: "iPhone XS Maxの買取", desc: "SIMロックと容量で変わる価格の行とモデル番号の確認" },
        { href: "/iphone/iphone-xs/", label: "iPhone XSの買取", desc: "X・XS Max・XRとの見分け方と、SIMロックで分かれる行" },
        { href: "/iphone/iphone-8-plus/", label: "iPhone 8 Plusの買取", desc: "128GBの扱いが異なる3社の一覧とレッドの修理の区分" },
        { href: "/iphone/iphone-8/", label: "iPhone 8の買取", desc: "容量・SIMロックで分かれる行と、下取り・修理の扱い" },
        { href: "/iphone/iphone-xr/", label: "iPhone XRの買取価格", desc: "容量別の3社の金額とiOS 27の対応状況" },
        { href: "/iphone/iphone-7-plus/", label: "iPhone 7 Plusの買取", desc: "SIMロック解除の差が大きい256GBの扱い" },
        { href: "/iphone/iphone-7/", label: "iPhone 7の買取価格", desc: "容量別の3社の金額とSIMロック解除による差" },
        { href: "/iphone/iphone-6s/", label: "iPhone 6sの買取価格", desc: "3社の金額の比較と容量で異なる修理の区分" },
        { href: "/iphone/iphone-5s/", label: "iPhone 5sの買取価格", desc: "容量別の金額とキャリア版の扱い" },
        { href: "/iphone/kishu-kakunin/", label: "iPhoneの機種を確認する方法", desc: "設定画面と本体のモデル番号、日本のモデル番号の一覧" },
        { href: "/guide/apple-seihin/", label: "Apple製品の買取", desc: "iPhone・iPad・Macを受け付ける窓口とApple Trade Inの条件" },
        { href: "/guide/docomo-sumaho/", label: "ドコモのスマホの買取", desc: "SIMロック・ネットワーク利用制限の確認" },
        { href: "/guide/au-sumaho/", label: "auのスマホの買取", desc: "SIMロック解除の設定変更とネットワーク利用制限" },
        { href: "/guide/softbank-sumaho/", label: "ソフトバンクのスマホの買取", desc: "SIMロック解除ができない条件とネットワーク利用制限" },
        { href: "/iphone/youryou-kakunin/", label: "iPhoneの空き容量を確認する方法", desc: "本体容量・iCloudとの違いと機種別の容量一覧" },
        { href: "/guide/data-shokyo/", label: "売却前のデータ消去手順", desc: "iPhoneのバックアップ・サインアウト・初期化の順番" },
        { href: "/guide/activation-lock/", label: "アクティベーションロックと「探す」の解除", desc: "「探す」の解除と遠隔削除の方法" },
        { href: "/guide/osaifu-keitai/", label: "ウォレット・電子マネーの移行手順", desc: "交通系ICなどを初期化前に移す順番" },
        { href: "/guide/shitadori-hikaku/", label: "スマホの下取りと買取の違い", desc: "キャリア下取り・Apple Trade Inとの違い" },
        { href: "/guide/shitadori-merit-demerit/", label: "下取りのメリット・デメリット", desc: "手間・受け取り方・期限・データ消去の責任" },
        { href: "/guide/shitadori-nagare/", label: "下取りの申し込みから完了までの流れ", desc: "店頭とオンラインの違い・期限" },
        { href: "/situation/kowareta/", label: "壊れた・起動しない端末の売り方", desc: "画面割れ・水没・起動不可の売り方" },
      ]}
    />
  );
}
