import type { CSSProperties } from 'react'

/*
 * Where everyone stands. All of it is relative to the scene (the plaza picture
 * between the two bars): cqw and cqh are 1% of the scene's width and height.
 */

/** How far in from the scene's sides the first and last Mii stand, in %. */
const SIDE_MARGIN = 11

/**
 * Two loose rows. `y` is how far up the scene the feet are, in % (on top of
 * NAME_ROOM), and `height` how tall a Mii there is: smaller further away. Each row's members take turns
 * between its two depths, so they look gathered rather than lined up.
 */
const FRONT = [
  { y: 11, height: 41 },
  { y: 5, height: 43 },
]
const BACK = [
  { y: 39, height: 31 },
  { y: 35, height: 32 },
]

/**
 * Space kept clear below everyone for the name under their feet. Text doesn't
 * shrink with the scene, so on a short screen a percentage alone would push
 * the front row's names under the bottom bar.
 */
const NAME_ROOM = '2rem'

/** Never drawn larger than in the design, so the pictures stay sharp. */
const MAX_HEIGHT = 340

/**
 * The spot for person `index` out of `count`, as CSS variables that
 * FriendMii.module.css reads.
 *
 * People alternate between front and back from left to right, which puts each
 * one in the gap between two in the other row. When there are too many to fit
 * side by side, everyone shrinks to make room.
 */
export function getSpot(index: number, count: number): CSSProperties {
  const across = count > 1 ? index / (count - 1) : 0.5
  const x = SIDE_MARGIN + across * (100 - 2 * SIDE_MARGIN)

  const row = index % 2 === 0 ? FRONT : BACK
  const { y, height } = row[Math.floor(index / 2) % 2]

  const perRow = Math.ceil(count / 2)
  const scale = height / FRONT[1].height
  const size = `calc(min(${FRONT[1].height}cqh, ${120 / perRow}cqw, ${MAX_HEIGHT}px) * ${scale.toFixed(3)})`

  return {
    '--x': `${x.toFixed(2)}%`,
    '--y': `calc(${y}% + ${NAME_ROOM})`,
    '--size': size,
    // Whoever is nearer covers whoever is further away.
    zIndex: 100 - y,
  } as CSSProperties
}
