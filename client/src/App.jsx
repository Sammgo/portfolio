import { Routes, Route, useLocation } from 'react-router-dom';
import { useState, useEffect } from 'react';
import SideNavbar from './components/navbar/Navbar';
import Home from './pages/Home/Home';
import Skills from './pages/Skills/Skills';
import Projects from './pages/Projects/Projects';
import Education from './pages/Education/Education';
import Timeline from './pages/Timeline/Timeline';
import './styles/global.css';
import AlbumGrid from "./pages/AlbumRanking/AlbumGrid.jsx";
import Trivia from "./pages/Trivia/Trivia.jsx";

export default function App() {
    const [isNavOpen, setIsNavOpen] = useState(window.innerWidth > 992);
    const location = useLocation();


    useEffect(() => {
        if (window.innerWidth <= 992) {
            setIsNavOpen(false);
        }
    }, [location]);


    useEffect(() => {
        const handleResize = () => {
            setIsNavOpen(window.innerWidth > 992);
        };

        window.addEventListener('resize', handleResize);
        return () => {
            window.removeEventListener('resize', handleResize);
        };
    }, []);

    return (
        <div className="app-container">
            {window.innerWidth <= 992 && (
                <button
                    className="menu-toggle"
                    onClick={() => setIsNavOpen(!isNavOpen)}
                    aria-label="Toggle navigation"
                >
                    {isNavOpen ? '✕' : '☰'}
                </button>
            )}
            <div className={`side-navbar ${isNavOpen ? 'open' : ''}`}>
                <SideNavbar />
            </div>
            <main className="main-content">
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/skills" element={<Skills />} />
                    <Route path="/projects" element={<Projects />} />
                    <Route path="/projects/:projectId" element={<Projects />} />
                    <Route path="/education" element={<Education />} />
                    <Route path="/timeline" element={<Timeline />} />
                    <Route path="/trivia" element={<Trivia />} />
                    <Route path="/album-ranking" element={<AlbumGrid />} />
                </Routes>
            </main>
        </div>
    );
}