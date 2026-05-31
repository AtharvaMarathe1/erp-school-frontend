import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { loginAdmin, loginTeacher, loginStudent } from '../../api/authApi';
import { Shield, BookOpen, GraduationCap, Mail, Lock, AlertCircle, Loader2 } from 'lucide-react';
import toast from 'react-hot-toast';
import './auth.css';

const tabs = [
  { key: 'admin', label: 'Admin', icon: Shield, color: '#6366F1' },
  { key: 'teacher', label: 'Teacher', icon: BookOpen, color: '#10B981' },
  { key: 'student', label: 'Student', icon: GraduationCap, color: '#F59E0B' },
];

const loginFns = {
  admin: loginAdmin,
  teacher: loginTeacher,
  student: loginStudent,
};

const dashboardPaths = {
  admin: '/admin/dashboard',
  teacher: '/teacher/dashboard',
  student: '/student/dashboard',
};

const LoginPage = () => {
  const [activeTab, setActiveTab] = useState('admin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!email || !password) {
      setError('Please fill in all fields');
      return;
    }

    setLoading(true);
    try {
      const res = await loginFns[activeTab]({ email, password });
      const { data } = res.data;

      if (data?.token && data?.user) {
        login(data.user, data.token);
        toast.success(`Welcome back, ${data.user.name}!`);
        navigate(dashboardPaths[data.user.role] || dashboardPaths[activeTab]);
      } else {
        setError('Unexpected response from server');
      }
    } catch (err) {
      const msg = err.response?.data?.message || 'Login failed. Please try again.';
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <div className="login-container">
        <div className="login-header">
          <div className="login-logo">E</div>
          <h1 className="login-title">Welcome to EduPro</h1>
          <p className="login-subtitle">Sign in to your school management portal</p>
        </div>

        <div className="login-tabs">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              className={`login-tab ${activeTab === tab.key ? 'active' : ''}`}
              onClick={() => {
                setActiveTab(tab.key);
                setError('');
              }}
            >
              <tab.icon size={15} />
              {tab.label}
            </button>
          ))}
        </div>

        <div className="login-card">
          <form className="login-form" onSubmit={handleSubmit}>
            {error && (
              <div className="login-error">
                <AlertCircle size={16} />
                {error}
              </div>
            )}

            <div className="form-group">
              <label className="form-label" htmlFor="login-email">Email Address</label>
              <div className="login-input-wrapper">
                <Mail size={16} className="login-input-icon" />
                <input
                  id="login-email"
                  type="email"
                  className="form-input"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  autoComplete="email"
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="login-password">Password</label>
              <div className="login-input-wrapper">
                <Lock size={16} className="login-input-icon" />
                <input
                  id="login-password"
                  type="password"
                  className="form-input"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="current-password"
                />
              </div>
            </div>

            <button
              type="submit"
              className="btn btn-primary login-btn"
              disabled={loading}
            >
              {loading ? (
                <>
                  <Loader2 size={18} className="spin-icon" />
                  Signing in...
                </>
              ) : (
                `Sign in as ${tabs.find(t => t.key === activeTab).label}`
              )}
            </button>
          </form>
        </div>

        <p className="login-footer">
          EduPro ERP &copy; {new Date().getFullYear()} — School Management System
        </p>
      </div>
    </div>
  );
};

export default LoginPage;
