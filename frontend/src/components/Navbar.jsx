import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';

const Navbar = () => {
    const { user, logout } = useAuth();
    return (
        <nav className="glass" style={{ margin: '1rem', borderRadius: '16px' }}>
            <Link to="/" className="nav-brand">TaskPro</Link>
            <div className="nav-links flex">
                {user && (
                    <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                        {user.email} <span style={{ opacity: 0.5 }}>|</span> <span style={{ textTransform: 'capitalize', color: 'var(--primary)' }}>{user.role}</span>
                    </span>
                )}
                <button className="secondary" onClick={logout} style={{ padding: '0.4em 0.8em', fontSize: '0.9em' }}>Logout</button>
            </div>
        </nav>
    );
};

export default Navbar;
