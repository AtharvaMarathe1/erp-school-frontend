import axiosInstance from './axiosInstance';

// Academic Years
export const getAcademicYears = () => axiosInstance.get('/academic-years');
export const getAcademicYear = (id) => axiosInstance.get(`/academic-years/${id}`);
export const createAcademicYear = (data) => axiosInstance.post('/academic-years', data);
export const updateAcademicYear = (id, data) => axiosInstance.patch(`/academic-years/${id}`, data);
export const deleteAcademicYear = (id) => axiosInstance.delete(`/academic-years/${id}`);

// Academic Terms
export const getAcademicTerms = () => axiosInstance.get('/academic-term');
export const getAcademicTerm = (id) => axiosInstance.get(`/academic-term/${id}`);
export const createAcademicTerm = (data) => axiosInstance.post('/academic-term', data);
export const updateAcademicTerm = (id, data) => axiosInstance.patch(`/academic-term/${id}`, data);
export const deleteAcademicTerm = (id) => axiosInstance.delete(`/academic-term/${id}`);

// Programs
export const getPrograms = () => axiosInstance.get('/programs');
export const getProgram = (id) => axiosInstance.get(`/programs/${id}`);
export const createProgram = (data) => axiosInstance.post('/programs', data);
export const updateProgram = (id, data) => axiosInstance.patch(`/programs/${id}`, data);
export const deleteProgram = (id) => axiosInstance.delete(`/programs/${id}`);

// Class Levels
export const getClassLevels = () => axiosInstance.get('/class-levels');
export const getClassLevel = (id) => axiosInstance.get(`/class-levels/${id}`);
export const createClassLevel = (data) => axiosInstance.post('/class-levels', data);
export const updateClassLevel = (id, data) => axiosInstance.patch(`/class-levels/${id}`, data);
export const deleteClassLevel = (id) => axiosInstance.delete(`/class-levels/${id}`);

// Subjects
export const getSubjects = () => axiosInstance.get('/subject');
export const getSubject = (id) => axiosInstance.get(`/subject/${id}`);
export const createSubject = (programId, data) => axiosInstance.post(`/create-subject/${programId}`, data);
export const updateSubject = (id, data) => axiosInstance.patch(`/subject/${id}`, data);
export const deleteSubject = (id) => axiosInstance.delete(`/subject/${id}`);

// Year Groups
export const getYearGroups = () => axiosInstance.get('/year-group');
export const getYearGroup = (id) => axiosInstance.get(`/year-group/${id}`);
export const createYearGroup = (data) => axiosInstance.post('/year-group', data);
export const updateYearGroup = (id, data) => axiosInstance.patch(`/year-group/${id}`, data);
export const deleteYearGroup = (id) => axiosInstance.delete(`/year-group/${id}`);
