import { useState, useEffect } from 'react';
import './Trivia.css';

export default function Trivia() {
    const [activePanel, setActivePanel] = useState(0);
    const [isVisible, setIsVisible] = useState(false);

    // Trivia data
    const triviaData = [
        {
            number: "01",
            title: "Music & Bass",
            subtitle: "Avid bass player and music listener",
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
            title: "Semi Pro",
            subtitle: "Overwatch Support player",
            image: "/trivia-overwatch.jpg",
            imageAlt: "Gaming setup",
            contentType: "stats",
            stats: [
                {
                    value: "Captain, Support player",
                    label: "Dortmund ESports"
                },
                {
                    value: "2017-2021",
                    label: "Pro Career Span"
                },
                {
                    value: "#34",
                    label: "Korean Server Support peak"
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
                { name: "Xi'an", details: "Terracotta Army\nAncient City Walls" },
                { name: "Nanjing", details: "Yangtze River\nMing Xiaoling Mausoleum" },
                { name: "Talinn", details: "Eastern Orthodox churches\nCity walls" },
                { name: "Stockholm", details: "Royal palaces\nMeatballs?" },
                { name: "Berlin", details: "Berlin Wall\nCurrywurst" },
                { name: "Amsterdam", details: "Cheese\nRivers" }
            ]
        }
    ];

    // Auto-slide effect
    useEffect(() => {
        setIsVisible(true);

        const slideInterval = setInterval(() => {
            setActivePanel(prev => (prev + 1) % triviaData.length);
        }, 8000); // Change slide every 8 seconds

        return () => clearInterval(slideInterval);
    }, [triviaData.length]);

    // Intersection observer for animation
    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                } else {
                    setIsVisible(false); // Hide when not in view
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

    // Function to manually change panel
    const changePanel = (index) => {
        setActivePanel(index);
    };

    // Render Details Content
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

    // Render Stats Content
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

    // Render Locations Content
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

    // Render content based on type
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