import { profile } from '../data/profile'
import { useReveal } from '../hooks/useReveal'
import styles from './About.module.css'

/**
 * About section with bio, skills, and languages.
 */
export function About() {
  const [ref, visible] = useReveal<HTMLElement>()

  return (
    <section
      id="about"
      ref={ref}
      className={`section reveal ${visible ? 'is-visible' : ''} ${styles.about}`}
    >
      <p className="section__label">About</p>
      <h2 className="section__title">Curious about how people meet machines.</h2>
      <p className={styles.body}>{profile.about.body}</p>

      <div className={styles.meta}>
        <div>
          <h3 className={styles.metaTitle}>Tools</h3>
          <ul className={styles.tags}>
            {profile.about.skills.map((skill) => (
              <li key={skill}>{skill}</li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className={styles.metaTitle}>Languages</h3>
          <ul className={styles.tags}>
            {profile.about.languages.map((lang) => (
              <li key={lang}>{lang}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
