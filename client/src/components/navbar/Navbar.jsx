import { Link, useLocation } from 'react-router-dom';
import './Navbar.css';

export default function Navbar() {
    const location = useLocation();
    const isActive = (path) => location.pathname === path;

    return (
        <nav className="navbar">
            <div className="navbar-content">
                <div className="logo">Sam Mathews</div>
                <div className="nav-links">
                    <Link to="/" className={`nav-link ${isActive('/') ? 'active-link' : ''}`}>
                        Home
                    </Link>
                    <Link to="/skills" className={`nav-link ${isActive('/skills') ? 'active-link' : ''}`}>
                        Skills
                    </Link>
                    <Link to="/projects" className={`nav-link ${isActive('/projects') ? 'active-link' : ''}`}>
                        Projects
                    </Link>
                    <Link to="/Timeline" className={`nav-link ${isActive('/Timeline') ? 'active-link' : ''}`}>
                        Timeline
                    </Link>
                    <Link to="/trivia" className={`nav-link ${isActive('/trivia') ? 'active-link' : ''}`}>
                        Trivia
                    </Link>
                    <Link to="/album-ranking" className={`nav-link ${isActive('/album-ranking') ? 'active-link' : ''}`}>
                        Album Ranking
                    </Link>
                </div>
            </div>
        </nav>
    );
}