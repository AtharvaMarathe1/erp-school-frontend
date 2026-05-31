import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider, useAuth } from './context/AuthContext';
import ProtectedRoute from './components/guards/ProtectedRoute';
import RoleGuard from './components/guards/RoleGuard';
import DashboardLayout from './components/layout/DashboardLayout';

// Auth
import LoginPage from './pages/auth/LoginPage';

// Admin
import AdminDashboard from './pages/admin/AdminDashboard';
import TeacherManagement from './pages/admin/TeacherManagement';
import StudentManagement from './pages/admin/StudentManagement';
import AcademicYears from './pages/admin/AcademicYears';
import AcademicTerms from './pages/admin/AcademicTerms';
import Programs from './pages/admin/Programs';
import ClassLevels from './pages/admin/ClassLevels';
import Subjects from './pages/admin/Subjects';
import YearGroups from './pages/admin/YearGroups';
import AdminProfile from './pages/admin/AdminProfile';

// Teacher
import TeacherDashboard from './pages/teacher/TeacherDashboard';
import ExamManagement from './pages/teacher/ExamManagement';
import QuestionBank from './pages/teacher/QuestionBank';
import TeacherExamResults from './pages/teacher/ExamResults';
import TeacherProfile from './pages/teacher/TeacherProfile';

// Student
import StudentDashboard from './pages/student/StudentDashboard';
import WriteExam from './pages/student/WriteExam';
import StudentExamResults from './pages/student/ExamResults';
import StudentProfile from './pages/student/StudentProfile';

// 404
import NotFound from './pages/NotFound';

// Smart redirect component based on role
const SmartRedirect = () => {
  const { user, isAuthenticated } = useAuth();
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  const paths = {
    admin: '/admin/dashboard',
    teacher: '/teacher/dashboard',
    student: '/student/dashboard',
  };
  return <Navigate to={paths[user?.role] || '/login'} replace />;
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <Toaster
          position="top-right"
          toastOptions={{
            style: {
              background: '#1E293B',
              color: '#F1F5F9',
              border: '1px solid rgba(148,163,184,0.15)',
              borderRadius: '10px',
              fontSize: '14px',
            },
            success: {
              iconTheme: { primary: '#10B981', secondary: '#fff' },
            },
            error: {
              iconTheme: { primary: '#F43F5E', secondary: '#fff' },
            },
          }}
        />

        <Routes>
          {/* Public */}
          <Route path="/login" element={<LoginPage />} />

          {/* Smart home redirect */}
          <Route path="/" element={<SmartRedirect />} />

          {/* Admin Routes */}
          <Route
            element={
              <ProtectedRoute>
                <RoleGuard allowedRoles={['admin']}>
                  <DashboardLayout />
                </RoleGuard>
              </ProtectedRoute>
            }
          >
            <Route path="/admin/dashboard" element={<AdminDashboard />} />
            <Route path="/admin/teachers" element={<TeacherManagement />} />
            <Route path="/admin/students" element={<StudentManagement />} />
            <Route path="/admin/academic-years" element={<AcademicYears />} />
            <Route path="/admin/academic-terms" element={<AcademicTerms />} />
            <Route path="/admin/programs" element={<Programs />} />
            <Route path="/admin/class-levels" element={<ClassLevels />} />
            <Route path="/admin/subjects" element={<Subjects />} />
            <Route path="/admin/year-groups" element={<YearGroups />} />
            <Route path="/admin/profile" element={<AdminProfile />} />
          </Route>

          {/* Teacher Routes */}
          <Route
            element={
              <ProtectedRoute>
                <RoleGuard allowedRoles={['teacher']}>
                  <DashboardLayout />
                </RoleGuard>
              </ProtectedRoute>
            }
          >
            <Route path="/teacher/dashboard" element={<TeacherDashboard />} />
            <Route path="/teacher/exams" element={<ExamManagement />} />
            <Route path="/teacher/questions" element={<QuestionBank />} />
            <Route path="/teacher/results" element={<TeacherExamResults />} />
            <Route path="/teacher/profile" element={<TeacherProfile />} />
          </Route>

          {/* Student Routes */}
          <Route
            element={
              <ProtectedRoute>
                <RoleGuard allowedRoles={['student']}>
                  <DashboardLayout />
                </RoleGuard>
              </ProtectedRoute>
            }
          >
            <Route path="/student/dashboard" element={<StudentDashboard />} />
            <Route path="/student/exams" element={<WriteExam />} />
            <Route path="/student/results" element={<StudentExamResults />} />
            <Route path="/student/profile" element={<StudentProfile />} />
          </Route>

          {/* 404 */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
