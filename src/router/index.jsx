import { Routes, Route } from 'react-router-dom';
import Layout from '../pages/Layout';
import Home from '../pages/Home';
import EventsList from '../pages/guest/EventsList';
import EventDetail from '../pages/guest/EventDetail';
import Login from '../pages/auth/Login';
import Register from '../pages/auth/Register';
import NotFound from '../pages/shared/NotFound';
import RoleRoute from '../guards/RoleRoute';

// Participant pages
import ParticipantDashboard from '../pages/participant/Dashboard';
import MyRegistrations from '../pages/participant/MyRegistrations';
import VehiclesManagement from '../pages/participant/VehiclesManagement';
import Profile from '../pages/participant/Profile';

// Organizer pages
import OrganizerDashboard from '../pages/organizer/Dashboard';
import CreateEvent from '../pages/organizer/CreateEvent';
import EditEvent from '../pages/organizer/EditEvent';
import EventRegistrations from '../pages/organizer/EventRegistrations';
import ResultsEntry from '../pages/organizer/ResultsEntry';

// Admin pages
import AdminDashboard from '../pages/admin/Dashboard';
import UserManagement from '../pages/admin/UserManagement';
import AllEvents from '../pages/admin/AllEvents';
import AllRegistrations from '../pages/admin/AllRegistrations';

export default function Router() {
  return (
    <Routes>
      <Route element={<Layout />}>
        {/* Public routes */}
        <Route path="/" element={<Home />} />
        <Route path="/events" element={<EventsList />} />
        <Route path="/events/:eventId" element={<EventDetail />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        
        {/* Participant routes */}
        <Route
          path="/participant/dashboard"
          element={
            <RoleRoute allowedRoles={['PARTICIPANT', 'ORGANIZER', 'ADMIN']}>
              <ParticipantDashboard />
            </RoleRoute>
          }
        />
        <Route
          path="/participant/registrations"
          element={
            <RoleRoute allowedRoles={['PARTICIPANT', 'ORGANIZER', 'ADMIN']}>
              <MyRegistrations />
            </RoleRoute>
          }
        />
        <Route
          path="/participant/vehicles"
          element={
            <RoleRoute allowedRoles={['PARTICIPANT', 'ORGANIZER', 'ADMIN']}>
              <VehiclesManagement />
            </RoleRoute>
          }
        />
        <Route
          path="/participant/profile"
          element={
            <RoleRoute allowedRoles={['PARTICIPANT', 'ORGANIZER', 'ADMIN']}>
              <Profile />
            </RoleRoute>
          }
        />
        
        {/* Organizer routes */}
        <Route
          path="/organizer/dashboard"
          element={
            <RoleRoute allowedRoles={['ORGANIZER', 'ADMIN']}>
              <OrganizerDashboard />
            </RoleRoute>
          }
        />
        <Route
          path="/organizer/create-event"
          element={
            <RoleRoute allowedRoles={['ORGANIZER', 'ADMIN']}>
              <CreateEvent />
            </RoleRoute>
          }
        />
        <Route
          path="/organizer/edit-event/:eventId"
          element={
            <RoleRoute allowedRoles={['ORGANIZER', 'ADMIN']}>
              <EditEvent />
            </RoleRoute>
          }
        />
        <Route
          path="/organizer/registrations/:eventId"
          element={
            <RoleRoute allowedRoles={['ORGANIZER', 'ADMIN']}>
              <EventRegistrations />
            </RoleRoute>
          }
        />
        <Route
          path="/organizer/results/:eventId"
          element={
            <RoleRoute allowedRoles={['ORGANIZER', 'ADMIN']}>
              <ResultsEntry />
            </RoleRoute>
          }
        />
        
        {/* Admin routes */}
        <Route
          path="/admin/dashboard"
          element={
            <RoleRoute allowedRoles={['ADMIN']}>
              <AdminDashboard />
            </RoleRoute>
          }
        />
        <Route
          path="/admin/users"
          element={
            <RoleRoute allowedRoles={['ADMIN']}>
              <UserManagement />
            </RoleRoute>
          }
        />
        <Route
          path="/admin/events"
          element={
            <RoleRoute allowedRoles={['ADMIN']}>
              <AllEvents />
            </RoleRoute>
          }
        />
        <Route
          path="/admin/registrations"
          element={
            <RoleRoute allowedRoles={['ADMIN']}>
              <AllRegistrations />
            </RoleRoute>
          }
        />
        
        {/* Catch all */}
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}