import {
    FaCode,
    FaShieldAlt,
    FaServer,
    FaDatabase,
    FaGitAlt,
    FaTerminal
} from 'react-icons/fa';
import './Skills.css';

export default function Skills() {
    return (
        <section className="skills-section">
            <div className="skills-header">
                <h1 className="skills-title">Technical Competencies</h1>
                <p className="skills-subtitle">Architecting secure systems through precision engineering</p>
            </div>

            <div className="skills-grid">
                {/* Core Languages */}
                <article className="skill-card wide-card">
                    <FaCode className="skill-icon" />
                    <div className="skill-content">
                        <h2>Core Languages</h2>
                        <div className="skill-progress">
                            <div className="skill-track">
                                <span>Python</span>
                                <div className="progress-bar" style={{width: '90%'}}></div>
                            </div>
                            <div className="skill-track">
                                <span>Java</span>
                                <div className="progress-bar" style={{width: '85%'}}></div>
                            </div>
                            <div className="skill-track">
                                <span>C</span>
                                <div className="progress-bar" style={{width: '80%'}}></div>
                            </div>
                        </div>
                    </div>
                </article>

                {/* Security Stack */}
                <article className="skill-card">
                    <FaShieldAlt className="skill-icon" />
                    <div className="skill-content">
                        <h2>Security Expertise</h2>
                        <ul className="skill-list">
                            <li>Cryptographic Systems</li>
                            <li>Penetration Testing</li>
                            <li>Vulnerability Research</li>
                            <li>Secure Architecture</li>
                        </ul>
                    </div>
                </article>

                {/* Web & Frameworks */}
                <article className="skill-card tall-card">
                    <FaServer className="skill-icon" />
                    <div className="skill-content">
                        <h2>Web Stack</h2>
                        <div className="framework-grid">
                            <div className="framework-tier">
                                <h3>Frontend</h3>
                                <ul>
                                    <li>React</li>
                                    <li>TypeScript</li>
                                    <li>HTML5/CSS3</li>
                                </ul>
                            </div>
                            <div className="framework-tier">
                                <h3>Backend</h3>
                                <ul>
                                    <li>Flask</li>
                                    <li>SpringBoot</li>
                                    <li>GraphQL</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </article>

                {/* Databases */}
                <article className="skill-card">
                    <FaDatabase className="skill-icon" />
                    <div className="skill-content">
                        <h2>Data Systems</h2>
                        <ul className="skill-list">
                            <li>PostgreSQL</li>
                            <li>MySQL</li>
                            <li>Redis</li>
                            <li>MongoDB</li>
                        </ul>
                    </div>
                </article>

                {/* DevOps */}
                <article className="skill-card wide-card">
                    <FaTerminal className="skill-icon" />
                    <div className="skill-content">
                        <h2>Operations</h2>
                        <div className="tool-grid">
                            <div className="tool-category">
                                <h3>Infrastructure</h3>
                                <ul>
                                    <li>Docker</li>
                                    <li>Kubernetes</li>
                                    <li>AWS</li>
                                </ul>
                            </div>
                            <div className="tool-category">
                                <h3>Workflow</h3>
                                <ul>
                                    <li>Git/GitHub</li>
                                    <li>CI/CD</li>
                                    <li>Bash/Zsh</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </article>
            </div>
        </section>
    );
}