import { profile } from '../data/profile'
import { useReveal } from '../hooks/useReveal'
import styles from './Work.module.css'

/**
 * Selected research / project work in an editorial list layout.
 */
export function Work() {
  const [ref, visible] = useReveal<HTMLElement>()

  return (
    <section
      id="work"
      ref={ref}
      className={`section reveal ${visible ? 'is-visible' : ''} ${styles.work}`}
    >
      <p className="section__label">Selected work</p>
      <h2 className="section__title">Research that listens first.</h2>

      <ul className={styles.list}>
        {profile.work.map((item) => (
          <li key={item.title} className={styles.item}>
            <div className={styles.aside}>
              <p className={styles.period}>{item.period}</p>
              <p className={styles.codename}>{item.codename}</p>
              <ul className={styles.tags}>
                {item.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
            </div>
            <div className={styles.main}>
              <h3 className={styles.title}>{item.title}</h3>
              <p className={styles.role}>
                {item.role}
                <span aria-hidden="true"> · </span>
                {item.org}
              </p>
              <ul className={styles.bullets}>
                {item.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
