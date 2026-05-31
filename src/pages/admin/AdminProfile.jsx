import { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { getAdminProfile, updateAdmin } from '../../api/adminApi';
import { getInitials, formatDate } from '../../utils/helpers';
import { Loader2, Save } from 'lucide-react';
import toast from 'react-hot-toast';

const AdminProfile = () => {
  const { user, login, token } = useAuth();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await getAdminProfile();
        if (res.data?.status === 'success') {
          setProfile(res.data.data);
          setFormData({ name: res.data.data.name, email: res.data.data.email, password: '' });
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
      const payload = { name: formData.name, email: formData.email };
      if (formData.password) payload.password = formData.password;
      const res = await updateAdmin(user._id, payload);
      if (res.data?.status === 'success') {
        const updatedUser = { ...user, name: formData.name, email: formData.email };
        login(updatedUser, token);
        toast.success('Profile updated');
        setEditing(false);
        setProfile(res.data.data);
      }
    } catch (err) { toast.error(err.response?.data?.message || 'Update failed'); }
    finally { setSubmitting(false); }
  };

  if (loading) {
    return <div className="animate-fade-in"><div className="skeleton skeleton-card" style={{height: 200}} /></div>;
  }

  return (
    <div className="animate-fade-in">
      <div className="page-header">
        <div><h1 className="page-title">My Profile</h1><p className="page-subtitle">View and manage your admin account</p></div>
        {!editing && (
          <button className="btn btn-primary" onClick={() => setEditing(true)}>Edit Profile</button>
        )}
      </div>

      <div className="profile-header">
        <div className="avatar avatar-xl">{getInitials(profile?.name)}</div>
        <div className="profile-info">
          <h2>{profile?.name}</h2>
          <p>{profile?.email}</p>
          <span className="badge badge-primary" style={{marginTop: 4}}>Admin</span>
        </div>
      </div>

      {editing ? (
        <div className="card"><div className="card-body">
          <form onSubmit={handleSave} style={{display:'flex',flexDirection:'column',gap:'var(--space-4)'}}>
            <div className="form-grid">
              <div className="form-group">
                <label className="form-label">Name</label>
                <input className="form-input" value={formData.name} onChange={e=>setFormData({...formData,name:e.target.value})} />
              </div>
              <div className="form-group">
                <label className="form-label">Email</label>
                <input className="form-input" type="email" value={formData.email} onChange={e=>setFormData({...formData,email:e.target.value})} />
              </div>
              <div className="form-group">
                <label className="form-label">New Password (leave blank to keep)</label>
                <input className="form-input" type="password" placeholder="Enter new password" value={formData.password} onChange={e=>setFormData({...formData,password:e.target.value})} />
              </div>
            </div>
            <div style={{display:'flex',gap:'var(--space-3)',justifyContent:'flex-end'}}>
              <button type="button" className="btn btn-secondary" onClick={() => setEditing(false)}>Cancel</button>
              <button type="submit" className="btn btn-primary" disabled={submitting}>
                {submitting ? <Loader2 size={16} className="spin-icon" /> : <Save size={16} />} Save Changes
              </button>
            </div>
          </form>
        </div></div>
      ) : (
        <div className="profile-details">
          <div className="profile-detail-item"><span className="profile-detail-label">Full Name</span><span className="profile-detail-value">{profile?.name}</span></div>
          <div className="profile-detail-item"><span className="profile-detail-label">Email</span><span className="profile-detail-value">{profile?.email}</span></div>
          <div className="profile-detail-item"><span className="profile-detail-label">Role</span><span className="profile-detail-value">Administrator</span></div>
          <div className="profile-detail-item"><span className="profile-detail-label">Teachers Managed</span><span className="profile-detail-value">{profile?.teachers?.length || 0}</span></div>
          <div className="profile-detail-item"><span className="profile-detail-label">Students Managed</span><span className="profile-detail-value">{profile?.students?.length || 0}</span></div>
          <div className="profile-detail-item"><span className="profile-detail-label">Programs</span><span className="profile-detail-value">{profile?.programs?.length || 0}</span></div>
        </div>
      )}
    </div>
  );
};

export default AdminProfile;
