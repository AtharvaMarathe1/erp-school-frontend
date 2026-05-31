import { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { getStudentProfile, updateStudentProfile } from '../../api/studentApi';
import { getInitials, formatDate, getUserStatus, getStatusColor } from '../../utils/helpers';
import { Loader2, Save } from 'lucide-react';
import toast from 'react-hot-toast';

const StudentProfile = () => {
  const { user, login, token } = useAuth();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [formData, setFormData] = useState({ email: '', name: '' });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await getStudentProfile();
        if (res.data?.status === 'success') {
          setProfile(res.data.data);
          setFormData({ name: res.data.data.name, email: res.data.data.email });
        }
      } catch (err) { console.error(err); }
      finally { setLoading(false); }
    };
    fetchProfile();
  }, []);

  const handleSave = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await updateStudentProfile(formData);
      const updatedUser = { ...user, name: formData.name, email: formData.email };
      login(updatedUser, token);
      toast.success('Profile updated');
      setEditing(false);
    } catch (err) { toast.error(err.response?.data?.message || 'Update failed'); }
    finally { setSubmitting(false); }
  };

  if (loading) return <div className="animate-fade-in"><div className="skeleton skeleton-card" style={{height:200}} /></div>;

  const status = profile ? getUserStatus(profile) : 'Active';

  return (
    <div className="animate-fade-in">
      <div className="page-header">
        <div><h1 className="page-title">My Profile</h1><p className="page-subtitle">View and manage your student profile</p></div>
        {!editing && <button className="btn btn-primary" onClick={() => setEditing(true)}>Edit Profile</button>}
      </div>

      <div className="profile-header">
        <div className="avatar avatar-xl">{getInitials(profile?.name)}</div>
        <div className="profile-info">
          <h2>{profile?.name}</h2>
          <p>{profile?.email}</p>
          <div style={{display:'flex',gap:8,marginTop:4}}>
            <span className="badge badge-primary">Student</span>
            <span className={`badge ${getStatusColor(status)}`}>{status}</span>
          </div>
        </div>
      </div>

      {editing ? (
        <div className="card"><div className="card-body">
          <form onSubmit={handleSave} style={{display:'flex',flexDirection:'column',gap:'var(--space-4)'}}>
            <div className="form-grid">
              <div className="form-group"><label className="form-label">Name</label><input className="form-input" value={formData.name} onChange={e=>setFormData({...formData,name:e.target.value})} /></div>
              <div className="form-group"><label className="form-label">Email</label><input className="form-input" type="email" value={formData.email} onChange={e=>setFormData({...formData,email:e.target.value})} /></div>
            </div>
            <div style={{display:'flex',gap:'var(--space-3)',justifyContent:'flex-end'}}>
              <button type="button" className="btn btn-secondary" onClick={() => setEditing(false)}>Cancel</button>
              <button type="submit" className="btn btn-primary" disabled={submitting}>{submitting ? <Loader2 size={16} className="spin-icon" /> : <Save size={16} />} Save</button>
            </div>
          </form>
        </div></div>
      ) : (
        <div className="profile-details">
          <div className="profile-detail-item"><span className="profile-detail-label">Full Name</span><span className="profile-detail-value">{profile?.name}</span></div>
          <div className="profile-detail-item"><span className="profile-detail-label">Email</span><span className="profile-detail-value">{profile?.email}</span></div>
          <div className="profile-detail-item"><span className="profile-detail-label">Student ID</span><span className="profile-detail-value">{profile?.studentId}</span></div>
          <div className="profile-detail-item"><span className="profile-detail-label">Date Admitted</span><span className="profile-detail-value">{formatDate(profile?.dateAdmitted)}</span></div>
          <div className="profile-detail-item"><span className="profile-detail-label">Exam Results</span><span className="profile-detail-value">{profile?.examResults?.length || 0}</span></div>
          <div className="profile-detail-item"><span className="profile-detail-label">Status</span><span className="profile-detail-value"><span className={`badge ${getStatusColor(status)}`}>{status}</span></span></div>
        </div>
      )}
    </div>
  );
};

export default StudentProfile;
