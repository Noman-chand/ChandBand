import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { site } from '../../content/site.js'

const TITLES = { '/services': 'Services', '/about': 'About us', '/book': 'Book', '/contact': 'Contact' }

/** On every page change: set the tab title, then scroll to the top or to the #section. */
export default function RouteEffects() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    const title = TITLES[pathname]
    document.title = title ? `${title} | ${site.name}` : site.name

    const target = hash && document.getElementById(hash.slice(1))
    if (target) target.scrollIntoView()
    else window.scrollTo(0, 0)
  }, [pathname, hash])

  return null
}
