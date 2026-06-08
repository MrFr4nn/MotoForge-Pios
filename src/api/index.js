import api from './axiosInstance';

// ─── VEHICLES ────────────────────────────────────────────────────────────────
export const vehiclesApi = {
  /** GET /api/vehicles/my */
  getMy: () => api.get('/api/vehicles/my'),

  /** POST /api/vehicles */
  create: (data) => api.post('/api/vehicles', data),

  /** DELETE /api/vehicles/:id */
  delete: (id) => api.delete(`/api/vehicles/${id}`),
};

// ─── REGISTRATIONS ───────────────────────────────────────────────────────────
export const registrationsApi = {
  /** POST /api/registrations */
  create: (data) => api.post('/api/registrations', data),

  /** GET /api/registrations/my */
  getMy: () => api.get('/api/registrations/my'),

  /** PATCH /api/registrations/:id/withdraw */
  withdraw: (id) => api.patch(`/api/registrations/${id}/withdraw`),

  /** PATCH /api/registrations/:id/status — Organizer/Admin */
  updateStatus: (id, status) => api.patch(`/api/registrations/${id}/status`, { status }),

  /** GET /api/registrations/event/:eventId — Organizer/Admin */
  getByEvent: (eventId) => api.get(`/api/registrations/event/${eventId}`),
};

// ─── COMPETITIONS ─────────────────────────────────────────────────────────────
export const competitionsApi = {
  /** GET /api/events/:eventId/competitions */
  getByEvent: (eventId) => api.get(`/api/events/${eventId}/competitions`),

  /** POST /api/events/:eventId/competitions — Organizer/Admin */
  create: (eventId, data) => api.post(`/api/events/${eventId}/competitions`, data),

  /** DELETE /api/events/:eventId/competitions/:id — Organizer/Admin */
  delete: (eventId, id) => api.delete(`/api/events/${eventId}/competitions/${id}`),
};

// ─── ADMIN ────────────────────────────────────────────────────────────────────
export const adminApi = {
  /** GET /api/admin/users */
  getUsers: () => api.get('/api/admin/users'),

  /** PUT /api/admin/users/role */
  changeRole: (data) => api.put('/api/admin/users/role', data),

  /** DELETE /api/admin/users/:id */
  deleteUser: (id) => api.delete(`/api/admin/users/${id}`),
};
