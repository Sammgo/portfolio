import React from 'react';
import './Home.css';

export default function Home() {
    return (
        <section className="home-section">
            <div className="content-wrapper">

                <div className="text-content">

                    <h1 className="main-heading">
                        <span className="heading-line-one">Hi, I'm</span>
                        <span className="heading-line-two">
                            <span className="name-highlight">Sam Mathews</span>
                        </span>
                    </h1>


                    <h2 className="sub-heading">
                        Cybersecurity Specialist & Information Security student
                    </h2>
                    <p className="description">
                        Computer Science student at Royal Holloway specialising in Information Security.
                        Interest rests in Cryptographic implementations, secure system architecture, as well as penetration testing & defence.
                    </p>

                    <p className="description">
                        My final year project focused on implementing lattice-based cryptography in Go, covering LWE-based public key encryption, a Fujisaki-Okamoto transformation layer, and a full KEM implementation using Lattigo v5. This began my deep interest in post-quantum cryptography, particularly the mathematical foundations of lattice problems and their role in building quantum-resistant systems.
                    </p>

                    <p className="description">
                        I hope you enjoy touring my portfolio, I have tried to incorporate interesting CSS styles on each page. Thank you for reading.
                    </p>

                    <div className="button-group">
                        <a
                            href="mailto:samuelmathews2187@gmail.com"
                            className="contact-button"
                            onClick={(e) => {

                                setTimeout(() => {
                                    if (document.hasFocus()) {

                                        alert('Please email me at: samuelmathews2187@gmail.com');
                                    }
                                }, 500);
                            }}
                        >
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
                            href="/SamuelMathews-CV.pdf"
                            download="SamuelMathews-CV.pdf"
                            className="contact-button cv-button"
                        >
                            Download CV                        </a>
                    </div>
                </div>

                <div className="image-container">
                    <div className="image-wrapper">
                        <img
                            src="/chaSam.jpg"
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
