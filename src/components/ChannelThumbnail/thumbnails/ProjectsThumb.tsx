import styles from './ProjectsThumb.module.css'

/**
 * Projects channel thumbnail, built in three layers like a Wii channel banner:
 *
 *   1. .code   rows of illegible "code" (coloured bars), tilted in perspective
 *              and scrolling upward forever
 *   2. .wash   a white diagonal gradient that fades the code into the tile,
 *              so it reads as background and the title stays legible
 *   3. .mark   a </> glyph whose brackets slide apart to reveal a blinking
 *              cursor, then close again
 */

type Token = { width: number; tone: number }
type Line = { indent: number; tokens: Token[] }

const TONES = [styles.blue, styles.green, styles.purple, styles.orange]

/**
 * Generates fake source code: lines of bars with drifting indentation.
 *
 * Seeded rather than Math.random(), so the "code" is identical on every load
 * and every render — React re-rendering must never reshuffle it.
 */
function generateLines(count: number, seed: number): Line[] {
  // Park–Miller: a tiny deterministic random-number generator.
  let state = seed
  const random = () => {
    state = (state * 16807) % 2147483647
    return state / 2147483647
  }

  let indent = 0
  return Array.from({ length: count }, () => {
    // Drift like real code: step in a level, step back out, never below 0.
    const step = random()
    if (step < 0.3 && indent < 3) indent += 1
    else if (step < 0.55 && indent > 0) indent -= 1

    // About one line in ten is blank, as in real code.
    if (random() < 0.1) return { indent, tokens: [] }

    const tokenCount = 1 + Math.floor(random() * 4)
    const tokens = Array.from({ length: tokenCount }, () => ({
      width: 3 + Math.floor(random() * 10),
      tone: Math.floor(random() * TONES.length),
    }))
    return { indent, tokens }
  })
}

/*
 * Two side-by-side "editor panes" with different seeds, so they don't mirror
 * each other. Generated once, at module load.
 *
 * 30 lines × 7cqh = 210cqh per copy, a little taller than the 200cqh .code
 * window. One copy must cover the whole window, or a strip of empty space
 * shows at the bottom just before the loop restarts.
 */
const COLUMNS = [generateLines(30, 7), generateLines(30, 1234)]

function CodeLines({ lines }: { lines: Line[] }) {
  return lines.map((line, row) => (
    // Index keys are fine here: the list is fixed and never reorders.
    <span key={row} className={styles.line} style={{ paddingLeft: `${line.indent * 6}cqh` }}>
      {line.tokens.map((token, col) => (
        <span
          key={col}
          className={`${styles.token} ${TONES[token.tone]}`}
          style={{ width: `${token.width * 3}cqh` }}
        />
      ))}
    </span>
  ))
}

export function ProjectsThumb() {
  return (
    <span className={styles.thumb}>
      <span className={styles.code}>
        {COLUMNS.map((lines, i) => (
          /*
           * The lines are rendered TWICE, stacked. The column scrolls up by
           * exactly one copy's height (-50%), at which point the second copy
           * sits where the first started — so the loop's end and start are
           * pixel-identical and the restart is invisible.
           */
          <span key={i} className={styles.column}>
            <CodeLines lines={lines} />
            <CodeLines lines={lines} />
          </span>
        ))}
      </span>

      <span className={styles.wash} />

      <span className={styles.mark}>
        <span className={`${styles.angle} ${styles.left}`}>{'<'}</span>
        <span className={styles.middle}>
          <span className={styles.slash}>/</span>
          <span className={styles.cursorReveal}>
            <span className={styles.cursor} />
          </span>
        </span>
        <span className={`${styles.angle} ${styles.right}`}>{'>'}</span>
      </span>
    </span>
  )
}
