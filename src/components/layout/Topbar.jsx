import { useAuth } from '../../context/AuthContext';
import { getInitials } from '../../utils/helpers';
import { Shield, BookOpen, GraduationCap } from 'lucide-react';
import './layout.css';

const roleIcons = {
  admin: Shield,
  teacher: BookOpen,
  student: GraduationCap,
};

const Topbar = ({ sidebarCollapsed }) => {
  const { user } = useAuth();
  const RoleIcon = roleIcons[user?.role] || Shield;

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 17) return 'Good Afternoon';
    return 'Good Evening';
  };

  return (
    <header className={`topbar ${sidebarCollapsed ? 'sidebar-collapsed' : ''}`}>
      <div className="topbar-left">
        <span className="topbar-greeting">
          {getGreeting()}, {user?.name?.split(' ')[0] || 'User'} 👋
        </span>
        <span className="topbar-subtext">
          Here&apos;s what&apos;s happening today
        </span>
      </div>

      <div className="topbar-right">
        <div className="topbar-role-badge">
          <RoleIcon size={13} />
          {user?.role}
        </div>
        <div className="topbar-user">
          <div className="topbar-user-info">
            <div className="topbar-user-name">{user?.name}</div>
            <div className="topbar-user-email">{user?.email}</div>
          </div>
          <div className="avatar">
            {getInitials(user?.name)}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Topbar;
