export default function Projects() {
    const projects = [
        {
            title: "Secure Password Generator",
            description: "Advanced cryptographic tool for generating secure passwords with custom entropy rules",
            tech: ["Python", "Cryptography", "CLI"],
            github: "https://github.com/SamToTheEnd/Password-Generator"
        },
        {
            title: "The Rising Pixel",
            description: "East-Asian themed platformer game developed with SimpleGUI",
            tech: ["Python", "Game Dev", "OOP"],
            github: "https://github.com/SamToTheEnd/The-Rising-Pixel",
            demo: "https://youtu.be/demo"
        }
    ];

    return (
        <section className="page-container dark-bg">
            <div className="content-wrapper">
                <h1 className="section-title">Projects</h1>

                <div className="projects-grid">
                    {projects.map((project, index) => (
                        <div key={index} className="project-card">
                            <h3>{project.title}</h3>
                            <p>{project.description}</p>
                            <div className="tech-stack">
                                {project.tech.map((tech, i) => (
                                    <span key={i}>{tech}</span>
                                ))}
                            </div>
                            <div className="project-links">
                                <a href={project.github} target="_blank" rel="noopener noreferrer">
                                    View on GitHub
                                </a>
                                {project.demo && (
                                    <a href={project.demo} target="_blank" rel="noopener noreferrer">
                                        Live Demo
                                    </a>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}