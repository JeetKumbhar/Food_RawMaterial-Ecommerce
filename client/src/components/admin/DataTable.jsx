// columns: [{ key, label, render? }]; rows need a unique id
// Phones get one card per row; a table is used from the md breakpoint up
export default function DataTable({ caption, columns, rows }) {
  return (
    <div className="min-w-0 rounded-xl border border-line bg-white md:overflow-x-auto" tabIndex={0} role="region" aria-label={caption}>
      <table className="block w-full text-left md:table md:whitespace-nowrap">
        <caption className="sr-only">{caption}</caption>
        <thead className="hidden border-b border-line text-sm text-muted md:table-header-group">
          <tr>{columns.map((c) => <th key={c.key} scope="col" className="px-4 py-3">{c.label}</th>)}</tr>
        </thead>
        <tbody className="block divide-y divide-line md:table-row-group">
          {rows.map((row) => (
            <tr key={row.id} className="block py-2 md:table-row md:py-0">
              {columns.map((c) => (
                <td key={c.key} className="flex items-center justify-between gap-3 px-4 py-1.5 md:table-cell md:py-3">
                  <span className="shrink-0 basis-24 text-sm font-semibold text-muted md:hidden">{c.label}</span>
                  <div className="flex min-w-0 justify-end wrap-break-word text-right md:block md:text-left">{c.render ? c.render(row) : row[c.key]}</div>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
