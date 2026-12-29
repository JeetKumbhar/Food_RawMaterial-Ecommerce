export default function PageHeading({ title, action }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <h1 className="text-2xl font-extrabold">{title}</h1>
      {action}
    </div>
  )
}
