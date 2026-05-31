import axiosInstance from './axiosInstance';

export const getTeacherProfile = (teacherId) => axiosInstance.get(`/teacher/${teacherId}/profile`);
export const updateTeacherProfile = (data) => axiosInstance.patch('/teacher/update-profile', data);
