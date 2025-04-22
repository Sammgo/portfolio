import { useEffect, useRef } from 'react';
import './SideDots.css';

export default function SideDots({ activeSection, onSectionChange }) {
    const sections = ['home', 'skills', 'projects', 'timeline', 'trivia', 'album-ranking'];
    const dotsRef = useRef({});

    // Effect to animate the active dot when activeSection changes
    useEffect(() => {
        // Reset all dots
        Object.values(dotsRef.current).forEach(dotEl => {
            if (dotEl) {
                dotEl.classList.remove('active');
            }
        });

        // Activate the current dot
        if (dotsRef.current[activeSection]) {
            dotsRef.current[activeSection].classList.add('active');
        }
    }, [activeSection]);

    // Function to handle dot click
    const handleDotClick = (sectionId) => {
        if (onSectionChange) {
            onSectionChange(sectionId);
        }
    };

    return (
        <div className="side-dots">
            {sections.map((section) => (
                <div
                    key={`dot-${section}`}
                    ref={el => dotsRef.current[section] = el}
                    onClick={() => handleDotClick(section)}
                    className={`dot ${activeSection === section ? 'active' : ''}`}
                >
                    <span className="dot-label">{section.replace('-', ' ')}</span>
                </div>
            ))}
        </div>
    );
}