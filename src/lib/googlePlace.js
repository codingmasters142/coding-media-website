import { useEffect, useState } from 'react'

// Coding Media's Google Business Profile, loaded with the Maps JavaScript API
// (Places library). The Place ID is public; the API key lives in .env:
//   VITE_GOOGLE_MAPS_API_KEY – browser key restricted to the site's domains
//   VITE_GOOGLE_PLACE_ID     – optional override of the Place ID below
// When the key is missing or the request fails, the hook returns null and the
// rating badge and reviews section stay hidden, so nothing made up is shown.
const API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY
const PLACE_ID = import.meta.env.VITE_GOOGLE_PLACE_ID || 'ChIJa4KBptbe0ycRnFp397_15IQ'
const CACHE_KEY = 'cm-google-place-v2'
const CACHE_MS = 6 * 60 * 60 * 1000

let scriptPromise
function loadMaps() {
  if (window.google?.maps?.importLibrary) return Promise.resolve()
  if (!scriptPromise) {
    scriptPromise = new Promise((resolve, reject) => {
      const s = document.createElement('script')
      s.src = `https://maps.googleapis.com/maps/api/js?key=${encodeURIComponent(API_KEY)}&v=weekly&loading=async`
      s.async = true
      s.onload = resolve
      s.onerror = reject
      document.head.appendChild(s)
    })
  }
  return scriptPromise
}

function readCache() {
  try {
    const data = JSON.parse(sessionStorage.getItem(CACHE_KEY))
    return data && Date.now() - data.at < CACHE_MS ? data : null
  } catch {
    return null
  }
}

// One request per page load, shared by every component that asks.
let placePromise
function fetchPlace() {
  if (!placePromise) {
    placePromise = (async () => {
      await loadMaps()
      const { Place } = await window.google.maps.importLibrary('places')
      const place = new Place({ id: PLACE_ID })
      await place.fetchFields({
        fields: ['displayName', 'rating', 'userRatingCount', 'reviews', 'googleMapsURI'],
      })
      const data = {
        at: Date.now(),
        name: place.displayName,
        rating: place.rating,
        count: place.userRatingCount,
        url: place.googleMapsURI,
        reviews: (place.reviews || []).map((r) => ({
          author: r.authorAttribution?.displayName || 'Google user',
          authorUrl: r.authorAttribution?.uri || null,
          photo: r.authorAttribution?.photoURI || null,
          rating: r.rating,
          text: typeof r.text === 'string' ? r.text : r.text?.text || '',
          when: r.relativePublishTimeDescription || '',
        })),
      }
      try {
        sessionStorage.setItem(CACHE_KEY, JSON.stringify(data))
      } catch {
        /* storage blocked: no cache */
      }
      return data
    })()
  }
  return placePromise
}

export function useGooglePlace() {
  const [data, setData] = useState(null)
  useEffect(() => {
    if (!API_KEY) return undefined
    let alive = true
    const cached = readCache()
    if (cached) {
      setData(cached)
      return undefined
    }
    fetchPlace()
      .then((d) => alive && d.rating && setData(d))
      .catch(() => {
        placePromise = null
      })
    return () => {
      alive = false
    }
  }, [])
  return data
}
