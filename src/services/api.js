const API_URL = (process.env.REACT_APP_API_URL || "https://webapp-123.azurewebsites.net").replace(/\/$/, "");

async function request(path, options = {}) {
  const token = localStorage.getItem("seaTravelToken");
  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(options.headers || {})
    }
  });

  const body = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(body.error || `Request failed (${response.status})`);
  }
  return body;
}

export const api = {
  seedVoyages: () => request("/api/voyages/seed/import", { method: "POST", body: "{}" }),
  getVoyages: () => request("/api/voyages"),
  getVoyage: (id) => request(`/api/voyages/${id}`),
  createVoyage: (voyage) => request("/api/voyages", { method: "POST", body: JSON.stringify(voyage) }),
  register: (data) => request("/api/users/register", { method: "POST", body: JSON.stringify(data) }),
  login: (data) => request("/api/users/login", { method: "POST", body: JSON.stringify(data) }),
  getUsers: () => request("/api/users"),
  getBookings: () => request("/api/bookings"),
  createBooking: (data) => request("/api/bookings", { method: "POST", body: JSON.stringify(data) }),
  updateBooking: (id, status) => request(`/api/bookings/${id}`, { method: "PUT", body: JSON.stringify({ status }) }),
  cancelBooking: (id) => request(`/api/bookings/${id}`, { method: "DELETE" }),
  getStatistics: () => request("/api/admin/statistics")
};
