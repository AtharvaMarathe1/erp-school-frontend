import { useState, useEffect } from 'react';
import { getQuestions, createQuestion, updateQuestion, getExams } from '../../api/examApi';
import { Plus, Search, FileQuestion, Loader2, X, Pencil } from 'lucide-react';
import toast from 'react-hot-toast';

const QuestionBank = () => {
  const [questions, setQuestions] = useState([]);
  const [exams, setExams] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [formData, setFormData] = useState({
    examId: '', question: '', optionA: '', optionB: '', optionC: '', optionD: '', correctAnswer: '',
  });
  const [submitting, setSubmitting] = useState(false);

  const fetchData = async () => {
    try {
      const [qRes, eRes] = await Promise.all([getQuestions(), getExams()]);
      if (qRes.data?.status === 'success') setQuestions(Array.isArray(qRes.data.data) ? qRes.data.data : []);
      if (eRes.data?.status === 'success') setExams(Array.isArray(eRes.data.data) ? eRes.data.data : []);
    } catch (err) { console.error(err); }
    finally { setLoading(false); }
  };

  useEffect(() => { fetchData(); }, []);

  const openCreate = () => {
    setEditing(null);
    setFormData({ examId: exams[0]?._id || '', question: '', optionA: '', optionB: '', optionC: '', optionD: '', correctAnswer: '' });
    setShowModal(true);
  };

  const openEdit = (q) => {
    setEditing(q);
    setFormData({ examId: '', question: q.question, optionA: q.optionA, optionB: q.optionB, optionC: q.optionC, optionD: q.optionD, correctAnswer: q.correctAnswer });
    setShowModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.question || !formData.optionA || !formData.optionB || !formData.optionC || !formData.optionD || !formData.correctAnswer) {
      toast.error('All fields are required'); return;
    }
    setSubmitting(true);
    try {
      const payload = { question: formData.question, optionA: formData.optionA, optionB: formData.optionB, optionC: formData.optionC, optionD: formData.optionD, correctAnswer: formData.correctAnswer };
      if (editing) { await updateQuestion(editing._id, payload); toast.success('Question updated'); }
      else {
        if (!formData.examId) { toast.error('Select an exam'); setSubmitting(false); return; }
        await createQuestion(formData.examId, payload); toast.success('Question created');
      }
      setShowModal(false); fetchData();
    } catch (err) { toast.error(err.response?.data?.message || 'Operation failed'); }
    finally { setSubmitting(false); }
  };

  const filtered = questions.filter(q =>
    q.question?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="animate-fade-in">
      <div className="page-header">
        <div><h1 className="page-title">Question Bank</h1><p className="page-subtitle">Manage exam questions</p></div>
        <button className="btn btn-primary" onClick={openCreate}><Plus size={16} /> Add Question</button>
      </div>

      <div className="card"><div className="card-body">
        <div className="table-toolbar">
          <div className="table-search"><Search size={16} className="search-icon" /><input placeholder="Search questions..." value={search} onChange={e => setSearch(e.target.value)} /></div>
          <span className="text-sm text-muted">{filtered.length} question{filtered.length !== 1 ? 's' : ''}</span>
        </div>

        {loading ? (
          <div style={{display:'flex',flexDirection:'column',gap:8}}>{[1,2,3].map(i=><div key={i} className="skeleton" style={{height:48}} />)}</div>
        ) : filtered.length === 0 ? (
          <div className="empty-state"><FileQuestion size={48} className="empty-state-icon" /><h3 className="empty-state-title">No questions yet</h3><p className="empty-state-text">Create your first question.</p></div>
        ) : (
          <div className="table-container"><table className="data-table"><thead><tr>
            <th>Question</th><th>Option A</th><th>Option B</th><th>Option C</th><th>Option D</th><th>Answer</th><th>Actions</th>
          </tr></thead>
          <tbody>{filtered.map(q => (
            <tr key={q._id}>
              <td style={{color:'var(--text-primary)',fontWeight:500,maxWidth:250,whiteSpace:'nowrap',overflow:'hidden',textOverflow:'ellipsis'}}>{q.question}</td>
              <td>{q.optionA}</td><td>{q.optionB}</td><td>{q.optionC}</td><td>{q.optionD}</td>
              <td><span className="badge badge-success">{q.correctAnswer}</span></td>
              <td><button className="btn btn-sm btn-ghost" onClick={() => openEdit(q)}><Pencil size={14} /></button></td>
            </tr>
          ))}</tbody></table></div>
        )}
      </div></div>

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}><div className="modal modal-lg" onClick={e=>e.stopPropagation()}>
          <div className="modal-header"><h2 className="modal-title">{editing ? 'Edit' : 'Add'} Question</h2><button className="modal-close" onClick={() => setShowModal(false)}><X size={18}/></button></div>
          <form onSubmit={handleSubmit}><div className="modal-body">
            {!editing && (
              <div className="form-group"><label className="form-label">Exam</label>
                <select className="form-select" value={formData.examId} onChange={e=>setFormData({...formData,examId:e.target.value})}>
                  <option value="">Select exam</option>
                  {exams.map(ex => <option key={ex._id} value={ex._id}>{ex.name}</option>)}
                </select>
              </div>
            )}
            <div className="form-group"><label className="form-label">Question</label><textarea className="form-input" rows={3} placeholder="Enter your question" value={formData.question} onChange={e=>setFormData({...formData,question:e.target.value})} style={{resize:'vertical',minHeight:80}} /></div>
            <div className="form-grid">
              <div className="form-group"><label className="form-label">Option A</label><input className="form-input" value={formData.optionA} onChange={e=>setFormData({...formData,optionA:e.target.value})} /></div>
              <div className="form-group"><label className="form-label">Option B</label><input className="form-input" value={formData.optionB} onChange={e=>setFormData({...formData,optionB:e.target.value})} /></div>
              <div className="form-group"><label className="form-label">Option C</label><input className="form-input" value={formData.optionC} onChange={e=>setFormData({...formData,optionC:e.target.value})} /></div>
              <div className="form-group"><label className="form-label">Option D</label><input className="form-input" value={formData.optionD} onChange={e=>setFormData({...formData,optionD:e.target.value})} /></div>
            </div>
            <div className="form-group"><label className="form-label">Correct Answer</label>
              <select className="form-select" value={formData.correctAnswer} onChange={e=>setFormData({...formData,correctAnswer:e.target.value})}>
                <option value="">Select correct answer</option>
                <option value={formData.optionA || 'A'}>A: {formData.optionA || '—'}</option>
                <option value={formData.optionB || 'B'}>B: {formData.optionB || '—'}</option>
                <option value={formData.optionC || 'C'}>C: {formData.optionC || '—'}</option>
                <option value={formData.optionD || 'D'}>D: {formData.optionD || '—'}</option>
              </select>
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

export default QuestionBank;
