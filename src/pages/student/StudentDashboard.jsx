import { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { getStudentProfile } from '../../api/studentApi';
import { GraduationCap, ClipboardList, BarChart3 } from 'lucide-react';
import { getInitials } from '../../utils/helpers';
import { Link } from 'react-router-dom';
import './student.css';

const StudentDashboard = () => {
  const { user } = useAuth();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await getStudentProfile();
        if (res.data?.status === 'success') setProfile(res.data.data);
      } catch (err) { console.error(err); }
      finally { setLoading(false); }
    };
    fetchProfile();
  }, []);

  if (loading) {
    return (
      <div className="animate-fade-in">
        <div className="page-header"><div><div className="skeleton skeleton-title" /><div className="skeleton skeleton-text" style={{ width: 200 }} /></div></div>
        <div className="stats-grid">{[1,2,3].map(i => <div key={i} className="skeleton skeleton-card" />)}</div>
      </div>
    );
  }

  const stats = [
    { label: 'Exam Results', value: profile?.examResults?.length || 0, icon: BarChart3 },
    { label: 'Student ID', value: profile?.studentId || '—', icon: GraduationCap },
    { label: 'Program', value: profile?.program?.name || '—', icon: ClipboardList },
  ];

  return (
    <div className="animate-fade-in">
      <div className="page-header">
        <div>
          <h1 className="page-title">Student Dashboard</h1>
          <p className="page-subtitle">Welcome back to your portal</p>
        </div>
      </div>

      {/* Profile Overview */}
      <div className="profile-header">
        <div className="avatar avatar-xl">{getInitials(profile?.name || user?.name)}</div>
        <div className="profile-info">
          <h2>{profile?.name || user?.name}</h2>
          <p>{profile?.email || user?.email}</p>
          <div style={{display:'flex',gap:8,marginTop:4}}>
            <span className="badge badge-primary">Student</span>
            {profile?.studentId && <code style={{fontSize:12,color:'var(--primary-400)'}}>{profile.studentId}</code>}
          </div>
        </div>
      </div>

      <div className="stats-grid stagger-children">
        {stats.map((stat) => (
          <div key={stat.label} className="stat-card">
            <div className="stat-card-header">
              <span className="stat-card-label">{stat.label}</span>
              <div className="stat-card-icon"><stat.icon size={20} /></div>
            </div>
            <div className="stat-card-value" style={{fontSize: typeof stat.value === 'string' ? 'var(--font-lg)' : undefined}}>{stat.value}</div>
          </div>
        ))}
      </div>

      <div className="teacher-quick-actions" style={{marginTop:'var(--space-6)'}}>
        <Link to="/student/exams" className="quick-action-card">
          <div className="quick-action-icon indigo"><ClipboardList size={22} /></div>
          <div className="quick-action-label">Take an Exam</div>
          <div className="quick-action-desc">View and write available exams</div>
        </Link>
        <Link to="/student/results" className="quick-action-card">
          <div className="quick-action-icon emerald"><BarChart3 size={22} /></div>
          <div className="quick-action-label">View Results</div>
          <div className="quick-action-desc">Check your exam performance</div>
        </Link>
        <Link to="/student/profile" className="quick-action-card">
          <div className="quick-action-icon amber"><GraduationCap size={22} /></div>
          <div className="quick-action-label">My Profile</div>
          <div className="quick-action-desc">View and edit your details</div>
        </Link>
      </div>
    </div>
  );
};

export default StudentDashboard;
