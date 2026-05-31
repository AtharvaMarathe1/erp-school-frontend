import { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { getAdminProfile } from '../../api/adminApi';
import { Users, GraduationCap, BookOpen, Layers, Calendar, FolderTree } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import './admin.css';

const CHART_COLORS = ['#6366F1', '#10B981', '#F59E0B', '#8B5CF6', '#0EA5E9', '#F43F5E'];

const AdminDashboard = () => {
  const { user } = useAuth();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await getAdminProfile();
        if (res.data?.status === 'success') {
          setProfile(res.data.data);
        }
      } catch (err) {
        console.error('Failed to load profile:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, []);

  const stats = [
    { label: 'Teachers', value: profile?.teachers?.length || 0, icon: Users },
    { label: 'Students', value: profile?.students?.length || 0, icon: GraduationCap },
    { label: 'Programs', value: profile?.programs?.length || 0, icon: BookOpen },
    { label: 'Class Levels', value: profile?.classLevels?.length || 0, icon: Layers },
    { label: 'Academic Years', value: profile?.academicYears?.length || 0, icon: Calendar },
    { label: 'Year Groups', value: profile?.yearGroups?.length || 0, icon: FolderTree },
  ];

  const barData = [
    { name: 'Teachers', count: profile?.teachers?.length || 0 },
    { name: 'Students', count: profile?.students?.length || 0 },
    { name: 'Programs', count: profile?.programs?.length || 0 },
    { name: 'Classes', count: profile?.classLevels?.length || 0 },
  ];

  const pieData = stats.filter(s => s.value > 0).map(s => ({
    name: s.label,
    value: s.value,
  }));

  if (loading) {
    return (
      <div className="animate-fade-in">
        <div className="page-header">
          <div>
            <div className="skeleton skeleton-title" />
            <div className="skeleton skeleton-text" style={{ width: '200px' }} />
          </div>
        </div>
        <div className="stats-grid">
          {[1, 2, 3, 4, 5, 6].map(i => (
            <div key={i} className="skeleton skeleton-card" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="animate-fade-in">
      <div className="page-header">
        <div>
          <h1 className="page-title">Dashboard</h1>
          <p className="page-subtitle">
            Overview of your school management system
          </p>
        </div>
      </div>

      <div className="stats-grid stagger-children">
        {stats.map((stat) => (
          <div key={stat.label} className="stat-card">
            <div className="stat-card-header">
              <span className="stat-card-label">{stat.label}</span>
              <div className="stat-card-icon">
                <stat.icon size={20} />
              </div>
            </div>
            <div className="stat-card-value">{stat.value}</div>
          </div>
        ))}
      </div>

      <div className="dashboard-charts">
        <div className="chart-card">
          <h3 className="chart-card-title">System Overview</h3>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={barData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.1)" />
              <XAxis dataKey="name" stroke="#64748B" fontSize={12} />
              <YAxis stroke="#64748B" fontSize={12} allowDecimals={false} />
              <Tooltip
                contentStyle={{
                  background: '#1E293B',
                  border: '1px solid rgba(148,163,184,0.15)',
                  borderRadius: '8px',
                  color: '#F1F5F9',
                  fontSize: '13px',
                }}
              />
              <Bar dataKey="count" radius={[6, 6, 0, 0]}>
                {barData.map((_, i) => (
                  <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-card">
          <h3 className="chart-card-title">Distribution</h3>
          {pieData.length > 0 ? (
            <ResponsiveContainer width="100%" height={260}>
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={55}
                  outerRadius={90}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {pieData.map((_, i) => (
                    <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    background: '#1E293B',
                    border: '1px solid rgba(148,163,184,0.15)',
                    borderRadius: '8px',
                    color: '#F1F5F9',
                    fontSize: '13px',
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <div className="empty-state" style={{ padding: '2rem' }}>
              <p className="text-muted text-sm">No data available yet</p>
            </div>
          )}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '8px' }}>
            {pieData.map((item, i) => (
              <span key={item.name} style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', color: '#94A3B8' }}>
                <span style={{ width: 8, height: 8, borderRadius: '50%', background: CHART_COLORS[i % CHART_COLORS.length] }} />
                {item.name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
