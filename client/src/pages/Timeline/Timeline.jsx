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
            title: "Computer Science",
            details: [
                "First year studies",
                "Python development",
                "Student leadership",
                "Database fundamentals"
            ]
        },
        {
            year: "2024-2025",
            title: "Security Focus",
            details: [
                "Network security",
                "Advanced mathematics",
                "System architecture",
                "Vulnerability assessment"
            ]
        },
        {
            year: "2025-2026",
            title: "Advanced Research",
            details: [
                "Machine learning",
                "Cybersecurity research",
                "Capstone projects",
                "Team leadership"
            ]
        },
        {
            year: "2026-2027",
            title: "Professional Development",
            details: [
                "Industry internship",
                "Specialized certifications",
                "Research publication",
                "Conference presentations"
            ]
        },
        {
            year: "2027-2028",
            title: "Career Launch",
            details: [
                "Security engineering",
                "Full-stack development",
                "Cloud infrastructure",
                "AI/ML integration"
            ]
        }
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