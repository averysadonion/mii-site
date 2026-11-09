import { useEffect, useState } from 'react'
import { getPhotos, loadedPhotos } from '../data/media'
import type { Photo } from '../data/types'

export type PhotosState =
  { status: 'loading' } | { status: 'ready'; photos: Photo[] } | { status: 'error' }

/**
 * The Media channel's photos, from the manifest in Vercel Blob.
 *
 * Starts as `loading`, unless the photos were already fetched (e.g. by the
 * menu's Media thumbnail), in which case it starts `ready` with no flash.
 *
 * `active` guards against the component unmounting before the download
 * finishes: setting state on an unmounted component does nothing useful, so
 * the cleanup function flips the flag and the late result is ignored.
 */
export function usePhotos(): PhotosState {
  const [state, setState] = useState<PhotosState>(() =>
    loadedPhotos ? { status: 'ready', photos: loadedPhotos } : { status: 'loading' },
  )

  useEffect(() => {
    let active = true
    getPhotos().then(
      (photos) => {
        if (active) setState({ status: 'ready', photos })
      },
      (error: unknown) => {
        console.error('Could not load photos', error)
        if (active) setState({ status: 'error' })
      },
    )
    return () => {
      active = false
    }
  }, [])

  return state
}
