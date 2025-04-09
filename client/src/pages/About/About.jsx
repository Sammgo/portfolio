import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faGithub, faLinkedin } from '@fortawesome/free-brands-svg-icons';

export default function About() {
    return (
        <section className="page-container">
            <div className="content-wrapper">
                <div className="about-card">
                    <h1>Samuel Mathews</h1>
                    <h2>Cyber Security Aspirant</h2>

                    <div className="social-links">
                        <a href="https://github.com/SamToTheEnd" target="_blank" rel="noopener noreferrer">
                            <FontAwesomeIcon icon={faGithub} className="icon" />
                        </a>
                        <a href="https://linkedin.com/in/samuel-mathews" target="_blank" rel="noopener noreferrer">
                            <FontAwesomeIcon icon={faLinkedin} className="icon" />
                        </a>
                    </div>

                    <div className="bio-section">
                        <p>
                            Passionate Computer Science student specializing in information security.
                            Experienced in Python development and secure system architecture.
                        </p>
                        <a href="/cv.pdf" download className="cv-download">
                            Download CV
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
}