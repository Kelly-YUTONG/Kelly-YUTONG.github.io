import { profile } from '../data/profile'
import { useReveal } from '../hooks/useReveal'
import styles from './Education.module.css'

/**
 * Education and awards section.
 */
export function Education() {
  const [ref, visible] = useReveal<HTMLElement>()

  return (
    <section
      id="education"
      ref={ref}
      className={`section reveal ${visible ? 'is-visible' : ''} ${styles.education}`}
    >
      <p className="section__label">Education</p>
      <h2 className="section__title">Training the lens.</h2>

      <ul className={styles.schools}>
        {profile.education.map((edu) => (
          <li key={edu.school} className={styles.school}>
            <div className={styles.head}>
              <h3 className={styles.name}>{edu.school}</h3>
              <p className={styles.period}>{edu.period}</p>
            </div>
            <p className={styles.degree}>{edu.degree}</p>
            <p className={styles.detail}>{edu.detail}</p>
            <p className={styles.note}>{edu.note}</p>
            {'courses' in edu && edu.courses ? (
              <p className={styles.courses}>{edu.courses}</p>
            ) : null}
          </li>
        ))}
      </ul>

      <div className={styles.awards}>
        <h3 className={styles.awardsTitle}>Awards & honors</h3>
        <ul className={styles.awardList}>
          {profile.awards.map((award) => (
            <li key={award.title}>
              <span className={styles.awardYear}>{award.year}</span>
              <span className={styles.awardTitle}>{award.title}</span>
              <span className={styles.awardEvent}>{award.event}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
