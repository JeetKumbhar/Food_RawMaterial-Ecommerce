import { useState } from 'react'
import { cn } from '../../utils/cn'

// Shows a plain labelled tile until the photo file exists in public/images
export default function ProductImage({ src, alt, className, lazy = true }) {
  const [failed, setFailed] = useState(false)

  if (failed || !src) {
    return (
      <div role="img" aria-label={alt} className={cn('grid place-items-center bg-line p-2 text-center text-sm font-semibold text-muted', className)}>
        {alt}
      </div>
    )
  }

  return (
    <img src={src} alt={alt} loading={lazy ? 'lazy' : 'eager'} decoding="async" onError={() => setFailed(true)} className={cn('object-cover', className)} />
  )
}
