import { profile } from '../data/profile'
import { useReveal } from '../hooks/useReveal'
import styles from './Experience.module.css'

/**
 * Professional experience list.
 */
export function Experience() {
  const [ref, visible] = useReveal<HTMLElement>()

  return (
    <section
      id="experience"
      ref={ref}
      className={`section reveal ${visible ? 'is-visible' : ''} ${styles.experience}`}
    >
      <p className="section__label">Experience</p>
      <h2 className="section__title">Where the work got real.</h2>

      <ul className={styles.list}>
        {profile.experience.map((job) => (
          <li key={`${job.company}-${job.role}`} className={styles.item}>
            <div className={styles.head}>
              <h3 className={styles.company}>{job.company}</h3>
              <p className={styles.period}>{job.period}</p>
            </div>
            <p className={styles.role}>{job.role}</p>
            <ul className={styles.bullets}>
              {job.bullets.map((bullet) => (
                <li key={bullet}>{bullet}</li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </section>
  )
}
