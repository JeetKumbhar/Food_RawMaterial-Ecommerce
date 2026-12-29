import { buttonClass } from './buttonClass'

export default function Button({ variant, type = 'button', className, ...props }) {
  return <button type={type} className={buttonClass(variant, className)} {...props} />
}
