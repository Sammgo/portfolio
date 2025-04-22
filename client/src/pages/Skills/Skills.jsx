import {
    FaCode,
    FaShieldAlt,
    FaServer,
    FaDatabase,
    FaTerminal,
    FaLinux,
    FaWindows,
    FaGitAlt,

    FaChevronRight,
    FaCog,
    FaNetworkWired,
    FaBrain,

    FaDocker,
    FaCloud,

    FaMicrochip,



} from 'react-icons/fa';
import './Skills.css';

export default function Skills() {
    return (
        <section className="dashboard-skills">
            <header className="dashboard-header">
                <h1><FaTerminal /> Technical Skills</h1>
                <div className="status-indicators">


                </div>
            </header>

            <div className="dashboard-grid">
                <div className="dashboard-panel programming-panel">
                    <div className="panel-header">
                        <FaCode />
                        <h2>Programming Languages</h2>
                    </div>
                    <div className="lang-container">
                        <div className="lang-item">
                            <span className="lang-name">Python</span>
                            <div className="meter-container">
                                <div className="meter-fill" style={{width: '90%'}}></div>
                            </div>
                        </div>
                        <div className="lang-item">
                            <span className="lang-name">Java</span>
                            <div className="meter-container">
                                <div className="meter-fill" style={{width: '75%'}}></div>
                            </div>
                        </div>
                        <div className="lang-item">
                            <span className="lang-name">C/C++</span>
                            <div className="meter-container">
                                <div className="meter-fill" style={{width: '85%'}}></div>
                            </div>
                        </div>
                        <div className="lang-item">
                            <span className="lang-name">Golang</span>
                            <div className="meter-container">
                                <div className="meter-fill" style={{width: '80%'}}></div>
                            </div>
                        </div>
                        <div className="lang-item">
                            <span className="lang-name">JavaScript</span>
                            <div className="meter-container">
                                <div className="meter-fill" style={{width: '95%'}}></div>
                            </div>
                        </div>
                        <div className="lang-item">
                            <span className="lang-name">TypeScript</span>
                            <div className="meter-container">
                                <div className="meter-fill" style={{width: '92%'}}></div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="dashboard-panel hardware-panel">
                    <div className="panel-header">
                        <FaMicrochip />
                        <h2>Hardware Architecture</h2>
                    </div>
                    <div className="hardware-grid">

                        <div className="hardware-item">

                            <span>Microcontroller Programming</span>
                        </div>
                        <div className="hardware-item">

                            <span>Digital Signal Processing</span>
                        </div>
                        <div className="hardware-item">

                            <span>Embedded IoT Systems</span>
                        </div>

                        <div className="hardware-item">

                            <span>Arduino units</span>
                        </div>
                    </div>
                </div>



                <div className="dashboard-panel web-panel">
                    <div className="panel-header">
                        <FaServer />
                        <h2>Web Development</h2>
                    </div>
                    <div className="web-grid">
                        <div className="web-column">
                            <h3><FaChevronRight /> Frontend</h3>
                            <div className="tag-cloud">
                                <span className="tech-tag">React</span>
                                <span className="tech-tag">HTML5</span>
                                <span className="tech-tag">CSS</span>
                                <span className="tech-tag">TailwindCSS</span>
                                <span className="tech-tag">JavaScript</span>
                                <span className="tech-tag">TypeScript</span>
                            </div>
                        </div>
                        <div className="web-column">
                            <h3><FaChevronRight /> Backend</h3>
                            <div className="tag-cloud">
                                <span className="tech-tag">Flask</span>
                                <span className="tech-tag">Django</span>
                                <span className="tech-tag">FastAPI</span>
                                <span className="tech-tag">Echo</span>
                                <span className="tech-tag">Gin</span>
                                <span className="tech-tag">SpringBoot</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="dashboard-panel systems-panel">
                    <div className="panel-header">
                        <FaCog />
                        <h2>Systems Environment</h2>
                    </div>
                    <div className="systems-grid">
                        <div className="system-item">
                            <FaGitAlt className="system-icon" />
                            <span>Git/GitHub</span>
                        </div>
                        <div className="system-item">
                            <FaLinux className="system-icon" />
                            <span>Linux Kernels</span>
                        </div>
                        <div className="system-item">
                            <FaWindows className="system-icon" />
                            <span>Windows Servers</span>
                        </div>
                        <div className="system-item">
                            <FaTerminal className="system-icon" />
                            <span>Shell Scripting</span>
                        </div>
                        <div className="system-item">
                            <FaDocker className="system-icon" />
                            <span>Containers</span>
                        </div>
                        <div className="system-item">
                            <FaCloud className="system-icon" />
                            <span>Cloud Infrastructure</span>
                        </div>
                    </div>
                </div>

                <div className="dashboard-panel data-panel">
                    <div className="panel-header">
                        <FaDatabase />
                        <h2>Data Systems</h2>
                    </div>
                    <div className="data-grid">
                        <div className="data-item">PostgreSQL</div>
                        <div className="data-item">MySQL</div>
                        <div className="data-item">SQLite</div>
                        <div className="data-item">BadgerDB</div>
                        <div className="data-item">Redis</div>
                        <div className="data-item">MongoDB</div>
                    </div>
                </div>

                <div className="dashboard-panel security-panel">
                    <div className="panel-header">
                        <FaShieldAlt />
                        <h2>Security Specialization</h2>
                    </div>
                    <div className="security-grid">
                        <div className="security-item">

                            <span>Embedded System Security</span>
                        </div>
                        <div className="security-item">

                            <span>Cryptographic Implementations</span>
                        </div>
                        <div className="security-item">

                            <span>Firmware Reverse Engineering</span>
                        </div>
                        <div className="security-item">

                            <span>ciphering</span>
                        </div>
                        <div className="security-item">

                            <span>Penetration Testing & Defending</span>
                        </div>
                        <div className="security-item">

                            <span>Hardware Security Modules</span>
                        </div>
                        <div className="security-item">

                            <span>Vulnerability Research</span>
                        </div>
                        <div className="security-item">

                            <span>Secure Architecture Design</span>
                        </div>
                    </div>
                </div>

                <div className="dashboard-panel theory-panel">
                    <div className="panel-header">
                        <FaBrain />
                        <h2>Theoretical Foundations</h2>
                    </div>
                    <div className="theory-grid">
                        <div className="theory-column">
                            <div className="theory-item">Discrete Mathematics</div>
                            <div className="theory-item">Algorithm Analysis</div>
                            <div className="theory-item">Formal Logic</div>
                            <div className="theory-item">Complexity Theory</div>
                        </div>
                        <div className="theory-column">
                            <div className="theory-item">Automata Theory</div>
                            <div className="theory-item">Computational Models</div>
                            <div className="theory-item">Cryptographic Theory</div>
                            <div className="theory-item">Number Theory</div>
                        </div>
                    </div>
                </div>

                <div className="dashboard-panel network-panel">
                    <div className="panel-header">
                        <FaNetworkWired />
                        <h2>Network & Infrastructure</h2>
                    </div>
                    <div className="network-list">
                        <span className="network-item">TCP/IP Protocol Suite</span>
                        <span className="network-item">Network Security</span>
                        <span className="network-item">Packet Analysis</span>
                        <span className="network-item">API Design</span>
                        <span className="network-item">Microservices</span>
                        <span className="network-item">CI/CD Pipelines</span>
                    </div>
                </div>
            </div>




        </section>
    );
}