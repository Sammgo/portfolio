import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import './Projects.css';

// Main Projects component that handles both list and detail views
export default function Projects() {
    // Get current path to determine if we're on a detail page
    const { projectId } = useParams();

    // Projects data
    const projects = [
        {
            id: 'fast-phone-charger',
            title: "Phone Charger",
            description: "Universal charging solution with power management",
            tech: ["Python", "Circuit Design"],
            images: [
                '/images/charger_design.jpg',
                '/images/chargercode.png'
            ],
            details: {
                features: [
                    "Multi-standard support (USB-C/USB-A)",
                    "Dynamic power adjustment",
                    "Status LED display"
                ],
                construction: [
                    "Hand-soldered PCB assembly",
                    "Arduino-based control",
                    "Custom Python firmware"
                ]
            }
        }
    ];

    // Determine which view to show based on URL param
    return (
        <section className="projects-section">
            <div className="projects-container">
                {projectId ? (
                    <ProjectDetail
                        project={projects.find(p => p.id === projectId)}
                    />
                ) : (
                    <ProjectsList projects={projects} />
                )}
            </div>
        </section>
    );
}

// Project list view component
function ProjectsList({ projects }) {
    const navigate = useNavigate();

    const handleProjectClick = (projectId) => {
        // Navigate to the project detail page
        navigate(`/projects/${projectId}`);
    };

    return (
        <>
            <div className="projects-header">
                <h1 className="projects-title">Technical Projects</h1>
                <p className="projects-subtitle">Personal projects and accademic work</p>
            </div>

            <div className="projects-grid">
                {projects.map(project => (
                    <div
                        key={project.id}
                        className="project-card"
                        onClick={() => handleProjectClick(project.id)}
                    >
                        <div className="card-content">
                            <div className="card-number">01</div>
                            <h3 className="card-title">{project.title}</h3>
                            <p className="card-description">{project.description}</p>
                            <div className="tech-tags">
                                {project.tech.map((tech, i) => (
                                    <span key={i} className="tech-tag">{tech}</span>
                                ))}
                            </div>
                            <div className="card-icon">
                                <span className="arrow-icon">→</span>
                            </div>
                        </div>
                        <div className="card-hover-effect"></div>
                    </div>
                ))}
            </div>
        </>
    );
}

// Project detail view component
function ProjectDetail({ project }) {
    const navigate = useNavigate();
    const [activeImage, setActiveImage] = useState(0);

    // Handle case where project is not found
    if (!project) {
        return (
            <div className="project-not-found">
                <h2>Project Not Found</h2>
                <button onClick={() => navigate('/projects')} className="back-link">
                    <span className="arrow-icon">←</span>
                    <span className="back-text">Return to Projects</span>
                </button>
            </div>
        );
    }

    const handleBackClick = () => {
        navigate('/projects');
    };

    return (
        <div className="project-detail">
            <button onClick={handleBackClick} className="back-link">
                <span className="arrow-icon">←</span>
                <span className="back-text">All Projects</span>
            </button>

            <div className="detail-header">
                <h1 className="project-title">{project.title}</h1>
                <p className="project-context">Developed in Royal Holloway's  Electronic enginnering Lab</p>
            </div>

            <div className="project-showcase">
                <div className="main-image-container">
                    <img
                        src={project.images[activeImage]}
                        alt={`${project.title} view ${activeImage+1}`}
                        className="main-image"
                    />
                </div>

                <div className="image-thumbnails">
                    {project.images.map((img, i) => (
                        <div
                            key={i}
                            className={`thumbnail ${i === activeImage ? 'active' : ''}`}
                            onClick={() => setActiveImage(i)}
                        >
                            <img src={img} alt={`Thumbnail ${i+1}`} />
                        </div>
                    ))}
                </div>
            </div>

            <div className="project-content">
                <div className="project-overview">
                    <h2 className="section-heading">Overview</h2>
                    <p className="overview-text">
                        This fast phone charger is a versatile charging solution designed to
                        accommodate various device types. Using Python-controlled power management system,
                        the charger employs impedance matching for intelligent device detection and
                         charging rates. The project combines hardware engineering with software
                        development to create an efficient charging solution. Designed and produced by me as a personal project.
                    </p>
                </div>

                <div className="technical-specs">
                    <h2 className="section-heading">Technical Specifications</h2>

                    <div className="specs-grid">
                        <div className="specs-block">
                            <h3 className="block-title">Key Features</h3>
                            <ul className="feature-list">
                                {project.details.features.map((feature, i) => (
                                    <li key={i} className="feature-item">
                                        <span className="bullet"></span>
                                        {feature}
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="specs-block">
                            <h3 className="block-title">Construction</h3>
                            <ul className="construction-list">
                                {project.details.construction.map((item, i) => (
                                    <li key={i} className="construction-item">
                                        <span className="dash">—</span>
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>

                <div className="development-process">
                    <h2 className="section-heading">Development Process</h2>
                    <p className="process-text">
                        The charger was built in the University's Electrical Engineering Lab, where I hand-soldered
                        all connections using solder and any components I could find for a compact design.
                        The most challenging aspect was calibrating the power delivery system to work with various
                        devices.
                    </p>

                    <div className="process-highlights">
                        <div className="highlight-item">
                            <span className="highlight-number">01</span>
                            <h4>Circuit Design</h4>
                            <p>Created schematic with safety features and voltage regulation</p>
                        </div>
                        <div className="highlight-item">
                            <span className="highlight-number">02</span>
                            <h4>PCB Assembly</h4>
                            <p>Hand-soldered components with precision placement</p>
                        </div>
                        <div className="highlight-item">
                            <span className="highlight-number">03</span>
                            <h4>Python Programming</h4>
                            <p>Developed control software for device detection and power management</p>
                        </div>
                        <div className="highlight-item">
                            <span className="highlight-number">04</span>
                            <h4>Testing & Validation</h4>
                            <p>Conducted oscilloscope validation and safety certification testing</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}