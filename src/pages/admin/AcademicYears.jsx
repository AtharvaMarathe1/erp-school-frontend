import { useState, useEffect } from 'react';
import { getAcademicYears, createAcademicYear, updateAcademicYear, deleteAcademicYear } from '../../api/academicApi';
import { Plus, Search, Calendar, Loader2, X, Pencil, Trash2 } from 'lucide-react';
import { formatDate, formatDateForInput } from '../../utils/helpers';
import toast from 'react-hot-toast';

const AcademicYears = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [formData, setFormData] = useState({ name: '', fromYear: '', toYear: '' });
  const [submitting, setSubmitting] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(null);

  const fetchData = async () => {
    try {
      const res = await getAcademicYears();
      if (res.data?.status === 'success') {
        setItems(Array.isArray(res.data.data) ? res.data.data : []);
      }
    } catch (err) { console.error(err); }
    finally { setLoading(false); }
  };

  useEffect(() => { fetchData(); }, []);

  const openCreate = () => {
    setEditing(null);
    setFormData({ name: '', fromYear: '', toYear: '' });
    setShowModal(true);
  };

  const openEdit = (item) => {
    setEditing(item);
    setFormData({
      name: item.name || '',
      fromYear: formatDateForInput(item.fromYear),
      toYear: formatDateForInput(item.toYear),
    });
    setShowModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.fromYear || !formData.toYear) {
      toast.error('Please fill all fields');
      return;
    }
    setSubmitting(true);
    try {
      if (editing) {
        await updateAcademicYear(editing._id, formData);
        toast.success('Academic year updated');
      } else {
        await createAcademicYear(formData);
        toast.success('Academic year created');
      }
      setShowModal(false);
      fetchData();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Operation failed');
    } finally { setSubmitting(false); }
  };

  const handleDelete = async (id) => {
    try {
      await deleteAcademicYear(id);
      toast.success('Academic year deleted');
      setConfirmDelete(null);
      fetchData();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Delete failed');
    }
  };

  const filtered = items.filter((i) =>
    i.name?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="animate-fade-in">
      <div className="page-header">
        <div>
          <h1 className="page-title">Academic Years</h1>
          <p className="page-subtitle">Manage academic year periods</p>
        </div>
        <button className="btn btn-primary" onClick={openCreate}><Plus size={16} /> Add Year</button>
      </div>

      <div className="card">
        <div className="card-body">
          <div className="table-toolbar">
            <div className="table-search">
              <Search size={16} className="search-icon" />
              <input placeholder="Search..." value={search} onChange={(e) => setSearch(e.target.value)} />
            </div>
            <span className="text-sm text-muted">{filtered.length} record{filtered.length !== 1 ? 's' : ''}</span>
          </div>

          {loading ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {[1,2,3].map(i => <div key={i} className="skeleton" style={{ height: 48 }} />)}
            </div>
          ) : filtered.length === 0 ? (
            <div className="empty-state">
              <Calendar size={48} className="empty-state-icon" />
              <h3 className="empty-state-title">No academic years</h3>
              <p className="empty-state-text">Create your first academic year to get started.</p>
            </div>
          ) : (
            <div className="table-container">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>From</th>
                    <th>To</th>
                    <th>Current</th>
                    <th>Students</th>
                    <th>Teachers</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((item) => (
                    <tr key={item._id}>
                      <td style={{ color: 'var(--text-primary)', fontWeight: 500 }}>{item.name}</td>
                      <td>{formatDate(item.fromYear)}</td>
                      <td>{formatDate(item.toYear)}</td>
                      <td>{item.isCurrent ? <span className="badge badge-success">Yes</span> : <span className="badge badge-muted">No</span>}</td>
                      <td>{item.students?.length || 0}</td>
                      <td>{item.teachers?.length || 0}</td>
                      <td>
                        <div className="table-actions">
                          <button className="btn btn-sm btn-ghost" onClick={() => openEdit(item)}><Pencil size={14} /></button>
                          <button className="btn btn-sm btn-ghost text-danger" onClick={() => setConfirmDelete(item._id)}><Trash2 size={14} /></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h2 className="modal-title">{editing ? 'Edit' : 'Create'} Academic Year</h2>
              <button className="modal-close" onClick={() => setShowModal(false)}><X size={18} /></button>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="modal-body">
                <div className="form-group">
                  <label className="form-label">Name</label>
                  <input className="form-input" placeholder="e.g. 2024-2025" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
                </div>
                <div className="form-grid">
                  <div className="form-group">
                    <label className="form-label">From Date</label>
                    <input className="form-input" type="date" value={formData.fromYear} onChange={e => setFormData({...formData, fromYear: e.target.value})} />
                  </div>
                  <div className="form-group">
                    <label className="form-label">To Date</label>
                    <input className="form-input" type="date" value={formData.toYear} onChange={e => setFormData({...formData, toYear: e.target.value})} />
                  </div>
                </div>
              </div>
              <div className="modal-footer">
                <button type="button" className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary" disabled={submitting}>
                  {submitting ? <Loader2 size={16} className="spin-icon" /> : null}
                  {editing ? 'Update' : 'Create'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {confirmDelete && (
        <div className="modal-overlay" onClick={() => setConfirmDelete(null)}>
          <div className="modal" onClick={e => e.stopPropagation()} style={{ maxWidth: 400 }}>
            <div className="modal-body">
              <div className="confirm-dialog">
                <div className="confirm-dialog-icon"><Trash2 size={24} /></div>
                <h3 className="confirm-dialog-title">Delete Academic Year?</h3>
                <p className="confirm-dialog-text">This action cannot be undone.</p>
                <div className="confirm-dialog-actions">
                  <button className="btn btn-secondary" onClick={() => setConfirmDelete(null)}>Cancel</button>
                  <button className="btn btn-danger" onClick={() => handleDelete(confirmDelete)}>Delete</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AcademicYears;
