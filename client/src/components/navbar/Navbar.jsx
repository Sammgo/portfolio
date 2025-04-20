import { Link, useLocation } from 'react-router-dom';
import { useEffect, useRef } from 'react';
import './Navbar.css';

export default function SideNavbar() {
    const location = useLocation();
    const isActive = (path) => location.pathname === path;
    const navRef = useRef(null);

    // Add subtle hover effect on active link indicator
    useEffect(() => {
        const handleMouseMove = (e) => {
            const activeLink = navRef.current?.querySelector('.active-link');
            if (activeLink) {
                const rect = activeLink.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;

                activeLink.style.setProperty('--x', `${x}px`);
                activeLink.style.setProperty('--y', `${y}px`);
            }
        };

        document.addEventListener('mousemove', handleMouseMove);
        return () => {
            document.removeEventListener('mousemove', handleMouseMove);
        };
    }, [location]);

    return (
        <nav className="side-navbar" ref={navRef}>
            <div className="side-navbar-content">
                <Link to="/" className="logo">
                    Sam Mathews
                </Link>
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