import {
    FaMicrochip,
    FaMemory,
    FaSave,
    FaGamepad,
    FaNetworkWired,
    FaBrain,
    FaCogs
} from 'react-icons/fa';

export default function About() {
    return (
        <div className="architecture-container">
            <div className="motherboard-label">Samuel Mathews Architecture</div>

            <div className="component cpu">
                <div className="connector connector-right"></div>
                <div className="connector connector-bottom"></div>
                <div className="connector connector-bottom-right"></div>
                <FaMicrochip className="icon" />
                <h2>Processing Core</h2>
                <div className="content">
                    <div className="chip-model">Samuel Mathews v2.0</div>
                    <div className="core-description">
                        <p>Software engineer and security researcher with a strong foundation in system architecture and cryptography. Passionate about building robust, secure applications and exploring the intersection of hardware and software. My analytical approach to problem-solving enables me to create efficient solutions for complex technical challenges.</p>
                    </div>
                </div>
            </div>

            <div className="component memory">
                <div className="connector connector-top"></div>
                <div className="connector connector-right"></div>
                <FaMemory className="icon" />
                <h2>Memory Bank</h2>
                <div className="content">
                    <div className="ram-chip">
                        <h4>Primary Storage</h4>
                        <ul>
                            <li>Python <span className="speed">DDR4-3200</span></li>
                            <li>Java <span className="speed">DDR4-3000</span></li>
                            <li>React <span className="speed">DDR4-2800</span></li>
                            <li>C <span className="speed">DDR4-2666</span></li>
                            <li>Golang <span className="speed">DDR4-2400</span></li>
                        </ul>
                    </div>
                </div>
            </div>

            <div className="component alu">
                <div className="connector connector-left"></div>
                <div className="connector connector-bottom"></div>
                <FaBrain className="icon" />
                <h2>Arithmetic Logic Unit</h2>
                <div className="content">
                    <div className="operation">Problem Solving</div>
                    <div className="operation">Algorithmic Thinking</div>
                    <div className="operation">Security Analysis</div>
                </div>
            </div>

            <div className="component storage">
                <div className="connector connector-top"></div>
                <div className="connector connector-right"></div>
                <FaSave className="icon" />
                <h2>Persistent Storage</h2>
                <div className="content">
                    <div className="drive">
                        <div className="drive-label">Education:</div>
                        <p>Royal Holloway BSc CS</p>
                        <div className="drive-label">Experience:</div>
                        <p>CNC Programming</p>
                        <p>Security Research</p>
                    </div>
                </div>
            </div>

            <div className="component control">
                <div className="connector connector-top"></div>
                <div className="connector connector-left"></div>
                <div className="connector connector-bottom"></div>
                <FaCogs className="icon" />
                <h2>Control Unit</h2>
                <div className="content">
                    <p>CNC Machine Operator</p>
                    <p>Engineering workshop experience</p>
                    <p>Esports Team Captain</p>
                </div>
            </div>

            <div className="component cache">
                <div className="connector connector-top-left"></div>
                <FaGamepad className="icon" />
                <h2>L3 Cache</h2>
                <div className="content">
                    <div className="cache-line">Bass Guitar</div>
                    <div className="cache-line">Esports</div>
                    <div className="cache-line">Travel</div>
                    <div className="cache-line">Rock Music</div>
                </div>
            </div>

            <div className="component io">
                <div className="connector connector-top"></div>
                <div className="connector connector-left"></div>
                <FaNetworkWired className="icon" />
                <h2>I/O Controller</h2>
                <div className="content">
                    <a href="/cv.pdf" download className="port">CV Download</a>
                    <a href="mailto:zmac268@live.rhul.ac.uk" className="port">Email</a>
                    <div className="social-ports">
                        <a href="#github" className="port">GitHub</a>
                        <a href="#linkedin" className="port">LinkedIn</a>
                    </div>
                </div>
            </div>

            {/* Wire connections and data flow */}
            <div className="data-bus cpu-alu"></div>
            <div className="data-bus alu-control"></div>
            <div className="data-bus cpu-memory"></div>
            <div className="data-bus memory-storage"></div>
            <div className="data-bus cpu-cache"></div>
            <div className="data-bus control-io"></div>
            <div className="data-bus storage-io"></div>

            {/* Data flow dots */}
            <div className="data-packet cpu-alu-packet"></div>
            <div className="data-packet cpu-memory-packet"></div>
            <div className="data-packet cpu-cache-packet"></div>
            <div className="data-packet memory-storage-packet"></div>
            <div className="data-packet control-io-packet"></div>

            {/* Background elements */}
            <div className="motherboard-circuit"></div>
        </div>
    );
}