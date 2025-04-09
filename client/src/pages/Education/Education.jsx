export default function Education() {
    const education = [
        {
            year: "Year 2",
            modules: [
                "Information Security Fundamentals (85%)",
                "Systems Programming (78%)",
                "Algorithms & Data Structures (82%)"
            ],
            achievements: [
                "Led team developing restaurant management system using Flask",
                "Published paper on cryptographic implementations in Python"
            ]
        },
        {
            year: "Year 1",
            modules: [
                "Programming Fundamentals (88%)",
                "Computer Systems (81%)",
                "Discrete Mathematics (79%)"
            ],
            achievements: [
                "Dean's List for academic excellence",
                "Best First Year Project Award"
            ]
        }
    ];

    return (
        <section className="page-container">
            <div className="content-wrapper">
                <h1 className="section-title">Academic Journey</h1>

                <div className="timeline">
                    {education.map((entry, index) => (
                        <div key={index} className="timeline-card">
                            <div className="timeline-year">{entry.year}</div>
                            <div className="timeline-content">
                                <h3>Key Modules</h3>
                                <ul className="module-list">
                                    {entry.modules.map((module, i) => (
                                        <li key={i}>{module}</li>
                                    ))}
                                </ul>
                                <h3>Achievements</h3>
                                <ul className="achievement-list">
                                    {entry.achievements.map((achievement, i) => (
                                        <li key={i}>{achievement}</li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}