import { useState, useEffect } from 'react';
import { getExamResults } from '../../api/examApi';
import { getClassLevels } from '../../api/academicApi';
import { Search, BarChart3 } from 'lucide-react';
import { getStatusColor } from '../../utils/helpers';

const ExamResults = () => {
  const [results, setResults] = useState([]);
  const [classLevels, setClassLevels] = useState([]);
  const [selectedClass, setSelectedClass] = useState('');
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState('');
  const [initialLoad, setInitialLoad] = useState(true);

  useEffect(() => {
    const fetchClasses = async () => {
      try {
        const res = await getClassLevels();
        if (res.data?.status === 'success') {
          const data = Array.isArray(res.data.data) ? res.data.data : [];
          setClassLevels(data);
        }
      } catch (err) { console.error(err); }
      finally { setInitialLoad(false); }
    };
    fetchClasses();
  }, []);

  const fetchResults = async (classId) => {
    setLoading(true);
    try {
      const res = await getExamResults(classId);
      if (res.data?.status === 'success') setResults(Array.isArray(res.data.data) ? res.data.data : []);
    } catch (err) { console.error(err); setResults([]); }
    finally { setLoading(false); }
  };

  const handleClassChange = (classId) => {
    setSelectedClass(classId);
    if (classId) fetchResults(classId);
    else setResults([]);
  };

  const filtered = results.filter(r =>
    r.student?.name?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="animate-fade-in">
      <div className="page-header">
        <div><h1 className="page-title">Exam Results</h1><p className="page-subtitle">View student exam results by class</p></div>
      </div>

      <div className="card"><div className="card-body">
        <div className="table-toolbar">
          <div style={{display:'flex',gap:'var(--space-3)',alignItems:'center',flexWrap:'wrap'}}>
            <select className="form-select" style={{maxWidth:250}} value={selectedClass} onChange={e => handleClassChange(e.target.value)}>
              <option value="">Select a class level</option>
              {classLevels.map(cl => <option key={cl._id} value={cl._id}>{cl.name}</option>)}
            </select>
            {selectedClass && (
              <div className="table-search"><Search size={16} className="search-icon" /><input placeholder="Search student..." value={search} onChange={e=>setSearch(e.target.value)} /></div>
            )}
          </div>
          {selectedClass && <span className="text-sm text-muted">{filtered.length} result{filtered.length !== 1 ? 's' : ''}</span>}
        </div>

        {initialLoad ? (
          <div style={{display:'flex',flexDirection:'column',gap:8}}>{[1,2,3].map(i=><div key={i} className="skeleton" style={{height:48}} />)}</div>
        ) : !selectedClass ? (
          <div className="empty-state"><BarChart3 size={48} className="empty-state-icon" /><h3 className="empty-state-title">Select a Class</h3><p className="empty-state-text">Choose a class level to view exam results.</p></div>
        ) : loading ? (
          <div style={{display:'flex',flexDirection:'column',gap:8}}>{[1,2,3].map(i=><div key={i} className="skeleton" style={{height:48}} />)}</div>
        ) : filtered.length === 0 ? (
          <div className="empty-state"><BarChart3 size={48} className="empty-state-icon" /><h3 className="empty-state-title">No results</h3><p className="empty-state-text">No exam results found for this class.</p></div>
        ) : (
          <div className="table-container"><table className="data-table"><thead><tr>
            <th>Student</th><th>Score</th><th>Grade</th><th>Status</th><th>Remarks</th>
          </tr></thead>
          <tbody>{filtered.map(r => (
            <tr key={r._id}>
              <td style={{color:'var(--text-primary)',fontWeight:500}}>{r.student?.name || '—'}</td>
              <td>{r.score} / {r.passMark}</td>
              <td>{r.grade}</td>
              <td><span className={`badge ${getStatusColor(r.status)}`}>{r.status}</span></td>
              <td><span className={`badge ${r.remarks === 'Excellent' ? 'badge-success' : r.remarks === 'Good' ? 'badge-info' : 'badge-warning'}`}>{r.remarks}</span></td>
            </tr>
          ))}</tbody></table></div>
        )}
      </div></div>
    </div>
  );
};

export default ExamResults;
