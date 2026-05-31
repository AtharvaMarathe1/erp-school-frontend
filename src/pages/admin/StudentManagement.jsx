import { useState, useEffect } from 'react';
import { getAllStudents, registerStudent } from '../../api/adminApi';
import { Plus, Search, GraduationCap, Loader2, X } from 'lucide-react';
import { getUserStatus, getStatusColor, formatDate } from '../../utils/helpers';
import toast from 'react-hot-toast';
import './admin.css';

const StudentManagement = () => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [submitting, setSubmitting] = useState(false);

  const fetchStudents = async () => {
    try {
      const res = await getAllStudents();
      if (res.data?.status === 'success') {
        setStudents(Array.isArray(res.data.data) ? res.data.data : []);
      }
    } catch (err) {
      console.error('Failed to load students:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchStudents(); }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.password) {
      toast.error('Please fill all fields');
      return;
    }
    setSubmitting(true);
    try {
      await registerStudent(formData);
      toast.success('Student registered successfully');
      setShowModal(false);
      setFormData({ name: '', email: '', password: '' });
      fetchStudents();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to register student');
    } finally {
      setSubmitting(false);
    }
  };

  const filtered = students.filter((s) =>
    s.name?.toLowerCase().includes(search.toLowerCase()) ||
    s.email?.toLowerCase().includes(search.toLowerCase()) ||
    s.studentId?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="animate-fade-in">
      <div className="page-header">
        <div>
          <h1 className="page-title">Student Management</h1>
          <p className="page-subtitle">Manage all students in the system</p>
        </div>
        <div className="page-actions">
          <button className="btn btn-primary" onClick={() => setShowModal(true)}>
            <Plus size={16} /> Register Student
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
                placeholder="Search students..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <span className="text-sm text-muted">{filtered.length} student{filtered.length !== 1 ? 's' : ''}</span>
          </div>

          {loading ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {[1, 2, 3, 4].map(i => <div key={i} className="skeleton" style={{ height: 48 }} />)}
            </div>
          ) : filtered.length === 0 ? (
            <div className="empty-state">
              <GraduationCap size={48} className="empty-state-icon" />
              <h3 className="empty-state-title">No students found</h3>
              <p className="empty-state-text">
                {search ? 'Try adjusting your search.' : 'Get started by registering your first student.'}
              </p>
            </div>
          ) : (
            <div className="table-container">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Student ID</th>
                    <th>Date Admitted</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((s) => {
                    const status = getUserStatus(s);
                    return (
                      <tr key={s._id}>
                        <td style={{ color: 'var(--text-primary)', fontWeight: 500 }}>{s.name}</td>
                        <td>{s.email}</td>
                        <td><code style={{ fontSize: '12px', color: 'var(--primary-400)' }}>{s.studentId}</code></td>
                        <td>{formatDate(s.dateAdmitted)}</td>
                        <td><span className={`badge ${getStatusColor(status)}`}>{status}</span></td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2 className="modal-title">Register New Student</h2>
              <button className="modal-close" onClick={() => setShowModal(false)}>
                <X size={18} />
              </button>
            </div>
            <form onSubmit={handleCreate}>
              <div className="modal-body">
                <div className="form-group">
                  <label className="form-label" htmlFor="student-name">Full Name</label>
                  <input id="student-name" className="form-input" placeholder="e.g. Jane Smith" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="student-email">Email Address</label>
                  <input id="student-email" className="form-input" type="email" placeholder="student@school.com" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="student-password">Password</label>
                  <input id="student-password" className="form-input" type="password" placeholder="Create a password" value={formData.password} onChange={(e) => setFormData({ ...formData, password: e.target.value })} />
                </div>
              </div>
              <div className="modal-footer">
                <button type="button" className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary" disabled={submitting}>
                  {submitting ? <><Loader2 size={16} className="spin-icon" /> Registering...</> : <><GraduationCap size={16} /> Register Student</>}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default StudentManagement;
