import axiosInstance from './axiosInstance';

// Admin profile
export const getAdminProfile = () => axiosInstance.get('/admin/profile');
export const updateAdmin = (id, data) => axiosInstance.put(`/admin/${id}`, data);
export const getAdmins = () => axiosInstance.get('/admins');
export const registerAdmin = (data) => axiosInstance.post('/admin/register', data);
export const deleteAdmin = (id) => axiosInstance.delete(`/admin/${id}`);

// Teacher management by admin
export const createTeacher = (data) => axiosInstance.post('/create-teacher', data);
export const getAllTeachers = () => axiosInstance.get('/teachers');
export const adminUpdateTeacher = (teacherId, data) => axiosInstance.patch(`/teacher/${teacherId}/update-profile`, data);
export const suspendTeacher = (id) => axiosInstance.put(`/admins/suspend/teacher/${id}`);
export const unsuspendTeacher = (id) => axiosInstance.put(`/admins/unsuspend/teacher/${id}`);
export const withdrawTeacher = (id) => axiosInstance.put(`/admins/withdraw/teacher/${id}`);
export const unwithdrawTeacher = (id) => axiosInstance.put(`/admins/unwithdraw/teacher/${id}`);

// Student management by admin
export const registerStudent = (data) => axiosInstance.post('/students/admin/register', data);
export const getAllStudents = () => axiosInstance.get('/admin/students');
export const getStudentById = (studentId) => axiosInstance.get(`/${studentId}/admin`);
export const adminUpdateStudent = (studentId, data) => axiosInstance.patch(`/${studentId}/update/admin`, data);

// Result publishing
export const publishResult = (id) => axiosInstance.put(`/admins/publish/result/${id}`);
export const unpublishResult = (id) => axiosInstance.put(`/admins/unpublish/result/${id}`);
