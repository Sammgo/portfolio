import './Home.css';

export default function Home() {
    return (
        <section className="home-section">
            <div className="content-wrapper">
                {/* Text Content - Left-aligned */}
                <div className="text-content">
                    <h1 className="main-heading">
                        Hi, I'm <span className="name-highlight">Samuel Mathews</span>
                    </h1>
                    <h2 className="sub-heading">
                        Cybersecurity Specialist & Information Security Enthusiast
                    </h2>
                    <p className="description">
                        Computer Science student at Royal Holloway specializing in Information Security.
                        Passionate about secure system architecture and cryptographic implementations.
                    </p>
                    <div className="button-group">
                        <a href="mailto:samuelmathews2187@gmail.com" className="contact-button">
                            Get in Touch
                        </a>
                        <a href="https://linkedin.com/in/samuel-mathews" className="contact-button linkedin-button">
                            LinkedIn
                        </a>
                        <a href="/cv.pdf" download className="contact-button cv-button">
                            Download CV
                        </a>
                    </div>
                </div>

                {/* Image Container - Full Display */}
                <div className="image-container">
                    <div className="image-wrapper">
                        <img
                            src="/sam.jpg"
                            alt="Samuel Mathews"
                            className="profile-image"
                        />
                        <div className="image-glow"></div>
                    </div>
                </div>
            </div>
        </section>
    );
}