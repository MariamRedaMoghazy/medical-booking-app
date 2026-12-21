import axios from 'axios';

// Creating an instance for shared config
export const instance = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:3001',
});

// Doctors API
export const getDoctors = () => instance.get('/doctors');

export const getDoctorById = (id) => instance.get(`/doctors/${id}`);

// Appointments API (CRUD)
export const getAppointments = () => instance.get('/appointments');

export const getAppointmentById = (id) => instance.get(`/appointments/${id}`);

export const createAppointment = (data) => instance.post('/appointments', data);

export const updateAppointment = (id, data) => instance.put(`/appointments/${id}`, data);

export const deleteAppointment = (id) => instance.delete(`/appointments/${id}`);
