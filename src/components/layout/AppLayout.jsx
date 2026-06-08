import { useState } from 'react';
import { Outlet, NavLink, useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import styles from './AppLayout.module.css';

const NAV_ITEMS = [
  { label: 'Naslovnica',    path: '/',                 roles: null },
  { label: 'Dogadjaji',     path: '/events',           roles: null },
  { label: 'Moje prijave',  path: '/my-registrations', roles: ['Participant','Organizer','Admin'] },
  { label: 'Moja vozila',   path: '/vehicles',          roles: ['Participant','Organizer','Admin'] },
  { label: 'Moji dogadjaji',path: '/my-events',         roles: ['Organizer','Admin'] },
  { label: 'Korisnici',     path: '/admin/users',       roles: ['Admin'] },
];

const ROLE_BADGE = {
  Admin:       { label: 'Admin', cls: 'roleAdmin' },
  Organizer:   { label: 'Org',   cls: 'roleOrganizer' },
  Participant: { label: 'Vozac', cls: 'roleParticipant' },
};

export default function AppLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = () => { logout(); navigate('/login'); };

  const visibleNav = NAV_ITEMS.filter(item =>
    !item.roles || (user && item.roles.includes(user.role))
  );

  const badge = user ? ROLE_BADGE[user.role] : null;

  return (
    <div className={styles.root}>
      {sidebarOpen && (
        <div className={styles.overlay} onClick={() => setSidebarOpen(false)} />
      )}

      <aside className={styles.sidebar + (sidebarOpen ? ' ' + styles.sidebarOpen : '')}>
        <Link to="/" className={styles.sidebarLogo} onClick={() => setSidebarOpen(false)}>
          <div className={styles.logoMark} />
          <span className={styles.logoText}>MotoForge</span>
        </Link>

        <nav className={styles.nav}>
          <ul className={styles.navList}>
            {visibleNav.map(item => (
              <li key={item.path}>
                <NavLink
                  to={item.path}
                  end={item.path === '/'}
                  className={({ isActive }) =>
                    styles.navItem + (isActive ? ' ' + styles.navItemActive : '')
                  }
                  onClick={() => setSidebarOpen(false)}
                >
                  <span className={styles.navLabel}>{item.label}</span>
                  <span className={styles.navIndicator} />
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className={styles.sidebarUser}>
          {user ? (
            <>
              <Link to="/profile" className={styles.userInfo} onClick={() => setSidebarOpen(false)}>
                <div className={styles.userAvatar}>
                  {user.firstName?.[0]}{user.lastName?.[0]}
                </div>
                <div className={styles.userDetails}>
                  <span className={styles.userName}>{user.firstName} {user.lastName}</span>
                  {badge && (
                    <span className={styles.roleBadge + ' ' + styles[badge.cls]}>
                      {badge.label}
                    </span>
                  )}
                </div>
              </Link>
              <button className={styles.logoutBtn} onClick={handleLogout}>Odjava</button>
            </>
          ) : (
            <div className={styles.guestActions}>
              <NavLink to="/login" className={styles.loginBtn}>Prijava</NavLink>
              <NavLink to="/register" className={styles.registerBtn}>Registracija</NavLink>
            </div>
          )}
        </div>
      </aside>

      <div className={styles.main}>
        <header className={styles.topbar}>
          <button
            className={styles.menuBtn}
            onClick={() => setSidebarOpen(!sidebarOpen)}
            aria-label="Izbornik"
          >
            <span /><span /><span />
          </button>

          <div className={styles.topbarRight}>
            {user ? (
              <Link to="/profile" className={styles.topbarUser}>
                <div className={styles.topbarAvatar}>
                  {user.firstName?.[0]}{user.lastName?.[0]}
                </div>
                {badge && (
                  <span className={styles.roleBadge + ' ' + styles[badge.cls]}>
                    {badge.label}
                  </span>
                )}
              </Link>
            ) : (
              /* Gost - topbar je prazan, prijava/registracija je u sidebaru i na Home stranici */
              <span className={styles.topbarBrand}>MotoForge</span>
            )}
          </div>
        </header>

        <main className={styles.content}>
          <Outlet />
        </main>
      </div>
    </div>
  );
}
