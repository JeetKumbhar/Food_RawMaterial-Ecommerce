import { useState } from 'react'
import ProductImage from './ProductImage'

export default function ProductGallery({ images, name }) {
  const [selected, setSelected] = useState(0)

  return (
    <div className="flex flex-col gap-3">
      <ProductImage key={images[selected]} src={images[selected]} alt={name} lazy={false} className="aspect-square w-full rounded-2xl" />
      {images.length > 1 && (
        <div className="flex gap-2 overflow-x-auto p-1">
          {images.map((src, i) => (
            <button key={src} type="button" onClick={() => setSelected(i)} aria-pressed={i === selected}
              className="shrink-0 rounded-lg border-2 border-transparent aria-pressed:border-primary">
              <ProductImage src={src} alt={`${name}, photo ${i + 1}`} className="size-20 rounded-md" />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
