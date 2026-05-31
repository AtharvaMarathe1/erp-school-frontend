import { Link } from 'react-router-dom';
import { Home } from 'lucide-react';

const NotFound = () => {
  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      textAlign: 'center',
      padding: '2rem',
    }}>
      <div style={{
        fontSize: '8rem',
        fontWeight: 800,
        lineHeight: 1,
        background: 'linear-gradient(135deg, var(--primary-500), var(--violet-500))',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        marginBottom: '1rem',
      }}>
        404
      </div>
      <h1 style={{ fontSize: 'var(--font-xl)', fontWeight: 600, marginBottom: '0.5rem' }}>
        Page Not Found
      </h1>
      <p style={{ color: 'var(--text-muted)', fontSize: 'var(--font-sm)', marginBottom: '2rem', maxWidth: 400 }}>
        The page you&apos;re looking for doesn&apos;t exist or has been moved.
      </p>
      <Link to="/" className="btn btn-primary">
        <Home size={16} /> Go Home
      </Link>
    </div>
  );
};

export default NotFound;
