import FormField from './FormField'
import { controlClass } from './controlClass'

export default function Select({ label, error, hint, options, ...props }) {
  return (
    <FormField label={label} error={error} hint={hint}>
      {(a11y) => (
        <select className={controlClass} {...props} {...a11y}>
          {options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
        </select>
      )}
    </FormField>
  )
}
