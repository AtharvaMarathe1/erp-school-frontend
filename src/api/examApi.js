import axiosInstance from './axiosInstance';

// Exams
export const getExams = () => axiosInstance.get('/exams');
export const getExamById = (examId) => axiosInstance.get(`/exams/${examId}`);
export const createExam = (data) => axiosInstance.post('/exams', data);
export const updateExam = (examId, data) => axiosInstance.patch(`/exams/${examId}`, data);

// Questions
export const getQuestions = () => axiosInstance.get('/question');
export const getQuestionById = (id) => axiosInstance.get(`/question/${id}`);
export const createQuestion = (examId, data) => axiosInstance.post(`/questions/${examId}/create`, data);
export const updateQuestion = (id, data) => axiosInstance.patch(`/question/${id}`, data);

// Results
export const checkExamResult = (examId) => axiosInstance.post(`/exam-result/${examId}/check`);
export const getExamResults = (classLevelId) => axiosInstance.get(`/exam-results/${classLevelId}`);
