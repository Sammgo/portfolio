import { FaCode, FaUniversity, FaTools, FaProjectDiagram } from 'react-icons/fa';
import './Timeline.css';

export default function Timeline() {
    return (
        <section className="timeline-section">
            <div className="timeline-header">
                <h1 className="timeline-title">Career Timeline</h1>
                <p className="timeline-subtitle">Professional & academic milestones</p>
            </div>

            <div className="timeline-container">

                <div className="timeline-line"></div>


                <div className="timeline-item left">
                    <div className="timeline-content">
                        <div className="timeline-icon">
                            <FaTools />
                        </div>
                        <h3>2022-2023</h3>
                        <h2>CNC Machine Operator</h2>
                        <p className="company">Wenham Profiles, Harlow</p>
                        <ul className="timeline-list">
                            <li>Precision machining for film industry props</li>
                            <li>Heidenhain programming specialist</li>
                            <li>High-tolerance engineering projects</li>
                        </ul>
                        <div className="timeline-tags">
                            <span>Manufacturing</span>
                            <span>Precision Engineering</span>
                        </div>
                    </div>
                </div>

                <div className="timeline-item right">
                    <div className="timeline-content">
                        <div className="timeline-icon">
                            <FaUniversity />
                        </div>
                        <h3>2023-2024</h3>
                        <h2>First Year Computer Science</h2>
                        <p className="company">Royal Holloway, University of London</p>
                        <ul className="timeline-list">
                            <li>Achieved high first</li>
                            <li>Python Game Development Project</li>
                            <li>Managed 350+ student CS group</li>
                        </ul>
                        <div className="timeline-project">
                            <FaProjectDiagram />
                            <div>
                                <h4>Doodle Jump inspired game</h4>
                                <p>East-Asian themed Python game using simpleGUI</p>
                                <div className="tech-tags">
                                    <span>Python</span>
                                    <span>Game Development</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="timeline-item left">
                    <div className="timeline-content">
                        <div className="timeline-icon">
                            <FaCode />
                        </div>
                        <h3>2024-2025</h3>
                        <h2>Second Year CS Specialization</h2>
                        <p className="company">Information Security Focus</p>
                        <ul className="timeline-list">
                            <li>Currently pursuing First class degree</li>
                            <li>Advanced discrete maths modules</li>
                            <li>Network security implementations</li>
                        </ul>
                        <div className="timeline-project">
                            <FaProjectDiagram />
                            <div>
                                <h4>Restaurant Management System</h4>
                                <p>Full-stack solution with React & Flask</p>
                                <div className="tech-tags">
                                    <span>React</span>
                                    <span>Flask</span>
                                    <span>SQL</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="timeline-item future right">
                    <div className="timeline-content">
                        <div className="timeline-icon">
                            <FaUniversity />
                        </div>
                        <h3>2025-2027</h3>
                        <h2>Final Year</h2>
                        <p className="company">PLACEHOLDER</p>
                        <div className="future-message">
                            PLACEHOLDER
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}