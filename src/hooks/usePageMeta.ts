import { useEffect } from 'react'

function setMetaTag(name: 'description' | 'og:title' | 'og:description', content: string) {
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

/**
 * Sets the document title + meta description (and matching Open Graph tags)
 * for the current page. Googlebot renders JS and reads the final DOM, so
 * this works for search indexing; crawlers that don't execute JS (some
 * social-media link previews) will still see the static index.html
 * defaults — proper per-route tags for those would need server-side
 * rendering/prerendering, which this project doesn't have yet.
 */
export function usePageMeta(title: string, description: string) {
  useEffect(() => {
    const previousTitle = document.title
    document.title = title
    setMetaTag('description', description)
    setMetaTag('og:title', title)
    setMetaTag('og:description', description)
    return () => {
      document.title = previousTitle
    }
  }, [title, description])
}
