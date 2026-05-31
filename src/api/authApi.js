import axiosInstance from './axiosInstance';

export const loginAdmin = (data) => axiosInstance.post('/admin/login', data);
export const loginTeacher = (data) => axiosInstance.post('/teacher/login', data);
export const loginStudent = (data) => axiosInstance.post('/students/login', data);
