import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import {
  LayoutDashboard,
  Users,
  GraduationCap,
  Calendar,
  CalendarDays,
  BookOpen,
  Layers,
  BookMarked,
  FolderTree,
  UserCircle,
  LogOut,
  ChevronLeft,
  ChevronRight,
  ClipboardList,
  FileQuestion,
  BarChart3,
  PenLine,
} from 'lucide-react';
import './layout.css';

const adminNav = [
  { section: 'Overview' },
  { to: '/admin/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { section: 'People' },
  { to: '/admin/teachers', icon: Users, label: 'Teachers' },
  { to: '/admin/students', icon: GraduationCap, label: 'Students' },
  { section: 'Academics' },
  { to: '/admin/academic-years', icon: Calendar, label: 'Academic Years' },
  { to: '/admin/academic-terms', icon: CalendarDays, label: 'Academic Terms' },
  { to: '/admin/programs', icon: BookOpen, label: 'Programs' },
  { to: '/admin/class-levels', icon: Layers, label: 'Class Levels' },
  { to: '/admin/subjects', icon: BookMarked, label: 'Subjects' },
  { to: '/admin/year-groups', icon: FolderTree, label: 'Year Groups' },
  { section: 'Account' },
  { to: '/admin/profile', icon: UserCircle, label: 'My Profile' },
];

const teacherNav = [
  { section: 'Overview' },
  { to: '/teacher/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { section: 'Examinations' },
  { to: '/teacher/exams', icon: ClipboardList, label: 'My Exams' },
  { to: '/teacher/questions', icon: FileQuestion, label: 'Question Bank' },
  { to: '/teacher/results', icon: BarChart3, label: 'Exam Results' },
  { section: 'Account' },
  { to: '/teacher/profile', icon: UserCircle, label: 'My Profile' },
];

const studentNav = [
  { section: 'Overview' },
  { to: '/student/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { section: 'Examinations' },
  { to: '/student/exams', icon: PenLine, label: 'My Exams' },
  { to: '/student/results', icon: BarChart3, label: 'Exam Results' },
  { section: 'Account' },
  { to: '/student/profile', icon: UserCircle, label: 'My Profile' },
];

const navByRole = {
  admin: adminNav,
  teacher: teacherNav,
  student: studentNav,
};

const Sidebar = ({ collapsed, onToggle }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const navItems = navByRole[user?.role] || [];

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <aside className={`sidebar ${collapsed ? 'collapsed' : ''}`}>
      <div className="sidebar-brand">
        <div className="sidebar-brand-icon">E</div>
        <div className="sidebar-brand-text">
          <span className="sidebar-brand-name">EduPro ERP</span>
          <span className="sidebar-brand-tagline">School Management</span>
        </div>
      </div>

      <nav className="sidebar-nav">
        {navItems.map((item, i) =>
          item.section ? (
            <div key={i} className="sidebar-section-label">
              {item.section}
            </div>
          ) : (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `sidebar-link ${isActive ? 'active' : ''}`
              }
            >
              <span className="sidebar-link-icon">
                <item.icon size={18} />
              </span>
              <span className="sidebar-link-text">{item.label}</span>
            </NavLink>
          )
        )}
      </nav>

      <div className="sidebar-footer">
        <button className="sidebar-link" onClick={handleLogout} style={{ width: '100%', border: 'none', background: 'none' }}>
          <span className="sidebar-link-icon">
            <LogOut size={18} />
          </span>
          <span className="sidebar-link-text">Logout</span>
        </button>
        <button className="sidebar-toggle" onClick={onToggle}>
          {collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
