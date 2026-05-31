import { useState, useEffect } from 'react';
import { getExams, createExam, updateExam } from '../../api/examApi';
import { Plus, Search, ClipboardList, Loader2, X, Pencil } from 'lucide-react';
import { formatDate, getStatusColor } from '../../utils/helpers';
import toast from 'react-hot-toast';

const ExamManagement = () => {
  const [exams, setExams] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [formData, setFormData] = useState({
    name: '', description: '', subject: '', program: '', classLevel: '',
    academicTerm: '', academicYear: '', passMark: '50', totalMark: '100',
    duration: '30 minutes', examDate: '', examTime: '', examType: 'Quiz', examStatus: 'pending',
  });
  const [submitting, setSubmitting] = useState(false);

  const fetchData = async () => {
    try {
      const res = await getExams();
      if (res.data?.status === 'success') setExams(Array.isArray(res.data.data) ? res.data.data : []);
    } catch (err) { console.error(err); }
    finally { setLoading(false); }
  };

  useEffect(() => { fetchData(); }, []);

  const openCreate = () => {
    setEditing(null);
    setFormData({ name: '', description: '', subject: '', program: '', classLevel: '', academicTerm: '', academicYear: '', passMark: '50', totalMark: '100', duration: '30 minutes', examDate: '', examTime: '', examType: 'Quiz', examStatus: 'pending' });
    setShowModal(true);
  };

  const openEdit = (exam) => {
    setEditing(exam);
    setFormData({
      name: exam.name || '', description: exam.description || '',
      subject: exam.subject?._id || exam.subject || '',
      program: exam.program?._id || exam.program || '',
      classLevel: exam.classLevel?._id || exam.classLevel || '',
      academicTerm: exam.academicTerm?._id || exam.academicTerm || '',
      academicYear: exam.academicYear?._id || exam.academicYear || '',
      passMark: String(exam.passMark || 50), totalMark: String(exam.totalMark || 100),
      duration: exam.duration || '30 minutes',
      examDate: exam.examDate ? new Date(exam.examDate).toISOString().split('T')[0] : '',
      examTime: exam.examTime || '', examType: exam.examType || 'Quiz', examStatus: exam.examStatus || 'pending',
    });
    setShowModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.description) { toast.error('Name and description are required'); return; }
    setSubmitting(true);
    try {
      const payload = { ...formData, passMark: Number(formData.passMark), totalMark: Number(formData.totalMark) };
      if (editing) { await updateExam(editing._id, payload); toast.success('Exam updated'); }
      else { await createExam(payload); toast.success('Exam created'); }
      setShowModal(false); fetchData();
    } catch (err) { toast.error(err.response?.data?.message || 'Operation failed'); }
    finally { setSubmitting(false); }
  };

  const filtered = exams.filter(e =>
    e.name?.toLowerCase().includes(search.toLowerCase()) ||
    e.examType?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="animate-fade-in">
      <div className="page-header">
        <div><h1 className="page-title">Exam Management</h1><p className="page-subtitle">Create and manage exams</p></div>
        <button className="btn btn-primary" onClick={openCreate}><Plus size={16} /> Create Exam</button>
      </div>

      <div className="card"><div className="card-body">
        <div className="table-toolbar">
          <div className="table-search"><Search size={16} className="search-icon" /><input placeholder="Search exams..." value={search} onChange={e => setSearch(e.target.value)} /></div>
          <span className="text-sm text-muted">{filtered.length} exam{filtered.length !== 1 ? 's' : ''}</span>
        </div>

        {loading ? (
          <div style={{display:'flex',flexDirection:'column',gap:8}}>{[1,2,3].map(i=><div key={i} className="skeleton" style={{height:48}} />)}</div>
        ) : filtered.length === 0 ? (
          <div className="empty-state"><ClipboardList size={48} className="empty-state-icon" /><h3 className="empty-state-title">No exams yet</h3><p className="empty-state-text">Create your first exam to get started.</p></div>
        ) : (
          <div className="table-container"><table className="data-table"><thead><tr>
            <th>Name</th><th>Type</th><th>Duration</th><th>Pass Mark</th><th>Total</th><th>Questions</th><th>Status</th><th>Date</th><th>Actions</th>
          </tr></thead>
          <tbody>{filtered.map(exam => (
            <tr key={exam._id}>
              <td style={{color:'var(--text-primary)',fontWeight:500}}>{exam.name}</td>
              <td>{exam.examType}</td>
              <td>{exam.duration}</td>
              <td>{exam.passMark}</td>
              <td>{exam.totalMark}</td>
              <td>{exam.questions?.length || 0}</td>
              <td><span className={`badge ${getStatusColor(exam.examStatus)}`}>{exam.examStatus}</span></td>
              <td>{formatDate(exam.examDate)}</td>
              <td><button className="btn btn-sm btn-ghost" onClick={() => openEdit(exam)}><Pencil size={14} /></button></td>
            </tr>
          ))}</tbody></table></div>
        )}
      </div></div>

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}><div className="modal modal-lg" onClick={e=>e.stopPropagation()}>
          <div className="modal-header"><h2 className="modal-title">{editing ? 'Edit' : 'Create'} Exam</h2><button className="modal-close" onClick={() => setShowModal(false)}><X size={18}/></button></div>
          <form onSubmit={handleSubmit}><div className="modal-body">
            <div className="form-group"><label className="form-label">Exam Name</label><input className="form-input" placeholder="e.g. Midterm Math Exam" value={formData.name} onChange={e=>setFormData({...formData,name:e.target.value})} /></div>
            <div className="form-group"><label className="form-label">Description</label><input className="form-input" placeholder="Describe this exam" value={formData.description} onChange={e=>setFormData({...formData,description:e.target.value})} /></div>
            <div className="form-grid">
              <div className="form-group"><label className="form-label">Exam Type</label>
                <select className="form-select" value={formData.examType} onChange={e=>setFormData({...formData,examType:e.target.value})}>
                  <option>Quiz</option><option>Midterm</option><option>Final</option>
                </select>
              </div>
              <div className="form-group"><label className="form-label">Status</label>
                <select className="form-select" value={formData.examStatus} onChange={e=>setFormData({...formData,examStatus:e.target.value})}>
                  <option value="pending">Pending</option><option value="live">Live</option>
                </select>
              </div>
            </div>
            <div className="form-grid">
              <div className="form-group"><label className="form-label">Pass Mark</label><input className="form-input" type="number" value={formData.passMark} onChange={e=>setFormData({...formData,passMark:e.target.value})} /></div>
              <div className="form-group"><label className="form-label">Total Mark</label><input className="form-input" type="number" value={formData.totalMark} onChange={e=>setFormData({...formData,totalMark:e.target.value})} /></div>
            </div>
            <div className="form-grid">
              <div className="form-group"><label className="form-label">Duration</label><input className="form-input" placeholder="e.g. 30 minutes" value={formData.duration} onChange={e=>setFormData({...formData,duration:e.target.value})} /></div>
              <div className="form-group"><label className="form-label">Exam Date</label><input className="form-input" type="date" value={formData.examDate} onChange={e=>setFormData({...formData,examDate:e.target.value})} /></div>
              <div className="form-group"><label className="form-label">Exam Time</label><input className="form-input" placeholder="e.g. 10:00 AM" value={formData.examTime} onChange={e=>setFormData({...formData,examTime:e.target.value})} /></div>
            </div>
            <p className="text-xs text-muted" style={{marginTop: 4}}>Note: Subject, Program, Class Level, Academic Term/Year IDs need to be entered if creating a new exam. These are auto-filled when editing.</p>
            <div className="form-grid">
              <div className="form-group"><label className="form-label">Subject ID</label><input className="form-input" placeholder="MongoDB ObjectId" value={formData.subject} onChange={e=>setFormData({...formData,subject:e.target.value})} /></div>
              <div className="form-group"><label className="form-label">Program ID</label><input className="form-input" placeholder="MongoDB ObjectId" value={formData.program} onChange={e=>setFormData({...formData,program:e.target.value})} /></div>
              <div className="form-group"><label className="form-label">Class Level ID</label><input className="form-input" placeholder="MongoDB ObjectId" value={formData.classLevel} onChange={e=>setFormData({...formData,classLevel:e.target.value})} /></div>
              <div className="form-group"><label className="form-label">Academic Term ID</label><input className="form-input" placeholder="MongoDB ObjectId" value={formData.academicTerm} onChange={e=>setFormData({...formData,academicTerm:e.target.value})} /></div>
              <div className="form-group"><label className="form-label">Academic Year ID</label><input className="form-input" placeholder="MongoDB ObjectId" value={formData.academicYear} onChange={e=>setFormData({...formData,academicYear:e.target.value})} /></div>
            </div>
          </div><div className="modal-footer">
            <button type="button" className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
            <button type="submit" className="btn btn-primary" disabled={submitting}>{submitting ? <Loader2 size={16} className="spin-icon"/> : null} {editing ? 'Update' : 'Create'}</button>
          </div></form>
        </div></div>
      )}
    </div>
  );
};

export default ExamManagement;
