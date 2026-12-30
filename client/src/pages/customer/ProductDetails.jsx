import { Link, useParams } from 'react-router-dom'
import { MotionConfig } from 'framer-motion'
import { EmptyState } from '../../components/common/States'
import ProductCard from '../../components/products/ProductCard'
import ProductGallery from '../../components/products/ProductGallery'
import PurchasePanel from '../../components/products/PurchasePanel'
import { getProductBySlug, getProducts } from '../../services/productService'

export default function ProductDetails() {
  const { slug } = useParams()
  const product = getProductBySlug(slug)
  const back = <Link to="/products" className="self-start font-semibold text-primary underline">All products</Link>

  if (!product) return <EmptyState title="Product not found" message="It may have been removed." action={back} />

  const related = getProducts().filter((p) => p.id !== product.id).slice(0, 3)

  return (
    <div className="flex flex-col gap-10">
      {back}
      {/* key resets the selected unit, quantity and photo between products */}
      <div key={product.id} className="grid gap-8 md:grid-cols-2">
        <ProductGallery images={product.images ?? [product.image]} name={product.name} />
        <div className="flex flex-col gap-5">
          <h1 className="text-3xl font-extrabold">{product.name}</h1>
          <p className="max-w-prose text-muted">{product.description}</p>
          <PurchasePanel product={product} />
        </div>
      </div>
      <section className="flex flex-col gap-6">
        <h2 className="text-2xl font-extrabold">Related products</h2>
        <MotionConfig reducedMotion="user">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
          </div>
        </MotionConfig>
      </section>
    </div>
  )
}
