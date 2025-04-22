import { useState, useEffect } from 'react';
import './Trivia.css';

export default function Trivia() {
    const [activePanel, setActivePanel] = useState(0);
    const [isVisible, setIsVisible] = useState(false);

    const triviaData = [
        {
            number: "01",
            title: "Music & Bass",
            subtitle: "I'm an avid bass player and music listener",
            image: "/trivia-bass.jpg",
            imageAlt: "Bass collection",
            contentType: "details",
            details: [
                {
                    title: "Some of my favourite bands",
                    items: ["The Beatles", "Blur", "Led Zeppelin", "Dire Straits", "The strokes"]
                },
                {
                    title: "Favourite music styles",
                    items: ["Britpop", "classic rock", "bass slides", "jazz", "psychedelic rock", "Indie rock"]
                }
            ]
        },
        {
            number: "02",
            title: "Ex Semi Pro",
            subtitle: "Overwatch Support player",
            image: "/trivia-overwatch.jpg",
            imageAlt: "Gaming setup",
            contentType: "stats",
            stats: [
                {
                    value: "Captain",
                    label: "Dortmund ESports"
                },
                {
                    value: "2017-2021",
                    label: "Pro Career"
                },
                {
                    value: "#34",
                    label: "Korean Server Peak"
                }
            ]
        },
        {
            number: "03",
            title: "Travel Experience",
            subtitle: "China + Europe",
            image: "/trivia-china.jpg",
            imageAlt: "China travels",
            contentType: "locations",
            locations: [
                { name: "Xi'an", details: "Terracotta Army\nCity Walls" },
                { name: "Nanjing", details: "Yangtze River\nMing Mausoleum" },
                { name: "Talinn", details: "Orthodox churches\nCity walls" },
                { name: "Stockholm", details: "Royal palaces\nMeatballs" },
                { name: "Berlin", details: "Berlin Wall\nCurrywurst" },
                { name: "Amsterdam", details: "Cheese\nCanals" }
            ]
        }
    ];

    useEffect(() => {
        setIsVisible(true);

        const slideInterval = setInterval(() => {
            setActivePanel(prev => (prev + 1) % triviaData.length);
        }, 8000);

        return () => clearInterval(slideInterval);
    }, [triviaData.length]);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                } else {
                    setIsVisible(false);
                }
            },
            { threshold: 0.2 }
        );

        const section = document.getElementById('trivia');
        if (section) {
            observer.observe(section);
        }

        return () => {
            if (section) {
                observer.unobserve(section);
            }
        };
    }, []);

    const prevPanel = () => {
        setActivePanel(prev => (prev - 1 + triviaData.length) % triviaData.length);
    };

    const nextPanel = () => {
        setActivePanel(prev => (prev + 1) % triviaData.length);
    };

    const changePanel = (index) => {
        setActivePanel(index);
    };

    // Simplified rendering functions with more compact content
    const renderDetails = (details) => (
        <div className="trivia-details">
            {details.map((category, idx) => (
                <div key={idx} className="trivia-detail-column">
                    <h4>{category.title}</h4>
                    <ul>
                        {category.items.map((item, i) => (
                            <li key={i}>{item}</li>
                        ))}
                    </ul>
                </div>
            ))}
        </div>
    );

    const renderStats = (stats) => (
        <div className="trivia-stats">
            {stats.map((stat, idx) => (
                <div key={idx} className="trivia-stat-item">
                    <span className="trivia-stat-number">{stat.value}</span>
                    <span className="trivia-stat-label">{stat.label}</span>
                </div>
            ))}
        </div>
    );

    const renderLocations = (locations) => (
        <div className="trivia-locations">
            {locations.map((location, idx) => (
                <div key={idx} className="trivia-location-item">
                    <h4>{location.name}</h4>
                    <p>{location.details}</p>
                </div>
            ))}
        </div>
    );

    const renderContent = (panel) => {
        switch (panel.contentType) {
            case 'details':
                return renderDetails(panel.details);
            case 'stats':
                return renderStats(panel.stats);
            case 'locations':
                return renderLocations(panel.locations);
            default:
                return null;
        }
    };

    return (
        <section id="trivia" className="trivia-section">
            <div className={`trivia-carousel ${isVisible ? 'visible' : ''}`}>
                {triviaData.map((panel, index) => (
                    <div
                        key={index}
                        className={`trivia-panel ${index === activePanel ? 'active' : ''} ${index % 2 === 1 ? 'reversed' : ''}`}
                    >
                        <div className="panel-overlay"></div>
                        <div className="panel-content">
                            <div className="text-block">
                                <h2 className="panel-number">{panel.number}</h2>
                                <h1 className="panel-title">{panel.title}</h1>
                                <p className="feature-text">{panel.subtitle}</p>
                                {renderContent(panel)}
                            </div>
                            <div className="image-block">
                                <img src={panel.image} alt={panel.imageAlt} loading="lazy" />
                            </div>
                        </div>
                    </div>
                ))}

                <button
                    className="carousel-nav-button prev-button"
                    onClick={prevPanel}
                    aria-label="Previous slide"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="15 18 9 12 15 6"></polyline>
                    </svg>
                </button>

                <button
                    className="carousel-nav-button next-button"
                    onClick={nextPanel}
                    aria-label="Next slide"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="9 18 15 12 9 6"></polyline>
                    </svg>
                </button>

                <div className="carousel-indicators">
                    {triviaData.map((_, index) => (
                        <button
                            key={index}
                            className={`carousel-indicator ${index === activePanel ? 'active' : ''}`}
                            onClick={() => changePanel(index)}
                            aria-label={`Slide ${index + 1}`}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}