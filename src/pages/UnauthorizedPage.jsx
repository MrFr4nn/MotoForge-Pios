import { Link } from 'react-router-dom';
import styles from './ErrorPage.module.css';

export default function UnauthorizedPage() {
  return (
    <div className={styles.root}>
      <div className={styles.code}>403</div>
      <h1 className={styles.title}>Nemate pristup</h1>
      <p className={styles.message}>Nemate ovlasti za pristup ovoj stranici.</p>
      <Link to="/events" className={styles.btn}>Natrag na događaje</Link>
    </div>
  );
}
