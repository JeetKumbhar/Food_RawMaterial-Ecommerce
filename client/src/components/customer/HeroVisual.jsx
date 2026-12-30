import { Component, lazy, Suspense, useCallback, useState } from 'react'
import ProductImage from '../products/ProductImage'

// The 3D code is large, so it loads only when the home page needs it
const VegetableScene = lazy(() => import('../../three/VegetableScene'))

const positions = ['left-0 top-0 w-3/5', 'right-0 top-1/4 w-1/2', 'left-1/4 bottom-0 w-2/5']

// Still pictures, used if 3D cannot load
function Pictures() {
  return ['onion', 'potato', 'garlic'].map((name, i) => (
    <div key={name} className={`absolute aspect-square ${positions[i]}`}>
      <ProductImage src={`/images/${name}.webp`} alt="" lazy={false} className="size-full rounded-full shadow-lg" />
    </div>
  ))
}

class SceneBoundary extends Component {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  render() {
    return this.state.failed ? <Pictures /> : this.props.children
  }
}

// Soft shapes where the vegetables will appear
function Placeholder({ hidden }) {
  return ['left-[14%] top-[20%] size-[30%]', 'right-[12%] top-[36%] h-[22%] w-[32%]', 'left-[31%] bottom-[14%] size-[24%]'].map((spot) => (
    <span key={spot} className={`absolute rounded-full bg-line blur-xl transition-opacity duration-500 ${spot} ${hidden ? 'opacity-0' : 'opacity-100'}`} />
  ))
}

export default function HeroVisual() {
  const [failed, setFailed] = useState(false)
  const [ready, setReady] = useState(false)
  const onReady = useCallback(() => setReady(true), [])
  const onError = useCallback(() => setFailed(true), [])

  return (
    <div role="img" aria-label="Fresh onion, potato and garlic" className="relative mx-auto aspect-square w-full max-w-lg md:max-w-[min(32rem,calc(100dvh-12rem))]">
      <Placeholder hidden={ready || failed} />
      {failed ? (
        <Pictures />
      ) : (
        <SceneBoundary>
          <Suspense fallback={null}>
            <VegetableScene onReady={onReady} onError={onError} />
          </Suspense>
        </SceneBoundary>
      )}
    </div>
  )
}
