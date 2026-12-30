import FormField from './FormField'
import { controlClass } from './controlClass'

export default function Textarea({ label, error, hint, ...props }) {
  return (
    <FormField label={label} error={error} hint={hint}>
      {(a11y) => <textarea rows="3" className={`${controlClass} py-2`} {...props} {...a11y} />}
    </FormField>
  )
}
