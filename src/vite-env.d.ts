/**
 * Types for `import.meta.env`.
 *
 * Vite only exposes variables prefixed with VITE_ to browser code, and it
 * inlines their values into the bundle at BUILD time — so they are public,
 * never secret, and changing one on Vercel requires a redeploy.
 *
 * Declaring each variable here makes a typo like VITE_RESUME_ULR a compile
 * error instead of a silently undefined value.
 *
 * This file must not contain any import or export: that would turn it into a
 * module, and the declaration below would stop merging into Vite's global
 * ImportMetaEnv type.
 */

interface ImportMetaEnv {
  /** Public URL of the resume PDF in Vercel Blob. Unset → Resume tile greys out. */
  readonly VITE_RESUME_URL?: string
  /**
   * URL of photos.json in Vercel Blob; the images sit in the same folder.
   * Unset → the Media channel shows "Photos coming soon".
   */
  readonly VITE_PHOTOS_MANIFEST_URL?: string
}
