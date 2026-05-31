import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { getExams } from '../../api/examApi';
import { ClipboardList, FileQuestion, BarChart3 } from 'lucide-react';
import './teacher.css';

const TeacherDashboard = () => {
  const { user } = useAuth();
  const [exams, setExams] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchExams = async () => {
      try {
        const res = await getExams();
        if (res.data?.status === 'success') {
          setExams(Array.isArray(res.data.data) ? res.data.data : []);
        }
      } catch (err) { console.error(err); }
      finally { setLoading(false); }
    };
    fetchExams();
  }, []);

  const stats = [
    { label: 'Total Exams', value: exams.length, icon: ClipboardList },
    { label: 'Live Exams', value: exams.filter(e => e.examStatus === 'live').length, icon: BarChart3 },
    { label: 'Total Questions', value: exams.reduce((sum, e) => sum + (e.questions?.length || 0), 0), icon: FileQuestion },
  ];

  if (loading) {
    return (
      <div className="animate-fade-in">
        <div className="page-header"><div><div className="skeleton skeleton-title" /><div className="skeleton skeleton-text" style={{ width: 200 }} /></div></div>
        <div className="stats-grid">{[1,2,3].map(i => <div key={i} className="skeleton skeleton-card" />)}</div>
      </div>
    );
  }

  return (
    <div className="animate-fade-in">
      <div className="page-header">
        <div>
          <h1 className="page-title">Teacher Dashboard</h1>
          <p className="page-subtitle">Manage your exams and questions</p>
        </div>
      </div>

      <div className="stats-grid stagger-children">
        {stats.map((stat) => (
          <div key={stat.label} className="stat-card">
            <div className="stat-card-header">
              <span className="stat-card-label">{stat.label}</span>
              <div className="stat-card-icon"><stat.icon size={20} /></div>
            </div>
            <div className="stat-card-value">{stat.value}</div>
          </div>
        ))}
      </div>

      <div className="teacher-quick-actions">
        <Link to="/teacher/exams" className="quick-action-card">
          <div className="quick-action-icon indigo"><ClipboardList size={22} /></div>
          <div className="quick-action-label">Manage Exams</div>
          <div className="quick-action-desc">Create and edit exams</div>
        </Link>
        <Link to="/teacher/questions" className="quick-action-card">
          <div className="quick-action-icon emerald"><FileQuestion size={22} /></div>
          <div className="quick-action-label">Question Bank</div>
          <div className="quick-action-desc">Add questions to exams</div>
        </Link>
        <Link to="/teacher/results" className="quick-action-card">
          <div className="quick-action-icon amber"><BarChart3 size={22} /></div>
          <div className="quick-action-label">View Results</div>
          <div className="quick-action-desc">Check student performance</div>
        </Link>
      </div>
    </div>
  );
};

export default TeacherDashboard;
