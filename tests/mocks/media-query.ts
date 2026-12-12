/** Change preferences deterministically and expose subscriptions for cleanup tests. */
export function mediaQueries(matches: (query: string) => boolean) {
  const listeners = new Map<MediaQueryList, Set<EventListenerOrEventListenerObject>>()

  function matchMedia(media: string): MediaQueryList {
    const callbacks = new Set<EventListenerOrEventListenerObject>()
    const query = {
      media,
      onchange: null,
      get matches() { return matches(media) },
      addEventListener(_type: string, listener: EventListenerOrEventListenerObject) {
        callbacks.add(listener)
        listeners.set(query, callbacks)
      },
      removeEventListener(_type: string, listener: EventListenerOrEventListenerObject) {
        callbacks.delete(listener)
        if (!callbacks.size) listeners.delete(query)
      },
      addListener() {},
      removeListener() {},
      dispatchEvent(event: Event) {
        for (const listener of callbacks) {
          if (typeof listener === 'function') listener.call(query, event)
          else listener.handleEvent(event)
        }
        return !event.defaultPrevented
      },
    } as MediaQueryList
    return query
  }

  function change() {
    for (const query of [...listeners.keys()]) {
      query.dispatchEvent(Object.assign(new Event('change'), { matches: query.matches, media: query.media }))
    }
  }
  return { matchMedia, change, get size() { return listeners.size } }
}
