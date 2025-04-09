import './Home.css';

export default function Home() {
    return (
        <section className="section home-section">
            <div className="container">
                <div className="home-content">
                    <div className="text-content">
                        <h1 className="title">Hi, I'm <span className="highlight">Sam</span></h1>
                        <h2 className="subtitle">Computer Science Student @ Royal Holloway</h2>
                        <p className="description">
                            Specializing in Information Security with expertise in cybersecurity
                            and software architecture. Proficient in Python and systems design.
                        </p>
                        <div className="cta-buttons">
                            <a href="/cv.pdf" download className="btn">Download CV</a>
                            <a href="mailto:samuelmathews2187@gmail.com" className="btn">Contact Me</a>
                        </div>
                    </div>
                    <div className="image-container">
                        <img src="/sam.jpg" alt="Sam" className="profile-image" />
                    </div>
                </div>
            </div>
        </section>
    );
}