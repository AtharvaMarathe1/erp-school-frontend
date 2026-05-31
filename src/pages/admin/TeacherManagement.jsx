import { useState, useEffect } from 'react';
import { getAllTeachers, createTeacher, suspendTeacher, unsuspendTeacher, withdrawTeacher, unwithdrawTeacher } from '../../api/adminApi';
import { Plus, Search, UserPlus, ShieldOff, ShieldCheck, UserX, UserCheck, Loader2, X, AlertCircle } from 'lucide-react';
import { getUserStatus, getStatusColor, formatDate } from '../../utils/helpers';
import toast from 'react-hot-toast';
import './admin.css';

const TeacherManagement = () => {
  const [teachers, setTeachers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [submitting, setSubmitting] = useState(false);

  const fetchTeachers = async () => {
    try {
      const res = await getAllTeachers();
      if (res.data?.status === 'success') {
        setTeachers(Array.isArray(res.data.data) ? res.data.data : []);
      }
    } catch (err) {
      console.error('Failed to load teachers:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchTeachers(); }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.password) {
      toast.error('Please fill all fields');
      return;
    }
    setSubmitting(true);
    try {
      await createTeacher(formData);
      toast.success('Teacher created successfully');
      setShowModal(false);
      setFormData({ name: '', email: '', password: '' });
      fetchTeachers();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to create teacher');
    } finally {
      setSubmitting(false);
    }
  };

  const handleAction = async (action, id, label) => {
    try {
      await action(id);
      toast.success(`Teacher ${label} successfully`);
      fetchTeachers();
    } catch (err) {
      toast.error(err.response?.data?.message || `Failed to ${label} teacher`);
    }
  };

  const filtered = teachers.filter((t) =>
    t.name?.toLowerCase().includes(search.toLowerCase()) ||
    t.email?.toLowerCase().includes(search.toLowerCase()) ||
    t.teacherId?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="animate-fade-in">
      <div className="page-header">
        <div>
          <h1 className="page-title">Teacher Management</h1>
          <p className="page-subtitle">Manage all teachers in the system</p>
        </div>
        <div className="page-actions">
          <button className="btn btn-primary" onClick={() => setShowModal(true)}>
            <Plus size={16} /> Add Teacher
          </button>
        </div>
      </div>

      <div className="card">
        <div className="card-body">
          <div className="table-toolbar">
            <div className="table-search">
              <Search size={16} className="search-icon" />
              <input
                type="text"
                placeholder="Search teachers..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <span className="text-sm text-muted">{filtered.length} teacher{filtered.length !== 1 ? 's' : ''}</span>
          </div>

          {loading ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {[1, 2, 3, 4].map(i => <div key={i} className="skeleton" style={{ height: 48 }} />)}
            </div>
          ) : filtered.length === 0 ? (
            <div className="empty-state">
              <UserPlus size={48} className="empty-state-icon" />
              <h3 className="empty-state-title">No teachers found</h3>
              <p className="empty-state-text">
                {search ? 'Try adjusting your search.' : 'Get started by adding your first teacher.'}
              </p>
            </div>
          ) : (
            <div className="table-container">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Teacher ID</th>
                    <th>Date Employed</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((t) => {
                    const status = getUserStatus(t);
                    return (
                      <tr key={t._id}>
                        <td style={{ color: 'var(--text-primary)', fontWeight: 500 }}>{t.name}</td>
                        <td>{t.email}</td>
                        <td><code style={{ fontSize: '12px', color: 'var(--primary-400)' }}>{t.teacherId}</code></td>
                        <td>{formatDate(t.dateEmployed)}</td>
                        <td><span className={`badge ${getStatusColor(status)}`}>{status}</span></td>
                        <td>
                          <div className="table-actions">
                            {t.isSuspended ? (
                              <button className="btn btn-sm btn-success" title="Unsuspend" onClick={() => handleAction(unsuspendTeacher, t._id, 'unsuspended')}>
                                <ShieldCheck size={14} />
                              </button>
                            ) : (
                              <button className="btn btn-sm btn-secondary" title="Suspend" onClick={() => handleAction(suspendTeacher, t._id, 'suspended')}>
                                <ShieldOff size={14} />
                              </button>
                            )}
                            {t.isWithdrawn ? (
                              <button className="btn btn-sm btn-success" title="Reinstate" onClick={() => handleAction(unwithdrawTeacher, t._id, 'reinstated')}>
                                <UserCheck size={14} />
                              </button>
                            ) : (
                              <button className="btn btn-sm btn-danger" title="Withdraw" onClick={() => handleAction(withdrawTeacher, t._id, 'withdrawn')}>
                                <UserX size={14} />
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* Create Teacher Modal */}
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2 className="modal-title">Add New Teacher</h2>
              <button className="modal-close" onClick={() => setShowModal(false)}>
                <X size={18} />
              </button>
            </div>
            <form onSubmit={handleCreate}>
              <div className="modal-body">
                <div className="form-group">
                  <label className="form-label" htmlFor="teacher-name">Full Name</label>
                  <input id="teacher-name" className="form-input" placeholder="e.g. John Doe" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="teacher-email">Email Address</label>
                  <input id="teacher-email" className="form-input" type="email" placeholder="teacher@school.com" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="teacher-password">Password</label>
                  <input id="teacher-password" className="form-input" type="password" placeholder="Create a password" value={formData.password} onChange={(e) => setFormData({ ...formData, password: e.target.value })} />
                </div>
              </div>
              <div className="modal-footer">
                <button type="button" className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary" disabled={submitting}>
                  {submitting ? <><Loader2 size={16} className="spin-icon" /> Creating...</> : <><UserPlus size={16} /> Create Teacher</>}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default TeacherManagement;
