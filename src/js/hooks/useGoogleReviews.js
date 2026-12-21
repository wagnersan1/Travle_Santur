import { useEffect, useState } from 'react'

const API_KEY = import.meta.env.VITE_GOOGLE_PLACES_API_KEY
const PLACE_ID = import.meta.env.VITE_GOOGLE_PLACE_ID

let loaderPromise = null

function loadGoogleMaps() {
  if (loaderPromise) return loaderPromise

  loaderPromise = new Promise((resolve, reject) => {
    if (window.google?.maps) {
      resolve(window.google.maps)
      return
    }
    window.__initGoogleMaps = () => resolve(window.google.maps)

    const script = document.createElement('script')
    script.src = `https://maps.googleapis.com/maps/api/js?key=${API_KEY}&libraries=places&loading=async&callback=__initGoogleMaps`
    script.async = true
    script.onerror = () => reject(new Error('Falha ao carregar Google Maps'))
    document.head.appendChild(script)
  })

  return loaderPromise
}

const initialState = { status: 'idle', reviews: [], rating: null, total: null, mapsUrl: null }

export function useGoogleReviews() {
  const [state, setState] = useState(initialState)

  useEffect(() => {
    if (!API_KEY || !PLACE_ID) {
      setState((s) => ({ ...s, status: 'unavailable' }))
      return
    }

    let cancelled = false
    setState((s) => ({ ...s, status: 'loading' }))

    loadGoogleMaps()
      .then(async (maps) => {
        const { Place } = await maps.importLibrary('places')
        const place = new Place({ id: PLACE_ID })
        await place.fetchFields({ fields: ['reviews', 'rating', 'userRatingCount', 'googleMapsURI'] })
        if (cancelled) return
        setState({
          status: 'ready',
          reviews: place.reviews || [],
          rating: place.rating ?? null,
          total: place.userRatingCount ?? null,
          mapsUrl: place.googleMapsURI ?? null,
        })
      })
      .catch(() => {
        if (!cancelled) setState((s) => ({ ...s, status: 'error' }))
      })

    return () => {
      cancelled = true
    }
  }, [])

  return state
}
