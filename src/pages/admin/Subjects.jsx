import { useState, useEffect } from 'react';
import { getSubjects, createSubject, updateSubject, deleteSubject, getPrograms } from '../../api/academicApi';
import { Plus, Search, BookMarked, Loader2, X, Pencil, Trash2 } from 'lucide-react';
import toast from 'react-hot-toast';

const Subjects = () => {
  const [items, setItems] = useState([]);
  const [programs, setPrograms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [formData, setFormData] = useState({ name: '', description: '', duration: '', programId: '' });
  const [submitting, setSubmitting] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(null);

  const fetchData = async () => {
    try {
      const [subRes, progRes] = await Promise.all([getSubjects(), getPrograms()]);
      if (subRes.data?.status === 'success') setItems(Array.isArray(subRes.data.data) ? subRes.data.data : []);
      if (progRes.data?.status === 'success') setPrograms(Array.isArray(progRes.data.data) ? progRes.data.data : []);
    } catch (err) { console.error(err); }
    finally { setLoading(false); }
  };

  useEffect(() => { fetchData(); }, []);

  const openCreate = () => { setEditing(null); setFormData({ name: '', description: '', duration: '', programId: programs[0]?._id || '' }); setShowModal(true); };
  const openEdit = (item) => { setEditing(item); setFormData({ name: item.name, description: item.description || '', duration: item.duration || '', programId: '' }); setShowModal(true); };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.description) { toast.error('Name and description required'); return; }
    setSubmitting(true);
    try {
      if (editing) { await updateSubject(editing._id, { name: formData.name, description: formData.description, duration: formData.duration }); toast.success('Subject updated'); }
      else {
        if (!formData.programId) { toast.error('Select a program'); setSubmitting(false); return; }
        await createSubject(formData.programId, { name: formData.name, description: formData.description, duration: formData.duration });
        toast.success('Subject created');
      }
      setShowModal(false); fetchData();
    } catch (err) { toast.error(err.response?.data?.message || 'Operation failed'); }
    finally { setSubmitting(false); }
  };

  const handleDelete = async (id) => {
    try { await deleteSubject(id); toast.success('Subject deleted'); setConfirmDelete(null); fetchData(); }
    catch (err) { toast.error('Delete failed'); }
  };

  const filtered = items.filter(i => i.name?.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="animate-fade-in">
      <div className="page-header">
        <div><h1 className="page-title">Subjects</h1><p className="page-subtitle">Manage course subjects</p></div>
        <button className="btn btn-primary" onClick={openCreate}><Plus size={16} /> Add Subject</button>
      </div>
      <div className="card"><div className="card-body">
        <div className="table-toolbar">
          <div className="table-search"><Search size={16} className="search-icon" /><input placeholder="Search..." value={search} onChange={e => setSearch(e.target.value)} /></div>
          <span className="text-sm text-muted">{filtered.length} record{filtered.length !== 1 ? 's' : ''}</span>
        </div>
        {loading ? (
          <div style={{display:'flex',flexDirection:'column',gap:8}}>{[1,2,3].map(i=><div key={i} className="skeleton" style={{height:48}}/>)}</div>
        ) : filtered.length === 0 ? (
          <div className="empty-state"><BookMarked size={48} className="empty-state-icon" /><h3 className="empty-state-title">No subjects</h3><p className="empty-state-text">Create your first subject.</p></div>
        ) : (
          <div className="table-container"><table className="data-table"><thead><tr><th>Name</th><th>Description</th><th>Duration</th><th>Actions</th></tr></thead>
          <tbody>{filtered.map(item => (
            <tr key={item._id}>
              <td style={{color:'var(--text-primary)',fontWeight:500}}>{item.name}</td>
              <td>{item.description}</td>
              <td>{item.duration}</td>
              <td><div className="table-actions">
                <button className="btn btn-sm btn-ghost" onClick={() => openEdit(item)}><Pencil size={14} /></button>
                <button className="btn btn-sm btn-ghost text-danger" onClick={() => setConfirmDelete(item._id)}><Trash2 size={14} /></button>
              </div></td>
            </tr>
          ))}</tbody></table></div>
        )}
      </div></div>

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}><div className="modal" onClick={e=>e.stopPropagation()}>
          <div className="modal-header"><h2 className="modal-title">{editing ? 'Edit' : 'Create'} Subject</h2><button className="modal-close" onClick={() => setShowModal(false)}><X size={18}/></button></div>
          <form onSubmit={handleSubmit}><div className="modal-body">
            {!editing && (
              <div className="form-group">
                <label className="form-label">Program</label>
                <select className="form-select" value={formData.programId} onChange={e=>setFormData({...formData,programId:e.target.value})}>
                  <option value="">Select program</option>
                  {programs.map(p => <option key={p._id} value={p._id}>{p.name}</option>)}
                </select>
              </div>
            )}
            <div className="form-group"><label className="form-label">Name</label><input className="form-input" placeholder="e.g. Mathematics" value={formData.name} onChange={e=>setFormData({...formData,name:e.target.value})} /></div>
            <div className="form-group"><label className="form-label">Description</label><input className="form-input" placeholder="Describe this subject" value={formData.description} onChange={e=>setFormData({...formData,description:e.target.value})} /></div>
            <div className="form-group"><label className="form-label">Duration</label><input className="form-input" placeholder="e.g. 3 months" value={formData.duration} onChange={e=>setFormData({...formData,duration:e.target.value})} /></div>
          </div><div className="modal-footer">
            <button type="button" className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
            <button type="submit" className="btn btn-primary" disabled={submitting}>{submitting ? <Loader2 size={16} className="spin-icon"/> : null} {editing ? 'Update' : 'Create'}</button>
          </div></form>
        </div></div>
      )}

      {confirmDelete && (
        <div className="modal-overlay" onClick={()=>setConfirmDelete(null)}><div className="modal" onClick={e=>e.stopPropagation()} style={{maxWidth:400}}><div className="modal-body"><div className="confirm-dialog">
          <div className="confirm-dialog-icon"><Trash2 size={24}/></div><h3 className="confirm-dialog-title">Delete Subject?</h3><p className="confirm-dialog-text">This action cannot be undone.</p>
          <div className="confirm-dialog-actions"><button className="btn btn-secondary" onClick={()=>setConfirmDelete(null)}>Cancel</button><button className="btn btn-danger" onClick={()=>handleDelete(confirmDelete)}>Delete</button></div>
        </div></div></div></div>
      )}
    </div>
  );
};

export default Subjects;
