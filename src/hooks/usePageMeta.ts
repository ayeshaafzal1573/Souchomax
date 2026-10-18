import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { SITE_URL } from '@/lib/config'

type MetaName = 'description' | 'og:title' | 'og:description' | 'og:url'

function setMetaTag(name: MetaName, content: string) {
  const isOg = name.startsWith('og:')
  const selector = isOg ? `meta[property="${name}"]` : `meta[name="${name}"]`
  let tag = document.querySelector<HTMLMetaElement>(selector)
  if (!tag) {
    tag = document.createElement('meta')
    if (isOg) tag.setAttribute('property', name)
    else tag.setAttribute('name', name)
    document.head.appendChild(tag)
  }
  tag.setAttribute('content', content)
}

export interface PageMetaOptions {
  /** Structured data objects (BreadcrumbList, Product, FAQPage…) for this page. */
  jsonLd?: object | object[] | null
}

/**
 * Sets the document title + meta description (and matching Open Graph tags)
 * for the current page, plus optional JSON-LD. Pass `null` for the title to
 * leave the tags untouched (used while a page is still resolving).
 *
 * Googlebot renders JS and reads the final DOM, so this works for search
 * indexing; crawlers that don't execute JS (some social-media link previews)
 * still see the static index.html defaults — proper per-route tags for those
 * would need server-side rendering/prerendering.
 */
export function usePageMeta(title: string | null, description: string | null, options?: PageMetaOptions) {
  const ld = options?.jsonLd ? JSON.stringify(options.jsonLd) : null

  useEffect(() => {
    if (title === null) return
    const previousTitle = document.title
    document.title = title
    if (description !== null) {
      setMetaTag('description', description)
      setMetaTag('og:description', description)
    }
    setMetaTag('og:title', title)
    return () => {
      document.title = previousTitle
    }
  }, [title, description])

  useEffect(() => {
    if (!ld) return
    const script = document.createElement('script')
    script.type = 'application/ld+json'
    script.setAttribute('data-seo', 'page')
    script.text = ld
    document.head.appendChild(script)
    return () => {
      script.remove()
    }
  }, [ld])
}

/**
 * Canonical link + og:url for the current route. Query strings and hashes are
 * dropped so filter/search/UTM variants all point to the one clean URL.
 */
export function useCanonical() {
  const { pathname } = useLocation()
  useEffect(() => {
    const clean = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname
    const href = `${SITE_URL}${clean === '/' ? '/' : clean}`
    let link = document.querySelector<HTMLLinkElement>('link[rel="canonical"]')
    if (!link) {
      link = document.createElement('link')
      link.rel = 'canonical'
      document.head.appendChild(link)
    }
    link.href = href
    setMetaTag('og:url', href)
  }, [pathname])
}

/** Adds <meta name="robots"> while mounted (e.g. "noindex, follow"); no-op for null. */
export function useRobots(content: string | null) {
  useEffect(() => {
    if (!content) return
    const tag = document.createElement('meta')
    tag.name = 'robots'
    tag.content = content
    tag.setAttribute('data-seo', 'robots')
    document.head.appendChild(tag)
    return () => {
      tag.remove()
    }
  }, [content])
}
