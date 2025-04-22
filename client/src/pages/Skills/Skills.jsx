import './Skills.css';

const skills = [
    {
        category: 'Programming',
        items: ['Python', 'Java', 'C/C++', 'Golang', 'JavaScript', 'TypeScript',  'Assembly']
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
        items: ['Pen Testing', 'Firmware/embedded systems security ', 'Cryptographic Implementations', 'Vulnerability Research', 'Ciphering']
    },
    {
        category: 'Theoretical CS',
        items: ['Discrete Maths', 'Algorithm Analysis', 'Automata', 'Cryptography Theory', 'Number Theory']
    },

];

export default function Skills() {
    return (
        <section className="terminal-wrapper compact">
            <h1 className="terminal-header">> ./skills</h1>
            {skills.map((section, idx) => (
                <div key={idx} className="terminal-block compact">
                    <div className="terminal-category compact">
                        <span className="prompt">$</span> <span className="cmd">cat</span> <span className="file">./{section.category.toLowerCase().replace(/ /g, '_')}</span>
                    </div>
                    <p className="compact-list">
                        {section.items.map((item, i) => (
                            <span key={i} className="skill-item">
                {item}{i < section.items.length - 1 ? ' • ' : ''}
              </span>
                        ))}
                    </p>
                </div>
            ))}
        </section>
    );
}


