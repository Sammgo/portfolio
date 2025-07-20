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

    const handleNavClick = (sectionId) => {
        // Close mobile menu if needed
        if (window.innerWidth <= 768) {
            setMenuOpen(false);
        }

        if (onSectionChange) {
            onSectionChange(sectionId);
        }
    };

    const getCurrentSectionTitle = () => {
        const currentSection = sections.find(section => section === activeSection) || 'home';
        return currentSection.charAt(0).toUpperCase() + currentSection.slice(1).replace('-', ' ');
    };

    return (
        <>

            {window.innerWidth <= 768 && (
                <div className="mobile-tab-selector">
                    <h1 className="mobile-tab-title">
                        {getCurrentSectionTitle()}
                    </h1>
                    <button
                        className="mobile-tab-toggle"
                        onClick={() => setMenuOpen(!menuOpen)}
                        aria-label="Toggle navigation menu"
                    >
                        {menuOpen ? 'Close' : 'Menu'}
                    </button>
                </div>
            )}

            <nav className={`side-navbar ${menuOpen ? 'open' : ''}`}>
                <div className="navbar-header">
                    <div
                        className="logo"
                        onClick={() => handleNavClick('home')}
                    >
                        Sam Mathews
                    </div>
                    <div className="subtitle">Information Security Student</div>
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
        </>
    );
}