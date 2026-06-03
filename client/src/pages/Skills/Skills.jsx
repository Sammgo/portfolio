import './Skills.css';

const skills = [

    {
        category: 'Cryptography & PQC',
        items: ['Lattice-Based Cryptography', 'ML-KEM / Kyber', 'LWE & Module-LWE', 'Fujisaki-Okamoto Transform', 'Zero-Knowledge Proofs', 'Cryptographic Implementations', 'Post-Quantum Protocols']
    },
    {
        category: 'Programming',
        items: ['Python', 'Java', 'C/C++', 'Golang', 'JavaScript', 'TypeScript', 'Assembly']
    },
    {
        category: 'Web / Infra',
        items: ['React', 'Flask', 'Django', 'FastAPI', 'SpringBoot', 'Echo', 'Gin', 'Docker', 'CI/CD']
    },
    {
        category: 'Systems / OS',
        items: ['Linux Kernels', 'Windows Servers', 'Shell Scripting', 'Cloud Infrastructure', 'Git']
    },
    {
        category: 'Data Systems',
        items: ['PostgreSQL', 'SQLite', 'MySQL', 'BadgerDB']
    },
    {
        category: 'Security',
        items: ['Pen Testing', 'Firmware/embedded systems security', 'Cryptographic Implementations', 'Vulnerability Research', 'Ciphering']
    },
    {
        category: 'Theoretical CS',
        items: ['Discrete Maths', 'Algorithm Analysis', 'Automata', 'Cryptography Theory', 'Number Theory']
    },
];

export default function Skills() {
    return (
        <div className="flex justify-center items-center w-full py-8">
            <div className="terminal-window shadow-xl w-full max-w-3xl">

                <div className="terminal-header-minimal px-4 py-2">
                    <div className="terminal-title-minimal">terminal</div>
                </div>


                <div className="terminal-content p-6">

                    <div className="terminal-command mb-2">
                        <span className="prompt">user@portfolio</span>
                        <span className="separator">:</span>
                        <span className="directory">~</span>
                        <span className="separator">$</span>
                        <span className="command">neofetch</span>
                    </div>


                    <div className="neofetch-output flex mb-8">
                        <pre className="ascii-art text-monokai-yellow">
{`  /££££££   /££££££  /££      /££
 /££__  ££ /££__  ££| £££    /£££
| ££  \\__/| ££  \\ ££| ££££  /££££
|  ££££££ | ££££££££| ££ ££/££ ££
 \\____  ££| ££__  ££| ££  £££| ££
 /££  \\ ££| ££  | ££| ££\\  £ | ££
|  ££££££/| ££  | ££| ££ \\/  | ££
 \\______/ |__/  |__/|__/     |__/`}
                        </pre>
                        <div className="system-info ml-6 text-monokai-text">
                            <p><span className="text-monokai-blue">OS:</span> Portfolio Linux x86_64</p>
                            <p><span className="text-monokai-blue">Host:</span> Developer Machine</p>
                            <p><span className="text-monokai-blue">Kernel:</span> 6.2.0-dev</p>
                            <p><span className="text-monokai-blue">Shell:</span> zsh 5.9</p>
                            <p><span className="text-monokai-blue">Terminal:</span> Portfolio Term</p>
                            <p><span className="text-monokai-blue">Degree</span> Information Security</p>
                        </div>
                    </div>


                    <div className="terminal-command mb-6">
                        <span className="prompt">user@portfolio</span>
                        <span className="separator">:</span>
                        <span className="directory">~</span>
                        <span className="separator">$</span>
                        <span className="command">cd</span>
                        <span className="file">skills</span>
                    </div>

                    {skills.map((section, idx) => (
                        <div key={idx} className="terminal-section mb-6">
                            <div className="terminal-command mb-2">
                                <span className="prompt">user@portfolio</span>
                                <span className="separator">:</span>
                                <span className="directory">~/skills</span>
                                <span className="separator">$</span>
                                <span className="command">cat</span>
                                <span className="file">./{section.category.toLowerCase().replace(/ /g, '_')}</span>
                            </div>
                            <div className="terminal-output">
                                <div className="skill-list">
                                    {section.items.map((item, i) => (
                                        <span key={i} className="skill-item">
                                            {item}{i < section.items.length - 1 ? ' • ' : ''}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}

                    <div className="terminal-command">
                        <span className="prompt">user@portfolio</span>
                        <span className="separator">:</span>
                        <span className="directory">~/skills</span>
                        <span className="separator">$</span>
                        <span className="cursor">▋</span>
                    </div>
                </div>
            </div>
        </div>
    );
}