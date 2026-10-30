import { useEffect, useRef } from 'react'

/**
 * Keeps the public site in sync with edits made in the admin panel.
 *
 * Two mechanisms, both deliberately dependency-free:
 *
 *  1. `BroadcastChannel` — when an admin panel saves, it calls
 *     `notifyDataChanged(table)`. Any other tab of the same browser picks it up
 *     and refetches immediately, so a change is visible without a manual
 *     reload. This covers the "edit in the admin tab, look at the site tab"
 *     workflow, which is the common one.
 *
 *  2. Focus / visibility — refetch whenever the tab regains focus. This catches
 *     edits made in a *different* browser or on a phone, where no broadcast can
 *     reach us, and it costs one cheap request per tab switch.
 *
 * A short cooldown keeps a burst of rapid tab switches from hammering PostgREST.
 */

const CHANNEL_NAME = 'sochmax-data'
const COOLDOWN_MS = 1500

type Listener = (tables: string[]) => void

const listeners = new Set<Listener>()
let channel: BroadcastChannel | null = null

function ensureChannel() {
  if (channel || typeof BroadcastChannel === 'undefined') return channel
  channel = new BroadcastChannel(CHANNEL_NAME)
  channel.onmessage = (event) => {
    const tables: string[] = Array.isArray(event.data) ? event.data : []
    listeners.forEach((fn) => fn(tables))
  }
  return channel
}

/** Call after a successful write in the admin panel. */
export function notifyDataChanged(...tables: string[]) {
  ensureChannel()
  channel?.postMessage(tables)
}

const lastFetch = new WeakMap<object, number>()

/**
 * Refetch whenever admin data that this view depends on may have changed.
 *
 * @param refetch  the loader to re-run
 * @param tables   table names this view reads; `*` matches any change
 */
export function useLiveRefresh(refetch: () => void, tables: string[] = ['*']) {
  // Keep the latest callback without forcing a re-subscribe on every render.
  // Updated in an effect (declared first so it runs before the subscription)
  // rather than during render.
  const ref = useRef(refetch)
  const key = tables.join(',')
  useEffect(() => {
    ref.current = refetch
  })

  useEffect(() => {
    const wanted = key.split(',')
    const relevant = (changed: string[]) =>
      wanted.includes('*') || changed.some((t) => wanted.includes(t))

    const run = () => {
      const now = Date.now()
      const last = lastFetch.get(ref) ?? 0
      if (now - last < COOLDOWN_MS) return
      lastFetch.set(ref, now)
      ref.current()
    }

    const onMessage = (changed: string[]) => {
      if (relevant(changed)) run()
    }

    const onVisible = () => {
      if (document.visibilityState === 'visible') run()
    }

    ensureChannel()
    listeners.add(onMessage)
    window.addEventListener('focus', onVisible)
    document.addEventListener('visibilitychange', onVisible)

    return () => {
      listeners.delete(onMessage)
      window.removeEventListener('focus', onVisible)
      document.removeEventListener('visibilitychange', onVisible)
    }
  }, [key])
}
