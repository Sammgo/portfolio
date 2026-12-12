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

    const handleEmailClick = (e) => {
        setTimeout(() => {
            if (document.hasFocus()) {
                alert('Please email me at: samuelmathews2187@gmail.com');
            }
        }, 500);
    };

    return (
        <>
            {window.innerWidth <= 768 && (
                <div className="mobile-tab-selector">
                    <h1 className="mobile-tab-title">
                        {getCurrentSectionTitle()}
                    </h1>

                    <div className="mobile-tab-center">
                        <a
                            href="mailto:samuelmathews2187@gmail.com"
                            className="mobile-quick-button email"
                            onClick={handleEmailClick}
                            title="Email"
                        >
                            ✉
                        </a>
                        <a
                            href="https://www.linkedin.com/in/samuel-mathews-411483279/"
                            className="mobile-quick-button linkedin"
                            target="_blank"
                            rel="noopener noreferrer"
                            title="LinkedIn"
                        >
                            in
                        </a>
                        <a
                            href="/CV.pdf"
                            download="Samuel_Mathews_CV.pdf"
                            className="mobile-quick-button cv"
                            title="Download CV"
                        >
                            CV
                        </a>
                    </div>

                    <div className="mobile-tab-right">
                        <button
                            className="mobile-tab-toggle"
                            onClick={() => setMenuOpen(!menuOpen)}
                            aria-label="Toggle navigation menu"
                        >
                            {menuOpen ? 'Close' : 'Menu'}
                        </button>
                    </div>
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
                    <div className="subtitle">Information Security graduate</div>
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