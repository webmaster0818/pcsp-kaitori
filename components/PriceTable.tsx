/** 買取店が公開している買取価格の転記表（出典と確認日は必須。推計の金額は入れない） */
export default function PriceTable({
  heading,
  lead,
  tables,
  notes = [],
  sources,
  checked,
}: {
  heading: string;
  lead: string;
  tables: { caption?: string; head: string[]; rows: string[][] }[];
  notes?: string[];
  sources: { label: string; url: string }[];
  checked: string;
}) {
  return (
    <section className="mt-10 border-2 border-vermilion bg-chalk-warm p-6">
      <h2 className="font-display text-lg text-steel-900">{heading}</h2>
      <p className="mt-3 max-w-3xl text-sm leading-loose text-steel-800">{lead}</p>
      {tables.map((t) => (
        <div key={t.caption ?? t.head.join("|")} className="mt-4">
          {t.caption && <h3 className="mb-2 font-display text-base text-steel-900">{t.caption}</h3>}
          <div className="overflow-x-auto border border-chalk-line">
            <table className="spec-table">
              <thead>
                <tr>
                  {t.head.map((h) => (
                    <th key={h} scope="col">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {t.rows.map((r) => (
                  <tr key={r.join("|")}>
                    <th scope="row">{r[0]}</th>
                    {r.slice(1).map((v, i) => (
                      <td key={i}>{v}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ))}
      {notes.length > 0 && (
        <ul className="mt-3 max-w-3xl space-y-1 text-[13px] leading-loose text-steel-700">
          {notes.map((n) => (
            <li key={n}>・{n}</li>
          ))}
        </ul>
      )}
      <p className="mt-3 text-xs leading-loose text-steel-500">
        出典：
        {sources.map((s, i) => (
          <span key={s.url}>
            {i > 0 && "／"}
            <a href={s.url} className="underline" rel="nofollow noopener" target="_blank">{s.label}</a>
          </span>
        ))}
        （{checked}確認）
      </p>
    </section>
  );
}
