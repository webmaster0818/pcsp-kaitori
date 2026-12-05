import type { Metadata } from "next";
import CategoryHub from "@/components/CategoryHub";
import { getCategory } from "@/lib/companies";

export const metadata: Metadata = {
  title: "Mac・MacBookの買取｜Mac専門サービスの条件と売却前の初期化のポイント",
  description:
    "MacBook・iMac・Mac miniの売却前に確認したい判断ポイント（モデル特定・「探す」解除・初期化方法・付属品）と、Mac専門の宅配買取サービスの送料・返送料・入金・データ消去の扱いを、公式サイトでの一次確認にもとづき整理しています（確認日：2026年9月5日）。",
  alternates: { canonical: "/mac/" },
};

export default function MacPage() {
  const cat = getCategory("mac");
  return (
    <CategoryHub
      cat={cat}
      kicker="MAC"
      h1="Mac・MacBookの買取｜専門サービスへの発送前に確認したい判断ポイント"
      intro="MacBook Air・MacBook Pro・iMac・Mac mini・Mac Studioは、モデルの世代とチップ（Intel／Apple silicon）、メモリ・ストレージ構成で買取条件が細かく分かれます。Macを専門に扱う買取サービスという選択肢もあり、モデルの特定や構成の確認に精通した体制を掲げている場合があります。本ページでは、Macの売却前に確認したい一般的な判断ポイントと、掲載サービスの公式サイトで確認した条件をご説明します。"
      models={{
        title: "モデル別の確認事項",
        lead: "MacBook・iMac・Mac miniは、年式・チップ・画面サイズ・構成などで買取店の価格表の行が分かれます。モデルの特定方法と、Mac専門の買取サービスの価格表・状態ランクの読み方を、モデル別のページで整理しています（確認日は各ページに記載）。",
        items: [
          { href: "/mac/macbook-pro/", label: "MacBook Proの買取", desc: "モデルの特定、状態ランクと付属品による減額、価格表の読み方" },
          { href: "/mac/macbook-air/", label: "MacBook Airの買取", desc: "IntelとApple siliconの見分け方、色ごとの価格行と状態ランク" },
          { href: "/mac/macbook-neo/", label: "MacBook Neoの買取", desc: "部品番号8種と256GB・512GBの見分け方、付属品の条件" },
          { href: "/mac/imac/", label: "iMacの買取", desc: "年式ごとの最終対応macOS、キーボード・マウスの欠品と画面の状態" },
          { href: "/mac/mac-mini/", label: "Mac miniの買取", desc: "部品番号で確かめる年式、最終対応macOSと価格表の掲載範囲" },
          { href: "/mac/mac-pro/", label: "Mac Proの買取", desc: "年式ごとの部品番号・最終対応macOSと価格表の掲載範囲" },
          { href: "/mac/mac-studio/", label: "Mac Studioの買取", desc: "チップごとの部品番号・機種IDと価格表の掲載範囲" },
        ],
        note: "※ 当サイトでは機種ごとの買取価格は掲載しておりません。",
      }}
      points={[
        {
          t: "モデル名・年式・チップ・構成の特定",
          d: "Appleメニュー→「このMacについて」で、モデル名（例: MacBook Air（M2, 2022））・チップ・メモリ・ストレージを確認できます。同じ見た目でも年式や構成で条件が大きく異なるため、お申し込みの際は、この画面の情報をそのまま入力することをおすすめします。シリアル番号も同じ画面で確認できます。",
        },
        {
          t: "「探す」の解除後のサインアウトと初期化",
          d: "Macも iPhone と同様にアクティベーションロックの対象です。システム設定のApple IDから「Macを探す」をオフにし、iCloud・iMessage・FaceTimeからサインアウトしてから初期化します。Apple siliconまたはT2チップ搭載機は「すべてのコンテンツと設定を消去」で一括処理できるのが一般的です。",
        },
        {
          t: "チップとOSによる初期化方法の違い",
          d: "「すべてのコンテンツと設定を消去」が使えない旧機種（Intel・T2非搭載）は、macOS復旧からディスクユーティリティで消去し、macOSを再インストールする手順になるのが一般的です。売却前の手順はデータ消去ガイドで機種別に整理しています。",
        },
        {
          t: "付属品・箱・電源アダプタの有無",
          d: "純正の電源アダプタや箱の有無を条件に含める業者があります。お手元にある場合は、本体と一緒に送ることで条件が変わる場合があります。また、キーボード配列（JIS/US）やカスタム構成（CTOモデル）は申告項目となることがあるため、事前に正確に把握しておくことをおすすめします。",
        },
      ]}
      cautions={[
        {
          t: "ファームウェアパスワード・MDMの有無",
          d: "会社支給のMacなどでファームウェアパスワードやMDM（モバイルデバイス管理）が設定されていると、初期化後も制限が残り買取が成立しないことがあります。法人端末は、組織の管理者による解除が必要です。法人向けの処分・買取のページもあわせてご参照ください。",
        },
        {
          t: "バッテリーの状態と充放電回数",
          d: "MacBookはバッテリーの充放電回数や状態（「システム情報」→「電源」で確認）が査定の確認項目になることがあります。膨張しているバッテリーは輸送上のリスクもあるため、状態を正確に申告してください。",
        },
        {
          t: "外付けストレージ・Time Machineのバックアップ",
          d: "初期化の前に、Time Machineや外付けドライブ、iCloudにバックアップを取っておいてください。写真ライブラリや書類は初期化すると復元できません。バックアップの完了を確認してから消去に進むのが基本です。",
        },
      ]}
      faqs={[
        {
          q: "Macにもアクティベーションロックはありますか？",
          a: "あります。Apple siliconまたはT2チップを搭載したMacで「Macを探す」がオンの場合、アクティベーションロックが有効になるのが一般的です。売却前に「探す」をオフにし、Apple IDからサインアウトしてください。詳細はアクティベーションロックのガイドをご覧ください。",
        },
        {
          q: "古いIntel Macでも買取対象になりますか？",
          a: "対象モデルの範囲は業者によって異なります。掲載サービスの「対象」欄に公式サイトで確認できた範囲を記載しています（確認日は各社ページに記載）。年式の古いモデルは対象外となる場合もあるため、お申し込み前に各社公式サイトで対象一覧をご確認ください。",
        },
        {
          q: "Mac専門の買取サービスと総合買取店はどう違いますか？",
          a: "一般に、Mac専門サービスはモデル・構成の特定や動作確認に精通した体制を掲げていることが多く、総合店はMac以外の品目もまとめて売却できる点が特徴です。どちらが適しているかはモデルや状況によるため、条件表で送料・返送料・入金の条件を比較のうえご判断ください。",
        },
      ]}
      guides={[
        { href: "/guide/data-shokyo/", label: "売却前のデータ消去手順", desc: "Macのサインアウトと消去の順番" },
        { href: "/guide/apple-seihin/", label: "Apple製品の買取", desc: "iPhone・iPad・Macを受け付ける窓口とApple Trade Inの条件" },
        { href: "/guide/activation-lock/", label: "アクティベーションロックと「探す」の解除", desc: "「Macを探す」の解除と遠隔削除" },
        { href: "/situation/houjin/", label: "法人のPC・スマホの処分・買取とデータ消去証明", desc: "MDM解除とデータ消去証明の確認事項" },
        { href: "/guide/takuhai-nagare/", label: "宅配買取の流れと梱包方法", desc: "ノートPCの梱包と発送時の注意点" },
      ]}
    />
  );
}
