import { useEffect, useState } from 'react';
import './Navbar.css';

export default function SideNavbar({ activeSection, onSectionChange }) {
    const sections = ['home', 'skills', 'projects', 'timeline', 'trivia', 'album-ranking'];
    const [menuOpen, setMenuOpen] = useState(window.innerWidth > 768);

    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth > 768) {
                setMenuOpen(true);
            } else {
                setMenuOpen(false);
            }
        };

        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    // Function to handle navigation click
    const handleNavClick = (sectionId) => {
        // Close mobile menu if needed
        if (window.innerWidth <= 768) {
            setMenuOpen(false);
        }

        // Call the parent's onSectionChange handler to update activeSection state
        if (onSectionChange) {
            onSectionChange(sectionId);
        }
    };

    return (
        <nav className={`side-navbar ${menuOpen ? 'open' : ''}`}>
            <div className="navbar-header">
                <div
                    className="logo"
                    onClick={() => handleNavClick('home')}
                >
                    Sam Mathews
                </div>
                <div className="subtitle">Infosec Student</div>

                <button
                    className="mobile-toggle"
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label="Toggle menu"
                >
                    {menuOpen ? '×' : '☰'}
                </button>
            </div>

            <div className="nav-links">
                {sections.map((section) => (
                    <div
                        key={section}
                        onClick={() => handleNavClick(section)}
                        className={`nav-link ${activeSection === section ? 'active' : ''}`}
                    >
                        {section.charAt(0).toUpperCase() + section.slice(1).replace('-', ' ')}
                    </div>
                ))}
            </div>
        </nav>
    );
}