import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ToastProvider } from './components/ui/Toast';
import { GuestRoute, ProtectedRoute, RoleRoute } from './components/shared/RouteGuards';
import './styles/global.css';

import LoginPage from './pages/auth/LoginPage';
import RegisterPage from './pages/auth/RegisterPage';

import { lazy, Suspense } from 'react';
import { Spinner } from './components/ui';

const AppLayout              = lazy(() => import('./components/layout/AppLayout'));
const HomePage               = lazy(() => import('./pages/HomePage'));
const EventsListPage         = lazy(() => import('./pages/events/EventsListPage'));
const EventDetailPage        = lazy(() => import('./pages/events/EventDetailPage'));
const CreateEventPage        = lazy(() => import('./pages/events/CreateEventPage'));
const EditEventPage          = lazy(() => import('./pages/events/EditEventPage'));
const MyEventsPage           = lazy(() => import('./pages/events/MyEventsPage'));
const VehiclesPage           = lazy(() => import('./pages/vehicles/VehiclesPage'));
const MyRegistrationsPage    = lazy(() => import('./pages/registrations/MyRegistrationsPage'));
const EventRegistrationsPage = lazy(() => import('./pages/registrations/EventRegistrationsPage'));
const EventResultsPage       = lazy(() => import('./pages/results/EventResultsPage'));
const PublicResultsPage      = lazy(() => import('./pages/results/PublicResultsPage'));
const RaceTimerPage          = lazy(() => import('./pages/race/RaceTimerPage'));
const AdminUsersPage         = lazy(() => import('./pages/admin/AdminUsersPage'));
const ProfilePage            = lazy(() => import('./pages/profile/ProfilePage'));
const UnauthorizedPage       = lazy(() => import('./pages/UnauthorizedPage'));
const NotFoundPage           = lazy(() => import('./pages/NotFoundPage'));

function Loading() {
  return (
    <div style={{ display:'flex', justifyContent:'center', alignItems:'center', height:'100vh' }}>
      <Spinner size="lg" />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <ToastProvider>
          <Suspense fallback={<Loading />}>
            <Routes>
              <Route path="/login" element={<GuestRoute><LoginPage /></GuestRoute>} />
              <Route path="/register" element={<GuestRoute><RegisterPage /></GuestRoute>} />

              <Route path="/" element={<AppLayout />}>
                <Route index element={<HomePage />} />
                <Route path="events" element={<EventsListPage />} />
                <Route path="events/create" element={<RoleRoute roles={['Organizer','Admin']}><CreateEventPage /></RoleRoute>} />
                <Route path="events/:id" element={<EventDetailPage />} />
                <Route path="events/:id/edit" element={<RoleRoute roles={['Organizer','Admin']}><EditEventPage /></RoleRoute>} />
                <Route path="events/:id/registrations" element={<RoleRoute roles={['Organizer','Admin']}><EventRegistrationsPage /></RoleRoute>} />
                <Route path="events/:id/results" element={<PublicResultsPage />} />
                <Route path="events/:id/results/manage" element={<RoleRoute roles={['Organizer','Admin']}><EventResultsPage /></RoleRoute>} />
                <Route path="events/:id/timer" element={<RaceTimerPage />} />
                <Route path="my-events" element={<RoleRoute roles={['Organizer','Admin']}><MyEventsPage /></RoleRoute>} />
                <Route path="vehicles" element={<ProtectedRoute><VehiclesPage /></ProtectedRoute>} />
                <Route path="my-registrations" element={<ProtectedRoute><MyRegistrationsPage /></ProtectedRoute>} />
                <Route path="profile" element={<ProtectedRoute><ProfilePage /></ProtectedRoute>} />
                <Route path="admin/users" element={<RoleRoute roles={['Admin']}><AdminUsersPage /></RoleRoute>} />
                <Route path="unauthorized" element={<UnauthorizedPage />} />
                <Route path="*" element={<NotFoundPage />} />
              </Route>
            </Routes>
          </Suspense>
        </ToastProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}
