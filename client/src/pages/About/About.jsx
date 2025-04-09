import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faGithub, faLinkedin, faTwitter } from '@fortawesome/free-brands-svg-icons';

export default function About() {
    return (
        <section className="page-container">
            <div className="container mx-auto px-4 py-16">
                <div className="grid md:grid-cols-2 gap-12 items-center">
                    {/* Profile Image Section */}
                    <div className="order-1 md:order-2">
                        <img
                            src="/sam-about.jpg"
                            alt="Samuel Mathews"
                            className="rounded-2xl shadow-2xl border-4 border-gray-700 w-full h-auto"
                        />
                    </div>

                    {/* Content Section */}
                    <div className="order-2 md:order-1 space-y-8">
                        <div className="space-y-4">
                            <h1 className="text-5xl font-bold text-gray-100">
                                Samuel Mathews
                            </h1>
                            <h2 className="text-3xl text-gray-400 font-semibold">
                                Cybersecurity Specialist & Full-Stack Developer
                            </h2>
                        </div>

                        <p className="text-2xl leading-relaxed text-gray-300">
                            Passionate Computer Science student at Royal Holloway University with a
                            focus on secure system architecture and cryptographic implementations.
                            Currently developing next-generation security solutions while
                            maintaining a 85% average in core security modules.
                        </p>

                        <div className="space-y-6">
                            <div className="social-links flex gap-6">
                                <a href="https://github.com/SamToTheEnd"
                                   target="_blank"
                                   rel="noopener noreferrer"
                                   className="text-gray-400 hover:text-white transition-colors">
                                    <FontAwesomeIcon icon={faGithub} className="h-8 w-8" />
                                </a>
                                <a href="https://linkedin.com/in/samuel-mathews"
                                   target="_blank"
                                   rel="noopener noreferrer"
                                   className="text-gray-400 hover:text-white transition-colors">
                                    <FontAwesomeIcon icon={faLinkedin} className="h-8 w-8" />
                                </a>
                            </div>

                            <a href="/cv.pdf"
                               download
                               className="inline-block px-8 py-4 bg-gray-800 text-xl rounded-lg
                                         hover:bg-gray-700 transition-colors border border-gray-600
                                         font-semibold">
                                Download Full CV
                            </a>
                        </div>
                    </div>
                </div>

                {/* Skills Section */}
                <div className="mt-16 grid md:grid-cols-3 gap-8 text-gray-300">
                    <div className="p-6 bg-gray-800 rounded-xl">
                        <h3 className="text-2xl font-bold mb-4">Security Expertise</h3>
                        <ul className="space-y-2 text-xl">
                            <li>• Cryptography</li>
                            <li>• Network Security</li>
                            <li>• Penetration Testing</li>
                        </ul>
                    </div>

                    <div className="p-6 bg-gray-800 rounded-xl">
                        <h3 className="text-2xl font-bold mb-4">Development</h3>
                        <ul className="space-y-2 text-xl">
                            <li>• Python</li>
                            <li>• React/Next.js</li>
                            <li>• System Architecture</li>
                        </ul>
                    </div>

                    <div className="p-6 bg-gray-800 rounded-xl">
                        <h3 className="text-2xl font-bold mb-4">Certifications</h3>
                        <ul className="space-y-2 text-xl">
                            <li>• CompTIA Security+</li>
                            <li>• AWS Certified</li>
                            <li>• CEH (In Progress)</li>
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
}