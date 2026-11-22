import type { Card as CardData } from '../../data/types'
import { playHoverSound } from '../../audio/soundEffects'
import styles from './Card.module.css'

/**
 * Card — one project or one role. Same component for both.
 *
 * Reference: docs/card_mockup.png
 *
 *   ┌───────────────────────────────┐
 *   │  ┌─────────────────────────┐  │  media frame, ~1.7:1   ← STEP 1 (done)
 *   │  │        [ logo ]         │  │
 *   │  └─────────────────────────┘  │
 *   │                               │
 *   │  X Tuner │ ⌾ ⌾      08/2026   │  title │ links … date  ← STEP 2
 *   │  TypeScript, React, Python    │  subtitle, italic
 *   │  ───────────────────────────  │  rule
 *   │  Built a Chrome extension…    │  description
 *   └───────────────────────────────┘
 *
 * An experience card is the same minus the links and the divider bar.
 */

type CardProps = {
  card: CardData
  /**
   * Route for cards that link somewhere. ProjectsView passes
   * `/projects/${project.id}`; ExperienceView passes nothing.
   *
   * Not used yet — wired up in STEP 3 below.
   */
  to?: string
}

export function Card({ card }: CardProps) {
  return (
    <article className={styles.card} onPointerEnter={playHoverSound}>
      {/*
       * Render media frame
       *
       * The frame renders whether or not there is an image
       * Its height comes from `aspect-ratio` in the stylesheet rather than from the image
       *
       * The image loads eagerly (the default), not lazily: in a ScrollMenu the
       * cards to the side would otherwise wait until they scrolled close before
       * even starting to download, and pop in as you step through.
       */}
      <div className={styles.media}>
        {card.image ? (
          <img className={styles.image} src={card.image.src} alt={card.image.alt} />
        ) : null}
      </div>

      {/*
       * ======================================================================
       * STEP 2 — header row, subtitle, rule, description. YOUR TURN.
       * ======================================================================
       *
       * Title on the left, card.date right-aligned on the same line.
       * `justify-content: space-between` on a flex row is the straightforward
       * way.
       *
       *
       * card links rendered as <a> wrapping an icon; if a card has links then a divider bar
       * is also rendered b/w the title and links
       *
       * Icons are asset files imported from src/assets/icons — there is no
       * icon component. GitHub and LinkedIn are masked so they recolour per
       * context (see the LINK ICONS section in Card.module.css); Chrome is
       * multicolour, so it stays a plain <img>.
       *
       * Each link's accessible name comes from CardLink.label — required by
       * the type precisely so these never announce as just "link".
       *
       * External links need target="_blank" and rel="noreferrer", same as the
       * channel tiles.
       *
       * Then: card.subtitle (italic), a horizontal rule, and card.description.
       */}
      <div className={styles.head}>
        <div className={styles.headerRow}>
          {/** Cards are presented via horizontal scroll view which can be progressed using the arrow icons */}
          <h3 className={styles.title}>{card.title}</h3>

          {card.links?.length ? (
            <ul className={styles.links}>
              {card.links.map((link) => (
                <li key={link.href}>
                  <a
                    className={styles.link}
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={link.label}
                  >
                    <img className={styles.linkIcon} src={link.icon} alt="" />
                  </a>
                </li>
              ))}
            </ul>
          ) : null}

          <span className={styles.date}>{card.date}</span>
        </div>

        <p className={styles.subtitle}>{card.subtitle}</p>
      </div>

      <p className={styles.description}>{card.description}</p>
    </article>
  )
}
