import { useNotification } from '../../hooks/useNotification'

export function NotificationCenter() {
  const { notifications, removeNotification } = useNotification()

  return (
    <div style={{
      position: 'fixed',
      top: '20px',
      right: '20px',
      zIndex: 1000,
      display: 'flex',
      flexDirection: 'column',
      gap: '10px',
      maxWidth: '400px'
    }}>
      {notifications.map((notif) => (
        <div
          key={notif.id}
          style={{
            padding: '1rem',
            borderRadius: '4px',
            boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            animation: 'slideIn 0.3s ease-in',
            backgroundColor: getBackgroundColor(notif.type),
            color: 'white'
          }}
        >
          <span>{notif.message}</span>
          <button
            onClick={() => removeNotification(notif.id)}
            style={{
              background: 'none',
              border: 'none',
              color: 'white',
              cursor: 'pointer',
              fontSize: '1.2rem'
            }}
          >
            ×
          </button>
        </div>
      ))}
    </div>
  )
}

function getBackgroundColor(type) {
  switch (type) {
    case 'success': return '#4caf50'
    case 'error': return '#f44336'
    case 'warning': return '#ff9800'
    case 'info':
    default: return '#1976d2'
  }
}

export default NotificationCenter
