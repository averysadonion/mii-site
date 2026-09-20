import { Outlet } from 'react-router'
import { BottomDock } from '../components/BottomDock/BottomDock'
import { ChannelGrid } from '../components/ChannelGrid/ChannelGrid'
import styles from './MenuLayout.module.css'

/**
 * The home screen frame: channel grid plus bottom dock.
 *
 * This is the PARENT route, so it stays mounted while a channel is open.
 * <Outlet /> is the slot where the active child route renders — on "/" there is
 * no child and it renders nothing, so the grid is seen on its own.
 *
 * Because the grid never unmounts, going Back from a channel does not rebuild
 * it, and Day 4 can restore focus to the tile that opened the channel.
 */
export function MenuLayout() {
  return (
    <div className={styles.menu}>
      <main className={styles.main}>
        <ChannelGrid />
      </main>
      <BottomDock />
      <Outlet />
    </div>
  )
}
