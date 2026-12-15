import type { Metadata } from "next";
import Link from "next/link";
import CategoryHub from "@/components/CategoryHub";
import { getCategory } from "@/lib/companies";

export const metadata: Metadata = {
  title: "iPad買取はどこがいい？目的別の売り先と送料・故障品の条件を比較｜売る前の準備",
  description:
    "iPadはどこで売るのがいいかを、Apple Trade In（下取り）・送料無料の宅配買取・店頭買取・故障品の買取・一括査定に分けて、掲載社の公式の記載で整理しました。Wi-Fi/Cellularの違いや「探す」の解除など、売る前の準備もまとめています。",
  alternates: { canonical: "/tablet/" },
};

export default function TabletPage() {
  const cat = getCategory("tablet");
  return (
    <CategoryHub
      cat={cat}
      kicker="TABLET"
      answer={{
        heading: "iPadはどこで売るのがいい？目的別の売り先と、掲載社の公式の記載",
        text: "iPadの売り先は、Appleの下取り（Apple Trade In）、宅配買取、店頭買取、故障品を受け付ける買取店、一括査定の5つに分かれます。新しいApple製品を買うなら下取り、すぐに売りたいなら店頭、自宅から送りたいなら送料無料の宅配買取が候補です。買取価格は日々変わるため、同じモデル・容量・通信方式（Wi-Fi／Wi-Fi + Cellular）で2〜3社の査定額を比べてから決めると、差を見落としにくくなります。",
        columns: ["目的", "売り先と公式の記載", "詳しい条件"],
        rows: [
          { cells: ["新しいApple製品を買う", "Apple Trade In（下取り）。新しいApple製品の購入代金から下取り額分を割り引くか、Apple Gift Cardで受け取ります。オンライン（宅配）とApple Store店頭の2方式で、宅配の送料は無料です。シリーズ別の最大下取り額は「iPadの買取価格の調べ方」に掲載しています。"], links: [{ href: "/kaitori/apple-trade-in/", label: "Apple Trade In" }, { href: "/tablet/kaitori-kakaku/", label: "iPadの買取価格の調べ方" }] },
          { cells: ["自宅から送料をかけずに送る", "送料無料の宅配買取。ゲオ（ヤマト運輸がダンボールを持参して集荷）、ネットオフ（1点から送料無料）、にこスマ（コンビニ等から発送）、ブックオフ（宅配は送料・手数料無料）、携帯市場（集荷の送料無料）が該当します。一方、買取ルデヤ（元払い）とツクモ（発払い）は送料が利用者負担です。"], links: [{ href: "/kaitori/geo-kaitori/", label: "ゲオ" }, { href: "/kaitori/netoff/", label: "ネットオフ" }, { href: "/kaitori/nicosuma-kaitori/", label: "にこスマ" }, { href: "/kaitori/bookoff-mobile/", label: "ブックオフ" }, { href: "/kaitori/keitai-ichiba/", label: "携帯市場" }] },
          { cells: ["近くの店ですぐ売る", "店頭買取。ブックオフ（全国の店舗・予約不要）、大黒屋（全国の店舗）、古本市場（全国の店舗。一部店舗は取扱なし）、セカンドストリート（スマホ・タブレットは店頭買取のみ）などが対応しています。"], links: [{ href: "/kaitori/bookoff-mobile/", label: "ブックオフ" }, { href: "/kaitori/daikoku-mobile/", label: "大黒屋" }, { href: "/kaitori/furuichi/", label: "古本市場" }, { href: "/kaitori/2nd-street/", label: "セカンドストリート" }] },
          { cells: ["画面割れ・故障がある", "故障品の買取を公式に記載している社。携帯市場（「壊れたものでもすべて買取できます」と記載）、にこスマ（機能不良品をCグレードとして査定）、イオシス（画面割れ・破損品をDランク・ジャンクとして買取。起動・充電ができないものは不可）。一方、ネットオフと、ブックオフの宅配買取は、電源が入らないなどの動作不良品を受け付けていません。"], links: [{ href: "/kaitori/keitai-ichiba/", label: "携帯市場" }, { href: "/kaitori/nicosuma-kaitori/", label: "にこスマ" }, { href: "/kaitori/iosys-kaitori/", label: "イオシス" }] },
          { cells: ["未開封の新品を売る", "買取ルデヤは、よくある質問で新品・未開封の商品を基本の買取対象としています（中古品はNintendo Switch本体に限ると記載）。使用済みのiPadは、上の各社が対象です。"], links: [{ href: "/kaitori/kaitori-rudeya/", label: "買取ルデヤ" }] },
          { cells: ["複数の買取店の査定額を比べる", "一括査定・価格比較サービス。おいくら・ヒカカク！などで、複数の買取店から見積もりを受け取れます。取引は見積もりを出した買取店と直接行います。"], links: [{ href: "/kaitori/oikura/", label: "おいくら" }, { href: "/kaitori/hikakaku/", label: "ヒカカク！" }] },
        ],
        note: <>※ 表の記載は、各社の業者ページに掲載している公式サイトの確認内容の要約です（確認日は各社ページに記載）。iPadの世代・容量別の買取価格は、<Link href="/tablet/kaitori-kakaku/" className="text-vermilion underline underline-offset-4">iPadの買取価格</Link>・<Link href="/tablet/ipad-pro/" className="text-vermilion underline underline-offset-4">iPad Pro</Link>・<Link href="/tablet/ipad-air/" className="text-vermilion underline underline-offset-4">iPad Air</Link>・<Link href="/tablet/ipad-mini/" className="text-vermilion underline underline-offset-4">iPad mini</Link>のページに掲載しています。最新の金額は、各社の公式サイトや査定でご確認ください。</>,
      }}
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
          q: "iPadはどこで売るのがいいですか？",
          a: "目的で分かれます。新しいApple製品を買うならApple Trade In（下取り）、自宅から送りたいなら送料無料の宅配買取（ゲオ・ネットオフ・にこスマ・ブックオフ・携帯市場など）、すぐに売りたいなら店頭買取（ブックオフ・大黒屋・古本市場など）が候補です。画面割れや故障がある場合は、故障品の買取を公式に記載している社（携帯市場・にこスマ・イオシスなど）を選びます。各社の条件は、このページ冒頭の表と各社ページでご確認ください。",
        },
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
        { href: "/guide/ipad-battery/", label: "iPadのバッテリーの状態を確認する方法", desc: "最大容量を表示できるモデルと表示されない場合の見方" },
        { href: "/guide/tablet-shobun/", label: "タブレットの処分方法", desc: "iPadはAppleが無料でリサイクル、ドコモショップでの回収" },
        { href: "/guide/activation-lock/", label: "アクティベーションロックと「探す」の解除", desc: "「探す」の解除と遠隔削除" },
        { href: "/guide/shitadori-hikaku/", label: "スマホの下取りと買取の違い", desc: "Apple Trade Inと買取店の違い" },
        { href: "/guide/takuhai-nagare/", label: "宅配買取の流れと梱包方法", desc: "タブレットの梱包時の注意点" },
      ]}
    />
  );
}
