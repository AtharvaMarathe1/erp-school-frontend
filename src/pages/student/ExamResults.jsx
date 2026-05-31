import { useState, useEffect } from 'react';
import { getExams, checkExamResult } from '../../api/examApi';
import { BarChart3, Search, Eye } from 'lucide-react';
import { getStatusColor } from '../../utils/helpers';
import toast from 'react-hot-toast';
import './student.css';

const StudentExamResults = () => {
  const [exams, setExams] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedResult, setSelectedResult] = useState(null);
  const [checking, setChecking] = useState(null);

  useEffect(() => {
    const fetchExams = async () => {
      try {
        const res = await getExams();
        if (res.data?.status === 'success') setExams(Array.isArray(res.data.data) ? res.data.data : []);
      } catch (err) { console.error(err); }
      finally { setLoading(false); }
    };
    fetchExams();
  }, []);

  const handleCheck = async (examId) => {
    setChecking(examId);
    try {
      const res = await checkExamResult(examId);
      if (res.data?.status === 'success') {
        setSelectedResult(res.data.data);
      }
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not find results');
    } finally { setChecking(null); }
  };

  if (selectedResult) {
    return (
      <div className="animate-fade-in">
        <div className="page-header">
          <div><h1 className="page-title">Exam Result</h1></div>
          <button className="btn btn-secondary" onClick={() => setSelectedResult(null)}>Back to Results</button>
        </div>
        <div className="result-card" style={{maxWidth:600,margin:'0 auto'}}>
          <h2 style={{fontSize:'var(--font-xl)',marginBottom:'var(--space-2)'}}>Your Result</h2>
          <div className={`result-score ${selectedResult.status}`}>
            {selectedResult.score} / {selectedResult.passMark}
          </div>
          <div style={{display:'flex',gap:'var(--space-3)',justifyContent:'center',flexWrap:'wrap',marginBottom:'var(--space-4)'}}>
            <span className={`badge ${selectedResult.status === 'passed' ? 'badge-success' : 'badge-danger'}`} style={{fontSize:'var(--font-sm)',padding:'4px 16px'}}>{selectedResult.status?.toUpperCase()}</span>
            <span className={`badge ${selectedResult.remarks === 'Excellent' ? 'badge-success' : selectedResult.remarks === 'Good' ? 'badge-info' : 'badge-warning'}`} style={{fontSize:'var(--font-sm)',padding:'4px 16px'}}>{selectedResult.remarks}</span>
          </div>
          <div className="result-details">
            <div className="profile-detail-item"><span className="profile-detail-label">Grade</span><span className="profile-detail-value">{selectedResult.grade}%</span></div>
            <div className="profile-detail-item"><span className="profile-detail-label">Score</span><span className="profile-detail-value">{selectedResult.score}</span></div>
            <div className="profile-detail-item"><span className="profile-detail-label">Pass Mark</span><span className="profile-detail-value">{selectedResult.passMark}</span></div>
            {selectedResult.position && <div className="profile-detail-item"><span className="profile-detail-label">Position</span><span className="profile-detail-value">#{selectedResult.position}</span></div>}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="animate-fade-in">
      <div className="page-header">
        <div><h1 className="page-title">Exam Results</h1><p className="page-subtitle">Check your exam results</p></div>
      </div>

      <div className="card"><div className="card-body">
        {loading ? (
          <div style={{display:'flex',flexDirection:'column',gap:8}}>{[1,2,3].map(i=><div key={i} className="skeleton" style={{height:48}} />)}</div>
        ) : exams.length === 0 ? (
          <div className="empty-state"><BarChart3 size={48} className="empty-state-icon" /><h3 className="empty-state-title">No exams</h3><p className="empty-state-text">No exams available to check results.</p></div>
        ) : (
          <div className="table-container"><table className="data-table"><thead><tr>
            <th>Exam</th><th>Type</th><th>Status</th><th>Actions</th>
          </tr></thead>
          <tbody>{exams.map(exam => (
            <tr key={exam._id}>
              <td style={{color:'var(--text-primary)',fontWeight:500}}>{exam.name}</td>
              <td>{exam.examType}</td>
              <td><span className={`badge ${getStatusColor(exam.examStatus)}`}>{exam.examStatus}</span></td>
              <td>
                <button className="btn btn-sm btn-primary" onClick={() => handleCheck(exam._id)} disabled={checking === exam._id}>
                  {checking === exam._id ? 'Checking...' : <><Eye size={14} /> Check Result</>}
                </button>
              </td>
            </tr>
          ))}</tbody></table></div>
        )}
      </div></div>
    </div>
  );
};

export default StudentExamResults;
