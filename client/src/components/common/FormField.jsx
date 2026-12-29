import { useId } from 'react'

export default function FormField({ label, error, hint, children }) {
  const id = useId()
  const messageId = `${id}-message`
  const message = error || hint

  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-semibold">{label}</label>
      {children({
        id,
        'aria-invalid': Boolean(error),
        'aria-describedby': message ? messageId : undefined,
      })}
      {message && (
        <p id={messageId} className={error ? 'text-sm text-danger' : 'text-sm text-muted'}>{message}</p>
      )}
    </div>
  )
}
