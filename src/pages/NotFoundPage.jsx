import { Link } from 'react-router-dom';
import styles from './ErrorPage.module.css';

export default function NotFoundPage() {
  return (
    <div className={styles.root}>
      <div className={styles.code}>404</div>
      <h1 className={styles.title}>Stranica nije pronađena</h1>
      <p className={styles.message}>Ruta na kojoj se nalaziš ne postoji.</p>
      <Link to="/events" className={styles.btn}>Natrag na događaje</Link>
    </div>
  );
}
