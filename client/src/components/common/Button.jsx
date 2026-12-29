import { cn } from '../../utils/cn'

const variants = {
  primary: 'bg-primary text-white hover:bg-primary/90',
  secondary: 'border border-primary text-primary hover:bg-primary/5',
  accent: 'bg-accent text-ink hover:bg-accent/90',
}

export default function Button({ variant = 'primary', type = 'button', className, ...props }) {
  return (
    <button
      type={type}
      className={cn(
        'inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-5 font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-50',
        variants[variant],
        className,
      )}
      {...props}
    />
  )
}
