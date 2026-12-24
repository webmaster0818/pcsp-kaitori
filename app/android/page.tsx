import type { Metadata } from "next";
import CategoryHub from "@/components/CategoryHub";
import { getCategory } from "@/lib/companies";

export const metadata: Metadata = {
  title: "Androidスマホの買取｜Galaxy・Xperia・AQUOS・Pixelの売却前の準備と条件比較",
  description:
    "Androidスマホの売却前に確認したい判断ポイント（メーカー別の初期化・Googleアカウント削除・SIMロック・ネットワーク利用制限）と、対応する宅配買取サービスの送料・返送料・入金・データ消去の扱いを、公式サイトでの一次確認にもとづき比較しています（確認日：2026年9月5日）。",
  alternates: { canonical: "/android/" },
};

export default function AndroidPage() {
  const cat = getCategory("android");
  return (
    <CategoryHub
      cat={cat}
      kicker="ANDROID"
      h1="Androidスマホの買取｜メーカーごとの準備と宅配買取サービスの条件比較"
      intro="Galaxy・Xperia・AQUOS・Pixel・OPPOなど、Androidスマホはメーカーと機種が多く、初期化の手順や買取条件の確認が煩雑になる傾向があります。いずれの機種にも共通して重要なのは、Googleアカウントを端末から削除してから初期化することです。削除せずに初期化すると、端末保護機能（FRP）により次の利用者が使用できない状態となり、買取が成立しないことがあります。本ページでは、Android端末の売却前に確認したい一般的な判断ポイントと、掲載サービスの公式サイトで確認した条件をご説明します。"
      points={[
        {
          t: "正確な機種名（型番）とキャリアの確認",
          d: "Androidは同じシリーズ名でもキャリア版・SIMフリー版で型番が異なるのが一般的です。「設定」→「デバイス情報」（メーカーにより名称が異なります）で機種名・型番を確認し、お申し込みの際に正確に入力できるようご準備ください。型番の取り違えは、査定後の条件変更の原因となります。",
        },
        {
          t: "Googleアカウントの削除",
          d: "Android端末は、Googleアカウントを登録したまま初期化すると、次に電源を入れたときに元のアカウントでのログインを求める端末保護機能（FRP）が働きます。初期化の前に「設定」→「アカウント」から登録アカウントをすべて削除してください。詳しい手順は、アクティベーションロックのガイドでもご説明しています。",
        },
        {
          t: "ネットワーク利用制限とSIMロック",
          d: "キャリア購入端末は、端末代金の未払いなどでネットワーク利用制限がかかる場合があります。各キャリアの確認ページでIMEIを入力して状態を調べられるのが一般的です。制限の状態によっては買取条件が変わるため、お申し込み前にご確認ください。",
        },
        {
          t: "SDカードとSIMカードの取り出し",
          d: "Android端末は外部SDカードに写真や動画が保存されていることが多く、取り出さずに送ると、データが業者側に渡ってしまいます。SIMカードとともに、発送前に必ず取り出してください。SDカードは、端末側のメニューから「取り外し」の操作を行ってから抜くと安全です。",
        },
      ]}
      cautions={[
        {
          t: "メーカー独自のアカウント・機能",
          d: "Samsungアカウントなど、Googleアカウントとは別にメーカー独自のアカウントに端末が紐づいている場合があります。「端末を探す」などの機能をオフにし、メーカーアカウントからもサインアウトしてから初期化してください。",
        },
        {
          t: "おサイフケータイ・決済アプリの残高",
          d: "モバイルSuicaや各種決済アプリは、初期化の前に機種変更手続きや残高の預け入れが必要になるものがあります。初期化後は手続きが難しくなる場合があるため、事前にデータ消去ガイドのチェックリストでご確認ください。",
        },
        {
          t: "古い機種・流通量の少ない機種の場合",
          d: "発売から年数が経った機種や流通量の少ない機種は、業者によって買取対象外とされることがあります。お申し込み前に、対象機種の一覧や「その他の機種」の扱いを各社公式サイトでご確認ください。",
        },
      ]}
      faqs={[
        {
          q: "Androidスマホは初期化だけすれば送っても問題ありませんか？",
          a: "初期化の前にGoogleアカウント（およびメーカー独自のアカウント）を端末から削除することが重要です。アカウントを残したまま初期化すると端末保護機能が働き、次の利用者が使用できない状態となるため、買取が成立しないことがあります。あわせて、SIMカード・SDカードの取り出しも行ってください。",
        },
        {
          q: "キャリア版のAndroid端末はSIMロックがあっても売れますか？",
          a: "SIMロックの有無を買取条件に含めるかどうかは業者により異なります。近年はSIMロック解除済みまたはロックなしで販売される端末が増えていますが、古い端末はロックが残っている場合があります。各社の申込ページで対応をご確認ください。",
        },
        {
          q: "掲載サービスはどのメーカーのAndroidに対応していますか？",
          a: "対応機種は業者ごとに異なり、機種一覧を公式サイトで公開している業者もあります。当サイトでは各社の「対象」欄に公式サイトで確認できた範囲を記載しています（確認日は各社ページに記載）。個別機種の可否は各社公式サイトでご確認ください。",
        },
      ]}
      guides={[
        { href: "/android/kaitori-kakaku/", label: "スマホの買取価格の調べ方", desc: "Androidを含む4社の価格表示と減額・買取対象外の条件" },
        { href: "/android/galaxy/", label: "Galaxyの買取価格の調べ方", desc: "価格一覧654件のシリーズ別・販路別の内訳とSamsung公式の買取り" },
        { href: "/android/aquos/", label: "AQUOSの買取", desc: "価格一覧575件のシリーズ別・販路別の内訳と型番の見分け方" },
        { href: "/android/pixel-7a/", label: "Google Pixel 7aの買取", desc: "キャリア版とSIMフリー版で分かれる価格の行" },
        { href: "/android/pixel-6a/", label: "Google Pixel 6aの買取", desc: "au・ソフトバンク・SIMフリー版の価格の行とアップデートの提供期間" },
        { href: "/android/freetel/", label: "FREETEL（フリーテル）の買取", desc: "価格一覧38件の機種別内訳と型番で行を選ぶ方法" },
        { href: "/guide/docomo-sumaho/", label: "ドコモのスマホの買取", desc: "SIMロック・ネットワーク利用制限の確認" },
        { href: "/guide/au-sumaho/", label: "auのスマホの買取", desc: "SIMロック解除の設定変更とネットワーク利用制限" },
        { href: "/guide/softbank-sumaho/", label: "ソフトバンクのスマホの買取", desc: "SIMロック解除ができない条件とネットワーク利用制限" },
        { href: "/android/xperia/", label: "Xperiaの買取", desc: "シリーズ別の価格一覧397件とドコモ版の修理受付" },
        { href: "/android/oppo/", label: "OPPOの買取", desc: "価格一覧165件のシリーズ別内訳とワイモバイル版の違い" },
        { href: "/android/aquos-r8/", label: "AQUOS R8・R8 proの買取", desc: "SH-52D・SH-R80とR8 proで分かれる価格の行" },
        { href: "/android/aquos-r6/", label: "AQUOS R6の買取", desc: "SH-51B・A101SH・SH-M22の価格の行と修理受付の終了日" },
        { href: "/android/xperia-1-v/", label: "Xperia 1 Vの買取", desc: "キャリア版256GBとSIMフリー版512GBの価格の行" },
        { href: "/android/galaxy-z-fold6/", label: "Galaxy Z Fold6の買取", desc: "容量・型番の価格の行と「画面割れ」の行" },
        { href: "/android/pixel-9/", label: "Pixel 9の買取", desc: "シリーズ5機種の見分け方と価格一覧125件の内訳" },
        { href: "/android/pixel-fold/", label: "Google Pixel Foldの買取", desc: "初代と9・10・11 Pro Foldの価格の行とアップデートの提供期間" },
        { href: "/android/galaxy-s24/", label: "Galaxy S24の買取", desc: "SC-51E・SCG25・SM-S921Qで分かれる価格の行" },
        { href: "/android/galaxy-s23-ultra/", label: "Galaxy S23 Ultraの買取", desc: "容量で分かれる価格の行とS23・S23 FEとの型番の違い" },
        { href: "/android/galaxy-s23/", label: "Galaxy S23の買取", desc: "SC-51D・SCG19・SM-S911Cの価格の行とS23 Ultra・S23 FEとの見分け方" },
        { href: "/android/xperia-10-iv/", label: "Xperia 10 IVの買取", desc: "XQ-CC44とキャリア版で分かれる価格の行" },
        { href: "/android/aquos-sense8/", label: "AQUOS sense8の買取", desc: "SH-M26・SH-54D・SHG11の価格一覧とAndroid 16対応" },
        { href: "/android/aquos-sense4/", label: "AQUOS sense4の買取価格", desc: "型番で分かれる3社の金額と修理受付の状況" },
        { href: "/android/aquos-sense6/", label: "AQUOS sense6の買取", desc: "sense6sとの型番の違いと64GB・128GB" },
        { href: "/android/aquos-sense9/", label: "AQUOS sense9の買取", desc: "4つの型番と容量・修理受付の終了予定" },
        { href: "/android/galaxy-s22/", label: "Galaxy S22の買取", desc: "SC-51C・SCG13とS22 Ultraの見分け方" },
        { href: "/android/oppo-reno9-a/", label: "OPPO Reno9 Aの買取", desc: "ワイモバイル版A301OPとSIMフリー版CPH2523の違い" },
        { href: "/android/xperia-ace-iii/", label: "Xperia Ace IIIの買取", desc: "SO-53C・SOG08・A203SOの価格の行とAndroid 14までのアップデート" },
        { href: "/android/galaxy-s23-fe/", label: "Galaxy S23 FEの買取", desc: "au版SCG24の価格の行と買取店ごとの掲載状況" },
        { href: "/android/pixel-7-pro/", label: "Pixel 7 Proの買取", desc: "14件の価格の行と2027年10月までのアップデート" },
        { href: "/android/oppo-reno5-a/", label: "OPPO Reno5 Aの買取", desc: "A101OP・A103OP・CPH2199で分かれる価格の行" },
        { href: "/android/xperia-10-v/", label: "Xperia 10 Vの買取", desc: "4つの型番20件が同額の価格の行と前後の世代との差" },
        { href: "/android/xperia-1-vi/", label: "Xperia 1 VIの買取", desc: "メモリと容量で3段に分かれるXQ-EC44の価格の行" },
        { href: "/android/galaxy-a51/", label: "Galaxy A51 5Gの買取", desc: "SC-54A・SCG07の価格の行と修理受付の終了" },
        { href: "/android/oppo-a73/", label: "OPPO A73の買取", desc: "CPH2099の6件が同額の価格の行と送料の条件" },
        { href: "/android/pixel-9-pro-fold/", label: "Pixel 9 Pro Foldの買取", desc: "容量で2段の価格の行とドコモの修理受付の期限" },
        { href: "/android/pixel-10-pro/", label: "Pixel 10 Proの買取", desc: "21件が容量で2段に分かれる価格の行とXLとの違い" },
        { href: "/android/aquos-r9/", label: "AQUOS R9の買取", desc: "3つの型番6件が同額の価格の行とR9 proとの違い" },
        { href: "/android/aquos-zero2/", label: "AQUOS zero2の買取", desc: "SH-01M・SHV47・906SHの価格の行と修理受付の終了" },
        { href: "/android/oppo-a3-5g/", label: "OPPO A3 5Gの買取", desc: "A402OP・CPH2639の6件が同額の価格の行と付属品" },
        { href: "/android/oppo-reno3-a/", label: "OPPO Reno3 Aの買取", desc: "ワイモバイル版だけ低い2段の価格の行と最後のアップデート" },
        { href: "/android/pixel-9-pro-xl/", label: "Pixel 9 Pro XLの買取", desc: "25件が容量で3段に分かれる価格の行と9 Proとの差" },
        { href: "/android/pixel-10-pro-xl/", label: "Pixel 10 Pro XLの買取", desc: "18件の価格の行と外寸が同じ9 Pro XLとの見分け方" },
        { href: "/android/galaxy-s20/", label: "Galaxy S20の買取", desc: "SC-51A・SCG01の6件が同額の価格の行と修理受付の終了" },
        { href: "/android/pixel-10/", label: "Pixel 10の買取", desc: "楽天モバイル版・SIMフリー版とキャリア版の差" },
        { href: "/android/galaxy-s25/", label: "Galaxy S25の買取", desc: "4つの型番で3段階に分かれる価格の行" },
        { href: "/android/xperia-10-vi/", label: "Xperia 10 VIの買取", desc: "同じXQ-ES44でも分かれる価格の行" },
        { href: "/android/oppo-a5-2020/", label: "OPPO A5 2020の買取", desc: "UQモバイル版だけ低い価格の行と窓口の選び方" },
        { href: "/android/oppo-reno10-pro/", label: "OPPO Reno10 Pro 5Gの買取", desc: "A302OP・CPH2541の価格の行と行がない窓口" },
        { href: "/android/galaxy-s10/", label: "Galaxy S10の買取", desc: "SC-03L・SCV41・SM-G973CとS10+の見分け方" },
        { href: "/android/aquos-wish4/", label: "AQUOS wish4の買取", desc: "5つの型番の価格の行と修理受付の期限" },
        { href: "/android/redmi-note-11/", label: "Redmi Note 11の買取", desc: "Pro 5Gとの型番の違いと修理受付の終了" },
        { href: "/android/zenfone/", label: "ZenFone（ゼンフォン）の買取", desc: "価格一覧297件の世代別内訳と型番で行を選ぶ方法" },
        { href: "/android/aquos-sense7/", label: "AQUOS sense7の買取", desc: "SH-M24・SH-53C・SHG10の価格の行とsense7 plusとの見分け方" },
        { href: "/android/xperia-5-iii/", label: "Xperia 5 IIIの買取", desc: "キャリア版3型番とSIMフリー版XQ-BQ42で分かれる価格の行と修理受付の終了予定" },
        { href: "/android/pixel-8-pro/", label: "Google Pixel 8 Proの買取", desc: "容量と販路で分かれる価格の行と7年間のアップデート" },
        { href: "/android/pixel-5a/", label: "Google Pixel 5a（5G）の買取", desc: "ソフトバンク版とSIMフリー版の価格の行とアップデート・修理受付の終了" },
        { href: "/android/galaxy-z-fold4/", label: "Galaxy Z Fold4の買取", desc: "ドコモ版SC-55C・au版SCG16の価格の行とAndroid 16対応" },
        { href: "/android/galaxy-a23/", label: "Galaxy A23 5Gの買取", desc: "4つの販路の価格の行と最後のアップデート" },
        { href: "/android/galaxy-a53/", label: "Galaxy A53 5Gの買取", desc: "3つの型番の価格の行とAndroid 16対応" },
        { href: "/android/pixel-7/", label: "Google Pixel 7の買取", desc: "販路と容量で分かれる価格の行と5年間のアップデート" },
        { href: "/android/aquos-zero6/", label: "AQUOS zero6の買取", desc: "au・ソフトバンク・楽天モバイル版の価格の行と最後のアップデート" },
        { href: "/android/galaxy-a55/", label: "Galaxy A55 5Gの買取", desc: "ドコモ版SC-53E・au版SCG27の価格の行とAndroid 17対応" },
        { href: "/android/galaxy-a52/", label: "Galaxy A52 5Gの買取", desc: "ドコモ版SC-53Bの価格の行とAndroid 14への対応" },
        { href: "/android/galaxy-a32/", label: "Galaxy A32 5Gの買取", desc: "au版SCG08の価格の行とカタログの仕様" },
        { href: "/android/huawei/", label: "HUAWEIスマホの買取", desc: "価格一覧198件のシリーズ別内訳と売る前の初期化" },
        { href: "/android/pixel/", label: "Google Pixelの買取価格の調べ方", desc: "価格一覧554件の世代別内訳とアップデートの提供期間" },
        { href: "/android/arrows/", label: "arrowsの買取", desc: "価格一覧139件のシリーズ別内訳と販路で分かれる行" },
        { href: "/android/pixel-8/", label: "Google Pixel 8の買取", desc: "販路で差がなく容量で分かれる価格の行と7年間のアップデート" },
        { href: "/android/galaxy-a54/", label: "Galaxy A54 5Gの買取", desc: "ドコモ版SC-53D・au版SCG21の価格の行とAndroid 17対応" },
        { href: "/android/pixel-6-pro/", label: "Google Pixel 6 Proの買取", desc: "ソフトバンク版とSIMフリー版の価格の行とアップデートの提供終了" },
        { href: "/android/htc/", label: "HTCスマホの買取", desc: "価格一覧14件の機種別内訳とDesire 22 proの仕様" },
        { href: "/android/pixel-6/", label: "Google Pixel 6の買取", desc: "au・ソフトバンク・SIMフリー版の価格の行とアップデートの提供終了" },
        { href: "/android/aquos-sense7-plus/", label: "AQUOS sense7 plusの買取", desc: "ソフトバンク版A208SHの価格の行と修理受付の終了予定" },
        { href: "/android/galaxy-z-flip3/", label: "Galaxy Z Flip3 5Gの買取", desc: "ドコモ版SC-54B・au版SCG12の価格の行と終了した修理受付" },
        { href: "/android/oppo-reno7-a/", label: "OPPO Reno7 Aの買取", desc: "価格を掲載している会社と、キャリア版のSIMスロットの違い" },
        { href: "/android/aquos-wish2/", label: "AQUOS wish2の買取", desc: "SH-51C・SHG08・A204SHの3型番と修理受付の終了予定" },
        { href: "/android/xperia-5-iv/", label: "Xperia 5 IVの買取", desc: "同じ型番XQ-CQ44でも容量で分かれる価格の行" },
        { href: "/android/youryou-kakunin/", label: "Androidの容量を確認する方法", desc: "メーカーごとの設定画面とROM・RAM・microSDの違い" },
        { href: "/guide/data-shokyo/", label: "売却前のデータ消去手順", desc: "Androidのアカウント削除と初期化の順番" },
        { href: "/guide/activation-lock/", label: "端末保護機能（FRP）とロックの解除", desc: "Googleアカウントに紐付くロックの解除方法" },
        { href: "/guide/osaifu-keitai/", label: "おサイフケータイ・電子マネーの移行手順", desc: "初期化前に済ませる手続きの順番" },
        { href: "/guide/takuhai-nagare/", label: "宅配買取の流れと梱包方法", desc: "申込から入金までの流れ" },
        { href: "/guide/shitadori-merit-demerit/", label: "下取りのメリット・デメリット", desc: "手間・受け取り方・期限・データ消去の責任" },
        { href: "/guide/shitadori-nagare/", label: "下取りの申し込みから完了までの流れ", desc: "店頭とオンラインの違い・期限" },
        { href: "/situation/kowareta/", label: "壊れた・起動しない端末の売り方", desc: "故障品の売り方と処分先" },
      ]}
    />
  );
}
