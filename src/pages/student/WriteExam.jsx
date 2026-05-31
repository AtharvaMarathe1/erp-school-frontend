import { useState, useEffect, useCallback, useRef } from 'react';
import { getExams, getExamById } from '../../api/examApi';
import { writeExam } from '../../api/studentApi';
import { Clock, ChevronRight, ChevronLeft, Send, CheckCircle, XCircle, ClipboardList, Calendar, Timer } from 'lucide-react';
import { formatDate } from '../../utils/helpers';
import toast from 'react-hot-toast';
import './student.css';

const WriteExam = () => {
  const [exams, setExams] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeExam, setActiveExam] = useState(null);
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState(null);
  const [timeLeft, setTimeLeft] = useState(0);
  const timerRef = useRef(null);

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

  const startExam = async (examId) => {
    try {
      const res = await getExamById(examId);
      if (res.data?.status === 'success') {
        const exam = res.data.data;
        setActiveExam(exam);
        setCurrentQ(0);
        setAnswers({});
        setResult(null);
        // Parse duration (e.g. "30 minutes")
        const mins = parseInt(exam.duration) || 30;
        setTimeLeft(mins * 60);
      }
    } catch (err) { toast.error('Failed to load exam'); }
  };

  // Timer
  useEffect(() => {
    if (activeExam && timeLeft > 0) {
      timerRef.current = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) { clearInterval(timerRef.current); return 0; }
          return prev - 1;
        });
      }, 1000);
      return () => clearInterval(timerRef.current);
    }
  }, [activeExam, timeLeft > 0]);

  const formatTime = (secs) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const handleAnswer = (questionId, answer) => {
    setAnswers(prev => ({ ...prev, [questionId]: answer }));
  };

  const handleSubmit = async () => {
    setSubmitting(true);
    clearInterval(timerRef.current);
    try {
      const answeredQuestions = Object.entries(answers).map(([questionId, answer]) => ({
        questionId,
        answer,
      }));
      const res = await writeExam(activeExam._id, { answers: answeredQuestions });
      if (res.data?.status === 'success') {
        setResult(res.data.data);
        toast.success('Exam submitted successfully!');
      }
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to submit exam');
    } finally { setSubmitting(false); }
  };

  // Show result
  if (result) {
    return (
      <div className="animate-fade-in">
        <div className="exam-container">
          <div className="result-card">
            <CheckCircle size={56} style={{margin:'0 auto',color: result.status === 'passed' ? 'var(--emerald-400)' : 'var(--rose-400)'}} />
            <h2 style={{marginTop:'var(--space-4)',fontSize:'var(--font-xl)'}}>Exam Completed!</h2>
            <div className={`result-score ${result.status}`}>
              {result.score} / {result.passMark}
            </div>
            <div style={{display:'flex',gap:'var(--space-3)',justifyContent:'center',flexWrap:'wrap'}}>
              <span className={`badge ${result.status === 'passed' ? 'badge-success' : 'badge-danger'}`} style={{fontSize:'var(--font-sm)',padding:'4px 16px'}}>{result.status?.toUpperCase()}</span>
              <span className={`badge ${result.remarks === 'Excellent' ? 'badge-success' : result.remarks === 'Good' ? 'badge-info' : 'badge-warning'}`} style={{fontSize:'var(--font-sm)',padding:'4px 16px'}}>{result.remarks}</span>
            </div>
            <div className="result-details">
              <div className="profile-detail-item"><span className="profile-detail-label">Grade</span><span className="profile-detail-value">{result.grade}%</span></div>
              <div className="profile-detail-item"><span className="profile-detail-label">Score</span><span className="profile-detail-value">{result.score}</span></div>
              <div className="profile-detail-item"><span className="profile-detail-label">Pass Mark</span><span className="profile-detail-value">{result.passMark}</span></div>
            </div>
            <button className="btn btn-primary" style={{marginTop:'var(--space-6)'}} onClick={() => { setActiveExam(null); setResult(null); }}>
              Back to Exams
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Show exam questions
  if (activeExam) {
    const questions = activeExam.questions || [];
    const question = questions[currentQ];
    const progress = questions.length > 0 ? ((currentQ + 1) / questions.length) * 100 : 0;
    const timerClass = timeLeft < 60 ? 'danger' : timeLeft < 300 ? 'warning' : '';

    if (questions.length === 0) {
      return (
        <div className="animate-fade-in exam-container">
          <div className="empty-state"><ClipboardList size={48} className="empty-state-icon" /><h3 className="empty-state-title">No questions</h3><p className="empty-state-text">This exam has no questions yet.</p>
          <button className="btn btn-secondary" style={{marginTop:'var(--space-4)'}} onClick={() => setActiveExam(null)}>Back</button></div>
        </div>
      );
    }

    return (
      <div className="animate-fade-in">
        <div className="exam-container">
          <div className="exam-header">
            <div>
              <h2 style={{fontSize:'var(--font-lg)',fontWeight:600}}>{activeExam.name}</h2>
              <p className="text-sm text-muted">Question {currentQ + 1} of {questions.length}</p>
            </div>
            <div className={`exam-timer ${timerClass}`}>
              <Clock size={18} /> {formatTime(timeLeft)}
            </div>
          </div>

          <div className="exam-progress"><div className="exam-progress-bar" style={{ width: `${progress}%` }} /></div>

          <div className="question-card">
            <div className="question-number">Question {currentQ + 1}</div>
            <div className="question-text">{question?.question}</div>
            <div className="option-list">
              {['optionA', 'optionB', 'optionC', 'optionD'].map((opt, i) => (
                <label key={opt} className={`option-item ${answers[question._id] === question[opt] ? 'selected' : ''}`}>
                  <input type="radio" name={`q-${question._id}`} checked={answers[question._id] === question[opt]} onChange={() => handleAnswer(question._id, question[opt])} />
                  <span className="option-label"><strong>{String.fromCharCode(65 + i)}.</strong> {question[opt]}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="exam-nav">
            <button className="btn btn-secondary" disabled={currentQ === 0} onClick={() => setCurrentQ(currentQ - 1)}>
              <ChevronLeft size={16} /> Previous
            </button>
            {currentQ < questions.length - 1 ? (
              <button className="btn btn-primary" onClick={() => setCurrentQ(currentQ + 1)}>
                Next <ChevronRight size={16} />
              </button>
            ) : (
              <button className="btn btn-success" onClick={handleSubmit} disabled={submitting}>
                <Send size={16} /> {submitting ? 'Submitting...' : 'Submit Exam'}
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  // Exam list
  return (
    <div className="animate-fade-in">
      <div className="page-header">
        <div><h1 className="page-title">My Exams</h1><p className="page-subtitle">Available exams for you</p></div>
      </div>

      {loading ? (
        <div className="exam-list">{[1,2,3].map(i => <div key={i} className="skeleton skeleton-card" />)}</div>
      ) : exams.length === 0 ? (
        <div className="card"><div className="card-body"><div className="empty-state">
          <ClipboardList size={48} className="empty-state-icon" />
          <h3 className="empty-state-title">No exams available</h3>
          <p className="empty-state-text">Check back later for new exams.</p>
        </div></div></div>
      ) : (
        <div className="exam-list stagger-children">
          {exams.map(exam => (
            <div key={exam._id} className="exam-list-card">
              <div className="exam-list-card-header">
                <h3 className="exam-list-card-title">{exam.name}</h3>
                <span className={`badge ${exam.examStatus === 'live' ? 'badge-success' : 'badge-warning'}`}>{exam.examStatus}</span>
              </div>
              <p className="text-sm text-muted mb-2">{exam.description}</p>
              <div className="exam-list-card-meta">
                <span><ClipboardList size={13} /> {exam.examType}</span>
                <span><Timer size={13} /> {exam.duration}</span>
                <span><Calendar size={13} /> {formatDate(exam.examDate)}</span>
              </div>
              <button className="btn btn-primary w-full" onClick={() => startExam(exam._id)}>
                Start Exam
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default WriteExam;
