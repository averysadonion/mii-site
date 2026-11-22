/*
 * Downloads and decodes audio files, once each. Shared by the music and the
 * sound effects.
 */
const loading = new Map<string, Promise<AudioBuffer>>()
const loaded = new Map<string, AudioBuffer>()

async function fetchAudio(url: string): Promise<AudioBuffer> {
  const response = await fetch(url)
  if (!response.ok) throw new Error(`${url} returned HTTP ${response.status}`)
  /*
   * An OfflineAudioContext can decode before the visitor's click, because it
   * has no speakers to unlock. The buffer it returns plays in any context.
   */
  const decoder = new OfflineAudioContext(2, 1, 48000)
  const buffer = await decoder.decodeAudioData(await response.arrayBuffer())
  loaded.set(url, buffer)
  return buffer
}

export function loadAudio(url: string): Promise<AudioBuffer> {
  let promise = loading.get(url)
  if (!promise) {
    promise = fetchAudio(url).catch((error: unknown) => {
      // Forget the failure, so the next call tries again.
      loading.delete(url)
      throw error
    })
    loading.set(url, promise)
  }
  return promise
}

/** The decoded file if it's ready now, for sounds that mustn't play late. */
export function getLoadedAudio(url: string): AudioBuffer | undefined {
  return loaded.get(url)
}
