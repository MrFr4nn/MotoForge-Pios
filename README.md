# MotoForge Frontend

Elite-level production-ready frontend application for MotoForge motorsport event management system.

## 🎯 Project Overview

**MotoForge** je web aplikacija za upravljanje amaterskim motorsport natjecanjima. Sustav omogućava registraciju korisnika, prijavu na događaje, upravljanje vozilima, i kompletan management motorsport kompeticija.

## 🛠️ Tech Stack

- **Framework**: React 18
- **Bundler**: Vite 5
- **Routing**: React Router v6
- **HTTP Client**: Axios
- **State Management**: Context API + useReducer
- **UI Framework**: Material-UI (MUI)
- **Styling**: CSS Modules + Custom CSS

## 📁 Project Structure

```
motoforge-frontend/
├── public/                 # Statički assets
├── src/
│   ├── api/               # API client i endpoint definicije
│   ├── components/        # Reusable UI komponente
│   ├── config/            # Globalne konfiguracije
│   ├── context/           # Context API provideri
│   ├── guards/            # Route guards (PrivateRoute, RoleRoute)
│   ├── hooks/             # Custom React hooks
│   ├── pages/             # Page komponente
│   ├── router/            # Routing setup
│   ├── services/          # Business logic servisi
│   ├── styles/            # Globalni stilovi
│   ├── utils/             # Helper funkcije
│   ├── App.jsx            # Root komponenta
│   ├── main.jsx           # Entry point
│   └── index.css          # Globalni stilovi
├── .env                   # Environment varijable
├── .env.example           # Primjer .env datoteke
├── vite.config.js         # Vite konfiguracija
├── package.json           # Dependencije i skripte
└── README.md              # Dokumentacija
```

## 🚀 Instalacija i Pokretanje

### Preduvjeti

- Node.js 16+ 
- npm ili yarn

### Instalacija dependencija

```bash
npm install
```

### Pokretanje dev servera

```bash
npm run dev
```

Aplikacija će biti dostupna na `http://localhost:5173`

### Production build

```bash
npm run build
```

Build artefakti će biti u `dist/` direktoriju.

### Preview build-a

```bash
npm run preview
```

## 🔑 Environment Varijable

Kreirajte `.env` datoteku na osnovu `.env.example`:

```env
VITE_API_BASE_URL=http://localhost:5000
VITE_API_TIMEOUT=10000
VITE_JWT_STORAGE_KEY=motoforge_token
VITE_USER_STORAGE_KEY=motoforge_user
```

## 🔐 Autentifikacija i Autorizacija

### JWT Token

- Token se pohranjuje u `localStorage`
- Automatski se šalje u svakom zahtjevu kao `Authorization: Bearer <token>`
- Pri isteku tokena, korisnik se redirektira na login

### Role-Based Access Control (RBAC)

Sustav ima 4 role:

1. **GUEST** - Javni korisnik (prije registracije)
   - Pregled događaja
   - Pregled rezultata

2. **PARTICIPANT** - Sudionik
   - Sve od GUEST
   - Upravljanje vozilima
   - Prijava na događaje

3. **ORGANIZER** - Organizator
   - Sve od PARTICIPANT
   - Kreiranje događaja
   - Upravljanje prijavama
   - Unos rezultata

4. **ADMIN** - Administrator
   - Sve dozvole

## 📚 API Integracija

Frontend je integriran sa Swagger API endpointima:

### Autentifikacija
- `POST /api/auth/register` - Registracija
- `POST /api/auth/login` - Prijava
- `DELETE /api/auth/account` - Brisanje računa

### Događaji
- `GET /api/events` - Lista svih događaja
- `GET /api/events/:id` - Detalji događaja
- `GET /api/events/my` - Moji događaji (samo organizatori)
- `POST /api/events` - Kreiranje događaja
- `PUT /api/events/:id` - Uređivanje događaja
- `DELETE /api/events/:id` - Brisanje događaja
- `PATCH /api/events/:id/status` - Promjena statusa

### Registracije
- `POST /api/registrations` - Prijava na događaj
- `GET /api/registrations/my` - Moje prijave
- `PATCH /api/registrations/:id/withdraw` - Povlačenje prijave
- `GET /api/registrations/event/:eventId` - Prijave na događaj

### Vozila
- `GET /api/vehicles/my` - Moja vozila
- `POST /api/vehicles` - Kreiranje vozila
- `DELETE /api/vehicles/:id` - Brisanje vozila

### Admin
- `GET /api/admin/users` - Lista korisnika
- `PUT /api/admin/users/role` - Promjena role
- `DELETE /api/admin/users/:id` - Brisanje korisnika

## 🎨 Komponente

### Common Components
- `Header` - Zaglavlje aplikacije
- `Footer` - Podnožje
- `LoadingSpinner` - Loading indikator
- `NotificationCenter` - Toast notifikacije

### Form Components
- `LoginForm` - Forma za prijavu
- `RegisterForm` - Forma za registraciju
- `EventForm` - Forma za događaje
- `VehicleForm` - Forma za vozila

### Page Components
- `EventsList` - Lista svih događaja
- `EventDetail` - Detaljni pregled događaja

## 🪝 Custom Hooks

- `useAuth()` - Autentifikacija i autorizacija
- `useUser()` - Trenutni korisnik
- `useNotification()` - Notifikacije
- `useFetch()` - Data fetching
- `useAuthorization()` - Permission checks
- `useForm()` - Form state management

## 🛡️ Sigurnost

- JWT autentifikacija
- CORS proxy na dev serveru
- Automatski logout na 401
- Role-based access control
- Validacija input podataka

## 📝 Naming Konvencije

- **Komponente**: `PascalCase` → `LoginForm.jsx`
- **Moduli**: `camelCase` → `authService.js`
- **Konstante**: `UPPER_SNAKE_CASE` → `API_BASE_URL`
- **CSS Klase**: `BEM` → `.event-card__title--primary`

## 🔄 Rad sa Verzijama

```bash
# Checkout v1.0.0
git checkout v1.0.0

# Kreiraj novu granu
git checkout -b feature/nova-mogucnost

# Push na remote
git push -u origin feature/nova-mogucnost
```

## 🐛 Debugging

Uključi debug mode u dev alatima:

```javascript
// U bilo kojoj komponentи
import { useAuth } from './hooks/useAuth'

export function MyComponent() {
  const auth = useAuth()
  console.log('Auth state:', auth.state)
  // ...
}
```

## 📖 Dodatne Informacije

### Povezivanje sa Backendom

1. Uvjerite se da backend server radi na `http://localhost:5000`
2. Ažurirajte `VITE_API_BASE_URL` u `.env` ako je potrebno
3. Dev server će automatski proxy API zahtjeve

### Performance Optimizacija

- Code splitting sa React.lazy()
- Suspense za async komponente
- Memoization sa useMemo i useCallback
- Image optimization

### ESLint i Prettier

```bash
# Lint
npm run lint

# Format
npm run format
```

## 📞 Podrška

Za pitanja ili probleme, kontaktirajte development tim.

---

**Verzija**: 1.0.0  
**Datum**: Svibanj 2026  
**Status**: Production Ready
