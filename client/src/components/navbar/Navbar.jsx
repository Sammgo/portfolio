import './Navbar.css';

export default function Navbar() {
    return (
        <nav className="navbar">
            <div className="container">
                <div className="navbar-content">
                    <div className="logo">SAM</div>
                    <div className="nav-links">
                        <a href="/client/src/public">Home</a>
                        <a href="/about">About</a>
                        <a href="/projects">Projects</a>
                    </div>
                </div>
            </div>
        </nav>
    );
}