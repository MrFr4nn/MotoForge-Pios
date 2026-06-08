import api from './axiosInstance';

export const resultsApi = {
  /** GET /api/events/:eventId/results — javno */
  getByEvent: (eventId) => api.get(`/api/events/${eventId}/results`),

  /** POST /api/results — Organizer/Admin */
  create: (data) => api.post('/api/results', data),

  /** PUT /api/results/:id — Organizer/Admin */
  update: (id, data) => api.put(`/api/results/${id}`, data),

  /** PATCH /api/results/:id/publish — Organizer/Admin */
  publish: (id) => api.patch(`/api/results/${id}/publish`),
};
