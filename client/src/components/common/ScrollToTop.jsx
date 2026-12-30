import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

export default function ScrollToTop() {
  const { pathname } = useLocation()

  // Braces matter: scrollTo can return a Promise, which React would treat as a cleanup function
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return null
}
