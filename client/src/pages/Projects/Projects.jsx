import React, { useState, useEffect, useRef } from 'react';
import './Projects.css';

export default function Projects() {
    const [activeIndex, setActiveIndex] = useState(0);
    const projectRefs = useRef([]);

    const projects = [
        {
            id: 'fast-phone-charger',
            title: "Phone Charger",
            subtitle: "Universal charging solution with power management",
            tech: ["Python", "Circuit Design"],
            image: '/images/charger_design.jpg',
            details: "Multi-standard support with dynamic power adjustment and custom Python firmware. Hand-soldered PCB with Arduino-based control."
        },
        {
            id: 'keylogger',
            title: "Keylogger in Python",
            subtitle: "Keylogger for Windows designed for an interview for penetration testing role",
            tech: ["Python", "Windows"],
            image: '/images/keylogger.jpg',
            details: "This is a keylogger I created for a penetration testing interview. It captures keystrokes across the entire PC and saves them to a file. The code is designed to be simple and effective, demonstrating my understanding of Python and basic security concepts."
        },
    ];

    // Set up intersection observer to detect which project is in view
    useEffect(() => {
        const options = {
            root: null,
            rootMargin: '0px',
            threshold: 0.6,
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const index = projectRefs.current.findIndex(ref => ref === entry.target);
                    setActiveIndex(index);
                }
            });
        }, options);

        projectRefs.current.forEach(ref => {
            if (ref) observer.observe(ref);
        });

        return () => {
            projectRefs.current.forEach(ref => {
                if (ref) observer.unobserve(ref);
            });
        };
    }, []);

    // Navigate to specific project
    const scrollToProject = (index) => {
        projectRefs.current[index].scrollIntoView({
            behavior: 'smooth',
            block: 'center'
        });
    };

    return (
        <section className="projects-section">
            <div className="window-container">
                <div className="window-header">
                    <div className="window-title">~/projects</div>
                    <div className="window-controls">
                        <span className="control yellow"></span>
                        <span className="control red"></span>
                    </div>
                </div>

                <div className="window-content">
                    <div className="projects-navigation">
                        {projects.map((project, index) => (
                            <div
                                key={index}
                                className={`nav-indicator ${activeIndex === index ? 'active' : ''}`}
                                onClick={() => scrollToProject(index)}
                            >
                                <span className="nav-dot"></span>
                                <span className="nav-label">{project.title}</span>
                            </div>
                        ))}
                    </div>

                    <div className="projects-container">
                        {projects.map((project, index) => (
                            <div
                                key={project.id}
                                ref={el => projectRefs.current[index] = el}
                                className="project-card"
                            >
                                <div className="project-content">
                                    <div className="terminal-header">
                                        <span className="terminal-prompt">user@portfolio:~$ cat</span>
                                        <span className="terminal-filename">{project.id}.md</span>
                                    </div>

                                    <div className="md-preview">
                                        <div className="md-preview-content">
                                            <h1 className="md-h1">{project.title}</h1>

                                            <h2 className="md-h2">{project.subtitle}</h2>

                                            <div className="md-tech">
                                                <strong>Technologies:</strong> {project.tech.map((tag, i) => (
                                                <span key={tag} className="md-code">{tag}{i < project.tech.length - 1 ? ', ' : ''}</span>
                                            ))}
                                            </div>

                                            <hr className="md-hr" />

                                            <div className="md-content-block">
                                                <div className="md-image-container">
                                                    <img src={project.image} alt={project.title} className="md-img" />
                                                </div>

                                                <p className="md-p">{project.details}</p>
                                            </div>

                                            <div className="md-footer">
                                                <span className="md-meta">Last updated: April 2025</span>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="project-index">
                                        <span className="terminal-prompt">project</span> {index + 1}/{projects.length}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}