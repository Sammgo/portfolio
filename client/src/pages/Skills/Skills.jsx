import {
    FaCode,
    FaShieldAlt,
    FaServer,
    FaDatabase,
    FaTerminal,
    FaLinux,
    FaWindows,
    FaGitAlt,
    FaCalculator
} from 'react-icons/fa';
import './Skills.css';

export default function Skills() {
    return (
        <section className="skills-section">
            <div className="skills-header">
                <h1 className="skills-title">Technical Skills</h1>
                <p className="skills-subtitle">Structured expertise in secure systems</p>
            </div>

            <div className="skills-grid">

                <article className="skill-card column-layout">
                    <FaCode className="skill-icon" />
                    <div className="skill-content">
                        <h2>Core Languages</h2>
                        <div className="three-column-grid">
                            <div className="skill-track">
                                <span>Python</span>
                                <div className="progress-bar" style={{width: '92%'}}></div>
                            </div>
                            <div className="skill-track">
                                <span>Java</span>
                                <div className="progress-bar" style={{width: '88%'}}></div>
                            </div>
                            <div className="skill-track">
                                <span>C/C++</span>
                                <div className="progress-bar" style={{width: '85%'}}></div>
                            </div>
                            <div className="skill-track">
                                <span>Golang</span>
                                <div className="progress-bar" style={{width: '82%'}}></div>
                            </div>
                            <div className="skill-track">
                                <span>JavaScript</span>
                                <div className="progress-bar" style={{width: '80%'}}></div>
                            </div>
                            <div className="skill-track">
                                <span>TypeScript</span>
                                <div className="progress-bar" style={{width: '80%'}}></div>
                            </div>
                        </div>
                    </div>
                </article>


                <article className="skill-card list-layout">
                    <FaShieldAlt className="skill-icon" />
                    <div className="skill-content">
                        <h2>Security Specialization</h2>
                        <div className="two-column-list">
                            <ul className="skill-list">
                                <li>Embedded System Security</li>
                                <li>Cryptographic Implementations</li>
                                <li>Firmware Reverse Engineering</li>
                                <li>Secure Boot & TPM</li>
                            </ul>
                            <ul className="skill-list">
                                <li>Penetration Testing & Defending</li>
                                <li>Hardware Security Modules</li>
                                <li>Vulnerability Research</li>
                                <li>Secure Architecture Design</li>
                            </ul>
                        </div>
                    </div>
                </article>


                <article className="skill-card column-layout">
                    <FaServer className="skill-icon" />
                    <div className="skill-content">
                        <h2>Web Development</h2>
                        <div className="two-column-grid">
                            <div>
                                <h3>Frontend</h3>
                                <ul className="skill-list">
                                    <li>React</li>
                                    <li>HTML5</li>
                                    <li>CSS</li>
                                    <li>TailwindCSS</li>
                                    <li>JavaScript</li>
                                    <li>TypeScript</li>
                                </ul>
                            </div>
                            <div>
                                <h3>Backend</h3>
                                <ul className="skill-list">
                                    <li>Flask</li>
                                    <li>Django</li>
                                    <li>FastAPI</li>
                                    <li>Echo</li>
                                    <li>Gin</li>
                                    <li>SpringBoot</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </article>


                <article className="skill-card list-layout">
                    <FaDatabase className="skill-icon" />
                    <div className="skill-content">
                        <h2>Data Systems</h2>
                        <div className="compact-grid">
                            <span className="tech-pill">PostgreSQL</span>
                            <span className="tech-pill">MySQL</span>
                            <span className="tech-pill">SQLite</span>
                            <span className="tech-pill">BadgerDB</span>
                        </div>
                    </div>
                </article>


                <article className="skill-card column-layout">
                    <FaTerminal className="skill-icon" />
                    <div className="skill-content">
                        <h2>Systems Environment</h2>
                        <div className="two-column-grid">
                            <div>
                                <h3>System Engineering</h3>
                                <ul className="skill-list">
                                    <li><FaGitAlt /> Git/GitHub</li>
                                    <li><FaLinux /> Linux Kernels</li>
                                    <li><FaWindows /> Windows Server</li>

                                </ul>
                            </div>
                            <div>
                                <h3>Terminal Expertise</h3>
                                <ul className="skill-list">
                                    <li>Bash/Zsh Scripting</li>
                                    <li>PowerShell</li>
                                    <li>SSH/Telnet</li>
                                    <li>CLI Development</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </article>

                <article className="skill-card list-layout">
                    <FaCalculator className="skill-icon" />
                    <div className="skill-content">
                        <h2>Theory & Fundamentals</h2>
                        <div className="two-column-list">
                            <ul className="skill-list">
                                <li>Discrete Mathematics</li>
                                <li>Algorithm Analysis</li>
                                <li>Formal Logic</li>
                                <li>Complexity Theory</li>
                            </ul>
                            <ul className="skill-list">
                                <li>Automata Theory</li>
                                <li>Computational Models</li>
                                <li>Cryptographic Theory</li>
                                <li>Number Theory</li>
                            </ul>
                        </div>
                    </div>
                </article>
            </div>
        </section>
    );
}