// In App.jsx
import { useState, useEffect } from 'react';
import SideNavbar from './components/navbar/Navbar';
import SideDots from './components/navbar/SideDots';
import Home from './pages/Home/Home';
import Skills from './pages/Skills/Skills';
import Projects from './pages/Projects/Projects';
import Timeline from './pages/Timeline/Timeline';
import AlbumGrid from "./pages/AlbumRanking/AlbumGrid.jsx";
import Trivia from "./pages/Trivia/Trivia.jsx";
import './styles/global.css';

export default function App() {
    const [isNavOpen, setIsNavOpen] = useState(window.innerWidth > 992);
    const [activeSection, setActiveSection] = useState('home');
    const [showScrollHint, setShowScrollHint] = useState(true);

    useEffect(() => {
        const handleResize = () => {
            setIsNavOpen(window.innerWidth > 992);
            if (window.innerWidth > 992) setIsNavOpen(true);
        };

        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    useEffect(() => {
        const hideHint = () => setShowScrollHint(false);
        window.addEventListener('wheel', hideHint, { once: true });
        const timeout = setTimeout(hideHint, 5000);
        return () => {
            window.removeEventListener('wheel', hideHint);
            clearTimeout(timeout);
        };
    }, []);

    // Enhanced scroll detection
    useEffect(() => {
        // Function to determine which section is most visible in the viewport
        const determineActiveSection = () => {
            const sections = document.querySelectorAll('section[id]');
            let maxVisibleSection = null;
            let maxVisiblePercentage = 0;

            sections.forEach(section => {
                const rect = section.getBoundingClientRect();
                const windowHeight = window.innerHeight;

                // Calculate visible height of section
                const visibleTop = Math.max(0, rect.top);
                const visibleBottom = Math.min(windowHeight, rect.bottom);
                const visibleHeight = Math.max(0, visibleBottom - visibleTop);

                // Calculate percentage of section that's visible
                const sectionHeight = rect.height;
                const visiblePercentage = (visibleHeight / sectionHeight) * 100;

                // Weight sections differently based on their position
                // Prefer sections that are centered in the viewport
                const viewportCenter = windowHeight / 2;
                const sectionCenter = rect.top + (rect.height / 2);
                const distanceFromCenter = Math.abs(viewportCenter - sectionCenter);
                const distanceWeight = 1 - (distanceFromCenter / windowHeight);

                // Combined score gives preference to sections that are more visible
                // and closer to the center of the viewport
                const score = visiblePercentage * distanceWeight;

                if (score > maxVisiblePercentage && visiblePercentage > 10) {
                    maxVisiblePercentage = score;
                    maxVisibleSection = section.id;
                }
            });

            if (maxVisibleSection && maxVisibleSection !== activeSection) {
                setActiveSection(maxVisibleSection);
                console.log("Active section changed to:", maxVisibleSection);
            }
        };

        // Set up a more efficient scroll listener
        const scrollContainer = document.querySelector('.scroll-container');

        if (scrollContainer) {
            // Use a throttled scroll event to improve performance
            let lastScrollTime = 0;
            const scrollThrottle = 100; // ms between scroll checks

            const handleScroll = () => {
                const now = Date.now();
                if (now - lastScrollTime > scrollThrottle) {
                    lastScrollTime = now;
                    determineActiveSection();
                }
            };

            scrollContainer.addEventListener('scroll', handleScroll, { passive: true });

            // Also check when the container stops scrolling
            let scrollTimeout;
            const handleScrollEnd = () => {
                clearTimeout(scrollTimeout);
                scrollTimeout = setTimeout(determineActiveSection, 150);
            };

            scrollContainer.addEventListener('scroll', handleScrollEnd, { passive: true });

            // Check initial position
            setTimeout(determineActiveSection, 100);

            return () => {
                scrollContainer.removeEventListener('scroll', handleScroll);
                scrollContainer.removeEventListener('scroll', handleScrollEnd);
                clearTimeout(scrollTimeout);
            };
        } else {
            // Fallback to window scroll events if container not found
            let lastScrollTime = 0;
            const scrollThrottle = 100;

            const handleWindowScroll = () => {
                const now = Date.now();
                if (now - lastScrollTime > scrollThrottle) {
                    lastScrollTime = now;
                    determineActiveSection();
                }
            };

            window.addEventListener('scroll', handleWindowScroll, { passive: true });

            // Also check on scroll end
            let scrollTimeout;
            const handleScrollEnd = () => {
                clearTimeout(scrollTimeout);
                scrollTimeout = setTimeout(determineActiveSection, 150);
            };

            window.addEventListener('scroll', handleScrollEnd, { passive: true });

            // Check initial position
            setTimeout(determineActiveSection, 100);

            return () => {
                window.removeEventListener('scroll', handleWindowScroll);
                window.removeEventListener('scroll', handleScrollEnd);
                clearTimeout(scrollTimeout);
            };
        }
    }, [activeSection]);  // Added activeSection as dependency

    // Handle direct navigation via buttons/links
    const handleSectionChange = (sectionId) => {
        setActiveSection(sectionId);
        const element = document.getElementById(sectionId);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <div className="app-container">
            {window.innerWidth <= 992 && (
                <button
                    className="menu-toggle"
                    onClick={() => setIsNavOpen(!isNavOpen)}
                    aria-label="Toggle navigation"
                >
                    {isNavOpen ? '✕' : '☰'}
                </button>
            )}

            <div className={`side-navbar-container ${isNavOpen ? 'open' : ''}`}>
                <SideNavbar
                    activeSection={activeSection}
                    onSectionChange={handleSectionChange}
                />
            </div>

            <main className="main-content">
                <div className="scroll-container">
                    <section id="home"><Home /></section>
                    <section id="skills"><Skills /></section>
                    <section id="projects"><Projects /></section>
                    <section id="timeline"><Timeline /></section>
                    <section id="trivia"><Trivia /></section>
                    <section id="album-ranking"><AlbumGrid /></section>
                </div>

                {showScrollHint && (
                    <div className="scroll-hint">
                        ↕️ Scroll to navigate
                    </div>
                )}

                {/* Add the side dots component here */}
                <SideDots
                    activeSection={activeSection}
                    onSectionChange={handleSectionChange}
                />
            </main>
        </div>
    );
}