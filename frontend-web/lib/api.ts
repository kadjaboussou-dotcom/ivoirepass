const API_URL = 'http://localhost:5000/api';

export const api = {
  // Auth
  register: async (data: { fullName: string; phone: string; password: string }) => {
    const res = await fetch(`${API_URL}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return res.json();
  },

  login: async (data: { phone: string; password: string }) => {
    const res = await fetch(`${API_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return res.json();
  },

  // Companies
  getCompanies: async () => {
    const res = await fetch(`${API_URL}/companies`);
    return res.json();
  },

  // Trips
  searchTrips: async (params: { departure: string; arrival: string; date: string }) => {
    const query = new URLSearchParams(params).toString();
    const res = await fetch(`${API_URL}/trips/search?${query}`);
    return res.json();
  },

  // Bookings
  createBooking: async (data: any, token: string) => {
    const res = await fetch(`${API_URL}/bookings`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify(data)
    });
    return res.json();
  },

  getUserBookings: async (token: string) => {
    const res = await fetch(`${API_URL}/bookings`, {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    return res.json();
  }
};