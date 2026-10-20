import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

// Reset scroll on route change. Hash links (/#work) are handled by Home.
export function ScrollToTop() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (!hash) window.scrollTo(0, 0)
  }, [pathname, hash])

  return null
}
