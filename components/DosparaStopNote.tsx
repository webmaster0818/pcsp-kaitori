import Link from "next/link";
import { getCompany } from "@/lib/companies";

/** ドスパラの受付条件を扱うページ用。宅配買取の申し込みの停止（店頭買取は受付中。companies.json の notice.intakeStop）。再開したら intakeStop を消すと表示も消える */
export default function DosparaStopNote() {
  const n = getCompany("dospara-kaitori").notice;
  if (!n?.intakeStop) return null;
  const [y, m, d] = n.checked.split("-").map(Number);
  return (
    <p className="mt-6 max-w-3xl border-l-4 border-vermilion bg-vermilion-faint px-4 py-3 text-[13px] leading-loose text-steel-800" role="note">
      ドスパラは、緊急メンテナンスのため、宅配買取の申し込みを停止しています。店頭買取は受け付けています（{y}年{m}月{d}日公式確認・再開時期の記載なし）。
      本ページのドスパラの条件は、停止の前に確認した内容です。詳しくは
      <Link href="/kaitori/dospara-kaitori/" className="text-vermilion underline underline-offset-4">ドスパラ中古買取</Link>
      に掲載しています。
    </p>
  );
}
