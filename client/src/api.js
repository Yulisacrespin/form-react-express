import axios from 'axios';

const API_URL = 'http://localhost:3000/api';

export const getPersonas = () => axios.get(`${API_URL}/personas`);

export const getPersona = (id) => axios.get(`${API_URL}/personas/${id}`);

export const checkDNI = (dni) => axios.get(`${API_URL}/check-dni/${dni}`);

export const createPersona = (persona) => axios.post(`${API_URL}/personas`, persona);

export const updatePersona = (id, persona) => axios.put(`${API_URL}/personas/${id}`, persona);

export const deletePersona = (id) => axios.delete(`${API_URL}/personas/${id}`);
