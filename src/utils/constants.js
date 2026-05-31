export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3001/api/v1';

export const ROLES = {
  ADMIN: 'admin',
  TEACHER: 'teacher',
  STUDENT: 'student',
};

export const EXAM_STATUS = {
  PENDING: 'pending',
  LIVE: 'live',
};

export const APPLICATION_STATUS = {
  PENDING: 'pending',
  APPROVED: 'approved',
  REJECTED: 'rejected',
};

export const RESULT_STATUS = {
  PASSED: 'passed',
  FAILED: 'failed',
};

export const RESULT_REMARKS = {
  EXCELLENT: 'Excellent',
  GOOD: 'Good',
  POOR: 'Poor',
};
