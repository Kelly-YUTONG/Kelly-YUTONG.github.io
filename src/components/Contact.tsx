import { profile } from '../data/profile'
import { useReveal } from '../hooks/useReveal'
import styles from './Contact.module.css'

/**
 * Contact CTA and site footer.
 */
export function Contact() {
  const [ref, visible] = useReveal<HTMLElement>()

  return (
    <section
      id="contact"
      ref={ref}
      className={`section reveal ${visible ? 'is-visible' : ''} ${styles.contact}`}
    >
      <p className="section__label">Contact</p>
      <h2 className="section__title">Let&apos;s build something thoughtful.</h2>
      <p className={styles.availability}>{profile.availability}</p>
      <a className={styles.email} href={`mailto:${profile.email}`}>
        {profile.email}
      </a>
      <footer className={styles.footer}>
        <p>© {new Date().getFullYear()} {profile.name}</p>
      </footer>
    </section>
  )
}
