import { identity } from '../../data/identity'
import styles from './IdentityHeader.module.css'

/**
 * Name and positioning statement.
 *
 * In the mockup this is the content of the first grid cell rather than a banner
 * above the grid, so ChannelTile renders it for the channel whose kind is
 * "identity". The spec allows either placement.
 */
export function IdentityHeader() {
  return (
    <div className={styles.identity}>
      <h1 className={styles.name}>{identity.name}</h1>
      <p className={styles.tagline}>{identity.tagline}</p>
      {/* TODO: Day 2 adds the original Mii-style artwork here. */}
    </div>
  )
}
