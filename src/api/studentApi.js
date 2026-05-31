import axiosInstance from './axiosInstance';

export const getStudentProfile = () => axiosInstance.get('/students/profile');
export const updateStudentProfile = (data) => axiosInstance.patch('/update', data);
export const writeExam = (examId, data) => axiosInstance.post(`/students/${examId}/exam-write`, data);
