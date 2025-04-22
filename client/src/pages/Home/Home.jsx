import React from 'react';
import './Home.css';

export default function Home() {
    return (
        <section className="home-section">
            <div className="content-wrapper">

                <div className="text-content">
                    <h1 className="main-heading">
                        Hi, I'm <span className="name-highlight">Sam Mathews</span>
                    </h1>
                    <h2 className="sub-heading">
                        Cybersecurity Specialist & Information Security Enthusiast
                    </h2>
                    <p className="description">
                        Computer Science student at Royal Holloway specialising in Information Security.
                        Passionate about secure system architecture, cryptographic implementations as well as penetration testing & defense.
                    </p>

                    <p className="description">
                        I hope you enjoy touring my portfolio, I have tried to use a different design style on each page. Thank you for reading.
                    </p>

                    <div className="button-group">
                        {/* Fix buttons to use proper href and target attributes */}
                        <a href="mailto:samuelmathews2187@gmail.com" className="contact-button">
                            Get in Touch
                        </a>
                        <a
                            href="https://www.linkedin.com/in/samuel-mathews-411483279/"
                            className="contact-button linkedin-button"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            LinkedIn
                        </a>
                        <a
                            href="/CV.pdf"
                            download="Samuel_Mathews_CV.pdf"
                            className="contact-button cv-button"
                        >
                            Download CV
                        </a>
                    </div>
                </div>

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