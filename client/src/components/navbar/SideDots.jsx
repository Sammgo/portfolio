import { useEffect, useRef } from 'react';
import './SideDots.css';

export default function SideDots({ activeSection, onSectionChange }) {
    const sections = ['home', 'skills', 'projects', 'timeline', 'trivia', 'album-ranking'];
    const dotsRef = useRef({});


    useEffect(() => {

        Object.values(dotsRef.current).forEach(dotEl => {
            if (dotEl) {
                dotEl.classList.remove('active');
            }
        });


        if (dotsRef.current[activeSection]) {
            dotsRef.current[activeSection].classList.add('active');
        }
    }, [activeSection]);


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