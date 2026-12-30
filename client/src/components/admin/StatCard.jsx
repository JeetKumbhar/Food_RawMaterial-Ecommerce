export default function StatCard({ label, value, icon: Icon }) {
  return (
    <div className="rounded-xl border border-line bg-white p-4">
      <div className="flex items-center justify-between gap-2 text-muted">
        <p className="text-sm font-semibold">{label}</p>
        {Icon && <Icon className="size-5" aria-hidden="true" />}
      </div>
      <p className="mt-2 wrap-break-word text-xl sm:text-2xl font-extrabold">{value}</p>
    </div>
  )
}
