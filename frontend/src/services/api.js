import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

// Posts
export const getPosts = () => axios.get(`${API_URL}/posts`).then(res => res.data);
export const createPost = (data) => axios.post(`${API_URL}/posts`, data).then(res => res.data);
export const likePost = (id, data) => axios.put(`${API_URL}/posts/${id}/like`, data).then(res => res.data);
export const addComment = (id, data) => axios.post(`${API_URL}/posts/${id}/comments`, data).then(res => res.data);
export const deletePost = (id) => axios.delete(`${API_URL}/posts/${id}`).then(res => res.data);

// Events
export const getEvents = () => axios.get(`${API_URL}/events`).then(res => res.data);
export const createEvent = (data) => axios.post(`${API_URL}/events`, data).then(res => res.data);
export const joinEvent = (id, data) => axios.put(`${API_URL}/events/${id}/join`, data).then(res => res.data);
export const deleteEvent = (id) => axios.delete(`${API_URL}/events/${id}`).then(res => res.data);

// Lost & Found
export const getLostFound = () => axios.get(`${API_URL}/lostfound`).then(res => res.data);
export const createLostFound = (data) => axios.post(`${API_URL}/lostfound`, data).then(res => res.data);
export const resolveLostFound = (id) => axios.put(`${API_URL}/lostfound/${id}/resolve`).then(res => res.data);
export const deleteLostFound = (id) => axios.delete(`${API_URL}/lostfound/${id}`).then(res => res.data);

// Study Groups
export const getStudyGroups = () => axios.get(`${API_URL}/studygroups`).then(res => res.data);
export const createStudyGroup = (data) => axios.post(`${API_URL}/studygroups`, data).then(res => res.data);
export const joinStudyGroup = (id, data) => axios.put(`${API_URL}/studygroups/${id}/join`, data).then(res => res.data);
export const deleteStudyGroup = (id) => axios.delete(`${API_URL}/studygroups/${id}`).then(res => res.data);

// Messages
export const getMessages = (userId, otherUserId) => axios.get(`${API_URL}/messages/${userId}/${otherUserId}`).then(res => res.data);
export const sendMessage = (data) => axios.post(`${API_URL}/messages`, data).then(res => res.data);

// Users
export const getUsers = () => axios.get(`${API_URL}/users`).then(res => res.data);
export const getUser = (id) => axios.get(`${API_URL}/users/${id}`).then(res => res.data);
export const updateUser = (id, data) => axios.put(`${API_URL}/users/${id}`, data).then(res => res.data);

// Admin
export const getAdminStats = () => axios.get(`${API_URL}/admin/stats`).then(res => res.data);

