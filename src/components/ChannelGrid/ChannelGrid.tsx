import { channels } from '../../data/channels'
import { ChannelTile } from '../ChannelTile/ChannelTile'
import styles from './ChannelGrid.module.css'

/**
 * The channel grid.
 *
 * Renders whatever is in channels.ts, in array order. It holds no knowledge of
 * which channels exist — reordering or adding a tile is a data change only.
 *
 * A <ul> is used because the grid is a list of items; screen readers announce
 * "list, 12 items", which is useful orientation.
 */
export function ChannelGrid() {
  return (
    <ul className={styles.grid}>
      {channels.map((channel) => (
        <li key={channel.id} className={styles.cell}>
          <ChannelTile channel={channel} />
        </li>
      ))}
    </ul>
  )
}
