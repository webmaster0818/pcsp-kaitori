import type { Metadata } from "next";
import CategoryHub from "@/components/CategoryHub";
import { getCategory } from "@/lib/companies";

export const metadata: Metadata = {
  title: "iPad・タブレットの買取｜Wi-Fi/セルラーの違いと売却前の準備・条件比較",
  description:
    "iPad・Androidタブレットの売却前に確認したい判断ポイント（Wi-Fiモデルとセルラーモデルの違い・世代特定・アクティベーションロック・Apple Pencil等の付属品）と、宅配買取サービスの送料・返送料・入金・データ消去の扱いを、公式サイトでの一次確認にもとづき比較しています（確認日：2026年9月5日）。",
  alternates: { canonical: "/tablet/" },
};

export default function TabletPage() {
  const cat = getCategory("tablet");
  return (
    <CategoryHub
      cat={cat}
      kicker="TABLET"
      h1="iPad・タブレットの買取｜モデルの見分け方と宅配買取サービスの条件比較"
      intro="iPadは「iPad」「iPad Air」「iPad Pro」「iPad mini」の各シリーズに複数の世代があり、さらにWi-FiモデルとWi-Fi + Cellularモデルで条件が分かれます。Androidタブレットはメーカー・型番の幅が広く、対象外となる機種もあります。本ページでは、タブレットの売却前に確認したい一般的な判断ポイントと、掲載サービスの公式サイトで確認した条件をご説明します。"
      points={[
        {
          t: "シリーズ・世代・容量・通信方式の特定",
          d: "iPadは「設定」→「一般」→「情報」でモデル名・容量を確認できます。背面のモデル番号（Aから始まる番号）で世代を特定する方法もあります。Wi-FiモデルかCellularモデルかは同じ画面や背面の記載で判別でき、買取条件が分かれる要素になるのが一般的です。",
        },
        {
          t: "セルラーモデルのネットワーク利用制限の確認",
          d: "Wi-Fi + Cellularモデルをキャリアで購入した場合、スマホと同じくネットワーク利用制限の対象になることがあります。各キャリアの確認ページでIMEIを入力して状態を調べ、制限がある場合は事前に解消しておくのが基本です。",
        },
        {
          t: "「探す」の解除と初期化",
          d: "iPadも、iPhoneと同様にアクティベーションロックの対象です。iCloudからサインアウトし、「探す」をオフにしてから「すべてのコンテンツと設定を消去」で初期化します。Androidタブレットは、Googleアカウントを削除してから初期化するのが基本です。",
        },
        {
          t: "Apple Pencil・キーボードなどの周辺機器",
          d: "Apple PencilやSmart Keyboard、Magic Keyboardは本体とは別の品目として扱われるのが一般的です。まとめて送れるかどうか、周辺機器単体で対象になるかどうかは業者により異なるため、お申し込み前に対象品目をご確認ください。",
        },
      ]}
      cautions={[
        {
          t: "画面の傷・液晶の状態",
          d: "タブレットは画面面積が大きく、傷や液晶のムラが査定の確認項目になりやすい傾向があります。保護フィルムを剥がした状態で傷の有無を確認し、お申し込み時の状態申告と実物が一致するようにしておくことをおすすめします。",
        },
        {
          t: "お子さま用に使用していた端末のアカウント",
          d: "ファミリー共有やスクリーンタイムの設定がある端末は、管理者側のアカウントとの紐づけを解除してから初期化します。「探す」が管理者のアカウントで有効になっている場合もあるため、解除漏れに注意してください。",
        },
        {
          t: "古い世代・Androidタブレットが対象外となる可能性",
          d: "発売から年数が経ったiPadやマイナーなAndroidタブレットは、業者によって買取対象外とされることがあります。お申し込み前に公式サイトで対象機種の一覧をご確認ください。対象外の場合は、自治体の小型家電回収などの処分方法もご検討ください。",
        },
      ]}
      faqs={[
        {
          q: "Wi-FiモデルとCellularモデルで売り方は変わりますか？",
          a: "初期化や「探す」解除の手順は同じですが、Cellularモデルはキャリア契約に紐づく端末のため、ネットワーク利用制限の確認とSIMカードの取り出しが追加で必要です。買取条件が両モデルで分かれるのも一般的なため、お申し込みの際は、どちらのモデルかを正確に選択してください。",
        },
        {
          q: "iPadの世代はどうやって調べればよいですか？",
          a: "「設定」→「一般」→「情報」のモデル名で確認できるほか、背面に刻印されたモデル番号（Aから始まる番号）をAppleの公式サポートページで照合する方法があります。世代を取り違えると査定後に条件が変わる原因となるため、お申し込み前にご確認ください。",
        },
        {
          q: "Androidタブレットも買取対象ですか？",
          a: "対応機種は業者によって異なります。掲載サービスの「対象」欄に公式サイトで確認できた範囲を記載しています（確認日は各社ページに記載）。個別機種の可否は各社公式サイトの対象一覧でご確認ください。",
        },
      ]}
      guides={[
        { href: "/pc/lenovo/", label: "Lenovo（レノボ）の買取", desc: "ゲオのLenovoの価格一覧124件（タブレット）の内訳" },
        { href: "/pc/surface/", label: "Surfaceの買取", desc: "Windows 11対象モデルと更新の終了日" },
        { href: "/tablet/kaitori-kakaku/", label: "iPadの買取価格の調べ方", desc: "4シリーズの価格表の内訳と各社の価格の示し方・最新機種の掲載状況" },
        { href: "/tablet/ipad-pro/", label: "iPad Proの買取", desc: "Wi-Fi・Cellular・キャリア・ガラスの種類で分かれる価格表と減額の条件" },
        { href: "/tablet/ipad-air/", label: "iPad Airの買取", desc: "11インチ／13インチの見分け方と、買取店ごとの価格ページの掲載範囲" },
        { href: "/tablet/ipad-air-2/", label: "iPad Air 2の買取", desc: "A1566・A1567の見分け方とオブソリート製品の扱い" },
        { href: "/tablet/ipad-mini/", label: "iPad miniの買取", desc: "買取店ごとに異なる世代の呼び名と価格表の内訳" },
        { href: "/guide/data-shokyo/", label: "売却前のデータ消去手順", desc: "iPad・Androidタブレットの初期化手順" },
        { href: "/guide/activation-lock/", label: "アクティベーションロックと「探す」の解除", desc: "「探す」の解除と遠隔削除" },
        { href: "/guide/shitadori-hikaku/", label: "スマホの下取りと買取の違い", desc: "Apple Trade Inと買取店の違い" },
        { href: "/guide/takuhai-nagare/", label: "宅配買取の流れと梱包方法", desc: "タブレットの梱包時の注意点" },
      ]}
    />
  );
}
