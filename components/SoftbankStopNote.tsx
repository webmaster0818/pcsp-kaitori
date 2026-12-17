import Link from "next/link";
import { getCompany } from "@/lib/companies";

/** パソコン工房の価格表を扱う機種別ページ用。SoftBank・Y!mobile端末の買取停止（companies.json の notice）。停止が解けて notice を消すと表示も消える */
export default function SoftbankStopNote() {
  const n = getCompany("pc-koubou").notice;
  if (!n) return null;
  const [y, m, d] = n.checked.split("-").map(Number);
  return (
    <p className="mt-6 max-w-3xl border-l-4 border-vermilion bg-vermilion-faint px-4 py-3 text-[13px] leading-loose text-steel-800" role="note">
      パソコン工房は、Softbank・Y!mobile端末の買取の受付を一時停止しています（{y}年{m}月{d}日公式確認）。
      価格表に行があっても、ソフトバンク版とワイモバイル版は再開まで申し込めません。詳しくは
      <Link href="/kaitori/pc-koubou/" className="text-vermilion underline underline-offset-4">パソコン工房の買取</Link>
      に掲載しています。
    </p>
  );
}
