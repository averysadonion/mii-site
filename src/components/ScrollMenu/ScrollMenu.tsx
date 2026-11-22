import { Children, useCallback, useEffect, useId, useRef, useState, type ReactNode } from 'react'
import { Minus, Plus } from 'lucide-react'
import { playSound } from '../../audio/soundEffects'
import roundButton from '../../styles/roundButton.module.css'
import styles from './ScrollMenu.module.css'

/*
 * Scroll the list so card `index` is centred.
 *
 * offsetLeft is measured from the list (it is position: relative) and ignores
 * the scroll, so it's the card's fixed spot on the track.
 *
 * No `behavior` option: the CSS `scroll-behavior` decides, which is how
 * reduced motion gets an instant jump instead of a glide.
 */
function centreItem(list: HTMLUListElement, index: number) {
  const item = list.children[index] as HTMLElement | undefined
  if (!item) return
  list.scrollTo({ left: item.offsetLeft + item.offsetWidth / 2 - list.clientWidth / 2 })
}

type ScrollMenuProps = {
  /** Names the list for screen readers, and the buttons ("Scroll projects left"). */
  label: string
  /** One element per card. ScrollMenu wraps each in its own <li>. */
  children: ReactNode
}

/**
 * Horizontal card carousel shared by Projects, Experience and Media.
 *
 *   <ScrollMenu label="Projects">
 *     {projects.map((p) => <Card key={p.id} card={p} />)}
 *   </ScrollMenu>
 *
 * One card is "current": the one nearest the middle of the row. It sits
 * centred at full strength, its neighbours are dimmed on either side, and the
 * − / + buttons move one card at a time.
 *
 * Swiping and trackpad scrolling still work as normal; the current card is
 * worked out from the scroll position, so all of them stay in sync.
 */
export function ScrollMenu({ label, children }: ScrollMenuProps) {
  const listId = useId()
  const listRef = useRef<HTMLUListElement>(null)
  const [current, setCurrent] = useState(0)
  const count = Children.count(children)

  /*
   * The card a button click is still scrolling toward, if any.
   *
   * A smooth scroll takes a moment, and `current` only changes once the row
   * passes the halfway point. Without this, two quick clicks of + would both
   * start from the same card and only move one step. A ref rather than state
   * because nothing on screen depends on it.
   */
  const pendingRef = useRef<number | null>(null)

  /* Find the card whose centre is nearest the centre of the visible row. */
  const update = useCallback(() => {
    const list = listRef.current
    if (!list) return

    const middle = list.scrollLeft + list.clientWidth / 2
    let nearest = 0
    let nearestDistance = Infinity

    Array.from(list.children as HTMLCollectionOf<HTMLElement>).forEach((item, index) => {
      const distance = Math.abs(item.offsetLeft + item.offsetWidth / 2 - middle)
      if (distance < nearestDistance) {
        nearest = index
        nearestDistance = distance
      }
    })

    setCurrent(nearest)
    if (pendingRef.current === nearest) pendingRef.current = null
  }, [])

  // Re-check when the row resizes (window resize, fonts or images loading).
  useEffect(() => {
    const list = listRef.current
    if (!list) return
    update()
    const observer = new ResizeObserver(update)
    observer.observe(list)
    return () => observer.disconnect()
  }, [update])

  /*
   * Tabbing to a link in a dimmed card brings that card to the centre.
   *
   * One `focusin` listener on the list rather than an onFocus per <li>:
   * focusin bubbles up from whichever link got focus, and closest('li') finds
   * the card it's in. (The linter also rightly objects to focus handlers on a
   * non-interactive element like <li> in JSX.)
   */
  useEffect(() => {
    const list = listRef.current
    if (!list) return
    function onFocusIn(event: FocusEvent) {
      const item = (event.target as Element).closest('li')
      if (list && item?.parentElement === list) {
        centreItem(list, Array.prototype.indexOf.call(list.children, item))
      }
    }
    list.addEventListener('focusin', onFocusIn)
    return () => list.removeEventListener('focusin', onFocusIn)
  }, [])

  function step(direction: -1 | 1) {
    const list = listRef.current
    const target = (pendingRef.current ?? current) + direction
    // Past either end: the button is dimmed, and the click does nothing.
    if (!list || target < 0 || target >= count) return
    pendingRef.current = target
    centreItem(list, target)
    playSound('nextPrev')
  }

  const name = label.toLowerCase()

  return (
    <div className={styles.scrollMenu}>
      {/*
       * Buttons only when there's somewhere to go. With a single card both
       * would be permanently dimmed, which is just noise.
       *
       * aria-disabled rather than disabled at the ends: a real `disabled`
       * button can't hold focus, so a keyboard user pressing + up to the last
       * card would have focus yanked out from under them.
       */}
      {count > 1 ? (
        <button
          type="button"
          className={`${styles.button} ${styles.previous}`}
          aria-label={`Scroll ${name} left`}
          aria-controls={listId}
          aria-disabled={current === 0}
          onClick={() => step(-1)}
        >
          <span className={`${roundButton.roundButton} ${styles.disc}`}>
            <Minus className={styles.icon} strokeWidth={3} aria-hidden="true" />
          </span>
          <Arrow />
        </button>
      ) : null}

      <ul
        id={listId}
        ref={listRef}
        className={styles.list}
        aria-label={label}
        onScroll={update}
        // A scroll the visitor interrupted never reaches its target card, so
        // forget it once the row comes to rest.
        onScrollEnd={() => {
          pendingRef.current = null
          update()
        }}
      >
        {Children.map(children, (child, index) => (
          <li className={styles.item} data-current={index === current}>
            {child}
          </li>
        ))}
      </ul>

      {count > 1 ? (
        <button
          type="button"
          className={`${styles.button} ${styles.next}`}
          aria-label={`Scroll ${name} right`}
          aria-controls={listId}
          aria-disabled={current === count - 1}
          onClick={() => step(1)}
        >
          <span className={`${roundButton.roundButton} ${styles.disc}`}>
            <Plus className={styles.icon} strokeWidth={3} aria-hidden="true" />
          </span>
          <Arrow />
        </button>
      ) : null}
    </div>
  )
}

/*
 * The small cyan arrow each button shows at rest: a rounded triangle pointing
 * right, light through the middle and outlined in dark blue. The − side
 * mirrors it in CSS rather than drawing a second one.
 *
 * Its own component so each copy gets its own gradient id from useId: SVG ids
 * are global to the page, so two arrows sharing one id would clash.
 */
function Arrow() {
  const gradientId = useId()
  return (
    <svg className={styles.arrow} viewBox="0 0 25 44" aria-hidden="true">
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" className={styles.arrowTop} />
          <stop offset="0.5" className={styles.arrowMid} />
          <stop offset="1" className={styles.arrowBottom} />
        </linearGradient>
      </defs>
      {/*
       * Two straight sides meeting at the tip, then an arc back along the
       * base. The base curves in toward the tip so the round button cups
       * snugly against it.
       *
       * The arc's radius, 36, matches the button: the disc is 4.5rem across
       * and the arrow 2.75rem tall, so the disc's radius (2.25rem) is
       * 2.25 / 2.75 × 44 = 36 in this 44-tall viewBox. The base dips about
       * 5.4 units at its middle, which is what --disc-overlap in the CSS
       * uses to line the two up. If you resize either, update both.
       *
       * No CSS `fill` on .arrowEdge, or it would beat this gradient.
       */}
      <path
        className={styles.arrowEdge}
        d="M3 3L22 22L3 41A36 36 0 0 0 3 3Z"
        fill={`url(#${gradientId})`}
      />
    </svg>
  )
}
