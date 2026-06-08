import { Link } from 'react-router-dom'

export function Unauthorized() {
  return (
    <div style={{
      textAlign: 'center',
      padding: '4rem 2rem'
    }}>
      <h1 style={{ fontSize: '4rem', color: '#dc004e', marginBottom: '1rem' }}>403</h1>
      <h2 style={{ marginBottom: '1rem' }}>Nemate dozvolu</h2>
      <p style={{ marginBottom: '2rem', color: '#666' }}>
        Žao nam je, ali nemate dozvolu za pristup ovoj stranici.
      </p>
      <Link to="/" style={{
        display: 'inline-block',
        padding: '0.75rem 1.5rem',
        backgroundColor: '#1976d2',
        color: 'white',
        textDecoration: 'none',
        borderRadius: '4px',
        marginRight: '1rem'
      }}>
        Nazad na početnu
      </Link>
      <Link to="/events" style={{
        display: 'inline-block',
        padding: '0.75rem 1.5rem',
        backgroundColor: '#666',
        color: 'white',
        textDecoration: 'none',
        borderRadius: '4px'
      }}>
        Pregled događaja
      </Link>
    </div>
  )
}

export default Unauthorized
