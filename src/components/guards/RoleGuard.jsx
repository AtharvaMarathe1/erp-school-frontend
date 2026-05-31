import { Navigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const RoleGuard = ({ children, allowedRoles }) => {
  const { user } = useAuth();

  if (!user || !allowedRoles.includes(user.role)) {
    // Redirect to their own dashboard
    const roleRedirects = {
      admin: '/admin/dashboard',
      teacher: '/teacher/dashboard',
      student: '/student/dashboard',
    };
    const redirect = roleRedirects[user?.role] || '/login';
    return <Navigate to={redirect} replace />;
  }

  return children;
};

export default RoleGuard;
