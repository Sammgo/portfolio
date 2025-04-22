import { useState } from 'react';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import './Timeline.css';

export default function Timeline() {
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
            title: "CS Year 2 @ RHUL with focus on Infosec",
            details: [
                "Network security",
                "Advanced mathematics",
                "System architecture",
                "Vulnerability assessment"
            ]
        },
        {
            year: "2025-2026",
            title: "CS Year 3 @ RHUL, Dissertation on infosec",
            details: [
                "cryptography",
                "intelligent agents",
                "Embedded systems Security",
                "further mathematics"
            ]
        },

    ];

    return (
        <section className="timeline-section">
            <div className="timeline-container">
                <div className="timeline-line"></div>
                <div className="timeline-items">
                    {timelineItems.map((item, index) => (
                        <div className="timeline-item" key={index}>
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
                </div>
            </div>
        </section>
    );
}