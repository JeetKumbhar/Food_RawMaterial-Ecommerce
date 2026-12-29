import FormField from './FormField'
import { controlClass } from './controlClass'

export default function Input({ label, error, hint, ...props }) {
  return (
    <FormField label={label} error={error} hint={hint}>
      {(a11y) => <input className={controlClass} {...props} {...a11y} />}
    </FormField>
  )
}
