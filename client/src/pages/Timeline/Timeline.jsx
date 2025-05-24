import { useState, useEffect } from 'react';

export default function Timeline() {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isMobile, setIsMobile] = useState(false);

    const timelineItems = [
        {
            year: "2022-2023",
            title: "CNC Machine Operator",
            details: [
                "Precision machining",
                "Heidenhain programming",
                "Engineering projects",
                "Quality control"
            ]
        },
        {
            year: "2023-2024",
            title: "CS Year 1 @ RHUL",
            details: [
                "First year studies",
                "Python development",
                "Object Orientated Programming",
                "Automata theory"
            ]
        },
        {
            year: "2024-2025",
            title: "CS Year 2 @ RHUL",
            details: [
                "Network security",
                "Advanced mathematics",
                "System architecture",
                "Vulnerability assessment"
            ]
        },
        {
            year: "2025-2026",
            title: "CS Year 3 @ RHUL",
            details: [
                "Cryptography",
                "Infrastructure Security",
                "Embedded systems Security",
                "Full project in Lattice based crytpgraphy(probably)"
            ]
        },
    ];

    useEffect(() => {
        const checkMobile = () => {
            setIsMobile(window.innerWidth <= 768);
        };

        checkMobile();
        window.addEventListener('resize', checkMobile);
        return () => window.removeEventListener('resize', checkMobile);
    }, []);

    const nextSlide = () => {
        setCurrentIndex((prev) => (prev + 1) % timelineItems.length);
    };

    const prevSlide = () => {
        setCurrentIndex((prev) => (prev - 1 + timelineItems.length) % timelineItems.length);
    };

    const goToSlide = (index) => {
        setCurrentIndex(index);
    };

    return (
        <section className="timeline-section">
            <div className="timeline-container">
                <div className="timeline-line"></div>
                <div className="timeline-items">
                    {timelineItems.map((item, index) => (
                        <div
                            className={`timeline-item ${
                                isMobile
                                    ? index === currentIndex
                                        ? 'active'
                                        : index < currentIndex
                                            ? 'prev'
                                            : ''
                                    : ''
                            }`}
                            key={index}
                        >
                            <div className="timeline-marker"></div>
                            <div className="timeline-content">
                                <div className="timeline-year">{item.year}</div>
                                <h3 className="timeline-title">{item.title}</h3>
                                <ul className="timeline-details">
                                    {item.details.map((detail, i) => (
                                        <li key={i}>{detail}</li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    ))}

                    {/* Mobile Navigation */}
                    {isMobile && (
                        <>
                            <button
                                className="timeline-nav prev"
                                onClick={prevSlide}
                                aria-label="Previous timeline item"
                            ></button>
                            <button
                                className="timeline-nav next"
                                onClick={nextSlide}
                                aria-label="Next timeline item"
                            ></button>

                            <div className="timeline-dots">
                                {timelineItems.map((_, index) => (
                                    <button
                                        key={index}
                                        className={`timeline-dot ${index === currentIndex ? 'active' : ''}`}
                                        onClick={() => goToSlide(index)}
                                        aria-label={`Go to timeline item ${index + 1}`}
                                    ></button>
                                ))}
                            </div>
                        </>
                    )}
                </div>
            </div>

            <style jsx>{`
                :root {
                    --timeline-bg: #0a0a0a;
                    --timeline-line: #2d2d2d;
                    --timeline-accent: #ffffff;
                    --timeline-card-bg: #1a1a1a;
                    --timeline-text: #e5e5e5;
                    --timeline-text-secondary: #8a8a8a;
                }

                .timeline-section {
                    padding: 3rem 0;
                    background: var(--timeline-bg);
                    position: relative;
                    min-height: 80vh;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                }

                .timeline-container {
                    max-width: 800px;
                    margin: 0 auto;
                    padding: 2rem 0;
                    position: relative;
                    width: 90%;
                }

                .timeline-line {
                    position: absolute;
                    top: 50%;
                    left: 50px;
                    right: 50px;
                    height: 2px;
                    background: var(--timeline-line);
                    transform: translateY(-50%);
                    z-index: 1;
                }

                .timeline-items {
                    display: flex;
                    justify-content: space-between;
                    position: relative;
                    z-index: 2;
                }

                .timeline-item {
                    position: relative;
                    flex: 1;
                    text-align: center;
                    padding: 0 0.75rem;
                }

                .timeline-marker {
                    width: 16px;
                    height: 16px;
                    background: var(--timeline-bg);
                    border: 2px solid var(--timeline-accent);
                    border-radius: 50%;
                    margin: 0 auto;
                    position: relative;
                    z-index: 2;
                }

                .timeline-content {
                    position: absolute;
                    width: 200px;
                    left: 50%;
                    transform: translateX(-50%);
                    padding: 1.25rem;
                    background: var(--timeline-card-bg);
                    border-radius: 8px;
                    border: 1px solid rgba(255,255,255,0.15);
                    box-shadow: 0 4px 8px rgba(0,0,0,0.2);
                }

                .timeline-item:nth-child(odd) .timeline-content {
                    bottom: 50px;
                }

                .timeline-item:nth-child(even) .timeline-content {
                    top: 50px;
                }

                .timeline-year {
                    color: var(--timeline-accent);
                    font-weight: 600;
                    margin: 0.5rem 0;
                    font-size: 0.95rem;
                }

                .timeline-title {
                    font-size: 1rem;
                    margin-bottom: 0.5rem;
                    color: var(--timeline-text);
                }

                .timeline-details {
                    list-style: none;
                    padding: 0;
                    margin: 0;
                    font-size: 0.85rem;
                    color: var(--timeline-text-secondary);
                }

                .timeline-details li {
                    margin: 0.4rem 0;
                }

                /* Tablet Breakpoint */
                @media (max-width: 900px) {
                    .timeline-container {
                        width: 100%;
                        padding: 1rem;
                    }

                    .timeline-content {
                        width: 160px;
                    }

                    .timeline-title {
                        font-size: 0.9rem;
                    }

                    .timeline-details {
                        font-size: 0.8rem;
                    }
                }

                /* Mobile Breakpoint - Single Card Carousel */
                @media (max-width: 768px) {
                    .timeline-section {
                        padding: 2rem 1rem;
                        min-height: 100vh;
                        align-items: center;
                        justify-content: center;
                        display: flex;
                    }

                    .timeline-container {
                        width: 100%;
                        max-width: 400px;
                        padding: 0;
                        position: relative;
                    }

                    .timeline-line {
                        display: none;
                    }

                    .timeline-items {
                        position: relative;
                        width: 100%;
                        height: 500px;
                        overflow: hidden;
                        border-radius: 20px;
                        background: var(--timeline-card-bg);
                        border: 1px solid rgba(255,255,255,0.15);
                        box-shadow: 0 20px 40px rgba(0,0,0,0.5);
                    }

                    .timeline-item {
                        position: absolute;
                        top: 0;
                        left: 0;
                        width: 100%;
                        height: 100%;
                        opacity: 0;
                        transform: translateX(100%);
                        transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        padding: 0;
                    }

                    .timeline-item.active {
                        opacity: 1;
                        transform: translateX(0);
                    }

                    .timeline-item.prev {
                        transform: translateX(-100%);
                    }

                    .timeline-marker {
                        display: none;
                    }

                    .timeline-content {
                        position: static;
                        width: 100%;
                        height: 100%;
                        margin: 0;
                        transform: none;
                        padding: 3rem 2rem;
                        background: transparent;
                        border: none;
                        border-radius: 0;
                        box-shadow: none;
                        display: flex;
                        flex-direction: column;
                        justify-content: center;
                        align-items: center;
                        text-align: center;
                    }

                    .timeline-item:nth-child(odd) .timeline-content,
                    .timeline-item:nth-child(even) .timeline-content {
                        bottom: auto;
                        top: auto;
                        position: static;
                        margin: 0;
                        width: 100%;
                        height: 100%;
                    }

                    .timeline-year {
                        font-size: 1.1rem;
                        margin: 0 0 1.5rem 0;
                        font-weight: 700;
                        color: var(--timeline-accent);
                        text-transform: uppercase;
                        letter-spacing: 1px;
                        opacity: 0.9;
                    }

                    .timeline-title {
                        font-size: 1.8rem;
                        margin-bottom: 2rem;
                        color: var(--timeline-text);
                        font-weight: 600;
                        line-height: 1.2;
                    }

                    .timeline-details {
                        font-size: 1rem;
                        line-height: 1.8;
                        margin: 0;
                        max-width: 280px;
                    }

                    .timeline-details li {
                        margin: 1rem 0;
                        padding: 0;
                        position: relative;
                        color: var(--timeline-text-secondary);
                        list-style: none;
                    }

                    .timeline-details li::before {
                        content: '';
                        position: absolute;
                        left: -1.5rem;
                        top: 0.9rem;
                        width: 4px;
                        height: 4px;
                        background: var(--timeline-accent);
                        border-radius: 50%;
                        transform: translateY(-50%);
                    }

                    .timeline-nav {
                        position: absolute;
                        top: 50%;
                        transform: translateY(-50%);
                        width: 50px;
                        height: 50px;
                        background: rgba(255,255,255,0.1);
                        border: 1px solid rgba(255,255,255,0.2);
                        border-radius: 50%;
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        cursor: pointer;
                        transition: all 0.3s ease;
                        backdrop-filter: blur(10px);
                        z-index: 10;
                    }

                    .timeline-nav:hover {
                        background: rgba(255,255,255,0.2);
                        border-color: rgba(255,255,255,0.4);
                        transform: translateY(-50%) scale(1.1);
                    }

                    .timeline-nav.prev {
                        left: -25px;
                    }

                    .timeline-nav.next {
                        right: -25px;
                    }

                    .timeline-nav::before {
                        content: '';
                        width: 12px;
                        height: 12px;
                        border: 2px solid var(--timeline-accent);
                        border-bottom: none;
                        border-left: none;
                        transform: rotate(-135deg);
                    }

                    .timeline-nav.next::before {
                        transform: rotate(45deg);
                    }

                    .timeline-dots {
                        position: absolute;
                        bottom: 2rem;
                        left: 50%;
                        transform: translateX(-50%);
                        display: flex;
                        gap: 1rem;
                        z-index: 10;
                    }

                    .timeline-dot {
                        width: 12px;
                        height: 12px;
                        border-radius: 50%;
                        background: rgba(255,255,255,0.3);
                        cursor: pointer;
                        transition: all 0.3s ease;
                        border: 1px solid rgba(255,255,255,0.1);
                    }

                    .timeline-dot.active {
                        background: var(--timeline-accent);
                        border-color: var(--timeline-accent);
                        transform: scale(1.2);
                    }

                    .timeline-dot:hover {
                        background: rgba(255,255,255,0.5);
                        transform: scale(1.1);
                    }
                }

                /* Small Phone Adjustments */
                @media (max-width: 480px) {
                    .timeline-container {
                        max-width: 350px;
                    }

                    .timeline-items {
                        height: 450px;
                        border-radius: 16px;
                    }

                    .timeline-content {
                        padding: 2.5rem 1.5rem;
                    }

                    .timeline-year {
                        font-size: 1rem;
                        margin-bottom: 1.25rem;
                    }

                    .timeline-title {
                        font-size: 1.5rem;
                        margin-bottom: 1.5rem;
                    }

                    .timeline-details {
                        font-size: 0.9rem;
                        max-width: 250px;
                    }

                    .timeline-nav {
                        width: 45px;
                        height: 45px;
                    }

                    .timeline-nav.prev {
                        left: -20px;
                    }

                    .timeline-nav.next {
                        right: -20px;
                    }

                    .timeline-dots {
                        bottom: 1.5rem;
                        gap: 0.75rem;
                    }

                    .timeline-dot {
                        width: 10px;
                        height: 10px;
                    }
                }
            `}</style>
        </section>
    );
}