import { profile } from '../data/profile'
import styles from './Hero.module.css'

/**
 * Full-bleed hero: brand-level name with compact portrait to its right.
 */
export function Hero() {
  return (
    <section id="top" className={styles.hero} aria-label="Introduction">
      <div className={styles.atmosphere} aria-hidden="true" />
      <div className={styles.inner}>
        <p className={`${styles.kicker} hero__enter`}>{profile.tagline}</p>

        <div className={`${styles.nameRow} hero__enter hero__enter--delay-1`}>
          <h1 className={styles.name}>{profile.name}</h1>
          <div className={styles.portraitWrap}>
            <img
              src={profile.portrait}
              alt={`${profile.name} portrait`}
              width={186}
              height={195}
              className={styles.portrait}
            />
          </div>
        </div>

        <p className={`${styles.lead} hero__enter hero__enter--delay-2`}>
          {profile.summary}
        </p>
        <div className={`${styles.ctas} hero__enter hero__enter--delay-3`}>
          <a className={styles.primary} href="#work">
            View work
          </a>
          <a className={styles.secondary} href={`mailto:${profile.email}`}>
            Email me
          </a>
        </div>
      </div>
    </section>
  )
}
