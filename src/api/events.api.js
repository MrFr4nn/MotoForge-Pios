import api from './axiosInstance';

export const eventsApi = {
  /** GET /api/events?competitionType=&location= */
  getAll: (params) => api.get('/api/events', { params }),

  /** GET /api/events/:id */
  getById: (id) => api.get(`/api/events/${id}`),

  /** GET /api/events/my — Organizer/Admin */
  getMyEvents: () => api.get('/api/events/my'),

  /** POST /api/events — Organizer/Admin */
  create: (data) => api.post('/api/events', data),

  /** PUT /api/events/:id — Organizer/Admin */
  update: (id, data) => api.put(`/api/events/${id}`, data),

  /** DELETE /api/events/:id — Organizer/Admin */
  delete: (id) => api.delete(`/api/events/${id}`),

  /** PATCH /api/events/:id/status — Organizer/Admin */
  changeStatus: (id, status) => api.patch(`/api/events/${id}/status`, JSON.stringify(status), {
    headers: { 'Content-Type': 'application/json' },
  }),
};
